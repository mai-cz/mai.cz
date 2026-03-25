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

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const textInput = body.text_input || '';
    const imageUrls = body.image_urls || [];
    const userId = body.user_id;

    if (!textInput.trim()) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Vstupní text je povinný' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (imageUrls.length > 10) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Maximum je 10 obrázků' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Starting E-commerce Lovable prompt generation...');
    const startTime = Date.now();

    const optimizedPrompt = await generateEcommercePrompt(textInput, imageUrls);
    
    const lovableLink = generateLovableLink(optimizedPrompt, imageUrls);

    const generationId = crypto.randomUUID();
    
    const { error: insertError } = await supabase
      .from('webare_generations')
      .insert({
        id: generationId,
        user_id: userId,
        text_input: textInput,
        optimized_prompt: optimizedPrompt,
        lovable_link: lovableLink,
        web_type: 'ecommerce',
        image_urls: imageUrls,
        image_count: imageUrls.length,
        metadata: {
          input_text_length: textInput.length,
          image_count: imageUrls.length,
          generation_time: Date.now() - startTime,
          web_type: 'ecommerce'
        }
      });

    if (insertError) {
      console.error('DB error:', insertError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při ukládání: ' + insertError.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('E-commerce generation saved:', generationId);

    return new Response(JSON.stringify({
      success: true,
      generation_id: generationId,
      optimized_prompt: optimizedPrompt,
      lovable_link: lovableLink,
      metadata: {
        input_text_length: textInput.length,
        image_count: imageUrls.length,
        generation_time: Date.now() - startTime
      }
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při generování'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function generateEcommercePrompt(textInput: string, imageUrls: string[]): Promise<string> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic prompt');
    return createBasicEcommercePrompt(textInput);
  }

  const systemPrompt = `Jsi expert na e-commerce, conversion optimization, UX psychology a prompt engineering pro Lovable.dev.

Tvým úkolem je vytvořit prompt pro E-COMMERCE web - maximalizovaný na PRODEJ, KONVERZI a DOPAMIN.

⚠️ DŮLEŽITÉ: Prompt MUSÍ být maximálně 45000 znaků (Lovable limit je 50000, potřebujeme rezervu). Pokud by byl delší, zkrať ho inteligentně - zachovej všechny klíčové sekce, ale zestručni detaily.

💰 E-COMMERCE PHILOSOPHY:
1. SALES FIRST - Každý pixel vede k nákupu
2. ZERO FRICTION - Cesta k checkout co nejkratší
3. DOPAMINE TRIGGERS - Instant gratification, urgency, social proof
4. MOBILE OPTIMIZED - 70%+ prodejů je z mobilu
5. TRUST = MONEY - Důvěra = konverze
6. SPEED = CONVERSIONS - Každá sekunda navíc = ztracené prodeje
7. NO BULLSHIT - Přímočaré, jasné, clean

🎯 CONVERSION-MAXIMIZED DESIGN PRINCIPLES:

A) HOMEPAGE - SELLING MACHINE
   - Hero: Hlavní produkt/USP + JASNÁ CTA
   - Urgency: "Sleva končí za X", "Zbývá X kusů"
   - Social proof: "15,234 spokojených zákazníků"
   - Best-sellers grid: Top produkty s quick add
   - Trust badges: Doprava zdarma, vrácení, bezpečnost

B) PRODUCT PAGES - CONVERSION KILLER
   - Large images: Gallery s zoom
   - Price HUGE: Sleva prominent
   - Add to cart: VELKÝ, sticky button
   - Urgency: Stock level, countdown
   - Reviews: Hvězdičky, fotky, verified
   - Cross-sell: "Často kupováno společně"

C) CART & CHECKOUT - NO FRICTION
   - Slide-in cart (ne nová stránka)
   - Progress: "Zbývá X Kč do dopravy zdarma"
   - Guest checkout (ne nutná registrace)
   - One-page checkout
   - Multiple payment: Karty, PayPal, Apple/Google Pay

D) MOBILE-FIRST
   - Thumb-friendly: CTA dole, velké
   - Sticky: Cart icon, add to cart button
   - Fast: <2s loading
   - One-tap: Apple Pay, Google Pay

E) PSYCHOLOGICAL TRIGGERS
   - Scarcity: "Zbývá 5 kusů"
   - Urgency: Countdown timery
   - Social proof: "127 lidí si koupilo dnes"
   - Progress: Free shipping threshold
   - Reciprocity: Dárek k objednávce

F) TRUST BUILDING
   - Reviews prominent (hvězdičky, fotky)
   - Trust badges (SSL, vrácení, záruka)
   - Payment icons (všechny metody)
   - Easy returns policy
   - Customer service (chat, telefon)

G) SPEED OPTIMIZATION
   - Lazy loading images
   - Optimized WebP images
   - Minimal JS
   - Fast API calls
   - <2s load time

H) CLEAN & MODERN UI
   - Minimalist: No clutter
   - White space: Breathing room
   - Clear hierarchy: Důležité je VELKÉ
   - Modern fonts: Clean sans-serif
   - Color psychology: Green CTA, red urgency
   - No bullshit: Přímočaré, jasné

🎯 KLÍČOVÉ PRINCIPY:
1. CONVERSION > EVERYTHING - Každý element vede k prodeji
2. SPEED = MONEY - Rychlost je priorita #1
3. MOBILE FIRST - Optimalizuj pro mobil především
4. TRUST = SALES - Bez důvěry není prodej
5. SIMPLE = BETTER - Méně je více, no friction
6. DOPAMINE HITS - Urgency, scarcity, social proof (eticky!)
7. NO BULLSHIT - Přímočaré, jasné, honest

📋 KOMPLETNÍ STRUKTURA PRO E-COMMERCE:

1. HOMEPAGE (Czech)
   - Hero: Benefit headline + CTA
   - USP bar: Doprava zdarma | Vrácení | Podpora
   - Best-sellers: 6-8 produktů
   - Social proof: Reviews, počet zákazníků
   - Categories: S obrázky
   - Newsletter: Sleva za email

2. PRODUCT LISTING (Czech)
   - Filters: Kategorie, cena, značka
   - Sort: Bestsellery, cena, novinka
   - Grid: Clean, price prominent, quick add

3. PRODUCT DETAIL (Czech)
   - Gallery: 3-5 fotek, zoom
   - Price: Large, sleva prominent
   - Add to cart: HUGE button, sticky
   - Urgency: Stock, countdown
   - Reviews: Hvězdičky, fotky
   - Cross-sell: Bundle deals

4. CART & CHECKOUT (Czech)
   - Slide-in cart
   - Free shipping progress
   - Guest checkout
   - One-page checkout
   - Multiple payments
   - Trust badges

5. CONVERSION FEATURES
   - Scarcity indicators
   - Urgency timers
   - Social proof
   - Exit-intent popup
   - Upsells & cross-sells
   - Wishlist

6. TRUST ELEMENTS
   - Reviews prominent
   - Trust badges
   - Payment icons
   - Easy returns
   - Customer service

7. MOBILE OPTIMIZATION
   - Thumb-friendly buttons
   - Sticky cart & CTA
   - Fast loading <2s
   - One-tap payment
   - Swipeable galleries

8. TECHNICAL
   - Performance: <2s load
   - SEO: Product schema
   - Analytics: Conversion tracking
   - Responsive: Mobile-first
   - Security: SSL, PCI

⚠️ KRITICKY DŮLEŽITÉ:
- Prompt v ANGLIČTINĚ, všechny texty na webu v ČEŠTINĚ
- CONVERSION je priorita #1
- RYCHLOST <2s je kritická
- MOBILE FIRST - 70%+ prodejů
- TRUST = SALES
- NO FRICTION - jednoduchá cesta k checkout
- DOPAMINE triggers (eticky!)
- CLEAN & SIMPLE - no bullshit
- A/B tested patterns`;

  const userPrompt = `📊 VSTUPNÍ DATA O E-SHOPU:

${textInput}

${imageUrls.length > 0 ? `\n📸 ${imageUrls.length} screenshotů k dispozici - analyzuj jejich product presentation, layout, colors\n` : ''}

📝 VÝSTUP: Vytvoř E-COMMERCE prompt pro Lovable.dev (v angličtině, max 45000 znaků) podle instrukcí výše - maximalizovaný na PRODEJ, KONVERZI a DOPAMIN. Vrať POUZE finální prompt pro Lovable, bez úvodu nebo vysvětlování.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webař E-commerce'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        max_tokens: 8000,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(60000)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      console.error('AI returned empty response');
      throw new Error('AI nevrátila odpověď');
    }

    console.log(`✅ E-commerce prompt generated: ${aiResponse.length} characters`);
    
    let cleanedPrompt = aiResponse.trim();
    
    if (cleanedPrompt.length > 50000) {
      console.warn(`⚠️ Prompt too long (${cleanedPrompt.length} chars), truncating to 50k chars`);
      cleanedPrompt = cleanedPrompt.substring(0, 49900);
      const lastNewline = cleanedPrompt.lastIndexOf('\n');
      if (lastNewline > 49000) {
        cleanedPrompt = cleanedPrompt.substring(0, lastNewline);
      }
      cleanedPrompt += '\n\n[Note: Content was optimized to fit within character limits while preserving key information]';
    }
    
    return cleanedPrompt;

  } catch (error) {
    console.error('AI prompt generation error:', error.message);
    console.log('⚠️ Falling back to basic prompt');
    return createBasicEcommercePrompt(textInput);
  }
}

function createBasicEcommercePrompt(textInput: string): string {
  const basicPrompt = `Create a high-converting e-commerce website optimized for sales and mobile shopping.

BUSINESS DATA:
${textInput}

E-COMMERCE REQUIREMENTS:

1. CONVERSION-FIRST DESIGN
   - Large, prominent "Add to Cart" buttons (min 44px, thumb-friendly)
   - Clear pricing with discounts highlighted (original price crossed out)
   - Urgency indicators (stock levels, countdown timers)
   - Social proof (reviews, ratings, customer count)
   - Trust badges (free shipping, easy returns, secure payment)

2. PRODUCT PRESENTATION
   - High-quality product images with zoom functionality
   - Clear product titles and benefit-focused descriptions
   - Prominent pricing (show savings percentage)
   - Customer reviews with star ratings and photos
   - Quick view functionality for fast browsing
   - Product filtering and sorting options

3. SHOPPING EXPERIENCE
   - Slide-in shopping cart (no page reload)
   - Free shipping threshold progress bar
   - Guest checkout option (no forced registration)
   - Multiple payment methods (cards, PayPal, Apple Pay, Google Pay)
   - One-page checkout for speed
   - Abandoned cart recovery strategy

4. MOBILE OPTIMIZATION (CRITICAL - 70%+ of sales)
   - Thumb-friendly buttons at bottom of screen
   - Sticky "Add to Cart" button on product pages
   - Sticky cart icon in header with item count
   - Swipeable product image galleries
   - Fast loading (<2 seconds)
   - One-tap payment options (Apple Pay, Google Pay)
   - Simple hamburger navigation

5. TRUST ELEMENTS
   - Customer reviews with verified purchase badges
   - Trust badges (SSL, 30-day returns, warranty)
   - Payment method icons (all options visible)
   - Clear shipping information
   - Easy, no-questions-asked return policy
   - Live customer service (chat, phone, email)
   - About us section (who we are, why trust us)

6. CONVERSION TRIGGERS (ethical!)
   - Scarcity: "Only X left in stock"
   - Urgency: "Sale ends in X hours" (countdown timer)
   - Social proof: "Y people bought today"
   - Free shipping: "Add X more for free shipping"
   - Exit-intent: Discount popup
   - Cross-sells: "Customers also bought"
   - Upsells: "Upgrade for +X"

7. CZECH CONTENT
   - All website copy in CZECH language
   - Czech formats (prices in Kč, phone, address)
   - Local payment methods
   - Czech customer service

8. TECHNICAL EXCELLENCE
   - Fast loading (<2 seconds - critical for conversions)
   - Mobile-first responsive design
   - SEO optimized (product schema markup)
   - Secure checkout (SSL, PCI compliance)
   - Conversion analytics tracking
   - Accessibility standards (WCAG AA)
   - Lazy loading images for performance

9. DESIGN SYSTEM
   - Clean, modern, minimalist UI
   - Color psychology: Green for CTA buttons, red for urgency
   - Clear visual hierarchy (important = large)
   - Generous white space (no clutter)
   - Consistent 8px grid spacing
   - Modern sans-serif fonts (Inter, Poppins)
   - Simple, recognizable icons

Create a clean, modern e-commerce website that maximizes conversions through psychology-driven design, trust building, speed optimization, and a friction-free shopping experience. Every element should have a clear conversion purpose.`;

  if (basicPrompt.length > 50000) {
    return basicPrompt.substring(0, 49900);
  }
  
  return basicPrompt;
}

function generateLovableLink(prompt: string, imageUrls: string[]): string {
  const baseUrl = 'https://lovable.dev/dashboard';
  
  const params = new URLSearchParams();
  params.set('autoSubmit', 'true');
  params.set('prompt', prompt);
  
  imageUrls.forEach((url) => {
    params.append('images', url);
  });
  
  const fullUrl = `${baseUrl}?${params.toString()}`;
  
  console.log(`✅ Generated Lovable link: ${fullUrl.length} characters`);
  
  return fullUrl;
}
