import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Helper function to upload base64 image to Supabase Storage and get public URL
async function uploadImageToStorage(base64Image: string, fileName: string): Promise<string | null> {
  try {
    // Convert base64 to binary
    const base64Data = base64Image.split(',')[1]; // Remove data:image/...;base64, prefix
    const binaryData = atob(base64Data);
    const bytes = new Uint8Array(binaryData.length);
    for (let i = 0; i < binaryData.length; i++) {
      bytes[i] = binaryData.charCodeAt(i);
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const uniqueFileName = `ai-grafik/${timestamp}_${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('public-images')
      .upload(uniqueFileName, bytes, {
        contentType: 'image/png',
        cacheControl: '3600'
      });
    
    if (error) {
      console.error('❌ Supabase Storage upload error:', error);
      return null;
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('public-images')
      .getPublicUrl(uniqueFileName);
    
    if (!urlData?.publicUrl) {
      console.error('❌ Failed to get public URL');
      return null;
    }
    
    console.log(`✅ Image uploaded to Storage: ${urlData.publicUrl}`);
    return urlData.publicUrl;
    
  } catch (error) {
    console.error('❌ Error uploading image to storage:', error);
    return null;
  }
}

// AI API modely - FAL.ai a OpenRouter
const AI_MODELS = {
  // Imagen4 modely pro generování obrázků pouze z textu (FAL.ai)
  standard: 'fal-ai/imagen4/preview',        // $0.05 per image - Balanced quality and performance
  fast: 'fal-ai/imagen4/preview/fast',       // $0.04 per image - Cost-effective option with best quality per dollar
  ultra: 'fal-ai/imagen4/preview/ultra',     // $0.06 per image - Highest quality for professional needs
  
  // OpenAI modely přes přímé OpenAI API
  openai_gpt_image_1: 'gpt-image-1',  // GPT Image 1 pro generování obrázků
  
  // Clothing try-on model (FAL.ai)
  tryon: 'fal-ai/fashn/tryon/v1.6',          // Pro clothing try-on aplikace
  
  // FLUX modely pro stylizované výstupy (FAL.ai)
  realistic: 'fal-ai/flux-pro/v1.1-ultra',   // Pro realistické produktové scény
  stylized: 'fal-ai/flux/dev',               // Pro stylizované, retro nebo cartoon výstupy
  context: 'fal-ai/flux-pro/kontext',        // Pro kontextové generování s vyšší kvalitou
  
  // Ideogram model pro charaktery a texty (FAL.ai)
  character: 'fal-ai/ideogram/character',     // Pro generování charakterů, postav a textových prvků
  
  // Video modely (FAL.ai)
  video_short: 'fal-ai/kling-video/v2.1/pro/image-to-video',
  video_advanced: 'fal-ai/veo3'
};

interface GrafikRequest {
  image_input?: string; // Base64 encoded image nebo URL
  // Multiple images for OpenAI GPT Image-1 mixing
  image_inputs?: string[]; // Array of base64 images for mixing
  // Clothing try-on specific inputs
  model_image?: string; // Base64 obrázek osoby/modelu
  garment_image?: string; // Base64 obrázek oblečení
  is_clothing_tryon?: boolean; // Flag pro clothing try-on mód
  // Nově: konkrétní use-case (řídí model i prompt)
    use_case?:
    | 'try_on'
    | 'interior_photos'
    | 'product_photos' 
    | 'product_video'
    | 'social_ad'
    | 'luxury_brand_ad'
    | 'billboard_product'
    | 'product_infographic'
    | 'banners_flyers'
    | 'photo_edit_inpainting'
    | 'youtube_tiktok_thumbnail'
    | 'collage_story';
  text_description: string; // Textové zadání scény (volitelné pro clothing try-on)
  variant_count: number; // 1-4 varianty
  output_type: 'image' | 'video'; // Obrázek nebo video
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  selected_model?: string; // Explicitní výběr AI modelu (volitelné)
  cta_elements?: string; // CTA prvky jako text
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4'; // Poměr stran
  quality?: 'low' | 'medium' | 'high' | 'auto'; // Kvalita pro OpenAI GPT Image-1
  branding?: {
    colors?: string;
    fonts?: string;
    tone?: string;
  };
  video_duration?: number; // 5-10 sekund pro video
  user_id?: string;
}

interface GrafikOutput {
  variants: Array<{
    id: string;
    url: string;
    model_used: string;
    style: string;
    metadata: {
      prompt_used: string;
      generation_time: number;
      model_settings: any;
    };
  }>;
  total_generation_time: number;
  recommendations?: string[];
}

// Mapování use-case -> doporučený model a typ výstupu + prompt builder
const USE_CASES: Record<string, { model: string; output_type: 'image' | 'video'; buildPrompt: (r: GrafikRequest) => string; requiresImage?: boolean; setTryOn?: boolean; } > = {
  try_on: {
    model: AI_MODELS.tryon,
    output_type: 'image',
    setTryOn: true,
    requiresImage: true,
    buildPrompt: (r) => r.text_description || 'Virtual clothing try-on'
  },
  interior_photos: {
    model: AI_MODELS.realistic,
    output_type: 'image',
    buildPrompt: (r) => `Hyperrealistic interior photograph with furniture: ${r.text_description}. Studio lighting, commercial photography, natural textures, high-end materials, photorealistic.`
  },
  product_photos: {
    model: AI_MODELS.realistic,
    output_type: 'image',
    buildPrompt: (r) => `Photorealistic product photo in various environments: ${r.text_description}. Professional product photography, crisp focus, soft shadows, realistic reflections.`
  },
  product_video: {
    model: AI_MODELS.video_short,
    output_type: 'video',
    requiresImage: true,
    buildPrompt: (r) => `Create a short product video with music and dynamic captions: ${r.text_description}. Smooth camera motion, high contrast, engaging composition, add concise overlay text and upbeat background music.`
  },
  social_ad: {
    model: AI_MODELS.ultra,
    output_type: 'image',
    buildPrompt: (r) => `Facebook/Instagram ad creative: product, bold headline text and clear CTA button. ${r.text_description}. High contrast, scroll-stopping, conversion-optimized layout.`
  },
  luxury_brand_ad: {
    model: AI_MODELS.ultra,
    output_type: 'image',
    buildPrompt: (r) => `Luxury brand style advertisement: minimalism, premium look, refined typography, subtle lighting. ${r.text_description}. Elegant negative space, sophisticated color palette.`
  },
  billboard_product: {
    model: AI_MODELS.context,
    output_type: 'image',
    requiresImage: true,
    buildPrompt: (r) => `Photorealistic billboard/poster placement in a real street: ${r.text_description}. Realistic perspective, lighting match, natural surroundings.`
  },
  product_infographic: {
    model: AI_MODELS.stylized,
    output_type: 'image',
    buildPrompt: (r) => `Product infographic: show product with highlighted key benefits, clean icons and labeled callouts. ${r.text_description}. Clear hierarchy, legible typography, high contrast.`
  },
  banners_flyers: {
    model: AI_MODELS.standard,
    output_type: 'image',
    buildPrompt: (r) => `Banner/flyer graphic: ${r.text_description}. Clean layout, readable typography, strong focal point, balanced whitespace.`
  },
  photo_edit_inpainting: {
    model: AI_MODELS.context,
    output_type: 'image',
    requiresImage: true,
    buildPrompt: (r) => `Photo editing: ${r.text_description}. Remove background or unwanted objects, seamless inpainting with natural lighting and textures.`
  },
  youtube_tiktok_thumbnail: {
    model: AI_MODELS.ultra,
    output_type: 'image',
    buildPrompt: (r) => `YouTube/TikTok thumbnail in clickbait style: ${r.text_description}. Bold title text, expressive facial/emotional cues if people present, high contrast, vivid colors, thick outlines, strong subject isolation.`
  },
  collage_story: {
    model: AI_MODELS.openai_gpt_image_1,
    output_type: 'image',
    requiresImage: true,
    buildPrompt: (r) => `Create a visual story or collage by mixing and combining multiple images: ${r.text_description}. Seamless integration, coherent narrative flow, creative composition that tells a story or shows progression.`
  }
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Only POST method is allowed' 
    }), {
      status: 405,
      headers: corsHeaders
    });
  }

  try {
    const requestData: GrafikRequest = await req.json();

    // Aplikace use-case (odvodíme model a typ výstupu a případně upravíme flagy)
    const uc = requestData.use_case && USE_CASES[requestData.use_case];
    const resolvedOutputType: 'image' | 'video' = (requestData.output_type as any) || uc?.output_type || 'image';
    const resolvedSelectedModel = requestData.selected_model || uc?.model;
    const resolvedIsTryOn = requestData.use_case === 'try_on' || uc?.setTryOn || false;

    // Propagate resolved flags back to request object for downstream helpers
    requestData.output_type = resolvedOutputType;
    requestData.is_clothing_tryon = resolvedIsTryOn;

    // Validace vstupních dat
    if (requestData.is_clothing_tryon) {
      // Pro clothing try-on jsou povinné 2 obrázky
      if (!requestData.model_image || !requestData.garment_image) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Pro clothing try-on jsou povinné oba obrázky: model_image a garment_image' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }
    } else {
      // Pro běžný režim je povinný text_description
      if (!requestData.text_description?.trim()) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Textové zadání scény je povinné' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }
    }

    if (!requestData.variant_count || requestData.variant_count < 1 || requestData.variant_count > 4) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Počet variant musí být mezi 1-4' 
      }), {
        status: 400,
        headers: corsHeaders
      });
    }

    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    if (!FAL_API_KEY) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'FAL.ai API klíč není nakonfigurován' 
      }), {
        status: 500,
        headers: corsHeaders
      });
    }

    console.log(`🎨 AI Grafik: Generating ${requestData.variant_count} ${resolvedOutputType} variants`);
    console.log(`📝 Description: ${requestData.text_description}`);
    console.log(`🎭 Style: ${requestData.style || 'moderní'}`);
    console.log(`👔 Clothing try-on: ${resolvedIsTryOn ? 'Yes' : 'No'}`);

    const startTime = Date.now();
    const results: GrafikOutput = {
      variants: [],
      total_generation_time: 0,
      recommendations: []
    };

    // Výběr nejlepšího modelu podle účelu / use-case
    const selectedModel = resolvedSelectedModel || selectOptimalModel(requestData);
    console.log(`🤖 Selected AI model: ${selectedModel}`);

    // Speciální handling pro video generování
    if (resolvedOutputType === 'video') {
      // Pro video používáme asynchronní zpracování
      if (!requestData.user_id) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Pro generování videa je vyžadováno přihlášení' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }

      // Validace vstupního obrázku pro image-to-video
      if (!requestData.image_input && (!requestData.image_inputs || requestData.image_inputs.length === 0)) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Pro generování videa je vyžadován vstupní obrázek' 
        }), {
          status: 400,
          headers: corsHeaders
        });
      }

      try {
        // Spustíme video generování asynchronně
        const jobPromises = Array.from({ length: requestData.variant_count }, (_, index) => 
          generateVideoAsync(requestData, selectedModel, index + 1, FAL_API_KEY, requestData.user_id!)
        );

        const jobIds = await Promise.all(jobPromises);

        // Vrátíme úspěšnou odpověď s job IDs
        return new Response(JSON.stringify({
          success: true,
          video_jobs: jobIds.map((jobId, index) => ({
            job_id: jobId,
            variant_index: index + 1,
            status: 'processing'
          })),
          message: 'Video generování bylo spuštěno na pozadí. Výsledky budou dostupné za chvíli.',
          estimated_time: '2-3 minuty'
        }), {
          status: 200,
          headers: corsHeaders,
        });

      } catch (error) {
        console.error('❌ Error submitting video jobs:', error);
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Chyba při spouštění video generování' 
        }), {
          status: 500,
          headers: corsHeaders
        });
      }
    }

    // Pro obrázky používáme synchronní zpracování
    const generationPromises = Array.from({ length: requestData.variant_count }, (_, index) => 
      generateVariant(requestData, selectedModel, index + 1, FAL_API_KEY)
    );

    const variants = await Promise.all(generationPromises);

    // Filtrování úspěšných výsledků
    const successfulVariants = variants.filter(v => v !== null);

    if (successfulVariants.length === 0) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Všechny pokusy o generování selhaly' 
      }), {
        status: 500,
        headers: corsHeaders
      });
    }

    results.variants = successfulVariants;
    results.total_generation_time = Date.now() - startTime;

    // Uložení metadat do databáze pro budoucí doporučení
    if (requestData.user_id) {
      await saveGenerationMetadata(requestData, results);
    }

    // Generování doporučení na základě stylu a úspěšnosti
    results.recommendations = generateRecommendations(requestData, selectedModel);

    console.log(`✅ AI Grafik: Generated ${results.variants.length} variants in ${results.total_generation_time}ms`);

    return new Response(JSON.stringify(results), {
      status: 200,
      headers: corsHeaders,
    });

  } catch (error) {
    console.error('❌ AI Grafik error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Neočekávaná chyba při generování vizuálů' 
    }), {
      status: 500,
      headers: corsHeaders
    });
  }
});

// Výběr optimálního AI modelu podle zadání
function selectOptimalModel(request: GrafikRequest): string {
  const { style, output_type, text_description, is_clothing_tryon, model_image, garment_image, selected_model } = request;
  // Use-case explicit mapping has priority just below explicit selected_model
  if (request.use_case && USE_CASES[request.use_case]) {
    return USE_CASES[request.use_case].model;
  }
  
  // Explicitní výběr modelu má nejvyšší prioritu
  if (selected_model && selected_model.trim() !== '') {
    console.log(`🎯 Using explicitly selected model: ${selected_model}`);
    return selected_model;
  }
  
  // Pokud není explicitní model vybrán, použij automatickou logiku
  console.log(`🤖 Using automatic model selection based on content and style`);
  
  // Pro videa
  if (output_type === 'video') {
    if (text_description?.includes('cinematic') || text_description?.includes('professional')) {
      return AI_MODELS.video_advanced;
    }
    return AI_MODELS.video_short;
  }

  // Pro clothing try-on (pouze pro use-case try_on)
  if (request.use_case === 'try_on' && model_image && garment_image) {
    return AI_MODELS.tryon;
  }
  
  // Fallback detekce clothing try-on pro zpětnou kompatibilitu
  if (text_description && (text_description.includes('oblečení') || 
                      text_description.includes('tričko') || 
                      text_description.includes('košile') ||
                      text_description.includes('dress') ||
                      text_description.includes('outfit'))) {
    return AI_MODELS.tryon;
  }

  // Pro obrázky - preferujeme nové Imagen4 modely
  const isPremiumRequest = text_description.includes('high-end') || 
                          text_description.includes('premium') || 
                          text_description.includes('professional') ||
                          style === 'luxusní';

  const isStylized = style === 'cartoon' || 
                    style === 'techy' || 
                    text_description.includes('stylizovan') ||
                    text_description.includes('ilustrac');

  const isProductScene = text_description.includes('produkt') || 
                         text_description.includes('kancelář') || 
                         text_description.includes('prostředí') ||
                         text_description.includes('reklam');

  const isContextualScene = text_description.includes('kontext') ||
                           text_description.includes('scéna') ||
                           text_description.includes('prostředí') ||
                           text_description.includes('situace') ||
                           text_description.includes('background');

  const isCharacterFocused = text_description.includes('postava') ||
                            text_description.includes('charakter') ||
                            text_description.includes('osoba') ||
                            text_description.includes('člověk') ||
                            text_description.includes('text') ||
                            text_description.includes('nápis') ||
                            text_description.includes('logo') ||
                            text_description.includes('typografie') ||
                            style === 'cartoon';

  const isFastGeneration = text_description.includes('rychl') ||
                          text_description.includes('levn') ||
                          text_description.includes('draft');

  // Hierarchie výběru modelů - preferujeme Imagen4
  if (isPremiumRequest) {
    return AI_MODELS.ultra; // Imagen4 Ultra pro nejvyšší kvalitu ($0.06)
  }
  
    if (isFastGeneration) {
    return AI_MODELS.fast; // Imagen4 Fast pro cost-effective ($0.04)
  }

  if (isCharacterFocused) {
    return AI_MODELS.character; // Ideogram Character pro postavy a texty
  }

  if (isContextualScene) {
    return AI_MODELS.context; // FLUX Pro Kontext pro kontextové scény
  }

  if (isStylized) {
    return AI_MODELS.stylized; // FLUX dev pro stylizované
  }

  if (isProductScene) {
    return AI_MODELS.realistic; // FLUX Pro pro realistické produktové scény
  }

  // Defaultní volba - Imagen4 Standard pro balanced quality
  return AI_MODELS.standard;
}

// Asynchronní video generování s webhook
async function generateVideoAsync(
  request: GrafikRequest,
  model: string,
  variantIndex: number,
  apiKey: string,
  userId: string
): Promise<string> {
  try {
    const prompt = buildOptimizedPrompt(request, variantIndex);
    const modelSettings = getModelSpecificSettings(model, request);
    
    let requestBody: any = {
      prompt: prompt,
      ...modelSettings
    };

    // Pro image-to-video model musíme nahrát vstupní obrázek
    if (request.image_input) {
      const imageUrl = await uploadImageToStorage(request.image_input, `video_input_${variantIndex}.png`);
      if (!imageUrl) {
        throw new Error('Failed to upload input image for video generation');
      }
      requestBody.image_url = imageUrl;
    } else if (request.image_inputs && request.image_inputs.length > 0) {
      const imageUrl = await uploadImageToStorage(request.image_inputs[0], `video_input_${variantIndex}.png`);
      if (!imageUrl) {
        throw new Error('Failed to upload input image for video generation');
      }
      requestBody.image_url = imageUrl;
    } else {
      throw new Error('Image-to-video model requires an input image');
    }

    // Submit async job to FAL.ai
    const response = await fetch(`https://queue.fal.run/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`FAL.ai queue error: ${response.status}`);
    }

    const queueResult = await response.json();
    const requestId = queueResult.request_id;

    // Uložíme job ID do databáze pro polling
    await supabase
      .from('video_generation_jobs')
      .insert({
        job_id: requestId,
        user_id: userId,
        model_used: model,
        prompt: prompt,
        variant_index: variantIndex,
        status: 'processing',
        created_at: new Date().toISOString()
      });

    console.log(`📹 Video generation job ${requestId} submitted for variant ${variantIndex}`);
    return requestId;

  } catch (error) {
    console.error(`❌ Error submitting video job for variant ${variantIndex}:`, error);
    throw error;
  }
}

// Generování jedné varianty
async function generateVariant(
  request: GrafikRequest, 
  model: string, 
  variantIndex: number,
  apiKey: string
): Promise<any | null> {
  try {
    const startTime = Date.now();
    
    // Pro clothing try-on nepotřebujeme prompt
    if (model === AI_MODELS.tryon && request.use_case === 'try_on') {
      console.log(`👔 Generating clothing try-on variant ${variantIndex} using 2 images`);
    } else {
      const prompt = buildOptimizedPrompt(request, variantIndex);
      console.log(`🎨 Generating variant ${variantIndex} with prompt: ${prompt.substring(0, 100)}...`);
    }

    // Konfigurace pro FAL.ai API
    let requestBody: any;
    
    if (model === AI_MODELS.tryon && request.use_case === 'try_on') {
      // Clothing try-on mode: POUZE 2 obrázky podle Fashn API specifikace
      requestBody = {
        model_image: request.model_image, // Base64 data URI osoby/modelu
        garment_image: request.garment_image, // Base64 data URI oblečení
        ...getModelSpecificSettings(model, request)
      };
      
      console.log(`👔 Clothing try-on mode: Using model_image and garment_image parameters`);
    } else {
      // Regular text-to-image mode
      let prompt = buildOptimizedPrompt(request, variantIndex);
      let modelSettings = getModelSpecificSettings(model, request);
      
      // Kontrola pro FLUX Pro Kontext - pokud nemá image_url, použij FLUX Dev
      if (model === AI_MODELS.context && !modelSettings.image_url) {
        console.log('⚠️ FLUX Pro Kontext fallback to FLUX Dev (no reference image)');
        model = AI_MODELS.stylized; // Změníme model na FLUX Dev
        modelSettings = getModelSpecificSettings(model, request); // Získej nová nastavení
      }
      
      // Kontrola pro Ideogram Character - pokud nemá reference_image_urls, použij Imagen4
      if (model === AI_MODELS.character && !modelSettings.reference_image_urls) {
        console.log('⚠️ Ideogram Character fallback to Imagen4 (no input image)');
        model = AI_MODELS.standard; // Změníme model na Imagen4 Standard
        modelSettings = getModelSpecificSettings(model, request); // Získej nová nastavení
      }
      
      // Speciální handling pro různé API formáty s nahráním obrázků do Storage
      if (model === AI_MODELS.character && modelSettings.reference_image_urls) {
        // Ideogram Character: Nahrát obrázky do Storage a získat URL
        console.log('🔄 Uploading images to Supabase Storage for Ideogram Character...');
        
        const uploadedUrls: string[] = [];
        for (let i = 0; i < modelSettings.reference_image_urls.length; i++) {
          const imageUrl = await uploadImageToStorage(modelSettings.reference_image_urls[i], `ideogram_${variantIndex}_${i}.png`);
          if (!imageUrl) {
            console.error(`❌ Failed to upload image ${i} to Storage for Ideogram Character`);
            return null;
          }
          uploadedUrls.push(imageUrl);
        }
        
        requestBody = {
          prompt: prompt,
          reference_image_urls: uploadedUrls,
          guidance_scale: modelSettings.guidance_scale,
          num_images: modelSettings.num_images,
          safety_tolerance: modelSettings.safety_tolerance,
          output_format: modelSettings.output_format,
          aspect_ratio: modelSettings.aspect_ratio
        };
        
      } else if (model === AI_MODELS.context && modelSettings.image_url) {
        // FLUX Pro Kontext: Nahrát obrázek do Storage a získat URL
        console.log('🔄 Uploading image to Supabase Storage for FLUX Pro Kontext...');
        const imageUrl = await uploadImageToStorage(modelSettings.image_url, `flux_kontext_${variantIndex}.png`);
        
        if (!imageUrl) {
          console.error('❌ Failed to upload image to Storage for FLUX Pro Kontext');
          return null;
        }
        
        requestBody = {
          prompt: prompt,
          image_url: imageUrl,
          guidance_scale: modelSettings.guidance_scale,
          num_images: modelSettings.num_images,
          safety_tolerance: modelSettings.safety_tolerance,
          output_format: modelSettings.output_format,
          aspect_ratio: modelSettings.aspect_ratio
        };
        
      } else {
        // Ostatní modely: standardní prompt + negative_prompt
        requestBody = {
          prompt: prompt,
          negative_prompt: buildNegativePrompt(request),
          ...modelSettings
        };
      }
    }

    // Určení API URL a headers podle modelu
    let apiUrl: string;
    let headers: Record<string, string>;
    
    if (model === AI_MODELS.openai_gpt_image_1) {
      // Přímé OpenAI API pro gpt-image-1 model
      const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
      if (!OPENAI_API_KEY) {
        console.error('❌ OpenAI API key not configured');
        return null;
      }
      
      const basePrompt = buildOptimizedPrompt(request, variantIndex);
      const enhancedPrompt = `${basePrompt}. Style: ${request.style || 'modern'}. Create an engaging, scroll-stopping visual for advertising.`;
      const size = request.aspect_ratio === '1:1' ? '1024x1024' : 
                   request.aspect_ratio === '4:5' ? '1536x1024' :
                   request.aspect_ratio === '3:4' ? '1024x1536' : '1536x1024';
      
      // Příprava FormData pro multipart/form-data
      const formData = new FormData();
      
      if (request.image_inputs && request.image_inputs.length > 1) {
        // Multiple Images mixing mode - podporuje až 16 obrázků podle dokumentace
        apiUrl = 'https://api.openai.com/v1/images/edits';
        const imageCount = Math.min(request.image_inputs.length, 16); // Max 16 obrázků
        console.log(`🎨 OpenAI GPT Image-1: Using ${imageCount} of ${request.image_inputs.length} images for mixing`);
        
        // Přidání všech obrázků do FormData s array syntax
        for (let i = 0; i < imageCount; i++) {
          const base64Data = request.image_inputs[i].split(',')[1]; // Remove data:image/...;base64, prefix
          const binaryData = atob(base64Data);
          const bytes = new Uint8Array(binaryData.length);
          for (let j = 0; j < binaryData.length; j++) {
            bytes[j] = binaryData.charCodeAt(j);
          }
          const imageBlob = new Blob([bytes], { type: 'image/png' });
          formData.append('image[]', imageBlob, `image_${i}.png`); // Array syntax
        }
        
        formData.append('model', 'gpt-image-1');
        formData.append('prompt', `${enhancedPrompt}. Mix and combine elements from all ${imageCount} source images into one cohesive design.`);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', request.quality || 'medium');
        
      } else if (request.image_input || (request.image_inputs && request.image_inputs.length === 1)) {
        // Single Image-to-Image editing mode
        apiUrl = 'https://api.openai.com/v1/images/edits';
        console.log('📷 OpenAI GPT Image-1: Single image-to-image mode with prompt');
        
        const singleImageBase64 = request.image_input || request.image_inputs[0];
        
        // Konverze Base64 na Blob
        const base64Data = singleImageBase64.split(',')[1]; // Remove data:image/...;base64, prefix
        const binaryData = atob(base64Data);
        const bytes = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
          bytes[i] = binaryData.charCodeAt(i);
        }
        const imageBlob = new Blob([bytes], { type: 'image/png' });
        
        formData.append('model', 'gpt-image-1');
        formData.append('image', imageBlob, 'image.png');
        formData.append('prompt', enhancedPrompt);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', request.quality || 'medium');
        
      } else {
        // Text-to-Image generation mode
        apiUrl = 'https://api.openai.com/v1/images/generations';
        console.log('🎨 OpenAI GPT Image-1: Text-to-image mode');
        
        formData.append('model', 'gpt-image-1');
        formData.append('prompt', enhancedPrompt);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', request.quality || 'medium');
      }
      
      // Headers pro multipart/form-data (bez Content-Type - browser ho nastaví automaticky)
      headers = {
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      };
      
      // requestBody je nyní FormData místo JSON objektu
      requestBody = formData;
    } else {
      // FAL.ai API pro ostatní modely
      apiUrl = `https://fal.run/${model}`;
      headers = {
        'Authorization': `Key ${apiKey}`,
        'Content-Type': 'application/json',
      };
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: model === AI_MODELS.openai_gpt_image_1 ? requestBody : JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      const providerName = model === AI_MODELS.openai_gpt_image_1 ? 'OpenAI' : 'FAL.ai';
      console.error(`❌ ${providerName} API error for variant ${variantIndex}:`, response.status, errorText);
      return null;
    }

    const result = await response.json();
    const generationTime = Date.now() - startTime;

    // Extrakce URL z odpovědi (může se lišit podle modelu)
    let outputUrl: string;
    
    if (model === AI_MODELS.openai_gpt_image_1) {
      // OpenAI Image Generation API response format: { data: [{ url: "..." | b64_json: "..." }] }
      if (result.data && Array.isArray(result.data) && result.data[0]) {
        const imageData = result.data[0];
        if (imageData.url) {
          outputUrl = imageData.url;
          console.log(`✅ OpenAI gpt-image-1 URL extracted: ${outputUrl}`);
        } else if (imageData.b64_json) {
          // Convert base64 to data URI
          outputUrl = `data:image/png;base64,${imageData.b64_json}`;
          console.log(`✅ OpenAI gpt-image-1 base64 converted to data URI`);
        } else {
          console.error('❌ No URL or b64_json in OpenAI response:', imageData);
          return null;
        }
      } else {
        console.error('❌ Unexpected OpenAI Image Generation response format:', result);
        return null;
      }
    } else if (model === AI_MODELS.tryon) {
      // Fashn Try-On API response format: { images: [{ url: "...", ... }] }
      if (result.images && Array.isArray(result.images) && result.images[0]?.url) {
        outputUrl = result.images[0].url;
        console.log(`✅ Fashn Try-On URL extracted: ${outputUrl}`);
      } else {
        console.error('❌ Unexpected Fashn Try-On response format:', result);
        return null;
      }
    } else if (result.images && Array.isArray(result.images)) {
      outputUrl = result.images[0].url || result.images[0];
    } else if (result.video) {
      outputUrl = result.video.url || result.video;
    } else if (result.url) {
      outputUrl = result.url;
    } else {
      console.error('❌ Unexpected API response format:', result);
      return null;
    }

    return {
      id: `variant_${variantIndex}_${Date.now()}`,
      url: outputUrl,
      model_used: model,
      style: request.style || 'moderní',
      metadata: {
        prompt_used: model === AI_MODELS.tryon && request.use_case === 'try_on'
          ? 'Clothing try-on (image-based)' 
          : (requestBody.prompt || 'No prompt'),
        generation_time: generationTime,
        model_settings: requestBody
      }
    };

  } catch (error) {
    console.error(`❌ Error generating variant ${variantIndex}:`, error);
    return null;
  }
}

// Vytvoření optimalizovaného promptu
function buildOptimizedPrompt(request: GrafikRequest, variantIndex: number): string {
  const { 
    text_description, 
    style = 'moderní', 
    cta_elements, 
    branding,
    is_clothing_tryon 
  } = request;

  // If a use-case is provided, use its specialized prompt builder
  if (request.use_case && USE_CASES[request.use_case]) {
    try {
      return USE_CASES[request.use_case].buildPrompt(request);
    } catch (_e) {
      // Fallback to default flow if anything fails
    }
  }

  // Pro clothing try-on nepoužíváme text prompt, ale obrázky
  if (request.use_case === 'try_on') {
    // Clothing try-on models obvykle nepotřebují text prompt, používají jen obrázky
    return text_description || 'Virtual clothing try-on';
  }

  let prompt = `Professional scroll-stopping visual design: ${text_description}`;

  // Přidání stylu
  const styleDescriptions = {
    'moderní': 'clean, minimalist, contemporary design with high contrast',
    'luxusní': 'premium, sophisticated, elegant with luxury aesthetics',
    'lifestyle': 'natural, lifestyle photography, authentic and relatable',
    'cartoon': 'stylized, illustrated, playful and engaging cartoon style',
    'cinematic': 'dramatic lighting, cinematic composition, movie-like quality',
    'techy': 'futuristic, digital, high-tech appearance with modern elements',
    'jiný': 'unique and creative visual approach'
  };

  prompt += `, ${styleDescriptions[style as keyof typeof styleDescriptions] || 'professional and engaging'}`;

  // Přidání CTA prvků
  if (cta_elements) {
    prompt += `, featuring ${cta_elements}`;
  }

  // Přidání brandingu
  if (branding?.colors) {
    prompt += `, color scheme: ${branding.colors}`;
  }

  // Specifikace pro různé varianty
  const variantModifiers = [
    'with perfect composition and visual hierarchy',
    'emphasizing the main subject with creative background',
    'using dynamic angles and compelling visual flow',
    'featuring optimal contrast and eye-catching elements'
  ];

  prompt += `, ${variantModifiers[variantIndex - 1] || variantModifiers[0]}`;

  // Obecné požadavky pro scroll-stopping efekt
  prompt += ', professional commercial photography quality, high resolution, perfect lighting, designed to stop scrolling, highly engaging, conversion-optimized visual';

  return prompt;
}

// Negativní prompt pro lepší kvalitu
function buildNegativePrompt(request: GrafikRequest): string {
  let negativePrompt = 'blurry, low quality, pixelated, distorted, ugly, bad composition, poor lighting, watermark, text overlay, amateur photography';
  
  if (request.output_type === 'video') {
    negativePrompt += ', shaky camera, poor motion, artifacts, low framerate';
  }

  return negativePrompt;
}

// Nastavení specifická pro různé modely
function getModelSpecificSettings(model: string, request: GrafikRequest): any {
  const aspectRatioMap = {
    '1:1': { width: 1024, height: 1024 },
    '4:5': { width: 816, height: 1024 },
    '16:9': { width: 1344, height: 768 },
    '3:4': { width: 768, height: 1024 }
  };

  const dimensions = aspectRatioMap[request.aspect_ratio || '16:9'];

  if (model.includes('video')) {
    // Kling video podporuje pouze 5 nebo 10 sekund
    const validDuration = request.video_duration === 10 ? 10 : 5; // Default 5s
    return {
      duration: validDuration,
      fps: 24,
      motion_strength: 0.8,
      ...dimensions
    };
  }

  // Speciální nastavení pro FLUX Pro Kontext - vyžaduje image_url (podle dokumentace)
  if (model === AI_MODELS.context) {
    const settings: any = {
      guidance_scale: 3.5,
      num_images: 1,
      safety_tolerance: "2",
      output_format: "jpeg",
      aspect_ratio: request.aspect_ratio || "1:1"
    };
    
    // FLUX Pro Kontext vyžaduje image_url parametr (ne reference_image_urls)
    if (request.image_input) {
      settings.image_url = request.image_input;  // Bude nahrazeno URL ze Storage
    } else if (request.image_inputs && request.image_inputs.length > 0) {
      settings.image_url = request.image_inputs[0];  // Bude nahrazeno URL ze Storage
    }
    // Jinak necháme settings.image_url undefined pro fallback detekci
    
    return settings;
  }

  // Speciální nastavení pro Ideogram Character - vyžaduje reference_image_urls (podle chyby 422)
  if (model === AI_MODELS.character) {
    const settings: any = {
      guidance_scale: 3.5,
      num_images: 1,
      safety_tolerance: "2",
      output_format: "jpeg",
      aspect_ratio: request.aspect_ratio || "1:1"
    };
    
    // Ideogram Character vyžaduje reference_image_urls parametr (pole URL)
    if (request.image_input) {
      settings.reference_image_urls = [request.image_input];  // Bude nahrazeno URL ze Storage
    } else if (request.image_inputs && request.image_inputs.length > 0) {
      settings.reference_image_urls = request.image_inputs;  // Bude nahrazeno URL ze Storage
    }
    // Jinak necháme settings.reference_image_urls undefined pro fallback detekci
    
    return settings;
  }

  // Pro ostatní obrázky
  return {
    ...dimensions,
    num_inference_steps: model.includes('lightning') ? 8 : 25,
    guidance_scale: 7.5,
    num_images: 1,
    safety_checker: true
  };
}

// Uložení metadat pro budoucí doporučení
async function saveGenerationMetadata(request: GrafikRequest, results: GrafikOutput): Promise<void> {
  try {
    const metadata = {
      user_id: request.user_id,
      agent_type: 'grafik',
      input_description: request.text_description,
      style: request.style,
      output_type: request.output_type,
      variant_count: request.variant_count,
      successful_variants: results.variants.length,
      total_generation_time: results.total_generation_time,
      models_used: [...new Set(results.variants.map(v => v.model_used))],
      aspect_ratio: request.aspect_ratio,
      created_at: new Date().toISOString()
    };

    await supabase
      .from('grafik_generations')
      .insert({
        user_id: request.user_id,
        prompt: request.use_case === 'try_on'
          ? 'Clothing try-on (image-based)' 
          : (request.text_description || 'No description'),
        style: request.style,
        output_type: request.output_type,
        aspect_ratio: request.aspect_ratio,
        cta_elements: request.cta_elements,
        branding_preference: request.branding,
        generated_urls: results.variants.map(v => v.url),
        used_model: results.variants[0]?.model_used,
        total_generation_time: results.total_generation_time,
        variant_count: request.variant_count,
        visual_keywords: extractVisualKeywords(request.text_description, request.style),
        is_clothing_tryon: request.use_case === 'try_on' || false
      });

  } catch (error) {
    console.error('❌ Error saving generation metadata:', error);
    // Nevyhazujeme chybu, je to jen logging
  }
}

// Extrakce vizuálních klíčových slov pro budoucí doporučení
function extractVisualKeywords(description: string, style?: string): string[] {
  const keywords: string[] = [];
  
  // Základní klíčová slova ze stylu
  if (style) {
    keywords.push(style);
  }
  
  // Extrakce klíčových slov z popisu
  const productKeywords = ['produkt', 'laptop', 'telefon', 'kancelář', 'prostředí'];
  const actionKeywords = ['koupit', 'vyzkoušet', 'objednat', 'navštívit'];
  
  productKeywords.forEach(keyword => {
    if (description.toLowerCase().includes(keyword)) {
      keywords.push(keyword);
    }
  });
  
  actionKeywords.forEach(keyword => {
    if (description.toLowerCase().includes(keyword)) {
      keywords.push(`cta_${keyword}`);
    }
  });
  
  return keywords;
}

// Generování doporučení pro uživatele
function generateRecommendations(request: GrafikRequest, selectedModel: string): string[] {
  // Vždy vrátíme pevná doporučení pro nejlepší výsledky
  const recommendations: string[] = [
    "🎯 Buďte konkrétní: Místo 'notebook' napište 'MacBook Pro na dřevěném stole v moderní kanceláři s velkými okny'",
    "🌈 Popište atmosféru: 'teplé večerní světlo', 'dramatické stíny', 'minimalistické pozadí', 'profesionální prostředí'",
    "💡 Použijte emocí: 'inspirativní', 'důvěryhodný', 'luxusní', 'energický' - tyto slova zlepší výsledek",
    "📐 Kompozice je klíčová: Zmiňte 'centr kompozice', 'rule of thirds', 'bokeh pozadí' pro profesionální vzhled",
    "🔥 Pro scroll-stopping efekt: 'vysoký kontrast', 'ostré detaily', 'živé barvy', 'eye-catching'"
  ];

  // Přidáme specifická doporučení podle kontextu
  if (request.variant_count < 3) {
    recommendations.unshift("⚡ Vygenerujte 3-4 varianty - získáte různé úhly a kompozice pro lepší výběr");
  }

  if (!request.cta_elements) {
    recommendations.push("🎪 Přidejte CTA prvky: 'tlačítko Koupit nyní', 'text Sleva 30%', 'šipka směřující k produktu'");
  }

  if (!request.branding?.colors) {
    recommendations.push("🎨 Definujte barvy brandingu: 'modrá a bílá', 'zlatá a černá', '#FF6B35 oranžová' pro konzistenci");
  }

  // Model-specifická doporučení
  if (selectedModel.includes('imagen4/preview/ultra')) {
    recommendations.push("💎 Imagen4 Ultra aktivní! Využijte slova 'studio lighting', 'commercial photography', 'high-end' pro maximální kvalitu");
  } else if (selectedModel.includes('imagen4/preview/fast')) {
    recommendations.push("⚡ Imagen4 Fast použit - pro ještě lepší výsledky zkuste klíčová slova 'premium', 'professional', 'detailed'");
  } else if (selectedModel.includes('flux/dev')) {
    recommendations.push("🎨 FLUX model pro stylizované výsledky - experimentujte s 'artistic style', 'creative lighting', 'unique perspective'");
  } else if (selectedModel.includes('flux-pro/kontext')) {
    if (!request.image_input && (!request.image_inputs || request.image_inputs.length === 0)) {
      recommendations.push("⚠️ FLUX Pro Kontext vyžaduje vstupní obrázek! Nahrajte obrázek pro kontextové úpravy a transformace");
    } else {
      recommendations.push("🏞️ FLUX Pro Kontext aktivní! Provádí kontextové úpravy na základě vašeho vstupního obrázku. Obrázek byl nahrán do úložiště.");
    }
  } else if (selectedModel.includes('ideogram/character')) {
    if (!request.image_input && (!request.image_inputs || request.image_inputs.length === 0)) {
      recommendations.push("⚠️ Ideogram Character vyžaduje vstupní obrázek postavy! Nahrajte obrázek pro konzistentní generování charakterů");
    } else {
      recommendations.push("👤 Ideogram Character aktivní! Generuje konzistentní postavy na základě vašeho referenčního obrázku. Obrázek byl nahrán do úložiště.");
    }
  }

  if (selectedModel.includes('fashn/tryon')) {
    recommendations.push("👔 Clothing Try-On aktivní! Popište přesně: 'červené polo tričko', 'tmavě modré džíny', 'bílé tenisky'");
  }

  if (selectedModel.includes('gpt-image-1')) {
    if (request.image_inputs && request.image_inputs.length > 1) {
      const imageCount = Math.min(request.image_inputs.length, 16);
      recommendations.push(`🎨 OpenAI GPT Image-1 mixing ${imageCount} obrázků! Popište jak je zkombinovat: 'spojit elementy z všech obrázků', 'vytvořit koláž', 'mix stylů a kompozic'`);
      if (request.image_inputs.length > 16) {
        recommendations.push(`⚠️ Poznámka: OpenAI podporuje max 16 obrázků, použiji prvních ${imageCount} z ${request.image_inputs.length}`);
      }
    } else if (request.image_input || (request.image_inputs && request.image_inputs.length === 1)) {
      recommendations.push("🤖 OpenAI GPT Image-1 image-to-image! Popište změny: 'změň pozadí na tmavé', 'přidej světelné efekty', 'upravit styl na vintage'");
    } else {
      recommendations.push("🤖 OpenAI GPT Image-1 text-to-image! Využijte popisná slova jako 'photorealistic', 'detailed texture', 'studio quality' pro nejlepší výsledky");
    }
  }

  // Praktické tipy podle typu obsahu
  if (request.aspect_ratio === '16:9') {
    recommendations.push("🖥️ Formát 16:9 je ideální pro YouTube thumbnails a webové bannery");
  } else if (request.aspect_ratio === '1:1') {
    recommendations.push("📱 Čtvercový formát 1:1 perfektní pro Instagram posty a profilové obrázky");
  } else if (request.aspect_ratio === '4:5') {
    recommendations.push("📸 Formát 4:5 nejlepší pro Instagram Stories a Facebook posty s vysokou engagement");
  }

  return recommendations.slice(0, 6); // Omezíme na 6 nejdůležitějších tipů
}