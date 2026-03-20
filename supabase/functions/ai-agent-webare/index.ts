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

    console.log('Starting Lovable prompt generation...');
    const startTime = Date.now();

    const optimizedPrompt = await generateLovablePrompt(textInput, imageUrls);
    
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
        image_urls: imageUrls,
        image_count: imageUrls.length,
        metadata: {
          input_text_length: textInput.length,
          image_count: imageUrls.length,
          generation_time: Date.now() - startTime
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

async function generateLovablePrompt(textInput: string, imageUrls: string[]): Promise<string> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using basic prompt');
    return createBasicPrompt(textInput);
  }

  const systemPrompt = `Jsi expert na tvorbu webových stránek, český copywriting a prompt engineering pro Lovable.dev.

Tvým úkolem je vzít vstupní data o firmě a vytvořit MAXIMÁLNĚ PERSONALIZOVANÝ, PRODEJNÍ prompt pro Lovable.dev, který vytvoří web šitý na míru této konkrétní firmě a českému trhu.

🎯 KLÍČOVÉ PRINCIPY PRO ČESKÝ TRH:
1. PERSONALIZACE - Web musí být 100% o TÉTO konkrétní firmě, ne generický
2. USP & IDENTITA - Maximálně zdůrazni jejich jedinečnost, konkurenční výhody a brand identity
3. HODNOTY - Zakomponuj jejich core hodnoty do každé sekce
4. ČESKÝ TRH - Optimalizuj pro české zákazníky, jejich mentalitu, očekávání a lokaci
5. PRODEJNOST - Každá sekce musí vést k akci, budovat důvěru a hodnotu
6. KONKRÉTNOST - Použij jejich SKUTEČNÁ data, texty, čísla, reference

📋 STRUKTURA PROMPTU (v angličtině pro Lovable):
1. BUSINESS CONTEXT
   - Přesný typ firmy a její mise
   - Cílová skupina (detailně - kdo jsou, co potřebují, jejich pain points)
   - Lokace a region působení (důležité pro lokální SEO)

2. BRAND IDENTITY & VALUES
   - Core hodnoty firmy (integrovány do celého webu)
   - Tone of voice (přátelský/profesionální/moderní - podle firmy)
   - Brand personality a emoce, které chce vyvolat
   - Barvy, fonty, vizuální styl (pokud jsou známé)

3. USP & KONKURENČNÍ VÝHODY
   - Jasně definované USP v každé relevantní sekci
   - Proč si vybrat právě je (konkrétní důvody)
   - Sociální důkazy (reference, čísla, certifikace)

4. KOMPLETNÍ OBSAH V ČEŠTINĚ
   - Hero: Úderný headline + subheadline + primární CTA (vše v češtině)
   - About: Příběh firmy, hodnoty, mise (autentické, ne generické)
   - Services/Products: Detailní popis s benefity pro zákazníka
   - Process: Jak to funguje (pokud relevantní)
   - Social Proof: Reference, čísla, certifikace
   - FAQ: Časté otázky specifické pro tuto firmu
   - Contact: Všechny kontakty, otevírací doba, mapa

5. PRODEJNÍ STRATEGIE
   - Primární CTA: Jasná, akční, vedoucí k hlavnímu cíli
   - Sekundární CTA: Alternativní akce pro váhající
   - Urgence a hodnota v každé sekci
   - Trust building: Certifikace, záruky, reference

6. TECHNICKÉ POŽADAVKY
   - Responsive (mobile-first)
   - SEO optimalizace (meta, headings, keywords pro český trh)
   - Fast loading
   - Accessibility
   - Contact forms s validací

🎨 DESIGN GUIDELINES:
- Moderní, čistý, profesionální
- Barvy a fonty podle brand identity (pokud známé)
- Dostatek white space
- Vizuální hierarchie
- Emotivní fotky/ilustrace (pokud jsou k dispozici)

⚠️ KRITICKY DŮLEŽITÉ:
- Prompt MUSÍ být v ANGLIČTINĚ (Lovable requirement)
- Všechny TEXTY na webu MUSÍ být v ČEŠTINĚ
- Maximální personalizace - ne generický web, ale web pro TUTO firmu
- Zaměř se na HODNOTU pro jejich zákazníky
- Zdůrazni USP a konkurenční výhody
- Integrovuj jejich hodnoty a identitu
- Optimalizuj pro český trh a lokaci`;

  const userPrompt = `📊 VSTUPNÍ DATA O FIRMĚ:

${textInput}

${imageUrls.length > 0 ? `\n📸 K dispozici: ${imageUrls.length} screenshotů původního webu (použij jako referenci pro design a layout)\n` : ''}

🎯 TVŮJ ÚKOL:
Vytvoř MAXIMÁLNĚ PERSONALIZOVANÝ prompt pro Lovable.dev, který vytvoří web šitý přímo na míru TÉTO firmě a českému trhu.

⚡ POVINNÉ POŽADAVKY:

1. ANALÝZA & EXTRAKCE
   - Identifikuj USP (co je dělá jedinečné)
   - Najdi jejich core hodnoty
   - Pochop jejich cílovou skupinu
   - Zjisti jejich lokaci/region

2. PERSONALIZACE
   - Každá sekce musí odrážet JEJICH identitu
   - Použij JEJICH konkrétní data (čísla, reference, služby)
   - Zakomponuj JEJICH hodnoty do copywritingu
   - Ne generický web - web pro TUTO konkrétní firmu

3. ČESKÝ TRH
   - Všechny texty v ČEŠTINĚ (headlines, CTA, descriptions)
   - Optimalizuj pro české zákazníky (mentalita, očekávání)
   - Lokální SEO (město, region)
   - České formáty (telefon, adresa, otevírací doba)

4. PRODEJNOST & HODNOTA
   - Každá sekce musí budovat důvěru
   - Jasné benefity pro zákazníka (ne jen features)
   - Silné CTA vedoucí k akci
   - Sociální důkazy (reference, čísla, certifikace)

5. STRUKTURA (s konkrétními texty v češtině)
   - Hero: Úderný headline + value proposition + CTA
   - About: Autentický příběh, hodnoty, mise
   - Services/Products: Detailní s benefity
   - USP sekce: Proč právě oni
   - Social Proof: Reference, čísla, důvěra
   - FAQ: Specifické pro tuto firmu
   - Contact: Kompletní kontakty + mapa

📝 VÝSTUP:
Vrať POUZE prompt v ANGLIČTINĚ pro Lovable (bez úvodu), který obsahuje:
- Business context a cílovou skupinu
- Brand identity a hodnoty
- Kompletní strukturu sekcí s KONKRÉTNÍMI texty v ČEŠTINĚ
- Design guidelines
- Technické požadavky

Maximalizuj personalizaci, USP, hodnoty a prodejnost pro český trh!`;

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
    return createBasicPrompt(textInput);
  }
}

function createBasicPrompt(textInput: string): string {
  return `Create a highly personalized, conversion-optimized website for the Czech market based on this business information:

${textInput}

CRITICAL REQUIREMENTS:

1. PERSONALIZATION & BRAND IDENTITY
   - Extract and emphasize their unique selling points (USP)
   - Integrate their core values throughout the site
   - Reflect their brand personality in design and copy
   - Make it specific to THIS business, not generic

2. CZECH MARKET OPTIMIZATION
   - All website copy must be in CZECH language
   - Optimize for Czech customers (local expectations, mentality)
   - Include local SEO (city, region mentions)
   - Czech formats (phone, address, business hours)

3. CONTENT STRUCTURE (with Czech copy)
   - Hero: Compelling headline + value proposition + strong CTA (in Czech)
   - About: Authentic story, values, mission (in Czech)
   - Services/Products: Detailed with customer benefits (in Czech)
   - USP Section: Why choose them specifically
   - Social Proof: Testimonials, numbers, certifications
   - FAQ: Business-specific questions (in Czech)
   - Contact: Complete contact info + map

4. CONVERSION & VALUE
   - Every section must build trust and drive action
   - Clear benefits for customers (not just features)
   - Strong, action-oriented CTAs
   - Social proof elements throughout

5. DESIGN & TECHNICAL
   - Modern, clean, professional design
   - Mobile-first responsive
   - Fast loading, SEO optimized
   - Accessibility standards
   - Contact forms with validation

Focus on maximizing personalization, highlighting USP, integrating values, and creating value for their Czech customers.`;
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
