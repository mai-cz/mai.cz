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

    console.log('Generating web with Gemini Flash 3.0, prompt length:', prompt.length, 'images:', image_urls?.length || 0);

    // Připrav instrukce pro obrázky
    const imageInstructions = image_urls && image_urls.length > 0 
      ? `\n\n🖼️ === REÁLNÉ FOTKY Z PŮVODNÍHO WEBU (POVINNÉ!) ===\n\n🎯 KRITICKÉ: Máš k dispozici ${image_urls.length} REÁLNÝCH FOTEK z původního webu klienta. Tyto fotky jsou NEJCENNĚJŠÍ část webu - MUSÍŠ je MAXIMÁLNĚ využít!\n\n📸 DOSTUPNÉ REÁLNÉ FOTKY:\n${image_urls.map((url, i) => `${i + 1}. ${url}`).join('\n')}\n\n⭐ ABSOLUTNÍ PRIORITA - POUŽITÍ REÁLNÝCH FOTEK:\n\n🔥 POVINNÉ UMÍSTĚNÍ (použij CO NEJVÍC fotek!):\n1️⃣ HERO SECTION:\n   - První fotka jako hlavní hero background nebo velký vizuál\n   - Pokud je více fotek, použij carousel/slideshow v hero\n   - Hero MUSÍ obsahovat minimálně 1 reálnou fotku\n\n2️⃣ FEATURES/SLUŽBY SECTION:\n   - Každá feature/služba MUSÍ mít reálnou fotku\n   - Pokud máš 3 služby a 5 fotek → použij 3 fotky pro služby\n   - Grid layout s fotkami jako vizuální podpora\n\n3️⃣ GALERIE SECTION (POVINNÁ pokud je 4+ fotek):\n   - Vytvoř dedicated galerie sekci\n   - Grid 2x2 nebo 3x3 podle počtu fotek\n   - Všechny zbývající fotky zde\n   - Hover efekty, lightbox optional\n\n4️⃣ ABOUT/O NÁS SECTION:\n   - Fotky týmu, prostor, produktů\n   - Split layout: text + fotka\n\n5️⃣ TESTIMONIALS/REFERENCE:\n   - Fotky projektů, zákazníků\n   - Carousel nebo grid\n\n6️⃣ CONTACT/FOOTER:\n   - Fotka pobočky, týmu, nebo produktu jako background\n\n📋 TECHNICKÁ PRAVIDLA:\n✅ POUŽIJ VŠECH ${image_urls.length} FOTEK - žádná nesmí chybět!\n✅ Zachovej PŘESNÉ URL adresy (copy-paste, bez změn!)\n✅ Každá fotka: <img src="EXACT_URL" alt="Popisný text česky" loading="lazy" style="width: 100%; height: auto; object-fit: cover;">\n✅ Responsive: object-fit: cover pro zachování poměru\n✅ Lazy loading: loading="lazy" na všech fotkách\n✅ Alt texty: popisné, relevantní, česky\n✅ Pokud je fotka vhodná jako background: background-image: url('EXACT_URL')\n\n🎨 STYLING REÁLNÝCH FOTEK:\n✅ Border-radius: 12px-16px pro moderní look\n✅ Box-shadow: 0 8px 30px rgba(0,0,0,0.12) pro depth\n✅ Hover efekt: scale(1.05) + shadow increase\n✅ Overlay gradient (optional): linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.1))\n✅ Aspect ratio: 16:9 pro landscape, 4:3 pro portrait, 1:1 pro square grid\n\n⚠️ KRITICKÁ KONTROLA PŘED ODEVZDÁNÍM:\n🔍 Zkontroluj HTML - MUSÍ obsahovat všech ${image_urls.length} URL adres!\n🔍 Každá fotka musí být viditelná a správně stylovaná\n🔍 Žádná placeholder image (unsplash, lorem picsum) - JEN reálné fotky!\n🔍 Fotky jsou hlavní vizuální element - ne text!\n\n💎 ZLATÉ PRAVIDLO:\nReálné fotky > Stock fotky > Ikony > Text\nČím více reálných fotek použiješ, tím lepší výsledek!\n\n🚨 ABSOLUTNÍ ZÁKAZ:\n❌ NEPOUŽÍVEJ žádné placeholder obrázky (unsplash.com, picsum.photos, placeholder.com)\n❌ NEPOUŽÍVEJ stock fotky pokud máš reálné\n❌ NEVYNECHÁVEJ žádnou reálnou fotku\n❌ NEMĚŇ URL adresy reálných fotek\n\n✅ FINÁLNÍ CHECK: Počet <img> nebo background-image s reálnými fotkami = ${image_urls.length}\n`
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
