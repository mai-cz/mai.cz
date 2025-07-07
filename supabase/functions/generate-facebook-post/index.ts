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

    // Facebook-specifický prompt
    const prompt = `
Vytvořte atraktivní Facebook post pro prodej produktu na základě následujících informací:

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

POŽADAVKY PRO FACEBOOK:
1. Začněte hook větou, která zaujme (např. "Hledáte...", "Prodám úžasný...")
2. Krátký, přehledný text (max 200 slov)
3. Použijte 3-5 relevantních emoji
4. Zdůrazněte hlavní benefity produktu
5. Přidejte call-to-action (např. "Pište do zpráv", "Komentář pro info")
6. Hashtags na konci (#prodej #bazaar #${productCategory.toLowerCase().replace(' ', '')})
7. Přátelský, ale profesionální tón
8. Vytvořte pocit naléhavosti nebo exkluzivity

Formát:
[Hook věta s emoji]

[Krátký popis produktu s hlavními benefity]

💰 Cena: [cena]
📍 Stav: [stav]
📞 Kontakt: [call-to-action]

[Hashtags]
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
            content: 'Jste expert na sociální sítě a Facebook marketing. Vytváříte engaging posty, které přitahují pozornost a vedou k interakci. Znáte trendy v českém Facebook marketplace a umíte psát texty, které se dobře sdílejí.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.8,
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

    // Extrakce hashtags ze obsahu
    const hashtagRegex = /#[\w\u00C0-\u017F]+/g;
    const hashtags = generatedContent.match(hashtagRegex) || [];

    return new Response(
      JSON.stringify({
        success: true,
        platform: 'facebook_post',
        content: generatedContent.trim(),
        hashtags,
        metadata: {
          productTitle,
          price: productPrice,
          category: productCategory,
          condition: productCondition,
          wordCount: generatedContent.split(' ').length,
          hashtagCount: hashtags.length,
          generatedAt: new Date().toISOString()
        }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Facebook post generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování Facebook postu'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
}); 