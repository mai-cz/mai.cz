import "jsr:@supabase/functions-js/edge-runtime.d.ts";

interface ProductData {
  title: string;
  description: string;
  price?: number;
  category: string;
  condition: 'new' | 'used' | 'refurbished' | 'for_parts';
  brand?: string;
  specifications?: Record<string, string>;
  features?: string[];
}

interface ImageAnalysis {
  productName: string;
  category: string;
  condition: string;
  features: string[];
  color?: string;
  brand?: string;
  material?: string;
  size?: string;
  estimatedValue?: {
    min: number;
    max: number;
  };
}

interface GenerationConfig {
  language: 'cs' | 'sk' | 'en';
  tone: 'professional' | 'casual' | 'enthusiastic' | 'persuasive';
  seoOptimization: boolean;
  includeContact: boolean;
}

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { productData, imageAnalysis, config }: {
      productData: ProductData;
      imageAnalysis: ImageAnalysis;
      config: GenerationConfig;
    } = await req.json();

    if (!productData?.title) {
      return new Response(
        JSON.stringify({ error: 'Název produktu je povinný' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
        }
      );
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API klíč není nakonfigurován');
    }

    // Připrava dat pro AI prompt
    const productTitle = productData.title || imageAnalysis.productName;
    const productPrice = productData.price || imageAnalysis.estimatedValue?.min || 0;
    const productCondition = productData.condition || imageAnalysis.condition;
    const productCategory = productData.category || imageAnalysis.category;
    const productBrand = productData.brand || imageAnalysis.brand || '';
    const productFeatures = [...(productData.features || []), ...(imageAnalysis.features || [])];

    // Meta Ads specifický prompt
    const prompt = `
Vytvořte profesionální reklamu pro Meta Ads (Facebook/Instagram) na základě následujících informací:

PRODUKT:
- Název: ${productTitle}
- Cena: ${productPrice > 0 ? `${productPrice} Kč` : 'Dohodou'}
- Stav: ${productCondition}
- Kategorie: ${productCategory}
- Značka: ${productBrand}
- Vlastnosti: ${productFeatures.join(', ')}
- Popis: ${productData.description}

SPECIFIKACE:
${Object.entries(productData.specifications || {}).map(([key, value]) => `- ${key}: ${value}`).join('\n')}

ANALÝZA OBRÁZKU:
- Barva: ${imageAnalysis.color || 'neurčena'}
- Materiál: ${imageAnalysis.material || 'neurčen'}
- Velikost: ${imageAnalysis.size || 'neurčena'}

STYL: ${config.tone === 'professional' ? 'Profesionální' : config.tone === 'casual' ? 'Neformální' : config.tone === 'enthusiastic' ? 'Entuziastický' : 'Přesvědčivý'}
JAZYK: ${config.language === 'cs' ? 'Čeština' : config.language === 'sk' ? 'Slovenština' : 'Angličtina'}

POŽADAVKY PRO META ADS:
1. Hlavní nadpis (Primary text): max 125 znaků, přitažlivý hook
2. Nadpis (Headline): max 40 znaků, výstižný
3. Popis (Description): max 30 znaků, call-to-action
4. Použijte psychologické triggery (scarcity, urgency, social proof)
5. Zdůrazněte jedinečnou hodnotu produktu (USP)
6. Cílte na emoce a benefity, ne jen vlastnosti
7. Měřitelné výsledky a konkrétní čísla
8. Silný call-to-action

Vytvořte kompletní Meta Ads reklamu ve formátu:

HLAVNÍ TEXT (Primary Text):
[Hook věta + popis benefitů + social proof + urgency, max 125 znaků]

NADPIS (Headline):
[Výstižný nadpis, max 40 znaků]

POPIS (Description):
[Call-to-action, max 30 znaků]

CALL-TO-ACTION TLAČÍTKO:
[Navrhněte vhodné CTA tlačítko: "Koupit nyní", "Zjistit více", "Kontaktovat", atd.]

CÍLOVÁ SKUPINA:
[Popište ideální cílovou skupinu pro tuto reklamu]

KLÍČOVÁ SLOVA:
[Seznam relevantních klíčových slov pro targeting]
`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na placenou reklamu a Meta Ads (Facebook/Instagram). Specializujete se na vytváření vysoce konvertujících reklamních textů, které respektují limity znaků a maximalizují CTR a konverze. Znáte best practices pro Czech market.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1200,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedContent = data.choices[0]?.message?.content;

    if (!generatedContent) {
      throw new Error('Nepodařilo se vygenerovat obsah');
    }

    // Extrakce jednotlivých částí reklamy
    const primaryTextMatch = generatedContent.match(/HLAVNÍ TEXT.*?:\s*(.*?)(?=\n\n|NADPIS)/s);
    const headlineMatch = generatedContent.match(/NADPIS.*?:\s*(.*?)(?=\n\n|POPIS)/s);
    const descriptionMatch = generatedContent.match(/POPIS.*?:\s*(.*?)(?=\n\n|CALL-TO-ACTION)/s);
    const ctaMatch = generatedContent.match(/CALL-TO-ACTION.*?:\s*(.*?)(?=\n\n|CÍLOVÁ)/s);

    return new Response(
      JSON.stringify({
        success: true,
        platform: 'meta_ads',
        content: generatedContent.trim(),
        adComponents: {
          primaryText: primaryTextMatch?.[1]?.trim() || '',
          headline: headlineMatch?.[1]?.trim() || '',
          description: descriptionMatch?.[1]?.trim() || '',
          callToAction: ctaMatch?.[1]?.trim() || ''
        },
        metadata: {
          productTitle,
          price: productPrice,
          category: productCategory,
          condition: productCondition,
          characterCounts: {
            primaryText: primaryTextMatch?.[1]?.trim().length || 0,
            headline: headlineMatch?.[1]?.trim().length || 0,
            description: descriptionMatch?.[1]?.trim().length || 0
          },
          generatedAt: new Date().toISOString()
        }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Meta Ads generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování Meta Ads'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
}); 