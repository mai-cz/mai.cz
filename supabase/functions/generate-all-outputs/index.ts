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

// Mapping výstupních formátů na edge funkce - přesně podle frontend definic
const OUTPUT_FORMAT_MAPPINGS = {
  // Social Media - ID přesně podle frontendu
  'facebook-post': 'quick-function-facebook',
  'instagram-post': 'quick-function-instagram', 
  'linkedin-post': 'quick-function-linkedin-post',
  'tiktok-video': 'quick-function-tiktok',
  'pinterest-pin': 'generate-marketplace-content',
  'twitter-post': 'quick-function-twitter',
  'youtube-description': 'quick-function-youtube',
  
  // Marketplace - ID přesně podle frontendu
  'bazos-listing': 'generate-bazos-output',
  'sbazar-listing': 'generate-sbazar-output',
  
  // Automotive - ID přesně podle frontendu
  'sauto-listing': 'generate-sauto-listing',
  'tipcars-listing': 'generate-marketplace-content',
  'auto-cz-listing': 'generate-marketplace-content',
  'aaa-auto-listing': 'generate-marketplace-content',
  'mobile-de-listing': 'generate-marketplace-content',
  'motobazar-listing': 'generate-marketplace-content',
  'facebook-marketplace-auto': 'generate-marketplace-content',
  
  // Advertising - ID přesně podle frontendu
  'google-ads': 'generate-marketplace-content',
  'meta-ads': 'generate-meta-ads',
  
  // Content - ID přesně podle frontendu
  'blog-post': 'quick-function-blog',
  'newsletter': 'quick-function-newsletter',
  'product-description': 'quick-function-product',
  'video-script': 'generate-marketplace-content',
  'press-release': 'generate-marketplace-content',
  
  // Communication - ID přesně podle frontendu
  'email-marketing': 'quick-function-email',
  'sms-message': 'quick-function-sms-message'
};

// Dostupné generátory (implementované)
const AVAILABLE_GENERATORS = new Set([
  // Marketplace funkce
  'generate-bazos-output',
  'generate-sbazar-output',
  'generate-sauto-listing',
  'generate-meta-ads',
  'generate-marketplace-content',
  
  // Quick functions - social media
  'quick-function-facebook',
  'quick-function-instagram',
  'quick-function-linkedin-post',
  'quick-function-tiktok',
  'quick-function-twitter',
  'quick-function-youtube',
  
  // Quick functions - content
  'quick-function-blog',
  'quick-function-newsletter',
  'quick-function-product',
  
  // Quick functions - communication
  'quick-function-email',
  'quick-function-sms-message'
]);

// Funkcke pro transformaci parametrů podle typu generátoru
function transformParametersForGenerator(generatorFunction: string, productData: ProductData, imageAnalysis: ImageAnalysis, config: GenerationConfig) {
  const isQuickFunction = generatorFunction.startsWith('quick-function-');
  
  if (isQuickFunction) {
    // Quick functions očekávají jiný formát parametrů
    const baseParams = {
      topic: productData.title,
      description: productData.description,
      tone: config.tone || 'professional',
      target_audience: 'zákazníci hledající ' + (productData.category || 'produkty'),
      include_hashtags: true
    };

    // Specifické parametry pro různé quick functions
    switch (generatorFunction) {
      case 'quick-function-facebook':
        return baseParams;
      
      case 'quick-function-instagram':
        return {
          ...baseParams,
          style: 'moderní a estetický'
        };
      
      case 'quick-function-linkedin-post':
        return {
          ...baseParams,
          tone: 'professional',
          target_audience: 'business community'
        };
      
      case 'quick-function-blog':
        return {
          topic: productData.title,
          keywords: [productData.category, productData.brand || ''].filter(Boolean).join(', '),
          article_length: '1500-2000 slov',
          target_audience: baseParams.target_audience,
          seo_focus: config.seoOptimization ? 'high' : 'medium'
        };
      
      case 'quick-function-email':
        return {
          subject: `${productData.title} - exkluzivní nabídka`,
          content: productData.description,
          tone: config.tone || 'persuasive',
          include_cta: true
        };
      
      case 'quick-function-product':
        return {
          product_name: productData.title,
          product_features: imageAnalysis.features?.join(', ') || productData.description,
          target_audience: baseParams.target_audience,
          price_range: productData.price ? `${productData.price} Kč` : 'střední',
          unique_selling_points: `${productData.brand || 'Kvalitní'} ${productData.category}`
        };
      
      case 'quick-function-tiktok':
        return {
          ...baseParams,
          style: 'trendy a zábavný',
          target_audience: 'mladá generace'
        };
      
      case 'quick-function-youtube':
        return {
          ...baseParams,
          video_length: 'střední',
          seo_optimized: config.seoOptimization || true
        };
      
      case 'quick-function-twitter':
        return {
          ...baseParams,
          max_length: 280
        };
      
      case 'quick-function-newsletter':
        return {
          topic: productData.title,
          key_content: productData.description,
          audience_type: 'customers',
          call_to_action: 'Získat více informací',
          include_personalization: false
        };
      
      case 'quick-function-sms-message':
        return {
          message_purpose: `prodej produktu ${productData.title}`,
          context: productData.description,
          tone: config.tone || 'casual'
        };
      
      default:
        return baseParams;
    }
  } else {
    // Marketplace funkce používají původní formát
    return {
      productData,
      imageAnalysis,
      config: {
        language: config.language,
        tone: config.tone,
        seoOptimization: config.seoOptimization,
        includeContact: config.includeContact
      }
    };
  }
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
        
        const requestBody = transformParametersForGenerator(generatorFunction, productData, imageAnalysis, config);
        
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
        
        // Normalizace odpovědi podle typu funkce
        const isQuickFunction = generatorFunction.startsWith('quick-function-');
        
        if (isQuickFunction) {
          // Quick functions mají jiný formát odpovědi
          const isSuccessful = result.success !== false && (result.content || result.response);
          return {
            format,
            success: isSuccessful,
            content: result.content || result.response || result,
            metadata: {
              generatedAt: new Date().toISOString(),
              generator: generatorFunction,
              format: format
            },
            error: isSuccessful ? null : (result.error || 'Neznámá chyba v quick function')
          };
        } else {
          // Marketplace funkce používají strukturovanou odpověď
          return {
            format,
            success: result.success !== false,
            content: result.content,
            metadata: result.metadata || {
              generatedAt: new Date().toISOString(),
              generator: generatorFunction,
              format: format
            },
            error: result.error
          };
        }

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