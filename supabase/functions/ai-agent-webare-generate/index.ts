import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

// Post-processing funkce pro vylepšení HTML
function enhanceHTML(html: string): string {
  let enhanced = html;

  // 1. Přidat smooth scroll pokud chybí
  if (!enhanced.includes('scroll-behavior')) {
    enhanced = enhanced.replace('</head>', `
  <style>
    html {
      scroll-behavior: smooth;
    }
  </style>
</head>`);
  }

  // 2. Přidat globální transitions pokud chybí
  if (!enhanced.includes('* {') && !enhanced.includes('*{')) {
    enhanced = enhanced.replace('<style>', `<style>
    * {
      transition: all 0.3s ease;
    }
    `);
  }

  // 3. Přidat fade-in animaci na body (bez sections opacity 0)
  if (!enhanced.includes('@keyframes fadeIn')) {
    enhanced = enhanced.replace('</style>', `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    body {
      animation: fadeIn 0.8s ease-out;
    }
    
    section.animate-on-scroll {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    section.animate-on-scroll.visible {
      opacity: 1;
      transform: translateY(0);
    }
  </style>`);
  }

  // 4. Přidat scroll-triggered animations JavaScript (bezpečnější verze)
  if (!enhanced.includes('IntersectionObserver')) {
    enhanced = enhanced.replace('</body>', `
  <script>
    (function() {
      // Scroll-triggered fade-in animations
      const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, observerOptions);

      // Observe sections when DOM is ready
      function initScrollAnimations() {
        const sections = document.querySelectorAll('section');
        if (sections.length > 0) {
          sections.forEach((section, index) => {
            // Přidat class pro animaci (ne na první section - hero)
            if (index > 0) {
              section.classList.add('animate-on-scroll');
            }
            observer.observe(section);
          });
          console.log('Scroll animations initialized for', sections.length, 'sections');
        }
      }

      // Spustit když je DOM ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollAnimations);
      } else {
        initScrollAnimations();
      }
    })();
  </script>
</body>`);
  }

  return enhanced;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { prompt, generation_id, user_id, image_urls } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Prompt je povinný' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    
    if (!OPENROUTER_API_KEY) {
      console.error('OPENROUTER_API_KEY not configured');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'OpenRouter API klíč není nakonfigurován' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log('🚀 Generating web with Gemini Flash 3.0, prompt length:', prompt.length);

    // === EXTRAKCE URL OBRÁZKŮ Z PROMPTU ===
    // Pokud image_urls není poskytnuté, zkus extrahovat z promptu
    let extractedImages: string[] = [];
    if (!image_urls || image_urls.length === 0) {
      extractedImages = extractImageUrlsFromPrompt(prompt);
      console.log(`🔍 Extracted ${extractedImages.length} image URLs from prompt`);
    }

    // === SMART IMAGE STRATEGY ===
    // 1. Analyzuj business context
    const businessContext = analyzeBusinessContext(prompt);
    console.log('📊 Business context:', businessContext);

    // 2. Určit potřebné obrázky
    const requiredImages = determineRequiredImages(prompt);
    const totalRequired = requiredImages.hero + requiredImages.features + requiredImages.about + requiredImages.gallery;
    console.log(`📸 Required images: ${totalRequired} (hero: ${requiredImages.hero}, features: ${requiredImages.features}, about: ${requiredImages.about}, gallery: ${requiredImages.gallery})`);

    // 3. Máme reálné obrázky od klienta? (z image_urls nebo extrahované z promptu)
    const clientImages = image_urls && image_urls.length > 0 ? image_urls : extractedImages;
    console.log(`✅ Client provided ${clientImages.length} real images`);

    // 4. Inteligentní distribuce obrázků
    const imageDistribution = distributeImages(clientImages, requiredImages);
    const missingImagesCount = countMissingImages(imageDistribution);
    
    console.log(`🎯 Image distribution: ${clientImages.length} client images, ${missingImagesCount} need AI generation`);

    // 5. Vygeneruj pouze chybějící obrázky pomocí AI
    let finalImageUrls = [...clientImages];
    
    if (missingImagesCount > 0 && generation_id && user_id) {
      console.log(`🤖 Generating ${missingImagesCount} missing images with fal.ai...`);
      
      try {
        const imageGenResponse = await supabase.functions.invoke('ai-agent-webare-image-generator', {
          body: {
            business_context: prompt,
            industry: businessContext.industry,
            style: businessContext.style,
            required_images: getMissingImageTypes(imageDistribution),
            generation_id: generation_id,
            user_id: user_id
          }
        });
        
        if (imageGenResponse.data?.success && imageGenResponse.data.images) {
          const generatedImages = imageGenResponse.data.images;
          console.log(`✅ Generated ${generatedImages.length} images with fal.ai`);
          
          // Doplň vygenerované obrázky
          fillMissingImages(imageDistribution, generatedImages);
          finalImageUrls = flattenImageDistribution(imageDistribution);
          
          console.log(`🎨 Final image count: ${finalImageUrls.length} (${clientImages.length} client + ${generatedImages.length} AI-generated)`);
        } else {
          console.warn('⚠️ Image generation failed, continuing with client images only');
          finalImageUrls = clientImages;
        }
      } catch (imageGenError) {
        console.error('⚠️ Image generation error:', imageGenError);
        console.log('Continuing with client images only');
        finalImageUrls = clientImages;
      }
    } else {
      console.log('✅ All images provided by client or no generation needed');
      finalImageUrls = flattenImageDistribution(imageDistribution);
    }

    console.log(`📦 Total images for HTML generation: ${finalImageUrls.length}`);

    // 6. Připrav instrukce pro obrázky s informací o reálných vs AI-generated
    const aiGeneratedCount = finalImageUrls.length - clientImages.length;
    const imageInstructions = finalImageUrls.length > 0
      ? `\n\n🖼️ === FOTKY PRO WEB (POVINNÉ POUŽITÍ!) ===\n\n🎯 KRITICKÉ: Máš k dispozici ${finalImageUrls.length} FOTEK pro web!\n${clientImages.length > 0 ? `✨ ${clientImages.length} REÁLNÝCH FOTEK od klienta (NEJCENNĚJŠÍ - priorita #1!)\n` : ''}${aiGeneratedCount > 0 ? `🤖 ${aiGeneratedCount} AI-generated fotek (profesionální doplnění)\n` : ''}\n\n📸 DOSTUPNÉ FOTKY:\n${finalImageUrls.map((url, i) => `${i + 1}. ${url}${i < clientImages.length ? ' (REÁLNÁ fotka klienta!)' : ' (AI-generated)'}`).join('\n')}\n\n⭐ POVINNÉ UMÍSTĚNÍ FOTEK:\n\n🔥 POUŽIJ VŠECHNY FOTKY strategicky:\n1️⃣ HERO SECTION:\n   - První fotka jako hlavní hero background nebo velký vizuál\n   - ${clientImages.length > 0 ? 'Použij REÁLNOU fotku klienta pro hero!' : 'Použij AI-generated hero fotku'}\n   - Hero MUSÍ obsahovat minimálně 1 fotku\n\n2️⃣ FEATURES/SLUŽBY SECTION:\n   - Každá feature/služba MUSÍ mít fotku\n   - ${clientImages.length >= 3 ? 'Prioritizuj REÁLNÉ fotky klienta pro features!' : 'Použij dostupné fotky'}\n   - Grid layout s fotkami jako vizuální podpora\n\n3️⃣ GALERIE SECTION (pokud je 4+ fotek):\n   - Vytvoř dedicated galerie sekci\n   - Grid 2x2 nebo 3x3 podle počtu fotek\n   - Všechny zbývající fotky zde\n   - Hover efekty, lightbox optional\n\n4️⃣ ABOUT/O NÁS SECTION:\n   - Fotky týmu, prostor, produktů\n   - Split layout: text + fotka\n\n5️⃣ TESTIMONIALS/REFERENCE:\n   - Fotky projektů, zákazníků\n   - Carousel nebo grid\n\n6️⃣ CONTACT/FOOTER:\n   - Fotka pobočky, týmu, nebo produktu jako background\n\n📋 TECHNICKÁ PRAVIDLA:\n✅ POUŽIJ VŠECH ${finalImageUrls.length} FOTEK - žádná nesmí chybět!\n${clientImages.length > 0 ? `✅ ${clientImages.length} REÁLNÝCH FOTEK klienta = ABSOLUTNÍ PRIORITA!\n` : ''}✅ Zachovej PŘESNÉ URL adresy (copy-paste, bez změn!)\n✅ Každá fotka: <img src="EXACT_URL" alt="Popisný text česky" loading="lazy" style="width: 100%; height: auto; object-fit: cover;">\n✅ Responsive: object-fit: cover pro zachování poměru\n✅ Lazy loading: loading="lazy" na všech fotkách\n✅ Alt texty: popisné, relevantní, česky\n✅ Pokud je fotka vhodná jako background: background-image: url('EXACT_URL')\n\n🎨 STYLING FOTEK:\n✅ Border-radius: 12px-16px pro moderní look\n✅ Box-shadow: 0 8px 30px rgba(0,0,0,0.12) pro depth\n✅ Hover efekt: scale(1.05) + shadow increase\n✅ Overlay gradient (optional): linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.1))\n✅ Aspect ratio: 16:9 pro landscape, 4:3 pro portrait, 1:1 pro square grid\n\n⚠️ KRITICKÁ KONTROLA PŘED ODEVZDÁNÍM:\n🔍 Zkontroluj HTML - MUSÍ obsahovat všech ${finalImageUrls.length} URL adres!\n🔍 Každá fotka musí být viditelná a správně stylovaná\n🔍 Žádná placeholder image (unsplash, lorem picsum) - JEN poskytnuté fotky!\n🔍 Fotky jsou hlavní vizuální element - ne text!\n\n💎 ZLATÉ PRAVIDLO:\n${clientImages.length > 0 ? 'Reálné fotky klienta > AI-generated > Stock fotky > Ikony > Text\n' : 'Poskytnuté fotky > Stock fotky > Ikony > Text\n'}Použij VŠECHNY fotky co máš k dispozici!\n\n🚨 ABSOLUTNÍ ZÁKAZ:\n❌ NEPOUŽÍVEJ žádné placeholder obrázky (unsplash.com, picsum.photos, placeholder.com)\n❌ NEVYNECHÁVEJ žádnou poskytnutou fotku\n❌ NEMĚŇ URL adresy fotek\n\n✅ FINÁLNÍ CHECK: Počet <img> nebo background-image = ${finalImageUrls.length}\n${clientImages.length > 0 ? `   - ${clientImages.length} reálných fotek klienta (MUSÍ být použity!)\n` : ''}${aiGeneratedCount > 0 ? `   - ${aiGeneratedCount} AI-generated fotek (doplnění)\n` : ''}`
      : '';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webare'
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          {
            role: 'system',
            content: 'Jsi expert na tvorbu webových stránek. Vytvoř kompletní, funkční a VIZUÁLNĚ OHROMUJÍCÍ HTML stránku s inline CSS a JavaScript. Stránka musí být plně responzivní, profesionální a ready-to-use. Cíl: Klient musí být UNEŠEN kvalitou. Vrať pouze čistý HTML kód bez jakýchkoliv markdown bloků nebo vysvětlení.'
          },
          {
            role: 'user',
            content: `Na základě tohoto popisu vytvoř kompletní HTML stránku:\n\n${prompt}${imageInstructions}\n\n=== POŽADAVKY NA STRUKTURU ===\n✅ Kompletní HTML dokument s <!DOCTYPE html>\n✅ Meta tags (viewport, description, charset)\n✅ Moderní, čistý design s inline CSS v <style> tagu\n✅ Plně responzivní (mobile-first approach)\n✅ Semantic HTML5 (header, nav, main, section, footer)\n✅ Použij moderní fonty z Google Fonts (Inter, Poppins, nebo Montserrat)\n✅ Kvalitní UX/UI s důrazem na čitelnost a flow\n✅ Bez externích závislostí (vše inline)\n\n=== VIZUÁLNÍ EXCELENCE (KRITICKÉ!) ===\n🎨 COLOR SCHEME:\n- Profesionální barevná paleta (ne náhodné barvy!)\n- Primary color (hlavní brand barva)\n- Secondary color (doplňková)\n- Accent color (pro CTA a důležité prvky)\n- Neutral colors (gray scale pro text a backgrounds)\n- Použij CSS variables pro snadnou změnu barev\n- Gradients pro depth a premium feel\n\n✨ TYPOGRAFIE:\n- Font hierarchy: h1 (48-64px) → h2 (32-40px) → h3 (24-28px) → body (16-18px)\n- Line height: 1.6-1.8 pro čitelnost\n- Letter spacing: -0.02em pro headings\n- Font weight: 700 headings, 400-500 body\n- Proper text colors (high contrast)\n\n📐 SPACING SYSTEM:\n- Consistent 8px base unit\n- Section padding: 80px-120px (desktop), 40px-60px (mobile)\n- Element spacing: 16px, 24px, 32px, 48px\n- Container max-width: 1200px\n- Generous white space (breathing room!)\n\n🎭 MODERN UI PATTERNS:\n- Rounded corners: 12px-16px na cards, 8px na buttons\n- Box shadows: 0 4px 20px rgba(0,0,0,0.08) pro cards\n- Hover shadows: 0 8px 30px rgba(0,0,0,0.12)\n- Glassmorphism efekty (backdrop-filter: blur(10px))\n- Gradient backgrounds (subtle, ne křiklavé)\n- Cards s hover lift efektem\n\n=== ANIMACE & INTERAKTIVITA (POVINNÉ!) ===\n✨ ZÁKLADNÍ ANIMACE:\n1. Fade-in při načtení stránky (opacity 0 → 1)\n2. Sections fade-up při scrollu (IntersectionObserver)\n3. Smooth scroll behavior (scroll-behavior: smooth)\n4. Hero parallax efekt (optional, pokud je background image)\n\n🎯 HOVER EFEKTY (NA VŠEM!):\n- Buttons: scale(1.05) + shadow increase\n- Cards: translateY(-8px) + shadow increase\n- Links: color change + underline\n- Images: slight zoom (scale(1.05))\n- All transitions: 300ms ease\n\n⚡ MICRO-INTERACTIONS:\n- Button press animation\n- Form input focus states\n- Smooth color transitions\n- Loading states (pokud jsou formuláře)\n\n=== RESPONZIVITA (KRITICKÁ!) ===\n📱 MOBILE (< 768px):\n- Stack všechno vertikálně\n- Font sizes: 80% of desktop\n- Padding: 50% of desktop\n- Touch-friendly buttons (min 44px height)\n- Hamburger menu (pokud je nav)\n\n💻 TABLET (768px - 1024px):\n- 2 column layouts\n- Optimized spacing\n- Readable font sizes\n\n🖥️ DESKTOP (> 1024px):\n- 3-4 column layouts\n- Full spacing\n- Large hero sections\n- Sticky navigation\n\n=== PROFESSIONAL DETAILS ===\n💎 PREMIUM TOUCHES:\n- Subtle gradient overlays\n- Professional photography treatment (filters)\n- Consistent icon style\n- Proper visual hierarchy (size, color, spacing)\n- CTA buttons prominently placed\n- Social proof (testimonials, logos)\n- Trust signals (badges, certifications)\n\n🚀 PERFORMANCE:\n- Lazy loading: loading=\"lazy\" na všech obrázcích\n- Optimized CSS (no duplicates)\n- Minimal JavaScript (only what's needed)\n- Fast loading animations\n\n♿ ACCESSIBILITY:\n- Alt texty na všech obrázcích (popisné, česky)\n- Proper heading hierarchy (h1 → h2 → h3)\n- Focus states na interactive elements\n- Sufficient color contrast (WCAG AA)\n- Keyboard navigation support\n\n=== INSPIRACE (STYLE) ===\nVytvoř web ve stylu: Stripe.com, Linear.app, Vercel.com\n- Clean, minimal, professional\n- Generous white space\n- Bold typography\n- Subtle animations\n- Premium feel\n\n⚠️ KRITICKÉ POŽADAVKY:\n1. KAŽDÝ element musí mít hover efekt\n2. VŠECHNY obrázky musí být použité\n3. Smooth transitions NA VŠEM (300ms ease)\n4. Professional color scheme (ne random barvy!)\n5. Generous spacing (ne natlačené)\n6. Modern UI patterns (cards, gradients, shadows)\n\nVrať pouze HTML kód, nic jiného. Kód musí být PRODUCTION-READY a vizuálně OHROMUJÍCÍ.`
          }
        ],
        temperature: 0.7,
        max_tokens: 20000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `OpenRouter API error: ${response.status}` 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const responseData = await response.json();
    let htmlContent = responseData.choices?.[0]?.message?.content;

    if (!htmlContent) {
      console.error('No content in OpenRouter response');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Gemini nevrátil žádný obsah' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Očistit případné markdown bloky
    htmlContent = htmlContent.trim();
    if (htmlContent.startsWith('```html')) {
      htmlContent = htmlContent.replace(/^```html\n/, '').replace(/\n```$/, '');
    } else if (htmlContent.startsWith('```')) {
      htmlContent = htmlContent.replace(/^```\n/, '').replace(/\n```$/, '');
    }

    console.log('Web generated successfully, HTML length:', htmlContent.length);

    // Post-processing enhancements pro maximální WOW efekt
    htmlContent = enhanceHTML(htmlContent);

    // Uložit HTML do Supabase Storage
    const fileName = `${generation_id || crypto.randomUUID()}.html`;
    const filePath = `generated-webs/${fileName}`;
    
    const { error: storageError } = await supabase.storage
      .from('webare-storage')
      .upload(filePath, htmlContent, {
        contentType: 'text/html',
        upsert: true
      });

    if (storageError) {
      console.error('Storage error:', storageError);
    }

    // Získat public URL
    const { data: { publicUrl } } = supabase.storage
      .from('webare-storage')
      .getPublicUrl(filePath);

    // Uložit záznam do databáze
    if (generation_id && user_id) {
      const { error: dbError } = await supabase
        .from('webare_generated_webs')
        .insert({
          id: crypto.randomUUID(),
          generation_id: generation_id,
          user_id: user_id,
          html_content: htmlContent,
          storage_path: filePath,
          public_url: publicUrl,
          html_size: htmlContent.length,
          created_at: new Date().toISOString()
        });

      if (dbError) {
        console.error('Database error:', dbError);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        html: htmlContent,
        storage_path: filePath,
        public_url: publicUrl
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error: any) {
    console.error('Error in ai-agent-webare-generate:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Neznámá chyba' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});

// === HELPER FUNKCE PRO SMART IMAGE STRATEGY ===

interface RequiredImages {
  hero: number;
  features: number;
  about: number;
  gallery: number;
}

interface ImageDistribution {
  hero: string[];
  features: string[];
  about: string[];
  gallery: string[];
}

interface GeneratedImage {
  url: string;
  type: 'hero' | 'feature' | 'about' | 'gallery';
  aspect_ratio: string;
  prompt_used: string;
}

// Extrahuj URL obrázků z promptu (JSON nebo plain text)
function extractImageUrlsFromPrompt(prompt: string): string[] {
  const urls: string[] = [];
  
  try {
    // Pokus o parsování jako JSON
    const jsonMatch = prompt.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const data = JSON.parse(jsonMatch[0]);
      
      // Hledej různé možné klíče pro obrázky
      const possibleKeys = [
        'image_urls', 'images', 'photos', 'fotky', 'obrazky',
        'screenshots', 'snímky', 'urls', 'image_url', 'photo_urls'
      ];
      
      for (const key of possibleKeys) {
        if (data[key]) {
          if (Array.isArray(data[key])) {
            urls.push(...data[key].filter((url: any) => typeof url === 'string' && isValidUrl(url)));
          } else if (typeof data[key] === 'string' && isValidUrl(data[key])) {
            urls.push(data[key]);
          }
        }
      }
      
      // Rekurzivně hledej v nested objektech
      const findUrlsInObject = (obj: any) => {
        for (const value of Object.values(obj)) {
          if (typeof value === 'string' && isValidUrl(value)) {
            urls.push(value);
          } else if (typeof value === 'object' && value !== null) {
            findUrlsInObject(value);
          }
        }
      };
      
      if (urls.length === 0) {
        findUrlsInObject(data);
      }
    }
  } catch (e) {
    console.log('Not a JSON prompt, trying plain text URL extraction');
  }
  
  // Pokud JSON parsing selhal nebo nenašel URLs, zkus regex
  if (urls.length === 0) {
    const urlRegex = /https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(jpg|jpeg|png|gif|webp|svg)/gi;
    const matches = prompt.match(urlRegex);
    if (matches) {
      urls.push(...matches.filter(url => isValidUrl(url)));
    }
  }
  
  // Deduplikace
  return [...new Set(urls)];
}

// Validace URL
function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && 
           (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) !== null);
  } catch {
    return false;
  }
}

// Analyzuj business context z promptu
function analyzeBusinessContext(prompt: string): { industry: string; style: string } {
  const promptLower = prompt.toLowerCase();
  
  // Detekce industry
  const industries: Record<string, string[]> = {
    tech: ['software', 'tech', 'it', 'digital', 'app', 'saas', 'technolog'],
    restaurant: ['restaurant', 'food', 'café', 'bistro', 'catering', 'jídlo', 'restaurace'],
    legal: ['legal', 'law', 'attorney', 'právní', 'advokát', 'právo'],
    healthcare: ['health', 'medical', 'doctor', 'clinic', 'hospital', 'zdraví', 'lékař'],
    retail: ['shop', 'store', 'retail', 'obchod', 'e-shop', 'eshop'],
    finance: ['finance', 'bank', 'investment', 'financial', 'finanční', 'banka'],
    realestate: ['real estate', 'property', 'nemovitost', 'realit'],
    fitness: ['fitness', 'gym', 'sport', 'wellness', 'cvičení'],
    beauty: ['beauty', 'salon', 'spa', 'cosmetic', 'krásy', 'kosmetik'],
    automotive: ['auto', 'car', 'vehicle', 'automotive', 'vozidlo'],
    consulting: ['consulting', 'poradenství', 'konzultace', 'advisory']
  };
  
  let detectedIndustry = 'business';
  for (const [industry, keywords] of Object.entries(industries)) {
    if (keywords.some(keyword => promptLower.includes(keyword))) {
      detectedIndustry = industry;
      break;
    }
  }
  
  // Detekce style
  const styles: Record<string, string[]> = {
    modern: ['modern', 'contemporary', 'fresh', 'minimalist', 'moderní'],
    professional: ['professional', 'corporate', 'business', 'profesionální'],
    creative: ['creative', 'artistic', 'unique', 'bold', 'kreativní'],
    luxury: ['luxury', 'premium', 'elegant', 'high-end', 'luxusní']
  };
  
  let detectedStyle = 'professional';
  for (const [style, keywords] of Object.entries(styles)) {
    if (keywords.some(keyword => promptLower.includes(keyword))) {
      detectedStyle = style;
      break;
    }
  }
  
  return {
    industry: detectedIndustry,
    style: detectedStyle
  };
}

// Určí, kolik obrázků potřebujeme podle obsahu promptu
function determineRequiredImages(prompt: string): RequiredImages {
  const promptLower = prompt.toLowerCase();
  
  // Base requirements
  let required: RequiredImages = {
    hero: 1,
    features: 3,
    about: 1,
    gallery: 0
  };
  
  // Dynamická adjustace podle obsahu promptu
  if (promptLower.includes('služby') || promptLower.includes('services') || promptLower.includes('produkty')) {
    required.features = Math.max(required.features, 4);
  }
  
  if (promptLower.includes('tým') || promptLower.includes('team') || promptLower.includes('o nás') || promptLower.includes('about')) {
    required.about = 1;
  }
  
  if (promptLower.includes('reference') || promptLower.includes('projekty') || promptLower.includes('portfolio') || promptLower.includes('galerie')) {
    required.gallery = Math.max(required.gallery, 4);
  }
  
  return required;
}

// Inteligentně rozdělí reálné obrázky klienta podle priorit
function distributeImages(clientImages: string[], required: RequiredImages): ImageDistribution {
  const distribution: ImageDistribution = {
    hero: [],
    features: [],
    about: [],
    gallery: []
  };
  
  let availableImages = [...clientImages];
  
  // PRIORITA 1: Hero (nejdůležitější - první/nejlepší obrázek)
  if (required.hero > 0 && availableImages.length > 0) {
    distribution.hero.push(availableImages.shift()!);
  }
  
  // PRIORITA 2: Features (služby/produkty)
  for (let i = 0; i < required.features && availableImages.length > 0; i++) {
    distribution.features.push(availableImages.shift()!);
  }
  
  // PRIORITA 3: About (tým/firma)
  if (required.about > 0 && availableImages.length > 0) {
    distribution.about.push(availableImages.shift()!);
  }
  
  // PRIORITA 4: Gallery (zbývající obrázky)
  while (availableImages.length > 0 && distribution.gallery.length < required.gallery) {
    distribution.gallery.push(availableImages.shift()!);
  }
  
  // Označ chybějící obrázky
  while (distribution.hero.length < required.hero) {
    distribution.hero.push('NEED_AI');
  }
  while (distribution.features.length < required.features) {
    distribution.features.push('NEED_AI');
  }
  while (distribution.about.length < required.about) {
    distribution.about.push('NEED_AI');
  }
  while (distribution.gallery.length < required.gallery) {
    distribution.gallery.push('NEED_AI');
  }
  
  return distribution;
}

// Spočítá, kolik obrázků chybí
function countMissingImages(distribution: ImageDistribution): number {
  return Object.values(distribution)
    .flat()
    .filter(img => img === 'NEED_AI')
    .length;
}

// Vytvoří request pro generování pouze chybějících obrázků
function getMissingImageTypes(distribution: ImageDistribution): RequiredImages {
  return {
    hero: distribution.hero.filter(img => img === 'NEED_AI').length,
    features: distribution.features.filter(img => img === 'NEED_AI').length,
    about: distribution.about.filter(img => img === 'NEED_AI').length,
    gallery: distribution.gallery.filter(img => img === 'NEED_AI').length
  };
}

// Doplní vygenerované obrázky na chybějící místa
function fillMissingImages(distribution: ImageDistribution, generatedImages: GeneratedImage[]): void {
  const imagesByType = {
    hero: generatedImages.filter(img => img.type === 'hero'),
    feature: generatedImages.filter(img => img.type === 'feature'),
    about: generatedImages.filter(img => img.type === 'about'),
    gallery: generatedImages.filter(img => img.type === 'gallery')
  };
  
  // Replace 'NEED_AI' s vygenerovanými obrázky
  distribution.hero = distribution.hero.map(img => 
    img === 'NEED_AI' && imagesByType.hero.length > 0 
      ? imagesByType.hero.shift()!.url 
      : img
  );
  
  distribution.features = distribution.features.map(img => 
    img === 'NEED_AI' && imagesByType.feature.length > 0 
      ? imagesByType.feature.shift()!.url 
      : img
  );
  
  distribution.about = distribution.about.map(img => 
    img === 'NEED_AI' && imagesByType.about.length > 0 
      ? imagesByType.about.shift()!.url 
      : img
  );
  
  distribution.gallery = distribution.gallery.map(img => 
    img === 'NEED_AI' && imagesByType.gallery.length > 0 
      ? imagesByType.gallery.shift()!.url 
      : img
  );
}

// Flatten distribution do pole URL
function flattenImageDistribution(distribution: ImageDistribution): string[] {
  return [
    ...distribution.hero,
    ...distribution.features,
    ...distribution.about,
    ...distribution.gallery
  ].filter(url => url !== 'NEED_AI');
}
