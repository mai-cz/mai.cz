import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';
import { createErrorResponse } from '../_shared/error-logging.ts';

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

// Fashn Try-On specific model
const AI_MODELS = {
  tryon: 'fal-ai/fashn/tryon/v1.6',
};

// Interface for Try-On request
interface FashnTryOnRequest {
  model_image: string; // Base64 obrázek osoby/modelu
  garment_image: string; // Base64 obrázek oblečení
  text_description?: string; // Volitelný popis pro dodatečné úpravy
  variant_count: number; // 1-4 varianty
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  cta_elements?: string; // CTA prvky jako text
  branding?: {
    colors?: string;
    fonts?: string;
    tone?: string;
  };
  user_id?: string;
}

// Interface for variant result
interface TryOnVariant {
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

// Interface for try-on output
interface TryOnOutput {
  variants: TryOnVariant[];
  total_generation_time: number;
  recommendations?: string[];
}

// Helper function to upload image from URL to Supabase Storage and get public URL
async function uploadImageToStorage(imageUrl: string, fileName: string): Promise<string | null> {
  try {
    // Download image from URL
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    
    // Get image as array buffer
    const imageBuffer = await response.arrayBuffer();
    const bytes = new Uint8Array(imageBuffer);
    
    // Generate unique filename
    const timestamp = Date.now();
    const uniqueFileName = `fashn-tryon/${timestamp}_${fileName}`;
    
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
    const uniqueFileName = `fashn-tryon/input/${timestamp}_${fileName}`;
    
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

// Function to generate single try-on variant
async function generateTryOnVariant(
  request: FashnTryOnRequest,
  variantIndex: number,
  apiKey: string
): Promise<TryOnVariant | null> {
  try {
    const startTime = Date.now();
    
    console.log(`👔 Generating fashn try-on variant ${variantIndex} using 2 images`);

    // Convert base64 images to URLs for FAL.ai API
    console.log(`📤 Uploading model image to storage...`);
    const modelImageUrl = await uploadBase64ToStorage(request.model_image, `model_${variantIndex}.png`);
    if (!modelImageUrl) {
      console.error(`❌ Failed to upload model image for variant ${variantIndex}`);
      return null;
    }

    console.log(`📤 Uploading garment image to storage...`);
    const garmentImageUrl = await uploadBase64ToStorage(request.garment_image, `garment_${variantIndex}.png`);
    if (!garmentImageUrl) {
      console.error(`❌ Failed to upload garment image for variant ${variantIndex}`);
      return null;
    }

    // Konfigurace pro FAL.ai Fashn Try-On API
    const requestBody = {
      model_image: modelImageUrl,
      garment_image: garmentImageUrl,
      // Fashn Try-On API specific settings
      num_samples: 1,
      guidance_scale: 5.0,
      seed: Math.floor(Math.random() * 1000000), // Random seed for variety
    };

    console.log(`🚀 Calling FAL.ai Fashn Try-On API for variant ${variantIndex}`);
    
    const response = await fetch(`https://fal.run/${AI_MODELS.tryon}`, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ FAL.ai API error for variant ${variantIndex}:`, response.status, errorText);
      return null;
    }

    const result = await response.json();
    const generationTime = Date.now() - startTime;

    console.log(`⏱️ Variant ${variantIndex} generated in ${generationTime}ms`);

    let outputUrl: string;

    // Fashn Try-On API response format: { images: [{ url: "...", ... }] }
    if (result.images && Array.isArray(result.images) && result.images[0]?.url) {
      outputUrl = result.images[0].url;
      console.log(`✅ Fashn Try-On URL extracted: ${outputUrl}`);
    } else {
      console.error('❌ Unexpected Fashn Try-On response format:', result);
      return null;
    }

    // Upload generated image from FAL.ai URL to our storage for long-term persistence
    const storedUrl = await uploadImageToStorage(outputUrl, `tryon_variant_${variantIndex}.png`);
    if (storedUrl) {
      outputUrl = storedUrl;
      console.log(`✅ Variant ${variantIndex} stored in Supabase Storage: ${outputUrl}`);
    }

    return {
      id: `variant_${variantIndex}_${Date.now()}`,
      url: outputUrl,
      model_used: AI_MODELS.tryon,
      style: request.style || 'moderní',
      metadata: {
        prompt_used: 'Clothing try-on (image-based)',
        generation_time: generationTime,
        model_settings: requestBody
      }
    };
  } catch (error) {
    console.error(`❌ Error generating try-on variant ${variantIndex}:`, error);
    return null;
  }
}

// Function to save generation metadata to database
async function saveGenerationMetadata(request: FashnTryOnRequest, results: TryOnOutput): Promise<void> {
  try {
    if (!request.user_id) {
      console.log('⚠️ No user_id provided, skipping database save');
      return;
    }

    console.log('💾 Saving Fashn Try-On metadata to database...');
    await supabase
      .from('grafik_generations')
      .insert({
        user_id: request.user_id,
        prompt: 'Clothing try-on (image-based)',
        style: request.style,
        output_type: 'image',
        aspect_ratio: request.aspect_ratio || '1:1',
        cta_elements: request.cta_elements,
        branding_preference: request.branding_preference,
        variant_count: request.variant_count,
        generated_urls: results.variants.map(v => v.url),
        used_model: results.variants[0]?.model_used,
        total_generation_time: results.total_generation_time,
        is_clothing_tryon: true,
        visual_keywords: ['clothing', 'fashion', 'try-on', 'virtual', 'fitting'],
        created_at: new Date().toISOString()
      });

    console.log('✅ Generation metadata saved to database');
  } catch (error) {
    console.error('❌ Error saving generation metadata:', error);
    // Don't throw error, it's just logging
  }
}

// Function to generate recommendations based on the request
function generateRecommendations(request: FashnTryOnRequest): string[] {
  const recommendations: string[] = [];
  
  recommendations.push("👔 Clothing Try-On aktivní! Popište přesně: 'červené polo tričko', 'tmavě modré džíny', 'bílé tenisky'");
  recommendations.push("📸 Pro nejlepší výsledky používejte kvalitní fotky s dobře viditelným oblečením a modelem");
  recommendations.push("✨ Zkuste různé kombinace oblečení a modelů pro inspiraci");
  
  if (request.cta_elements) {
    recommendations.push("🎯 CTA prvky přidané - ideální pro marketingové účely");
  }
  
  if (request.branding?.colors) {
    recommendations.push("🎨 Brand barvy aplikovány pro konzistentní vizuální identitu");
  }

  return recommendations;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return createErrorResponse(
      new Error('Only POST method is allowed'),
      'quick-function-fashn-tryon method validation',
      405,
      'Pouze POST metoda je povolena'
    );
  }

  try {
    const requestData: FashnTryOnRequest = await req.json();

    // Log user_id for debugging
    console.log('🔍 Try-On Request user_id:', requestData.user_id);

    // Validace vstupních dat
    if (!requestData.model_image || !requestData.garment_image) {
      return createErrorResponse(
        new Error('Missing required images'),
        'quick-function-fashn-tryon validation',
        400,
        'Pro clothing try-on jsou povinné oba obrázky: model_image a garment_image'
      );
    }

    if (!requestData.variant_count || requestData.variant_count < 1 || requestData.variant_count > 4) {
      return createErrorResponse(
        new Error('Invalid variant count'),
        'quick-function-fashn-tryon validation',
        400,
        'Počet variant musí být mezi 1-4'
      );
    }

    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    if (!FAL_API_KEY) {
      return createErrorResponse(
        new Error('FAL_API_KEY not configured'),
        'quick-function-fashn-tryon configuration',
        500,
        'FAL.ai API klíč není nakonfigurován'
      );
    }

    console.log(`👔 Fashn Try-On: Generating ${requestData.variant_count} variants`);
    console.log(`📝 Description: ${requestData.text_description || 'No description'}`);
    console.log(`🎭 Style: ${requestData.style || 'moderní'}`);

    const startTime = Date.now();
    const results: TryOnOutput = {
      variants: [],
      total_generation_time: 0,
      recommendations: []
    };

    // Generate variants in parallel for better performance
    const variantPromises: Promise<TryOnVariant | null>[] = [];
    for (let i = 0; i < requestData.variant_count; i++) {
      variantPromises.push(generateTryOnVariant(requestData, i + 1, FAL_API_KEY));
    }

    const variantResults = await Promise.all(variantPromises);
    
    // Filter out null results and add to results
    for (const variant of variantResults) {
      if (variant) {
        results.variants.push(variant);
      }
    }

    if (results.variants.length === 0) {
      return createErrorResponse(
        new Error('Failed to generate any variants'),
        'quick-function-fashn-tryon generation',
        500,
        'Nepodařilo se vygenerovat žádné varianty. Zkuste to prosím znovu.'
      );
    }

    results.total_generation_time = Date.now() - startTime;
    results.recommendations = generateRecommendations(requestData);

    console.log(`✅ Fashn Try-On completed: ${results.variants.length}/${requestData.variant_count} variants in ${results.total_generation_time}ms`);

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
    console.error('❌ Fashn Try-On error:', error);
    return createErrorResponse(
      error,
      'quick-function-fashn-tryon processing',
      500,
      'Chyba při generování try-on vizuálů'
    );
  }
});
