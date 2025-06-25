import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface AnalysisRequest {
  user_id: string;
  image_id: string;
  force_reanalysis?: boolean;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ success: false, error: 'Method not allowed' }),
      { 
        status: 405, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }

  try {
    const { user_id, image_id, force_reanalysis = false }: AnalysisRequest = await req.json();

    if (!user_id || !image_id) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Missing required parameters: user_id, image_id' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log(`Analyzing image for user: ${user_id}, image: ${image_id}`);

    // Get current brand context
    const { data: brandContext, error: contextError } = await supabase
      .from('user_brand_contexts')
      .select('uploaded_images')
      .eq('user_id', user_id)
      .single();

    if (contextError || !brandContext) {
      console.error('Error fetching brand context:', contextError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Brand context not found' 
        }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Find the specific image
    const uploadedImages = brandContext.uploaded_images || [];
    const targetImage = uploadedImages.find((img: any) => 
      img.file_path === image_id || img.id === image_id
    );

    if (!targetImage) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Image not found in user context' 
        }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Check if already analyzed (unless force reanalysis)
    if (targetImage.analyzed && targetImage.analysis_text && !force_reanalysis) {
      console.log('Image already analyzed, returning existing result');
      return new Response(
        JSON.stringify({ 
          success: true, 
          analysis_text: targetImage.analysis_text,
          cached: true
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Security check: Verify the image belongs to the user
    if (!targetImage.file_path.startsWith(`${user_id}/`)) {
      console.error('Security violation: Image does not belong to user');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Unauthorized access to image' 
        }),
        { 
          status: 403, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Download image from Storage
    console.log(`Downloading image from Storage: ${targetImage.file_path}`);
    const { data: imageData, error: downloadError } = await supabase.storage
      .from('brand-images')
      .download(targetImage.file_path);

    if (downloadError || !imageData) {
      console.error('Error downloading image:', downloadError);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `Failed to download image: ${downloadError?.message}` 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log(`Image downloaded successfully, size: ${imageData.size} bytes`);

    // Convert image to base64
    const arrayBuffer = await imageData.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    const base64 = btoa(String.fromCharCode(...uint8Array));
    
    // Detect MIME type
    const mimeType = detectMimeType(uint8Array, targetImage.name);
    const dataUrl = `data:${mimeType};base64,${base64}`;

    console.log(`Converted to base64, MIME type: ${mimeType}`);

    // Analyze with AI
    const analysis = await analyzeImageWithAI(dataUrl, targetImage.name);

    // Update the image record in brand context
    const updatedImages = uploadedImages.map((img: any) => {
      if (img.file_path === image_id || img.id === image_id) {
        return {
          ...img,
          analyzed: true,
          analysis_text: analysis,
          analyzed_at: new Date().toISOString()
        };
      }
      return img;
    });

    // Create consolidated analysis results for images_analysis_results column
    const allImageAnalyses = updatedImages
      .filter((img: any) => img.analyzed && img.analysis_text)
      .map((img: any) => `**${img.name}:**\n${img.analysis_text}`)
      .join('\n\n---\n\n');

    // Save updated context with both individual and consolidated results
    const { error: updateError } = await supabase
      .from('user_brand_contexts')
      .update({ 
        uploaded_images: updatedImages,
        images_analysis_results: allImageAnalyses
      })
      .eq('user_id', user_id);

    if (updateError) {
      console.error('Error updating brand context:', updateError);
      // Still return success since analysis worked
    }

    console.log('Image analysis completed successfully');

    return new Response(
      JSON.stringify({ 
        success: true, 
        analysis_text: analysis,
        cached: false
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in analyze-brand-image:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Internal server error' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});

/**
 * Detect MIME type from image data
 */
function detectMimeType(uint8Array: Uint8Array, fileName: string): string {
  // Check PNG signature
  if (uint8Array.length >= 8 && 
      uint8Array[0] === 0x89 && uint8Array[1] === 0x50 && 
      uint8Array[2] === 0x4E && uint8Array[3] === 0x47) {
    return 'image/png';
  }
  
  // Check JPEG signature
  if (uint8Array.length >= 2 && 
      uint8Array[0] === 0xFF && uint8Array[1] === 0xD8) {
    return 'image/jpeg';
  }
  
  // Check WebP signature
  if (uint8Array.length >= 12 && 
      uint8Array[0] === 0x52 && uint8Array[1] === 0x49 && 
      uint8Array[2] === 0x46 && uint8Array[3] === 0x46 &&
      uint8Array[8] === 0x57 && uint8Array[9] === 0x45 && 
      uint8Array[10] === 0x42 && uint8Array[11] === 0x50) {
    return 'image/webp';
  }
  
  // Fallback to extension
  const ext = fileName.toLowerCase().split('.').pop();
  switch (ext) {
    case 'png': return 'image/png';
    case 'jpg': case 'jpeg': return 'image/jpeg';
    case 'webp': return 'image/webp';
    case 'gif': return 'image/gif';
    default: return 'image/jpeg'; // Safe fallback
  }
}

/**
 * Analyze image with AI
 */
async function analyzeImageWithAI(dataUrl: string, fileName: string): Promise<string> {
  try {
    console.log(`Starting AI analysis for: ${fileName}`);
    
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("OPENROUTER_API_KEY")}`,
        "Content-Type": "application/json",
        "HTTP-Referer": Deno.env.get("SUPABASE_URL") || "",
        "X-Title": "Mai.cz BrandMemory Image Analysis"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        messages: [{
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyzuj tento obrázek z pohledu brand identity. Popisuj:

1. **Barvy**: Dominantní barvy, barevná paleta, psychologie barev
2. **Styl**: Vizuální styl, designový přístup, modernost/klasičnost
3. **Nálada**: Emocionální dojem, atmosféra, energie
4. **Typografie**: Fonty, styly písma (pokud jsou viditelné)
5. **Logo a elementy**: Vizuální prvky, symboly, ikony
6. **Celkový dojem**: Profesionalita, cílová skupina, pozice na trhu

Odpovídej v češtině, strukturovaně a výstižně. Zaměř se na charakteristiky důležité pro brand analýzu.`
            },
            {
              type: "image",
              image: dataUrl
            }
          ]
        }],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenRouter API error: ${response.status} - ${errorText}`);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const result = await response.json();
    const analysis = result.choices[0]?.message?.content;
    
    if (!analysis) {
      throw new Error('No analysis content received from AI');
    }
    
    console.log(`AI analysis completed for: ${fileName}`);
    return analysis;
    
  } catch (error) {
    console.error(`AI analysis failed for ${fileName}:`, error);
    return `Automatická analýza obrázku ${fileName} selhala: ${error.message}. Obrázek byl úspěšně nahrán, ale AI analýza není k dispozici.`;
  }
} 