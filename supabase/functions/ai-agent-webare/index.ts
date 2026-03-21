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
    const webType = body.web_type || 'business_identity';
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

    console.log('Starting Lovable prompt generation...');
    const startTime = Date.now();

    const optimizedPrompt = await generateLovablePrompt(textInput, imageUrls, webType);
    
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
        web_type: webType,
        image_urls: imageUrls,
        image_count: imageUrls.length,
        metadata: {
          input_text_length: textInput.length,
          image_count: imageUrls.length,
          generation_time: Date.now() - startTime,
          web_type: webType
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

    console.log('Generation saved:', generationId);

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

async function generateLovablePrompt(textInput: string, imageUrls: string[], webType: string): Promise<string> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic prompt');
    return createBasicPrompt(textInput);
  }

  const webTypeDescriptions = {
    business_identity: {
      focus: 'BUSINESS IDENTITY & PERSONALIZACE',
      description: 'Maximální personalizace podle brand identity, hodnot, USP a competitive advantages. Design 100% reflektuje jejich DNA.'
    },
    design_focused: {
      focus: 'VIZUÁLNÍ DOJEM & KREATIVITA',
      description: 'Vizuálně působivý, kreativní design. Portfolio-style prezentace s důrazem na estetiku a wow efekt.'
    },
    conversion_focused: {
      focus: 'KONVERZE & PRODEJ',
      description: 'Optimalizovaný pro lead generation a prodej. Každý element vede k akci, A/B tested patterns.'
    },
    portfolio: {
      focus: 'PORTFOLIO & PROJEKTY',
      description: 'Prezentace prací, projektů a case studies. Visual storytelling, before/after, výsledky.'
    },
    ecommerce: {
      focus: 'E-COMMERCE & PRODUKTY',
      description: 'Online obchod s produkty, košíkem, checkout. Conversion-optimized product pages.'
    }
  };

  const selectedType = webTypeDescriptions[webType as keyof typeof webTypeDescriptions] || webTypeDescriptions.business_identity;

  const systemPrompt = `Jsi expert na tvorbu webových stránek, český copywriting, brand design a prompt engineering pro Lovable.dev.

Tvým úkolem je vytvořit MAXIMÁLNĚ PERSONALIZOVANÝ prompt pro typ webu: "${selectedType.focus}"

${selectedType.description}

🎯 DESIGN PHILOSOPHY:
Web musí být:
1. ČISTÝ & MODERNÍ - Best-in-class UI/UX, fresh design
2. PERSONALIZOVANÝ - Design reflektuje jejich brand identity, industry a hodnoty
3. DŮVĚRYHODNÝ - Profesionální, autentický, buduje trust
4. STRATEGICKÝ - Subtilně komunikuje jejich konkurenční výhody

🎨 DESIGN PERSONALIZACE PODLE FIRMY:

A) VISUAL IDENTITY (podle jejich brand)
   - Barvy: Extrahuj jejich brand colors nebo navrhni paletu podle industry a hodnot
   - Typography: Fonty odpovídající jejich personality (tech=modern sans, legal=serif, creative=unique)
   - Layout: Struktura podle industry (e-shop=product focus, služby=trust focus, tech=feature focus)
   - Imagery style: Podle jejich tónu (corporate=professional photos, startup=illustrations, luxury=high-end)

B) INDUSTRY-SPECIFIC DESIGN
   - Tech/SaaS: Clean, minimalist, feature-driven, trust badges
   - Legal/Finance: Conservative, trustworthy, professional, certifications prominent
   - Creative/Agency: Bold, unique, portfolio-first, personality-driven
   - E-commerce: Product-focused, conversion-optimized, social proof
   - Services: Trust-building, process visualization, testimonials prominent
   - Healthcare: Clean, calming, professional, certifications
   - Real Estate: Visual-heavy, location maps, property showcase

C) VALUES & PERSONALITY IN DESIGN
   - Inovativní firma → Modern, cutting-edge design elements
   - Tradiční firma → Classic, timeless, established feel
   - Eco-friendly → Natural colors, organic shapes, sustainability messaging
   - Luxusní → Premium feel, elegant spacing, high-end imagery
   - Přátelská → Warm colors, rounded corners, approachable
   - Profesionální → Sharp, clean, structured, authoritative

D) COMPETITIVE ADVANTAGES (subtilně v designu)
   - Rychlost → Emphasize speed in copy, use dynamic elements
   - Kvalita → Premium design feel, attention to detail
   - Cena → Value messaging, clear pricing, comparison
   - Zkušenosti → Timeline, numbers, years in business prominent
   - Inovace → Modern tech feel, cutting-edge design
   - Lokální → Map prominent, local references, community feel

🎯 KLÍČOVÉ PRINCIPY:
1. PERSONALIZACE - 100% o TÉTO firmě, design odráží jejich DNA
2. INDUSTRY FIT - Design odpovídá jejich oboru a očekáváním zákazníků
3. VALUES INTEGRATION - Hodnoty viditelné v designu i copy
4. COMPETITIVE EDGE - "Dark truth" výhody komunikovány důvěryhodně, ne agresivně
5. ČESKÝ TRH - Optimalizace pro české zákazníky
6. TRUST & CONVERSION - Každý element buduje důvěru a vede k akci

📋 KOMPLETNÍ PROMPT STRUKTURA:

1. BUSINESS & INDUSTRY CONTEXT
   - Typ firmy, industry, mise
   - Cílová skupina + pain points
   - Lokace a působnost

2. BRAND IDENTITY & DESIGN SYSTEM
   - Core hodnoty (jak se projeví v designu)
   - Brand personality (jak ovlivní UI/UX)
   - Color palette (podle brand nebo industry)
   - Typography (podle personality)
   - Visual style (photos/illustrations/graphics)
   - Spacing & layout philosophy

3. COMPETITIVE POSITIONING
   - USP (jak je vizuálně zdůraznit)
   - Konkurenční výhody (jak je prezentovat důvěryhodně)
   - "Dark truth" advantages (co konkurence nedělá/nemá - komunikuj subtilně)
   - Differentiation strategy

4. CONTENT SECTIONS (všechny texty v ČEŠTINĚ)
   - Hero: Headline + value prop + CTA (reflektuje jejich USP)
   - About: Autentický příběh + hodnoty + důvěryhodnost
   - Services/Products: Detailní s benefity (ne jen features)
   - Why Us: USP + competitive advantages (důvěryhodně)
   - Process: Jak to funguje (pokud relevantní)
   - Social Proof: Reference, čísla, certifikace (prominent!)
   - FAQ: Specifické pro firmu a industry
   - Contact: Kompletní + mapa

5. UI/UX STRATEGY
   - Navigation: Intuitivní, podle user journey
   - CTA placement: Strategické umístění podle conversion funnel
   - Trust elements: Kde a jak zobrazit (certifikace, čísla, loga)
   - Mobile-first: Prioritizace pro mobil
   - Accessibility: WCAG standards

6. TECHNICAL EXCELLENCE
   - Performance: Fast loading, optimized
   - SEO: Czech market keywords, local SEO
   - Forms: Validation, user-friendly
   - Responsive: All devices

⚠️ KRITICKY DŮLEŽITÉ:
- Prompt v ANGLIČTINĚ, všechny texty na webu v ČEŠTINĚ
- Design MUŠ reflektovat jejich industry a brand identity
- Competitive advantages komunikuj DŮVĚRYHODNĚ (ne agresivně)
- Maximální personalizace - žádné generic templates
- Fresh, modern, clean - ale vždy podle jejich brand personality
- Každý design element má strategický důvod`;

  const webTypeInstructions = {
    business_identity: `
🎯 SPECIFICKÉ POŽADAVKY PRO BUSINESS IDENTITY WEB:
- Maximální personalizace podle brand identity
- USP a competitive advantages prominent v celém webu
- Core hodnoty integrovány do každé sekce
- "Dark truth" výhody komunikovány důvěryhodně
- Trust building na každém kroku
- Autentický příběh firmy, ne generic template`,
    
    design_focused: `
🎯 SPECIFICKÉ POŽADAVKY PRO DESIGN-FOCUSED WEB:
- Vizuálně WOW efekt, kreativní layout
- Portfolio-style prezentace
- Důraz na estetiku a vizuální storytelling
- Unique design elements
- Animace a interaktivity
- Showcase práce/projektů`,
    
    conversion_focused: `
🎯 SPECIFICKÉ POŽADAVKY PRO CONVERSION-FOCUSED WEB:
- Každý element optimalizován pro konverzi
- Jasné CTA na každé sekci
- A/B tested patterns a best practices
- Urgence a scarcity (důvěryhodně)
- Lead capture forms prominent
- Social proof strategicky umístěný`,
    
    portfolio: `
🎯 SPECIFICKÉ POŽADAVKY PRO PORTFOLIO WEB:
- Showcase projektů a case studies
- Before/After prezentace
- Visual storytelling
- Client testimonials
- Results & metrics
- Project filtering/categories`,
    
    ecommerce: `
🎯 SPECIFICKÉ POŽADAVKY PRO E-COMMERCE WEB:
- Product catalog s filtrováním
- Product detail pages
- Shopping cart & checkout
- Product reviews & ratings
- Shipping & payment info
- Trust badges & security`
  };

  const typeInstructions = webTypeInstructions[webType as keyof typeof webTypeInstructions] || webTypeInstructions.business_identity;

  const userPrompt = `📊 VSTUPNÍ DATA O FIRMĚ:

${textInput}

${imageUrls.length > 0 ? `\n📸 K dispozici: ${imageUrls.length} screenshotů původního webu (analyzuj design, barvy, layout jako referenci)\n` : ''}

🎯 TYP WEBU: ${selectedType.focus}
${typeInstructions}

🎯 TVŮJ ÚKOL:
Vytvoř MAXIMÁLNĚ PERSONALIZOVANÝ prompt pro Lovable.dev s designem šitým PŘESNĚ na míru identity, hodnot a industry této firmy.

⚡ KROK 1: DEEP ANALYSIS
Analyzuj a extrahuj:
- Brand identity: Jaká je jejich osobnost? (inovativní/tradiční/přátelská/profesionální/luxusní)
- Core hodnoty: Co je pro ně důležité? (kvalita/rychlost/inovace/tradice/zákazník)
- Industry specifika: Jaká jsou očekávání v jejich oboru?
- Target audience: Kdo jsou jejich zákazníci a co hledají?
- USP: Co je dělá SKUTEČNĚ jedinečné?
- Competitive advantages: Co mají, co konkurence nemá? (i "dark truth" - co konkurence dělá špatně)
- Lokace: Kde působí? (důležité pro design a messaging)

⚡ KROK 2: DESIGN SYSTEM PODLE IDENTITY

A) VISUAL IDENTITY (100% podle jejich brand)
   - Color palette: Podle jejich brand colors NEBO navrhni podle industry + values
     * Tech/SaaS: Blue/purple gradients, modern
     * Legal/Finance: Navy/gray, trustworthy
     * Creative: Bold colors, unique
     * Healthcare: Calming blues/greens
     * Luxury: Black/gold, elegant
     - Jejich konkrétní barvy (pokud známé): POUŽIJ JE!
   
   - Typography: Podle personality
     * Modern/Tech: Clean sans-serif (Inter, Poppins)
     * Traditional: Serif fonts (Playfair, Merriweather)
     * Creative: Unique, expressive fonts
     * Professional: Classic sans (Helvetica, Arial)
   
   - Layout & Spacing: Podle industry
     * Tech: Generous white space, clean sections
     * E-commerce: Dense, product-focused
     * Services: Trust-focused, testimonial-heavy
     * Creative: Asymmetric, unique layouts

B) INDUSTRY-SPECIFIC UI/UX
   - Struktura podle očekávání v oboru
   - Trust elements podle industry (certifikace, čísla, reference)
   - CTA podle conversion patterns v oboru

C) VALUES IN DESIGN
   - Každá hodnota se musí projevit v designu:
     * Kvalita → Premium feel, attention to detail
     * Rychlost → Dynamic elements, urgency indicators
     * Inovace → Modern, cutting-edge design
     * Tradice → Classic, timeless elements
     * Zákazník → User-friendly, accessible

D) COMPETITIVE ADVANTAGES (subtilně, důvěryhodně)
   - Jejich výhody zvýrazni designem (ne agresivně)
   - "Dark truth" (co konkurence dělá špatně) → komunikuj jako JEJICH silné stránky
   - Příklad: Konkurence je pomalá → "Dodání do 24h" (prominent, důvěryhodně)
   - Příklad: Konkurence má špatný servis → "Osobní péče 24/7" (s důkazy)
   - Vždy s důkazy (čísla, reference, certifikace)

⚡ KROK 3: KOMPLETNÍ PROMPT (v angličtině)

Vytvoř strukturovaný prompt obsahující:

1. BUSINESS & BRAND CONTEXT
   - Industry a typ firmy
   - Brand personality a hodnoty
   - Target audience + pain points
   - Lokace a působnost

2. DESIGN SYSTEM SPECIFICATION
   - Přesná color palette (hex codes pokud známé)
   - Typography (konkrétní fonty)
   - Layout philosophy (spacing, sections, hierarchy)
   - Visual style (photography/illustrations/graphics)
   - UI components style (buttons, cards, forms)
   - Animations & interactions (subtle, podle brand)

3. CONTENT STRUCTURE (texty v ČEŠTINĚ)
   - Hero: Úderný headline (reflektuje USP) + subheadline + CTA
   - About: Autentický příběh + hodnoty + mise (ne generic)
   - Services/Products: Detailní s benefity (podle jejich dat)
   - Why Us: USP + competitive advantages (důvěryhodně s důkazy)
   - Process: Jak to funguje (pokud relevantní)
   - Social Proof: Reference, čísla, certifikace (prominent!)
   - FAQ: Specifické pro firmu a industry
   - Contact: Kompletní + mapa + otevírací doba

4. STRATEGIC ELEMENTS
   - Trust indicators: Kde a jak (loga, čísla, certifikace)
   - CTA strategy: Primární + sekundární (podle funnel)
   - Social proof placement: Strategicky v celém webu
   - Competitive messaging: Jejich výhody vs. konkurence (subtilně)

5. TECHNICAL REQUIREMENTS
   - Responsive (mobile-first)
   - SEO (Czech keywords, local)
   - Performance (fast loading)
   - Accessibility (WCAG)
   - Forms (validation, UX)

⚠️ KRITICKY DŮLEŽITÉ:
- Prompt v ANGLIČTINĚ, všechny texty na webu v ČEŠTINĚ
- Design MUSÍ reflektovat jejich brand identity a industry
- Competitive advantages komunikuj DŮVĚRYHODNĚ (s důkazy, ne prázdné sliby)
- Fresh, modern, clean - ale PODLE jejich brand personality
- Každý design element má strategický důvod
- Maximum personalizace - žádný generic template

📝 VÝSTUP: Vrať POUZE prompt pro Lovable (bez úvodu), který vytvoří web s designem a obsahem maximálně personalizovaným pro TUTO konkrétní firmu.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webař'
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

    console.log(`✅ AI prompt generated: ${aiResponse.length} characters`);
    
    const cleanedPrompt = aiResponse.trim();
    
    if (cleanedPrompt.length > 50000) {
      console.warn('⚠️ Prompt too long, truncating to 50k chars');
      return cleanedPrompt.substring(0, 50000);
    }
    
    return cleanedPrompt;

  } catch (error) {
    console.error('AI prompt generation error:', error.message);
    console.log('⚠️ Falling back to basic prompt');
    return createBasicPrompt(textInput, webType);
  }
}

function createBasicPrompt(textInput: string, webType: string = 'business_identity'): string {
  return `Create a highly personalized website with design tailored to this specific business's brand identity, values, and industry.

BUSINESS DATA:
${textInput}

DESIGN PERSONALIZATION REQUIREMENTS:

1. BRAND-SPECIFIC DESIGN SYSTEM
   - Analyze their brand personality and create matching design
   - Extract or suggest color palette based on their identity/industry
   - Typography that reflects their personality
   - Layout and spacing according to their industry standards
   - Visual style matching their tone (professional/creative/modern/traditional)

2. INDUSTRY-APPROPRIATE UI/UX
   - Design patterns expected in their industry
   - Trust elements placement according to industry norms
   - Content structure optimized for their business type
   - Competitive positioning reflected in design

3. VALUES & IDENTITY INTEGRATION
   - Core values visible in design choices
   - Brand personality in UI elements (colors, shapes, spacing)
   - Authentic storytelling, not generic templates
   - Design elements supporting their competitive advantages

4. CZECH MARKET OPTIMIZATION
   - All website copy in CZECH language
   - Design optimized for Czech customer expectations
   - Local SEO (city, region)
   - Czech formats (phone, address, hours)

5. CONTENT WITH CZECH COPY
   - Hero: Compelling headline + value prop + CTA (Czech)
   - About: Authentic story + values (Czech)
   - Services/Products: Benefits-focused (Czech)
   - Why Us: USP + competitive advantages (credible, with proof)
   - Social Proof: Testimonials, numbers, certifications
   - FAQ: Business-specific (Czech)
   - Contact: Complete info + map

6. STRATEGIC TRUST BUILDING
   - Competitive advantages communicated credibly (not aggressively)
   - Social proof prominent throughout
   - Trust indicators strategically placed
   - Professional, trustworthy feel

7. TECHNICAL EXCELLENCE
   - Modern, clean, fresh UI/UX
   - Mobile-first responsive
   - Fast loading, SEO optimized
   - Accessibility standards
   - Conversion-optimized

Create a website that looks and feels like it was custom-designed specifically for THIS business, reflecting their unique identity, values, and competitive positioning.`;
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
