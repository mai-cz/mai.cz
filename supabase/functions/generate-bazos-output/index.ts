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
    // Safely parse the request body
    let requestBody;
    try {
      const text = await req.text();
      console.log('Raw request body:', text);
      
      if (!text || text.trim() === '') {
        throw new Error('Request body is empty');
      }
      
      requestBody = JSON.parse(text);
    } catch (parseError) {
      console.error('Request parsing error:', parseError);
      return new Response(
        JSON.stringify({ 
          success: false,
          error: 'Neplatné nebo prázdné tělo požadavku' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
        }
      );
    }

    const { productData, imageAnalysis, config }: {
      productData: ProductData;
      imageAnalysis: ImageAnalysis;
      config: GenerationConfig;
    } = requestBody;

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

    // Bazoš-specifický prompt
    const prompt = `
Vytvořte profesionální inzerát pro Bazoš.cz na základě následujících informací:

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

POŽADAVKY PRO BAZOŠ:
1. Krátký, výstižný nadpis (max 50 znaků)
2. Detailní popis se všemi důležitými informacemi
3. Zdůraznění stavu produktu a důvodu prodeje
4. Klíčová slova pro vyhledávání
5. Profesionální, ale přátelský tón
6. Bez emoji nebo speciálních znaků
7. Strukturovaný text s odstavci

Vytvořte kompletní inzerát připravený k publikaci na Bazoš.cz:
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
            content: 'Jste expert na tvorbu inzerátů pro české marketplace platformy, zejména Bazoš.cz. Vytváříte profesionální, ale přátelské texty, které přitahují pozornost a vedou k prodeji.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const responseText = await response.text();
    console.log('OpenRouter raw response:', responseText);

    if (!responseText.trim()) {
      throw new Error('OpenRouter API vrátilo prázdnou odpověď');
    }

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('JSON parse error:', parseError, 'Response:', responseText);
      throw new Error('OpenRouter API vrátilo neplatnou JSON odpověď');
    }

    const generatedContent = data.choices?.[0]?.message?.content;

    if (!generatedContent) {
      throw new Error('Nepodařilo se vygenerovat obsah');
    }

    // Vyčištění a formátování výstupu
    const cleanedContent = generatedContent
      .replace(/\*\*(.*?)\*\*/g, '$1') // Odstranění markdown bold
      .replace(/\*(.*?)\*/g, '$1')     // Odstranění markdown italic
      .trim();

    return new Response(
      JSON.stringify({
        success: true,
        platform: 'bazos',
        content: cleanedContent,
        metadata: {
          productTitle,
          price: productPrice,
          category: productCategory,
          condition: productCondition,
          wordCount: cleanedContent.split(' ').length,
          generatedAt: new Date().toISOString()
        }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Bazos generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování Bazoš inzerátu'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
}); 