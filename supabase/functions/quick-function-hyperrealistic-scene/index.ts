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

// Hyperrealistic Scene specific models
const AI_MODELS = {
  flux_pro_ultra: 'fal-ai/flux-pro/v1.1-ultra',
  flux_pro_kontext: 'fal-ai/flux-pro/kontext',
  imagen4_ultra: 'fal-ai/imagen4/preview/ultra',
  imagen4_standard: 'fal-ai/imagen4/preview',
  openai_gpt_image_1: 'gpt-image-1',  // GPT Image 1 pro generování obrázků
};

// Interface for Hyperrealistic Scene request
interface HyperrealisticRequest {
  text_description: string;
  variant_count: number; // 1-4
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cinematic' | 'jiný';
  selected_model?: string;
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  cta_elements?: string;
  branding_preference?: any;
  image_input_url?: string; // Pro FLUX Pro Kontext
  image_inputs?: string[]; // Array of base64 images for OpenAI mixing
  quality?: 'low' | 'medium' | 'high'; // Pro OpenAI GPT Image-1
  user_id?: string;
}

interface HyperrealisticVariant {
  id: string;
  url: string;
  model_used: string;
  style: string;
  metadata: {
    prompt_used: string;
    generation_time: number;
    model_settings: any;
  };
}

interface HyperrealisticOutput {
  variants: HyperrealisticVariant[];
  total_generation_time: number;
  recommendations: string[];
}

// Shared error logging utility
function createErrorResponse(
  error: Error,
  context: string,
  statusCode: number = 500,
  userMessage?: string
): Response {
  console.error(`❌ Error in ${context}:`, {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString()
  });

  return new Response(
    JSON.stringify({
      success: false,
      error: userMessage || error.message,
      context,
      timestamp: new Date().toISOString()
    }),
    {
      status: statusCode,
      headers: corsHeaders
    }
  );
}

// Helper function to upload base64 image to storage and get public URL
async function uploadBase64ToStorage(base64Image: string, fileName: string): Promise<string | null> {
  try {
    // Remove data URL prefix if present
    const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;
    
    // Convert base64 to bytes
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const uniqueFileName = `hyperrealistic-scene/input/${timestamp}_${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('public-images')
      .upload(uniqueFileName, bytes, {
        contentType: 'image/png',
        cacheControl: '3600'
      });
    
    if (error) {
      console.error('❌ Base64 upload error:', error);
      return null;
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('public-images')
      .getPublicUrl(uniqueFileName);
    
    if (!urlData?.publicUrl) {
      console.error('❌ Failed to get public URL for base64 image');
      return null;
    }
    
    console.log(`✅ Base64 image uploaded: ${urlData.publicUrl}`);
    return urlData.publicUrl;
  } catch (error) {
    console.error('❌ Error uploading base64 to storage:', error);
    return null;
  }
}

// Helper function to upload image from URL to Supabase Storage
async function uploadImageToStorage(imageUrl: string, fileName: string): Promise<string | null> {
  try {
    console.log(`📥 Downloading image from URL: ${imageUrl}`);
    
    const response = await fetch(imageUrl);
    if (!response.ok) {
      console.error(`❌ Failed to download image: ${response.status} ${response.statusText}`);
      return null;
    }
    
    const imageBuffer = await response.arrayBuffer();
    const bytes = new Uint8Array(imageBuffer);
    
    const timestamp = Date.now();
    const uniqueFileName = `hyperrealistic-scene/${timestamp}_${fileName}`;
    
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
    
    const { data: urlData } = supabase.storage
      .from('public-images')
      .getPublicUrl(uniqueFileName);
    
    if (!urlData?.publicUrl) {
      console.error('❌ Failed to get public URL from Supabase Storage');
      return null;
    }
    
    console.log(`✅ Image uploaded to Supabase Storage: ${urlData.publicUrl}`);
    return urlData.publicUrl;
  } catch (error) {
    console.error('❌ Error uploading image to storage:', error);
    return null;
  }
}



// Select optimal model for hyperrealistic scenes - ALWAYS OpenAI GPT Image-1
function selectOptimalModel(request: HyperrealisticRequest): string {
  console.log('🔍 Hyperrealistic Scene: Always using OpenAI GPT Image-1 for consistent results');
  console.log('📝 Request:', {
    image_inputs_count: request.image_inputs?.length || 0,
    has_single_image: !!request.image_input_url,
    style: request.style
  });
  
  // Hyperrealistic scene use-case ALWAYS uses OpenAI GPT Image-1
  console.log(`🎨 Using OpenAI GPT Image-1 for hyperrealistic scene generation`);
  return AI_MODELS.openai_gpt_image_1;
}

// Build optimized prompt for hyperrealistic scenes
function buildOptimizedPrompt(request: HyperrealisticRequest): string {
  let basePrompt = request.text_description;
  
  // Style enhancements for hyperrealistic scenes
  const stylePrompts = {
    'moderní': 'modern, clean, contemporary style, hyperrealistic',
    'luxusní': 'luxury, premium, high-end, sophisticated, hyperrealistic quality',
    'lifestyle': 'lifestyle, natural, authentic, hyperrealistic, relatable',
    'cinematic': 'cinematic, dramatic lighting, film-like quality, hyperrealistic',
    'jiný': 'hyperrealistic, detailed, professional'
  };
  
  if (request.style && stylePrompts[request.style]) {
    basePrompt += `, ${stylePrompts[request.style]}`;
  } else {
    basePrompt += ', hyperrealistic, detailed, professional';
  }
  
  // CTA elements
  if (request.cta_elements) {
    basePrompt += `, ${request.cta_elements}`;
  }
  
  // Branding considerations
  if (request.branding_preference) {
    if (request.branding_preference.colors) {
      basePrompt += `, using colors: ${request.branding_preference.colors}`;
    }
    if (request.branding_preference.tone) {
      basePrompt += `, ${request.branding_preference.tone} tone`;
    }
  }
  
  // Hyperrealistic quality indicators
  basePrompt += ', ultra-realistic, photorealistic, 8K resolution, sharp focus, perfect lighting';
  
  return basePrompt;
}

// Generate single hyperrealistic variant
async function generateHyperrealisticVariant(
  request: HyperrealisticRequest,
  variantIndex: number,
  falApiKey: string
): Promise<HyperrealisticVariant | null> {
  try {
    const startTime = Date.now();
    
    const selectedModel = selectOptimalModel(request);
    console.log(`🏞️ Generating hyperrealistic variant ${variantIndex} using model: ${selectedModel}`);

    let requestBody: any;
    let apiUrl: string;
    let headers: Record<string, string>;
    
    if (selectedModel === AI_MODELS.openai_gpt_image_1) {
      // Přímé OpenAI API pro gpt-image-1 model
      const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
      if (!OPENAI_API_KEY) {
        console.error('❌ OpenAI API key not configured');
        return null;
      }
      
      const basePrompt = buildOptimizedPrompt(request);
      
      // OpenAI GPT Image-1 podporované velikosti
      const sizeMapping = {
        '1:1': '1024x1024',    // Square
        '4:5': '1024x1536',    // Portrait (není přesně 4:5, ale nejbližší)
        '16:9': '1536x1024',   // Landscape (není přesně 16:9, ale nejbližší)
        '3:4': '1024x1536'     // Portrait
      };
      const size = sizeMapping[request.aspect_ratio || '1:1'] || '1024x1024';
      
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
        formData.append('prompt', `${basePrompt}. Mix and combine elements from all ${imageCount} source images into one cohesive hyperrealistic design.`);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', request.quality || 'high');
        
      } else if (request.image_input_url || (request.image_inputs && request.image_inputs.length === 1)) {
        // Single Image-to-Image editing mode
        apiUrl = 'https://api.openai.com/v1/images/edits';
        console.log('📷 OpenAI GPT Image-1: Single image-to-image mode with prompt');
        
        const singleImageBase64 = request.image_input_url || request.image_inputs![0];
        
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
        formData.append('prompt', basePrompt);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', request.quality || 'high');
        
      } else {
        // Text-to-Image generation mode
        apiUrl = 'https://api.openai.com/v1/images/generations';
        console.log('🎨 OpenAI GPT Image-1: Text-to-image mode for hyperrealistic scene');
        
        // Pro text-to-image používáme JSON
        requestBody = {
          model: 'gpt-image-1',
          prompt: basePrompt,
          n: 1,
          size: size,
          quality: request.quality || 'high'
        };
        
        // Headers pro JSON
        headers = {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        };
        
        // Pro text-to-image mode nepoužíváme FormData
        requestBody = requestBody;
      }
      
      // Headers pro multipart/form-data (bez Content-Type - browser ho nastaví automaticky)
      if (apiUrl.includes('/edits')) {
        headers = {
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        };
        requestBody = formData;
      }
    } else {
      // FAL.ai API pro ostatní modely
      requestBody = {
        prompt: buildOptimizedPrompt(request),
        num_images: 1
      };

      // Model-specific configurations
      if (selectedModel.includes('imagen4')) {
        requestBody.aspect_ratio = request.aspect_ratio || '16:9';
        requestBody.guidance_scale = 8.0 + (Math.random() * 2.0); // 8.0-10.0 for high quality
        requestBody.num_inference_steps = 25 + Math.floor(Math.random() * 15); // 25-40
      } else if (selectedModel.includes('flux')) {
        requestBody.aspect_ratio = request.aspect_ratio || '16:9';
        requestBody.guidance_scale = 4.0 + (Math.random() * 2); // 4.0-6.0
        requestBody.num_inference_steps = 30 + Math.floor(Math.random() * 20); // 30-50
        
        // FLUX Pro Kontext requires image input
        if (selectedModel.includes('kontext') && request.image_input_url) {
          requestBody.image_url = request.image_input_url;
          console.log(`🖼️ Using image input for FLUX Pro Kontext: ${request.image_input_url}`);
        }
      }

      apiUrl = `https://fal.run/${selectedModel}`;
      headers = {
        'Authorization': `Key ${falApiKey}`,
        'Content-Type': 'application/json',
      };
    }

    console.log(`🚀 Calling API with model ${selectedModel}`);
    if (selectedModel !== AI_MODELS.openai_gpt_image_1 || !apiUrl.includes('/edits')) {
      console.log(`📋 Request body:`, JSON.stringify(requestBody, null, 2));
    }
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: selectedModel === AI_MODELS.openai_gpt_image_1 && apiUrl.includes('/edits') ? requestBody : JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      const providerName = selectedModel === AI_MODELS.openai_gpt_image_1 ? 'OpenAI' : 'FAL.ai';
      console.error(`❌ ${providerName} API error for variant ${variantIndex}:`, response.status, errorText);
      return null;
    }

    const result = await response.json();
    const generationTime = Date.now() - startTime;

    console.log(`⏱️ Variant ${variantIndex} generated in ${generationTime}ms`);

    let outputUrl: string;
    
    if (selectedModel === AI_MODELS.openai_gpt_image_1) {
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
        console.error('❌ Unexpected OpenAI response format:', result);
        return null;
      }
    } else {
      // FAL.ai response format
      if (result.images && Array.isArray(result.images) && result.images[0]?.url) {
        outputUrl = result.images[0].url;
        console.log(`✅ Hyperrealistic scene URL extracted: ${outputUrl}`);
      } else {
        console.error('❌ Unexpected FAL.ai response format:', result);
        return null;
      }
    }

    // Upload generated image to our storage for long-term persistence
    if (selectedModel === AI_MODELS.openai_gpt_image_1 && outputUrl.startsWith('data:')) {
      // Pro base64 data URI musíme použít jinou upload funkci
      const storedUrl = await uploadBase64ToStorage(outputUrl, `hyperrealistic_variant_${variantIndex}.png`);
      if (storedUrl) {
        outputUrl = storedUrl;
        console.log(`✅ Variant ${variantIndex} stored in Supabase Storage: ${outputUrl}`);
      }
    } else {
      // Pro URL můžeme použít původní funkci
      const storedUrl = await uploadImageToStorage(outputUrl, `hyperrealistic_variant_${variantIndex}.png`);
      if (storedUrl) {
        outputUrl = storedUrl;
        console.log(`✅ Variant ${variantIndex} stored in Supabase Storage: ${outputUrl}`);
      }
    }

    return {
      id: `hyperrealistic_variant_${variantIndex}_${Date.now()}`,
      url: outputUrl,
      model_used: selectedModel,
      style: request.style || 'moderní',
      metadata: {
        prompt_used: buildOptimizedPrompt(request),
        generation_time: generationTime,
        model_settings: selectedModel === AI_MODELS.openai_gpt_image_1 ? 'OpenAI FormData' : requestBody
      }
    };
  } catch (error) {
    console.error(`❌ Error generating hyperrealistic variant ${variantIndex}:`, error);
    return null;
  }
}

// Save generation metadata to database
async function saveGenerationMetadata(request: HyperrealisticRequest, results: HyperrealisticOutput): Promise<void> {
  try {
    if (!request.user_id) {
      console.log('⚠️ No user_id provided, skipping database save');
      return;
    }

    console.log('💾 Saving Hyperrealistic Scene metadata to database...');
    await supabase
      .from('grafik_generations')
      .insert({
        user_id: request.user_id,
        prompt: request.text_description,
        style: request.style,
        output_type: 'image',
        aspect_ratio: request.aspect_ratio || '16:9',
        cta_elements: request.cta_elements,
        branding_preference: request.branding_preference,
        generated_urls: results.variants.map(v => v.url),
        used_model: results.variants[0]?.model_used,
        total_generation_time: results.total_generation_time,
        variant_count: request.variant_count,
        visual_keywords: ['hyperrealistic', 'scene', 'professional', 'high-quality'],
        is_clothing_tryon: false,
        image_input_url: request.image_input_url,
        created_at: new Date().toISOString()
      });

    console.log('✅ Generation metadata saved to database');
  } catch (error) {
    console.error('❌ Error saving generation metadata:', error);
    // Don't throw error, it's just logging
  }
}

// Generate recommendations based on the request
function generateRecommendations(request: HyperrealisticRequest): string[] {
  const recommendations: string[] = [];
  
  recommendations.push("🏞️ Hyperrealistické scény vytvořeny! Pro nejlepší výsledky používejte detailní popisy prostředí");
  
  if (request.style) {
    recommendations.push(`🎨 Styl '${request.style}' optimalizován pro hyperrealistické scény`);
  }
  
  if (request.image_input_url) {
    recommendations.push("🖼️ Vstupní obrázek použit pro kontextové generování - FLUX Pro Kontext vytváří úpravy na základě vašeho obrázku");
  } else {
    recommendations.push("💡 Tip: Nahrajte vstupní obrázek pro kontextové úpravy pomocí FLUX Pro Kontext");
  }
  
  recommendations.push("⚡ Pro ještě lepší výsledky zkuste klíčová slova: 'studio lighting', 'professional photography', 'ultra detailed'");
  
  return recommendations;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return createErrorResponse(
      new Error('Only POST method is allowed'),
      'quick-function-hyperrealistic-scene method validation',
      405,
      'Pouze POST metoda je povolena'
    );
  }

  try {
    const requestData: HyperrealisticRequest = await req.json();

    console.log('🏞️ Hyperrealistic Scene Request received');

    // Validation
    if (!requestData.text_description) {
      return createErrorResponse(
        new Error('Missing text description'),
        'quick-function-hyperrealistic-scene validation',
        400,
        'Popis scény je povinný'
      );
    }

    if (!requestData.variant_count || requestData.variant_count < 1 || requestData.variant_count > 4) {
      return createErrorResponse(
        new Error('Invalid variant count'),
        'quick-function-hyperrealistic-scene validation',
        400,
        'Počet variant musí být mezi 1-4'
      );
    }

    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    if (!FAL_API_KEY) {
      return createErrorResponse(
        new Error('FAL_API_KEY not configured'),
        'quick-function-hyperrealistic-scene configuration',
        500,
        'FAL.ai API klíč není nakonfigurován'
      );
    }

    console.log(`🏞️ Hyperrealistic Scene: Generating ${requestData.variant_count} variants`);
    console.log(`📝 Description: ${requestData.text_description}`);
    console.log(`🎭 Style: ${requestData.style || 'moderní'}`);

    const startTime = Date.now();
    const results: HyperrealisticOutput = {
      variants: [],
      total_generation_time: 0,
      recommendations: []
    };

    // Generate variants in parallel
    const variantPromises: Promise<HyperrealisticVariant | null>[] = [];
    for (let i = 0; i < requestData.variant_count; i++) {
      variantPromises.push(generateHyperrealisticVariant(requestData, i + 1, FAL_API_KEY));
    }

    const variantResults = await Promise.all(variantPromises);
    
    // Filter out null results
    for (const variant of variantResults) {
      if (variant) {
        results.variants.push(variant);
      }
    }

    if (results.variants.length === 0) {
      return createErrorResponse(
        new Error('Failed to generate any variants'),
        'quick-function-hyperrealistic-scene generation',
        500,
        'Nepodařilo se vygenerovat žádné varianty. Zkuste to prosím znovu.'
      );
    }

    results.total_generation_time = Date.now() - startTime;
    results.recommendations = generateRecommendations(requestData);

    console.log(`✅ Hyperrealistic Scene completed: ${results.variants.length}/${requestData.variant_count} variants in ${results.total_generation_time}ms`);

    // Save generation metadata to database
    await saveGenerationMetadata(requestData, results);

    return new Response(JSON.stringify({
      success: true,
      data: results
    }), {
      status: 200,
      headers: corsHeaders
    });

  } catch (error) {
    console.error('❌ Hyperrealistic Scene error:', error);
    return createErrorResponse(
      error,
      'quick-function-hyperrealistic-scene processing',
      500,
      'Chyba při generování hyperrealistických scén'
    );
  }
});
