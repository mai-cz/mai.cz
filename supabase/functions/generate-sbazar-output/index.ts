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

    // Sbazar-specifický prompt
    const prompt = `
Vytvořte profesionální inzerát pro Sbazar.cz na základě následujících informací:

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

POŽADAVKY PRO SBAZAR:
1. Výstižný nadpis, který zaujme (max 60 znaků)
2. Strukturovaný popis s bullet points pro klíčové vlastnosti
3. Zdůraznění kvality a stavu produktu
4. Informace o důvodu prodeje (pokud je relevantní)
5. Klíčová slova pro lepší vyhledávání na Sbazar.cz
6. Profesionální, ale přístupný tón
7. Jasné informace o ceně a možnosti vyjednávání
8. Důraz na rychlé jednání a spolehlivost

STRUKTURA:
- Hlavní nadpis
- Úvodní věta s hlavním benefitem
- Odrážkové body s klíčovými vlastnostmi
- Popis stavu a kvality
- Cenové informace
- Kontaktní informace a call-to-action

Vytvořte kompletní inzerát připravený k publikaci na Sbazar.cz:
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
            content: 'Jste expert na tvorbu inzerátů pro slovenské marketplace platformy, zejména Sbazar.cz. Vytváříte profesionální texty, které zvyšují prodejnost a přitahují kvalitní kupce. Znáte specifika slovenského trhu a jazykové nuance.'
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

    // Extrakce klíčových slov pro SEO
    const keywordRegex = /(?:kvalitní|výhodný|spolehlivý|rychlý|levný|nový|používaný|originální|značkový)/gi;
    const keywords = generatedContent.match(keywordRegex) || [];

    return new Response(
      JSON.stringify({
        success: true,
        platform: 'sbazar',
        content: cleanedContent,
        keywords: [...new Set(keywords.map(k => k.toLowerCase()))], // Unique keywords
        metadata: {
          productTitle,
          price: productPrice,
          category: productCategory,
          condition: productCondition,
          brand: productBrand,
          wordCount: cleanedContent.split(' ').length,
          keywordCount: keywords.length,
          generatedAt: new Date().toISOString(),
          optimizedFor: 'sbazar.cz'
        }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Sbazar generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování Sbazar inzerátu'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
}); 