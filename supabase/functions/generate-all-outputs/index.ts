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

// Mapping výstupních formátů na edge funkce
const OUTPUT_FORMAT_MAPPINGS = {
  'bazos-listing': 'generate-bazos-output',
  'facebook-post': 'generate-facebook-post',
  'instagram-post': 'generate-facebook-post', // Použije stejnou logiku jako Facebook
  'meta-ads': 'generate-meta-ads',
  'google-ads': 'generate-google-ads',
  'linkedin-post': 'generate-linkedin-post',
  'tiktok-video': 'generate-tiktok-content',
  'pinterest-pin': 'generate-pinterest-content',
  'twitter-post': 'generate-twitter-content',
  'youtube-description': 'generate-youtube-content',
  'sbazar-listing': 'generate-bazos-output', // Použije podobnou logiku jako Bazoš
  'blog-post': 'generate-blog-content',
  'newsletter': 'generate-email-content',
  'product-description': 'generate-product-description',
  'video-script': 'generate-video-script',
  'press-release': 'generate-press-release',
  'email-marketing': 'generate-email-content',
  'sms-message': 'generate-sms-content'
};

// Dostupné generátory (implementované)
const AVAILABLE_GENERATORS = new Set([
  'generate-bazos-output',
  'generate-facebook-post',
  'generate-meta-ads'
]);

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

    console.log('Received data in generate-all-outputs:');
    console.log('productData:', JSON.stringify(productData, null, 2));
    console.log('imageAnalysis:', JSON.stringify(imageAnalysis, null, 2));
    console.log('config:', JSON.stringify(config, null, 2));

    if (!productData?.title) {
      return new Response(
        JSON.stringify({ error: 'Název produktu je povinný' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
        }
      );
    }

    if (!config.outputFormats || config.outputFormats.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Není vybrán žádný výstupní formát' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
        }
      );
    }

    // Získání authorization tokenu
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Chybí autorizace' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
        }
      );
    }

    const baseUrl = new URL(req.url).origin;
    
    // Příprava generování pro každý formát
    const generationPromises = config.outputFormats.map(async (format) => {
      const generatorFunction = OUTPUT_FORMAT_MAPPINGS[format as keyof typeof OUTPUT_FORMAT_MAPPINGS];
      
      if (!generatorFunction) {
        return {
          format,
          success: false,
          error: `Nepodporovaný formát: ${format}`
        };
      }

      if (!AVAILABLE_GENERATORS.has(generatorFunction)) {
        return {
          format,
          success: false,
          error: `Generátor pro formát ${format} ještě není implementován`
        };
      }

      try {
        console.log(`Generuji obsah pro formát: ${format} pomocí ${generatorFunction}`);
        
        const requestBody = {
          productData,
          imageAnalysis,
          config: {
            language: config.language,
            tone: config.tone,
            seoOptimization: config.seoOptimization,
            includeContact: config.includeContact
          }
        };
        
        console.log(`Request body for ${generatorFunction}:`, JSON.stringify(requestBody, null, 2));
        console.log(`Calling URL: ${baseUrl}/functions/v1/${generatorFunction}`);
        console.log(`Auth header: ${authHeader ? 'Present' : 'Missing'}`);
        
        const functionUrl = `${baseUrl}/functions/v1/${generatorFunction}`;
        console.log(`Full URL being called: ${functionUrl}`);
        
        // Double-check that we're using POST method explicitly
        if (!baseUrl.includes('supabase.co')) {
          throw new Error(`Invalid base URL: ${baseUrl}`);
        }
        
        const requestBodyString = JSON.stringify(requestBody);
        console.log(`Request body string length: ${requestBodyString.length}`);
        
        const fetchOptions = {
          method: 'POST' as const,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader,
            'User-Agent': 'Supabase-Function',
          },
          body: requestBodyString,
        };
        
        console.log(`Fetch options:`, JSON.stringify(fetchOptions, null, 2));
        
        console.log(`About to make fetch call with method: ${fetchOptions.method}`);
        const response = await fetch(functionUrl, fetchOptions);
        console.log(`Fetch completed with status: ${response.status}, method was: ${fetchOptions.method}`);

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const responseText = await response.text();
        console.log(`Response from ${generatorFunction}:`, responseText);

        if (!responseText.trim()) {
          throw new Error(`Prázdná odpověď z ${generatorFunction}`);
        }

        let result;
        try {
          result = JSON.parse(responseText);
        } catch (parseError) {
          console.error(`JSON parse error for ${generatorFunction}:`, parseError, 'Response:', responseText);
          throw new Error(`Neplatná JSON odpověď z ${generatorFunction}`);
        }
        
        return {
          format,
          success: result.success,
          content: result.content,
          metadata: result.metadata,
          error: result.error
        };

      } catch (error) {
        console.error(`Error generating ${format}:`, error);
        return {
          format,
          success: false,
          error: error instanceof Error ? error.message : `Chyba při generování ${format}`
        };
      }
    });

    // Paralelní spuštění všech generátorů
    console.log(`Spouštím ${generationPromises.length} generátorů paralelně`);
    const results = await Promise.all(generationPromises);

    // Reorganizace výsledků do struktury
    const outputs: Record<string, any> = {};
    const errors: Record<string, string> = {};
    let successCount = 0;

    results.forEach(result => {
      if (result.success) {
        outputs[result.format] = {
          content: result.content,
          metadata: result.metadata
        };
        successCount++;
      } else {
        errors[result.format] = result.error || 'Neznámá chyba';
      }
    });

    // Příprava odpovědi
    const response = {
      success: successCount > 0,
      totalRequested: config.outputFormats.length,
      successCount,
      errorCount: Object.keys(errors).length,
      outputs,
      errors: Object.keys(errors).length > 0 ? errors : undefined,
      metadata: {
        productTitle: productData.title,
        requestedFormats: config.outputFormats,
        generatedAt: new Date().toISOString(),
        processingTimeMs: Date.now() // Přibližné
      }
    };

    console.log(`Generování dokončeno: ${successCount}/${config.outputFormats.length} úspěšných`);

    return new Response(
      JSON.stringify(response),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );

  } catch (error) {
    console.error('Orchestrator error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Chyba v orchestrátoru generování'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      }
    );
  }
});

/**
 * Export hlavní funkce pro použití v jiných částech aplikace
 */
export async function generateAllOutputs(
  config: GenerationConfig,
  productData: ProductData,
  imageAnalysis: ImageAnalysis,
  baseUrl: string,
  authToken: string
) {
  const response = await fetch(`${baseUrl}/functions/v1/generate-all-outputs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
    body: JSON.stringify({
      productData,
      imageAnalysis,
      config
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  }

  return response.json();
} 