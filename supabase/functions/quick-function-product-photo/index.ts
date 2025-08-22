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
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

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
    const uniqueFileName = `product-photo/input/${timestamp}_${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('public-images')
      .upload(uniqueFileName, bytes, {
        contentType: 'image/png',
        cacheControl: '3600',
        upsert: true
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

// Helper function to upload image from URL or data URI to Supabase Storage
async function uploadImageToStorage(imageUrl: string, fileName: string): Promise<string | null> {
  try {
    let imageBytes: ArrayBuffer;
    
    if (imageUrl.startsWith('data:')) {
      // Handle data URI (base64)
      console.log('🔄 Processing data URI...');
      const base64Data = imageUrl.split(',')[1];
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      imageBytes = bytes.buffer;
    } else {
      // Handle regular URL
      console.log('🔄 Fetching from URL...');
      const response = await fetch(imageUrl);
      if (!response.ok) {
        console.error(`❌ Failed to fetch image: ${response.status} ${response.statusText}`);
        return null;
      }
      imageBytes = await response.arrayBuffer();
    }
    
    const timestamp = Date.now();
    const uniqueFileName = `product-photo/output/${timestamp}_${fileName}`;
    
    const { data, error } = await supabase.storage
      .from('public-images')
      .upload(uniqueFileName, imageBytes, {
        contentType: 'image/png',
        cacheControl: '3600',
        upsert: true
      });
    
    if (error) {
      console.error('❌ Image upload error:', error);
      return null;
    }
    
    const { data: urlData } = supabase.storage
      .from('public-images')
      .getPublicUrl(uniqueFileName);
    
    if (!urlData?.publicUrl) {
      console.error('❌ Failed to get public URL');
      return null;
    }
    
    console.log(`✅ Image uploaded: ${urlData.publicUrl}`);
    return urlData.publicUrl;
  } catch (error) {
    console.error('❌ Error uploading image to storage:', error);
    return null;
  }
}

// AI Models for product photos - only 4 selected models
const AI_MODELS = {
  // OpenAI GPT Image 1
  gpt_image_1: 'gpt-image-1',
  
  // Fal AI models
  imagen4_standard: 'fal-ai/imagen4/preview',           // Balanced quality
  flux_pro_context: 'fal-ai/flux-pro/kontext',         // Context aware generation  
  ideogram_character: 'fal-ai/ideogram/character',     // Character focused
};

interface ProductPhotoRequest {
  scene_description: string;      // Required scene description
  product_images?: string[];      // 0-10 base64 encoded images
  ai_model: 'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character';  // Model selection
  style?: 'modern' | 'luxury' | 'lifestyle' | 'minimal' | 'cinematic';
  variant_count: number;          // 1-4 variants
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  quality?: 'low' | 'medium' | 'high';
  user_id?: string;
}

interface ProductPhotoOutput {
  success: boolean;
  variants?: Array<{
    url: string;
    prompt: string;
    model_used: string;
    generation_time: number;
  }>;
  total_cost?: number;
  error?: string;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: corsHeaders
    });
  }

  try {
    const requestData: ProductPhotoRequest = await req.json();
    console.log('📦 Product Photo Request received:', {
      scene_length: requestData.scene_description?.length || 0,
      model: requestData.ai_model,
      style: requestData.style,
      variants: requestData.variant_count,
      aspect_ratio: requestData.aspect_ratio,
      quality: requestData.quality,
      images_count: requestData.product_images?.length || 0
    });

    // Validate required fields
    if (!requestData.scene_description || requestData.scene_description.trim().length === 0) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Popis scény je povinný' 
      }), {
        status: 400,
        headers: corsHeaders
      });
    }

    // Validate variant count
    if (!requestData.variant_count || requestData.variant_count < 1 || requestData.variant_count > 4) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Počet variant musí být mezi 1 a 4' 
      }), {
        status: 400,
        headers: corsHeaders
      });
    }

    // Validate AI model selection
    const validModels = ['gpt-image-1', 'imagen4-standard', 'flux-pro-context', 'ideogram-character'];
    if (!requestData.ai_model || !validModels.includes(requestData.ai_model)) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: `Neplatný AI model. Povolené hodnoty: ${validModels.join(', ')}` 
      }), {
        status: 400,
        headers: corsHeaders
      });
    }

    // Validate product images count
    if (requestData.product_images && requestData.product_images.length > 10) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Maximálně 10 produktových obrázků je povoleno' 
      }), {
        status: 400,
        headers: corsHeaders
      });
    }

    const timestamp = Date.now();
    const userId = requestData.user_id || 'anonymous';

    // Upload product images to storage and get URLs (if any)
    let imageUrls: string[] = [];
    if (requestData.product_images && requestData.product_images.length > 0) {
      console.log(`📤 Uploading ${requestData.product_images.length} product images to storage...`);
      
      const uploadPromises = requestData.product_images.map(async (base64Image, index) => {
        return await uploadBase64ToStorage(base64Image, `product_${index}.png`);
      });
      
      const results = await Promise.all(uploadPromises);
      imageUrls = results.filter(url => url !== null) as string[];
      
      console.log(`✅ Successfully uploaded ${imageUrls.length} images to storage`);
    }

    // Select appropriate model based on user choice
    const selectedModel = selectModelFromChoice(requestData.ai_model);
    console.log(`🤖 AI model input: ${requestData.ai_model} → Selected model: ${selectedModel}`);

    // Check API keys
    if (selectedModel === AI_MODELS.gpt_image_1) {
      const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
      if (!OPENAI_API_KEY) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'OpenAI API klíč není nakonfigurován' 
        }), {
          status: 500,
          headers: corsHeaders
        });
      }
    } else {
      const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
      if (!FAL_API_KEY) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Fal AI API klíč není nakonfigurován' 
        }), {
          status: 500,
          headers: corsHeaders
        });
      }
    }

    // Log image details if any
    console.log(`🖼️ Images: ${requestData.product_images?.length || 0}`);
    if (requestData.product_images?.length > 0) {
      console.log(`📷 Image sizes:`, requestData.product_images.map((img, i) => `${i+1}: ${Math.round(img.length / 1024)}KB`));
    }

    // Generate variants in parallel for better performance
    const variantPromises = Array.from({ length: requestData.variant_count }, (_, i) => 
      generateProductPhoto(
        requestData,
        selectedModel,
        imageUrls,
        i + 1
      )
    );

    const startTime = Date.now();
    const variantResults = await Promise.all(variantPromises);
    const totalGenerationTime = Date.now() - startTime;

    // Filter out failed generations
    const successfulVariants = variantResults.filter(result => result !== null);

    if (successfulVariants.length === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Nepodařilo se vygenerovat žádnou variantu produktové fotky'
      }), {
        status: 500,
        headers: corsHeaders
      });
    }

    // Upload generated images to storage
    const uploadPromises = successfulVariants.map(async (variant, index) => {
      const fileName = `product-photo-result-${userId}-${timestamp}-v${index + 1}.png`;
      const storageUrl = await uploadImageToStorage(variant!.url, fileName);
      
      return {
        url: storageUrl || variant!.url, // Fallback to original URL if storage fails
        prompt: variant!.prompt,
        model_used: variant!.model_used,
        generation_time: variant!.generation_time
      };
    });

    const finalVariants = await Promise.all(uploadPromises);

    // Calculate estimated cost (simplified)
    const modelCosts = {
      'gpt-image-1': 0.040,                    // $0.040 per image
      'fal-ai/imagen4/preview': 0.050,        // $0.050 per image
      'fal-ai/flux-pro/kontext': 0.055,       // $0.055 per image
      'fal-ai/ideogram/character': 0.080      // $0.080 per image
    };
    
    const costPerImage = modelCosts[selectedModel as keyof typeof modelCosts] || 0.050;
    const totalCost = successfulVariants.length * costPerImage;

    console.log(`✅ Generated ${successfulVariants.length}/${requestData.variant_count} variants in ${totalGenerationTime}ms`);
    console.log(`💰 Estimated cost: $${totalCost.toFixed(3)}`);

    const response: ProductPhotoOutput = {
      success: true,
      variants: finalVariants,
      total_cost: totalCost
    };

    // Save generation metadata to database for history
    await saveGenerationMetadata(requestData, {
      variants: finalVariants,
      total_generation_time: totalGenerationTime
    });

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: corsHeaders
    });

  } catch (error) {
    console.error('❌ Edge function error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Interní chyba serveru při generování produktových fotek'
    }), {
      status: 500,
      headers: corsHeaders
    });
  }
});

// Save generation metadata to database for history
async function saveGenerationMetadata(request: ProductPhotoRequest, results: { variants: any[]; total_generation_time: number }): Promise<void> {
  try {
    if (!request.user_id) {
      console.log('⚠️ No user_id provided, skipping database save');
      return;
    }

    console.log('💾 Saving Product Photos metadata to database...');
    await supabase
      .from('grafik_generations')
      .insert({
        user_id: request.user_id,
        prompt: request.scene_description,
        style: request.style,
        output_type: 'image',
        aspect_ratio: request.aspect_ratio || '16:9',
        cta_elements: '',
        branding_preference: null,
        generated_urls: results.variants.map(v => v.url),
        used_model: results.variants[0]?.model_used,
        total_generation_time: results.total_generation_time,
        variant_count: request.variant_count,
        visual_keywords: ['product', 'photography', 'professional', 'commercial'],
        is_clothing_tryon: false,
        created_at: new Date().toISOString()
      });

    console.log('✅ Generation metadata saved to database');
  } catch (error) {
    console.error('❌ Error saving generation metadata:', error);
    // Don't throw error, it's just logging
  }
}

// Select model based on user choice
function selectModelFromChoice(choice: string): string {
  switch (choice) {
    case 'gpt-image-1':
      return AI_MODELS.gpt_image_1;
    case 'imagen4-standard':
      return AI_MODELS.imagen4_standard;
    case 'flux-pro-context':
      return AI_MODELS.flux_pro_context;
    case 'ideogram-character':
      return AI_MODELS.ideogram_character;
    default:
      return AI_MODELS.imagen4_standard; // Default to Imagen4 Standard
  }
}

// Generate a single product photo variant
async function generateProductPhoto(
  request: ProductPhotoRequest,
  selectedModel: string,
  imageUrls: string[],
  variantNumber: number
): Promise<{ url: string; prompt: string; model_used: string; generation_time: number } | null> {
  const startTime = Date.now();
  
  try {
    const style = request.style || 'modern';
    const aspectRatio = request.aspect_ratio || '16:9';
    const quality = request.quality || 'medium';
    const hasImages = imageUrls.length > 0;
    
    // Enhanced prompt for product photography
    let enhancedPrompt = '';
    if (hasImages) {
      enhancedPrompt = `Professional product photography: ${request.scene_description}. `;
      enhancedPrompt += `Use the reference product images to maintain exact product appearance, colors, materials, branding, and details. `;
      enhancedPrompt += `${style} style, creating an elevated commercial aesthetic. `;
      enhancedPrompt += `Perfect lighting, professional composition, ${quality === 'high' ? 'ultra-high' : 'high'} quality, commercial photography standards. `;
      enhancedPrompt += `The product must be clearly recognizable and maintain its authentic appearance from the reference images.`;
    } else {
      enhancedPrompt = `Professional product photography: ${request.scene_description}. `;
      enhancedPrompt += `${style} style with commercial photography lighting and composition. `;
      enhancedPrompt += `High-quality, professional ${aspectRatio} aspect ratio commercial product photo. `;
      enhancedPrompt += `Studio lighting, clean background, marketing quality.`;
    }
    
    console.log(`🎨 Generating variant ${variantNumber} with ${selectedModel}...`);
    console.log(`📝 Prompt: ${enhancedPrompt.substring(0, 100)}...`);
    
    let generatedImageUrl: string | null = null;

    if (selectedModel === AI_MODELS.gpt_image_1) {
      // OpenAI GPT Image 1 generation
      generatedImageUrl = await generateWithOpenAI(enhancedPrompt, imageUrls, aspectRatio, quality);
    } else {
      // Fal AI generation (Imagen4, FLUX Pro Context, or Ideogram Character)
      generatedImageUrl = await generateWithFalAI(selectedModel, enhancedPrompt, imageUrls, aspectRatio, quality);
    }

    if (!generatedImageUrl) {
      console.error(`❌ Failed to generate variant ${variantNumber}`);
      return null;
    }

    const generationTime = Date.now() - startTime;
    console.log(`✅ Generated variant ${variantNumber} in ${generationTime}ms`);

    return {
      url: generatedImageUrl,
      prompt: enhancedPrompt,
      model_used: selectedModel,
      generation_time: generationTime
    };

  } catch (error) {
    console.error(`❌ Error generating variant ${variantNumber}:`, error);
    return null;
  }
}

// Generate with OpenAI GPT Image 1
async function generateWithOpenAI(
  prompt: string,
  imageUrls: string[],
  aspectRatio: string,
  quality: string
): Promise<string | null> {
  try {
    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    
    // Map aspect ratio to OpenAI gpt-image-1 supported sizes ONLY
    // Supported: '1024x1024', '1024x1536', '1536x1024'
    const sizeMap: { [key: string]: string } = {
      '1:1': '1024x1024',   // Square - supported
      '4:5': '1024x1536',   // Portrait - map to closest supported
      '16:9': '1536x1024',  // Landscape - supported
      '3:4': '1024x1536'    // Portrait - supported
    };
    
    const size = sizeMap[aspectRatio] || '1024x1024';
    const qualityLevel = quality === 'high' ? 'high' : quality === 'low' ? 'low' : 'medium';

    // Příprava FormData pro multipart/form-data
    const formData = new FormData();
    let apiUrl: string;

    if (imageUrls.length > 1) {
      // Multiple Images mixing mode - gpt-image-1 umí kombinovat více obrázků
      apiUrl = 'https://api.openai.com/v1/images/edits';
      const imageCount = Math.min(imageUrls.length, 10); // Max 10 obrázků pro produktové fotky
      console.log(`🎨 OpenAI GPT Image-1: Using ${imageCount} of ${imageUrls.length} product images for mixing`);
      
      // Stáhnout obrázky z URL a převést na Blob
      for (let i = 0; i < imageCount; i++) {
        try {
          const imageResponse = await fetch(imageUrls[i]);
          const imageArrayBuffer = await imageResponse.arrayBuffer();
          const bytes = new Uint8Array(imageArrayBuffer);
          const imageBlob = new Blob([bytes], { type: 'image/png' });
          formData.append('image[]', imageBlob, `product_${i}.png`); // Array syntax
        } catch (error) {
          console.error(`❌ Error processing image ${i}:`, error);
          continue;
        }
      }
      
      const enhancedPrompt = `${prompt}. Professional product photography. Mix and combine elements from all ${imageCount} product images into one cohesive, commercial-quality scene. Maintain authentic product appearance, colors, materials, and branding.`;
      
      formData.append('model', 'gpt-image-1');
      formData.append('prompt', enhancedPrompt);
      formData.append('n', '1');
      formData.append('size', size);
      formData.append('quality', qualityLevel);
      formData.append('output_format', 'png');
      formData.append('background', 'auto');
      formData.append('moderation', 'auto');
      
    } else if (imageUrls.length === 1) {
      // Single Image-to-Image editing mode
      apiUrl = 'https://api.openai.com/v1/images/edits';
      console.log('📷 OpenAI GPT Image-1: Single product image editing mode');
      
      try {
        const imageResponse = await fetch(imageUrls[0]);
        const imageArrayBuffer = await imageResponse.arrayBuffer();
        const bytes = new Uint8Array(imageArrayBuffer);
        const imageBlob = new Blob([bytes], { type: 'image/png' });
        
        const enhancedPrompt = `${prompt}. Professional product photography incorporating the provided product. Maintain authentic product appearance while placing it in the described scene.`;
        
        formData.append('model', 'gpt-image-1');
        formData.append('image', imageBlob, 'product.png');
        formData.append('prompt', enhancedPrompt);
        formData.append('n', '1');
        formData.append('size', size);
        formData.append('quality', qualityLevel);
        formData.append('output_format', 'png');
        formData.append('background', 'auto');
        formData.append('moderation', 'auto');
      } catch (error) {
        console.error('❌ Error processing single product image:', error);
        return null;
      }

    } else {
      // Text-to-Image generation mode
      apiUrl = 'https://api.openai.com/v1/images/generations';
      console.log('🎨 OpenAI GPT Image-1: Text-to-image mode for product photography');
      
      // Pro text-to-image používáme JSON, ne FormData
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-image-1',
          prompt: `${prompt}. Professional product photography scene.`,
          n: 1,
          size: size,
          quality: qualityLevel,
          output_format: 'png',
          background: 'auto',
          moderation: 'auto'
        }),
      });

      if (!response.ok) {
        console.error('OpenAI API error:', await response.text());
        return null;
      }

      const data = await response.json();
      // Handle both URL and base64 responses
      if (data.data && data.data[0]) {
        const imageData = data.data[0];
        if (imageData.url) {
          return imageData.url;
        } else if (imageData.b64_json) {
          return `data:image/png;base64,${imageData.b64_json}`;
        }
      }
      return null;
    }

    // Pro modes s obrázky (FormData)
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        // Nespecifikujeme Content-Type pro FormData - browser to nastaví automaticky s boundary
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ OpenAI API error:', errorText);
      return null;
    }

    const result = await response.json();
    
    // OpenAI Image Generation API response format: { data: [{ url: "..." | b64_json: "..." }] }
    if (result.data && Array.isArray(result.data) && result.data[0]) {
      const imageData = result.data[0];
      if (imageData.url) {
        console.log(`✅ OpenAI gpt-image-1 generated successfully (URL)`);
        return imageData.url;
      } else if (imageData.b64_json) {
        console.log(`✅ OpenAI gpt-image-1 generated successfully (base64)`);
        // Convert base64 to data URI
        return `data:image/png;base64,${imageData.b64_json}`;
      } else {
        console.error('❌ No URL or b64_json in OpenAI response:', imageData);
        return null;
      }
    } else {
      console.error('❌ Unexpected OpenAI response format:', result);
      return null;
    }
  } catch (error) {
    console.error('Error with OpenAI generation:', error);
    return null;
  }
}

// Generate with Fal AI (Imagen4, FLUX Pro Context, or Ideogram Character)
async function generateWithFalAI(
  model: string,
  prompt: string,
  imageUrls: string[],
  aspectRatio: string,
  quality: string
): Promise<string | null> {
  try {
    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    
    // Prepare request body based on model type
    let requestBody: any = {
      prompt: prompt,
      enable_safety_checker: true,
      sync_mode: true
    };

    // Add model-specific parameters according to Fal AI documentation
    if (model.includes('flux')) {
      // FLUX Pro Context parameters
      requestBody.aspect_ratio = aspectRatio;
      requestBody.num_inference_steps = quality === 'high' ? 50 : quality === 'medium' ? 35 : 25;
      requestBody.guidance_scale = 3.5; // Standard for FLUX Pro
      requestBody.output_format = 'png';
    } else if (model.includes('imagen4')) {
      // Imagen4 parameters
      requestBody.aspect_ratio = aspectRatio;
      requestBody.output_format = 'png';
      requestBody.quality = quality; // 'low', 'medium', 'high'
      requestBody.seed = null; // Random seed for variety
    } else if (model.includes('ideogram')) {
      // Ideogram Character specific settings
      requestBody.aspect_ratio = aspectRatio;
      requestBody.style_type = 'General';
      requestBody.negative_prompt = 'low quality, blurry, distorted, text artifacts';
      requestBody.output_format = 'png';
      requestBody.model_version = 'V_2'; // Latest version
    }

    // Add image input if provided - use first image as primary reference
    if (imageUrls.length > 0) {
      if (model.includes('flux') || model.includes('imagen4')) {
        requestBody.image_url = imageUrls[0];
        requestBody.strength = 0.8; // Higher strength to maintain product features
        
        // Enhance prompt with multiple image references
        if (imageUrls.length > 1) {
          requestBody.prompt = `${prompt}. Reference the product shown in the provided images, maintaining its exact colors, materials, shape, and distinctive features. The product should be clearly recognizable from the reference images.`;
        }
      } else if (model.includes('ideogram')) {
        requestBody.image_url = imageUrls[0];
        requestBody.strength = 0.8;
        
        // Enhance prompt for Ideogram with multiple image context
        if (imageUrls.length > 1) {
          requestBody.prompt = `${prompt}. Use the product reference image to maintain accurate product details, colors, and proportions.`;
        }
      }
    }

    console.log(`🎨 Calling Fal AI ${model} with prompt: ${prompt.substring(0, 100)}...`);
    
    const response = await fetch(`https://fal.run/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Fal AI ${model} error:`, errorText);
      return null;
    }

    const result = await response.json();
    
    // Fal AI response format: { images: [{ url: "..." }] }
    if (result.images && Array.isArray(result.images) && result.images[0]) {
      console.log(`✅ Fal AI ${model} generated successfully`);
      return result.images[0].url;
    } else {
      console.error(`❌ Unexpected Fal AI ${model} response format:`, result);
      return null;
    }
  } catch (error) {
    console.error(`❌ Error with Fal AI ${model}:`, error);
    return null;
  }
}