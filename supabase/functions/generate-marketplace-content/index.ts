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
  outputFormats: string[];
}

// Function to call OpenRouter API
async function callOpenRouter(prompt: string, systemPrompt: string = '') {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
              'X-Title': 'Mai.cz Monstera Agent'
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  
  if (!data.choices || !data.choices[0] || !data.choices[0].message) {
    throw new Error('Invalid response format from OpenRouter API');
  }

  return data.choices[0].message.content;
}

// Generate Bazoš.cz listing
async function generateBazosListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vytváření inzerátů pro Bazoš.cz. Vytvoř přesný inzerát v češtině pro následující produkt.
  
Požadavky:
- Přitažlivý nadpis (max 50 znaků)
- Jasný popis produktu
- Zdůrazni klíčové vlastnosti a výhody
- Uveď stav produktu
- Cena: ${price} Kč
- Kategorie: ${productData.category}
- Stav: ${productData.condition === 'new' ? 'nový' : productData.condition === 'used' ? 'použitý' : 'repasovaný'}
- Kontaktní informace na konci

Formát odpovědi:
NADPIS: [nadpis inzerátu]
POPIS: [detailní popis]
KONTAKT: Volejte nebo pište, rychlé jednání možné!`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Materiál: ${imageAnalysis.material || 'neuvedeno'}
Velikost: ${imageAnalysis.size || 'neuvedeno'}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Sbazar.cz listing
async function generateSbazarListing(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Jsi expert na vytváření inzerátů pro Sbazar.cz (slovenský marketplace). Vytvoř profesionální inzerát v slovenštině/češtině pro následující produkt.
  
Požadavky:
- Výstižný nadpis (max 60 znaků)
- Strukturovaný popis s bullet points
- Zdůrazni kvalitu a stav produktu
- Klíčová slova pro lepší vyhledávání
- Cena: ${price} Kč
- Kategorie: ${productData.category}
- Stav: ${productData.condition === 'new' ? 'nový' : productData.condition === 'used' ? 'použitý' : 'repasovaný'}
- Profesionální ale přístupný tón

Struktura:
- Hlavní nadpis
- Úvodní věta s benefitem
- Odrážkové body s vlastnostmi
- Popis stavu a kvality
- Cenové informace
- Call-to-action`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Materiál: ${imageAnalysis.material || 'neuvedeno'}
Velikost: ${imageAnalysis.size || 'neuvedeno'}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Facebook/Instagram post
async function generateSocialPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig, platform: 'facebook' | 'instagram'): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř přitažlivý ${platform} post v češtině pro prodej produktu.
  
Požadavky:
- Zapojující úvodní věta
- Emojis pro lepší vizuál
- Hashtags relevantní pro český trh
- Call-to-action
- Cena: ${price} Kč
- ${platform === 'instagram' ? 'Max 2200 znaků' : 'Optimální délka'}

Styl: ${config.tone === 'professional' ? 'profesionální' : config.tone === 'casual' ? 'neformální' : config.tone === 'enthusiastic' ? 'nadšený' : 'přesvědčivý'}`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Meta Ads content
async function generateMetaAds(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř obsah pro Meta Ads (Facebook/Instagram reklamy) v češtině.
  
Požadavky:
- NADPIS: Krátký, výstižný (max 40 znaků)
- PRIMÁRNÍ TEXT: Přesvědčivý popis (max 125 znaků)
- POPIS: Detailní informace
- CTA: Call-to-action tlačítko
- Cena: ${price} Kč

Cílová skupina: Čeští zákazníci hledající ${productData.category.toLowerCase()}
Optimalizace: ${config.seoOptimization ? 'SEO optimalizováno' : 'standardní'}`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate LinkedIn post
async function generateLinkedInPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř profesionální LinkedIn post v češtině pro prodej produktu.
  
Požadavky:
- Profesionální a business orientovaný tón
- Max 3000 znaků (optimálně 1300-1500)
- Struktura: Hook → Context → Value → CTA
- Minimal emojis, důraz na obsah
- Business hashtags relevantní pro český trh
- Zdůrazni hodnotu a ROI
- Cena: ${price} Kč

Styl: ${config.tone === 'professional' ? 'formální business' : config.tone === 'casual' ? 'přístupný profesionální' : config.tone === 'enthusiastic' ? 'motivující profesionální' : 'přesvědčivý business'}

Formát:
[Hook - upoutávka]
[Context - kontext a problém]
[Value proposition]
[Detaily produktu]
[CTA]
[Hashtags]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Materiál: ${imageAnalysis.material || 'neuvedeno'}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Pinterest pin
async function generatePinterestPin(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř popis pro Pinterest pin v češtině pro prodej produktu.
  
Požadavky:
- Inspirativní a vizuálně orientovaný obsah
- Max 500 znaků pro popis
- SEO optimalizované klíčová slova
- Trendy hashtags (#)
- DIY/lifestyle zaměření pokud to má smysl
- Důraz na vizuální aspekty produktu
- Cena: ${price} Kč

Pinterest specifika:
- Klíčová slova na začátku
- Výzva k akci na konci
- Hashtags integrované do textu
- Lifestyle kontext

Formát:
TITLE: [Atraktivní nadpis]
DESCRIPTION: [Popis s klíčovými slovy a hashtags]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Barva: ${imageAnalysis.color || 'neuvedeno'}
Velikost: ${imageAnalysis.size || 'neuvedeno'}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Twitter post
async function generateTwitterPost(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř Twitter post v češtině pro prodej produktu.
  
Požadavky:
- Max 280 znaků (včetně hashtags)
- Stručný a výstižný
- 2-3 relevantní hashtags
- Clear call-to-action
- Trendy jazyk
- Jeden emoji max
- Cena: ${price} Kč

Twitter specifika:
- Immediacy a urgency
- Conversational tón
- Hashtags na konci
- Zkrácené odkazy

Styl: ${config.tone === 'professional' ? 'profesionální ale přístupný' : config.tone === 'casual' ? 'neformální a přátelský' : config.tone === 'enthusiastic' ? 'energický a vzrušený' : 'přesvědčivý a naléhavý'}`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}`;

  return await callOpenRouter(prompt, systemPrompt);
}

// Generate Google Ads content
async function generateGoogleAds(productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig): Promise<string> {
  const price = productData.price || imageAnalysis.estimatedValue?.min || 0;
  
  const systemPrompt = `Vytvoř obsah pro Google Ads v češtině.
  
Požadavky:
- HEADLINE 1: Max 30 znaků, obsahuje klíčové slovo
- HEADLINE 2: Max 30 znaků, jiný úhel pohledu
- HEADLINE 3: Max 30 znaků, CTA nebo benefit
- DESCRIPTION 1: Max 90 znaků, hlavní value proposition
- DESCRIPTION 2: Max 90 znaků, doplňkové informace
- DISPLAY URL PATH: Krátká cesta (/kategorie)
- KEYWORDS: Top 5 klíčových slov
- Cena: ${price} Kč

Google Ads specifika:
- Search intent optimalizace
- Quality Score faktory
- CTR optimalizace
- Keyword relevance

Formát:
HEADLINE_1: [30 znaků]
HEADLINE_2: [30 znaků] 
HEADLINE_3: [30 znaků]
DESCRIPTION_1: [90 znaků]
DESCRIPTION_2: [90 znaků]
PATH_1: [kategorie]
PATH_2: [podkategorie]
KEYWORDS: [keyword1, keyword2, keyword3, keyword4, keyword5]`;

  const prompt = `Produkt: ${productData.title}
Popis: ${productData.description}
Značka: ${productData.brand || 'neuvedeno'}
Vlastnosti: ${imageAnalysis.features.join(', ')}
Kategorie: ${productData.category}
Stav: ${productData.condition}
Cena: ${price}`;

  return await callOpenRouter(prompt, systemPrompt);
}

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
    });
  }

  try {
    console.log(`Received ${req.method} request to generate-marketplace-content`);
    
    // Validate request method
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Method ${req.method} not allowed. Use POST.` 
        }),
        { 
          status: 405,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Parse request body with detailed error handling
    let requestBody;
    const rawBody = await req.text();
    console.log(`Raw request body length: ${rawBody.length}`);
    
    if (!rawBody || rawBody.trim() === '') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Neplatné nebo prázdné tělo požadavku' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    try {
      requestBody = JSON.parse(rawBody);
      console.log('Successfully parsed request body:', JSON.stringify(requestBody, null, 2));
    } catch (parseError) {
      console.error('Failed to parse JSON:', parseError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Neplatný formát JSON v těle požadavku' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }



    // Validate required fields
    const { productData, imageAnalysis, config } = requestBody;
    
    if (!productData || !imageAnalysis || !config) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chybí povinná data: productData, imageAnalysis, config' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    if (!config.outputFormats || !Array.isArray(config.outputFormats) || config.outputFormats.length === 0) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chybí nebo jsou neplatné outputFormats' 
        }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    console.log(`Generating content for formats: ${config.outputFormats.join(', ')}`);

    // Generate content for each requested format
    const outputs: Record<string, any> = {};
    const errors: Record<string, string> = {};

    for (const format of config.outputFormats) {
      try {
        console.log(`Generating content for format: ${format}`);
        
        let content: string;
        
        switch (format) {
          case 'bazos-listing':
            content = await generateBazosListing(productData, imageAnalysis, config);
            break;
          case 'sbazar-listing':
            content = await generateSbazarListing(productData, imageAnalysis, config);
            break;
          case 'facebook-post':
            content = await generateSocialPost(productData, imageAnalysis, config, 'facebook');
            break;
          case 'instagram-post':
            content = await generateSocialPost(productData, imageAnalysis, config, 'instagram');
            break;
          case 'meta-ads':
            content = await generateMetaAds(productData, imageAnalysis, config);
            break;
          case 'linkedin-post':
            content = await generateLinkedInPost(productData, imageAnalysis, config);
            break;
          case 'pinterest-pin':
            content = await generatePinterestPin(productData, imageAnalysis, config);
            break;
          case 'twitter-post':
            content = await generateTwitterPost(productData, imageAnalysis, config);
            break;
          case 'google-ads':
            content = await generateGoogleAds(productData, imageAnalysis, config);
            break;
          default:
            throw new Error(`Nepodporovaný formát: ${format}`);
        }

        outputs[format] = {
          content,
          metadata: {
            format,
            language: config.language,
            generatedAt: new Date().toISOString(),
            price: productData.price || imageAnalysis.estimatedValue?.min,
            category: productData.category
          }
        };
        
        console.log(`Successfully generated content for ${format}`);
        
      } catch (error) {
        console.error(`Error generating ${format}:`, error);
        errors[format] = error instanceof Error ? error.message : 'Neznámá chyba';
      }
    }

    // Prepare response
    const hasSuccessfulOutputs = Object.keys(outputs).length > 0;
    const response = {
      success: hasSuccessfulOutputs,
      outputs,
      errors: Object.keys(errors).length > 0 ? errors : undefined,
      metadata: {
        requestedFormats: config.outputFormats,
        successfulFormats: Object.keys(outputs),
        failedFormats: Object.keys(errors),
        generatedAt: new Date().toISOString()
      }
    };

    console.log(`Completed generation. Success: ${hasSuccessfulOutputs}, Outputs: ${Object.keys(outputs).length}, Errors: ${Object.keys(errors).length}`);

    return new Response(
      JSON.stringify(response),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );

  } catch (error) {
    console.error('Unexpected error in generate-marketplace-content:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Interní chyba serveru'
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }
}); 