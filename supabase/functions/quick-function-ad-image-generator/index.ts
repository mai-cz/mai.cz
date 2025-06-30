import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createErrorResponse } from '../_shared/error-logging.ts';

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { 
      product_name, 
      target_audience = 'široká veřejnost', 
      style = 'moderní a přitažlivý',
      image_format = 'landscape',
      primary_color = '',
      call_to_action = ''
    } = await req.json();

    if (!product_name) {
      return createErrorResponse(
        new Error('Chybí povinný parametr product_name'),
        'quick-function-ad-image-generator validation',
        400,
        'Název produktu/služby je povinný'
      );
    }

    const REPLICATE_API_TOKEN = Deno.env.get('REPLICATE_API_TOKEN');
    if (!REPLICATE_API_TOKEN) {
      return createErrorResponse(
        new Error('REPLICATE_API_TOKEN environment variable not configured'),
        'quick-function-ad-image-generator configuration',
        500,
        'Replicate API token není nakonfigurován'
      );
    }

    // Vytvoříme detailní prompt pro generování reklamního obrázku
    const colorInstruction = primary_color ? `použij hlavní barvu ${primary_color}` : 'použij kontrastní a přitažlivé barvy';
    const ctaInstruction = call_to_action ? `s textem "${call_to_action}"` : 'bez specifického textu';
    
    const prompt = `Professional advertisement image for "${product_name}", ${style} style, targeting ${target_audience}, ${colorInstruction}, ${image_format} format, ${ctaInstruction}, high quality, clean composition, eye-catching, commercial photography style, modern design, advertising photography`;

    console.log('Generating image with prompt:', prompt);

    // Volání Replicate API pro generování obrázku
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 'ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4', // SDXL model
        input: {
          prompt: prompt,
          negative_prompt: 'text, watermark, blurry, low quality, distorted, ugly, bad composition',
          width: image_format === 'square' ? 1024 : (image_format === 'portrait' ? 768 : 1344),
          height: image_format === 'square' ? 1024 : (image_format === 'portrait' ? 1344 : 768),
          num_outputs: 1,
          scheduler: 'K_EULER',
          num_inference_steps: 25,
          guidance_scale: 7.5,
        },
      }),
    });

    if (!response.ok) {
      const responseText = await response.text();
      return createErrorResponse(
        new Error(`Failed to call Replicate API - Status: ${response.status}, Response: ${responseText}`),
        'quick-function-ad-image-generator replicate-api',
        500,
        `Replicate API error: ${response.status}`
      );
    }

    const prediction = await response.json();
    console.log('Replicate prediction:', prediction.id);

    // Počkej na dokončení generování (polling)
    let finalPrediction = prediction;
    let attempts = 0;
    const maxAttempts = 30; // 30 sekund timeout

    while (finalPrediction.status === 'starting' || finalPrediction.status === 'processing') {
      if (attempts >= maxAttempts) {
        return createErrorResponse(
          new Error(`Image generation timeout after ${maxAttempts} attempts, prediction ID: ${finalPrediction.id}`),
          'quick-function-ad-image-generator timeout',
          500,
          'Timeout při generování obrázku'
        );
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Čekej 1 sekundu
      
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${finalPrediction.id}`, {
        headers: {
          'Authorization': `Token ${REPLICATE_API_TOKEN}`,
        },
      });
      
      finalPrediction = await statusResponse.json();
      attempts++;
    }

    if (finalPrediction.status === 'failed') {
      return createErrorResponse(
        new Error(`Replicate prediction failed - ID: ${finalPrediction.id}, Error: ${JSON.stringify(finalPrediction.error)}`),
        'quick-function-ad-image-generator failed',
        500,
        'Generování obrázku se nezdařilo'
      );
    }

    if (!finalPrediction.output || finalPrediction.output.length === 0) {
      return createErrorResponse(
        new Error(`No output generated - Prediction: ${JSON.stringify(finalPrediction)}`),
        'quick-function-ad-image-generator no-output',
        500,
        'Obrázek nebyl vygenerován'
      );
    }

    const imageUrl = finalPrediction.output[0];
    
    // Vytvoř také textový popis a doporučení
    const description = `Reklamní obrázek pro "${product_name}"\n\n` +
      `🎨 Styl: ${style}\n` +
      `👥 Cílová skupina: ${target_audience}\n` +
      `📐 Formát: ${image_format}\n` +
      `${primary_color ? `🎨 Hlavní barva: ${primary_color}\n` : ''}` +
      `${call_to_action ? `💬 Call-to-action: ${call_to_action}\n` : ''}\n` +
      `📸 URL obrázku: ${imageUrl}\n\n` +
      `💡 Tip: Stáhněte si obrázek a použijte jej ve svých reklamních kampaních na sociálních sítích nebo webových stránkách.`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: description,
        image_url: imageUrl,
        type: 'ad_image'
      }),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );

  } catch (error) {
    return createErrorResponse(
      error,
      'quick-function-ad-image-generator catch',
      500,
      error.message || 'Nastala neočekávaná chyba'
    );
  }
}); 