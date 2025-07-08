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

    // Instagram-specifický prompt
    const prompt = `
Vytvořte atraktivní Instagram post pro prodej produktu na základě následujících informací:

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

POŽADAVKY PRO INSTAGRAM:
1. Začněte poutavou hook větou nebo otázkou
2. Krátký, vizuálně přitažlivý text (max 150 slov)
3. Použijte 2-3 strategické emoji pro zdůraznění
4. Storytelling přístup - vyprávějte příběh produktu
5. Zdůrazněte lifestyle a estetiku
6. Call-to-action v komentářích ("Více info v DM", "Komentář 🛒 pro detaily")
7. 5-10 relevantních hashtags na konci
8. Trendy, mladistvý jazyk s profesionálním nádechem
9. Vytvořte FOMO (fear of missing out)
10. Zaměřte se na emoce a životní styl

FORMÁT PRO INSTAGRAM:
[Hook věta/otázka] ✨

[Krátký příběh nebo popis s lifestyle prvky]

💰 ${productPrice > 0 ? `${productPrice} Kč` : 'Cena dohodou'}
📍 ${productCondition === 'new' ? 'Nový' : productCondition === 'used' ? 'Použitý' : 'Stav: ' + productCondition}

[Call-to-action]

[5-10 hashtags včetně #prodej #${productCategory.toLowerCase().replace(' ', '')} #lifestyle]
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
            content: 'Jste expert na Instagram marketing a sociální sítě. Vytváříte engaging posty, které oslovují mladou cílovou skupinu, používají trendy jazyk a správný mix hashtags. Rozumíte Instagram algoritmu a víte, jak vytvořit obsah, který se dobře sdílí a generuje engagement.'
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

    // Extrakce hashtags ze obsahu
    const hashtagRegex = /#[\w\u00C0-\u017F]+/g;
    const hashtags = generatedContent.match(hashtagRegex) || [];

    // Extrakce emoji ze obsahu
    const emojiRegex = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu;
    const emojis = generatedContent.match(emojiRegex) || [];

    return new Response(
      JSON.stringify({
        success: true,
        platform: 'instagram_post',
        content: generatedContent.trim(),
        hashtags,
        emojis,
        metadata: {
          productTitle,
          price: productPrice,
          category: productCategory,
          condition: productCondition,
          brand: productBrand,
          wordCount: generatedContent.split(' ').length,
          hashtagCount: hashtags.length,
          emojiCount: emojis.length,
          generatedAt: new Date().toISOString(),
          optimizedFor: 'instagram'
        }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Instagram post generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování Instagram postu'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
}); 