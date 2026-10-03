import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const STORAGE_BUCKET = "studio-outputs";
const CREDIT_COST_PER_IMAGE = 5;
const MAX_COUNT = 4;

type ModelId = "nano-banana" | "gpt-image";
type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3";

interface RequestBody {
  prompt: string;
  used_brand?: boolean;
  used_memory?: boolean;
  input_data?: {
    model?: ModelId;
    aspect?: AspectRatio;
    count?: number;
  };
}

const modelLabels: Record<ModelId, string> = {
  "nano-banana": "Nano Banana 2",
  "gpt-image": "GPT Image",
};

const falModelPaths: Record<Exclude<ModelId, "gpt-image">, string> = {
  "nano-banana": "fal-ai/nano-banana-2",
};

const falImageSize: Record<AspectRatio, string> = {
  "1:1": "square",
  "16:9": "landscape_16_9",
  "9:16": "portrait_9_16",
  "4:3": "landscape_4_3",
};

const openaiImageSize: Record<AspectRatio, string> = {
  "1:1": "1024x1024",
  "16:9": "1536x1024",
  "9:16": "1024x1536",
  "4:3": "1536x1024",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const falKey = Deno.env.get("FAL_API_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    if (!supabaseUrl || !anonKey || !serviceKey) {
      return errorResponse("Server není správně nakonfigurován", 500);
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return errorResponse("Chybí autorizační hlavička", 401);
    }

    const supabase = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const supabaseService = createClient(supabaseUrl, serviceKey);

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return errorResponse("Neautorizovaný přístup", 401);
    }

    const body = (await req.json()) as RequestBody;
    const prompt = body.prompt?.trim();
    if (!prompt) {
      return errorResponse("Prompt nesmí být prázdný", 400);
    }

    const model: ModelId = (body.input_data?.model as ModelId) || "nano-banana";
    const aspect: AspectRatio = (body.input_data?.aspect as AspectRatio) || "1:1";
    const requestedCount = Math.max(1, Math.min(body.input_data?.count ?? 1, MAX_COUNT));
    const usedBrand = !!body.used_brand;
    const usedMemory = !!body.used_memory;

    if (model !== "gpt-image" && !falKey) {
      return errorResponse("FAL_API_KEY není nastaven", 500);
    }
    if (model === "gpt-image" && !openaiKey) {
      return errorResponse("OPENAI_API_KEY není nastaven", 500);
    }

    const totalCredits = CREDIT_COST_PER_IMAGE * requestedCount;

    const { data: outputRow, error: insertError } = await supabase
      .from("studio_outputs")
      .insert({
        user_id: user.id,
        modality: "image",
        prompt,
        model: modelLabels[model],
        used_brand: usedBrand,
        used_memory: usedMemory,
        input_data: { model, aspect, count: requestedCount },
        status: "processing",
        credits_spent: 0,
      })
      .select("id")
      .single();

    if (insertError || !outputRow) {
      console.error("Failed to insert studio_outputs row", insertError);
      return errorResponse("Nepodařilo se inicializovat záznam výstupu", 500);
    }

    const outputId = outputRow.id as string;

    try {
      const visualStyleHint = usedBrand ? await loadVisualStyleHint(supabase, user.id) : "";
      const enrichedPrompt = buildImagePrompt(prompt, visualStyleHint);

      const sourceUrls: string[] =
        model === "gpt-image"
          ? await generateOpenAIImages({
              apiKey: openaiKey!,
              prompt: enrichedPrompt,
              aspect,
              count: requestedCount,
            })
          : await generateFalImages({
              apiKey: falKey!,
              modelPath: falModelPaths[model as Exclude<ModelId, "gpt-image">],
              prompt: enrichedPrompt,
              aspect,
              count: requestedCount,
            });

      if (sourceUrls.length === 0) {
        throw new Error("Generování nevrátilo žádné obrázky");
      }

      const storedUrls = await Promise.all(
        sourceUrls.map((url, i) =>
          uploadToStorage(supabaseService, url, user.id, outputId, i)
        )
      );

      const finalUrls = storedUrls.filter((u): u is string => !!u);
      if (finalUrls.length === 0) {
        throw new Error("Nepodařilo se uložit obrázky do storage");
      }

      const { data: newBalance, error: deductError } = await supabaseService.rpc(
        "deduct_credits_atomic",
        {
          p_user_id: user.id,
          p_amount: totalCredits,
          p_description: `AI Studio · Obrázek (${modelLabels[model]} × ${finalUrls.length})`,
        }
      );

      if (deductError) {
        console.error("Credit deduction failed", deductError);
        await supabase
          .from("studio_outputs")
          .update({
            status: "failed",
            error_message: "Nepodařilo se odečíst kredity",
          })
          .eq("id", outputId);

        return new Response(
          JSON.stringify({ error: "Nepodařilo se odečíst kredity" }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      await supabase
        .from("studio_outputs")
        .update({
          status: "completed",
          output_urls: finalUrls,
          credits_spent: totalCredits,
        })
        .eq("id", outputId);

      const { data: finalRow } = await supabase
        .from("studio_outputs")
        .select("*")
        .eq("id", outputId)
        .single();

      return new Response(
        JSON.stringify({ success: true, output: finalRow }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    } catch (genError) {
      const message = (genError as Error)?.message ?? "Neznámá chyba generování";
      console.error("Generation failed", genError);

      await supabase
        .from("studio_outputs")
        .update({ status: "failed", error_message: message })
        .eq("id", outputId);

      return errorResponse(message, 500);
    }
  } catch (err) {
    console.error("studio-image fatal error", err);
    return errorResponse((err as Error)?.message ?? "Neznámá chyba", 500);
  }
});

async function generateFalImages(params: {
  apiKey: string;
  modelPath: string;
  prompt: string;
  aspect: AspectRatio;
  count: number;
}): Promise<string[]> {
  const response = await fetch(`https://fal.run/${params.modelPath}`, {
    method: "POST",
    headers: {
      Authorization: `Key ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: params.prompt,
      image_size: falImageSize[params.aspect],
      num_inference_steps: 28,
      guidance_scale: 3.5,
      num_images: params.count,
      enable_safety_checker: true,
      output_format: "jpeg",
      sync_mode: true,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`FAL error ${response.status}: ${text.slice(0, 300)}`);
  }

  const json = await response.json();
  const images: Array<{ url?: string }> = json.images ?? [];
  const urls = images.map((img) => img.url).filter((u): u is string => !!u);

  if (urls.length === 0 && json.url) {
    return [json.url];
  }
  return urls;
}

async function generateOpenAIImages(params: {
  apiKey: string;
  prompt: string;
  aspect: AspectRatio;
  count: number;
}): Promise<string[]> {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-image-1",
      prompt: params.prompt,
      n: params.count,
      size: openaiImageSize[params.aspect],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenAI Images error ${response.status}: ${text.slice(0, 300)}`);
  }

  const json = await response.json();
  const data: Array<{ url?: string; b64_json?: string }> = json.data ?? [];
  const urls: string[] = [];

  for (const item of data) {
    if (item.url) {
      urls.push(item.url);
    } else if (item.b64_json) {
      urls.push(`data:image/png;base64,${item.b64_json}`);
    }
  }

  return urls;
}

async function uploadToStorage(
  serviceClient: ReturnType<typeof createClient>,
  sourceUrl: string,
  userId: string,
  outputId: string,
  index: number
): Promise<string | null> {
  try {
    let buffer: ArrayBuffer;
    let contentType = "image/jpeg";

    if (sourceUrl.startsWith("data:")) {
      const match = sourceUrl.match(/^data:(.*?);base64,(.*)$/);
      if (!match) return null;
      contentType = match[1] || contentType;
      const binary = atob(match[2]);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      buffer = bytes.buffer;
    } else {
      const response = await fetch(sourceUrl);
      if (!response.ok) {
        console.error("Failed to fetch source image", sourceUrl, response.status);
        return null;
      }
      contentType = response.headers.get("content-type") || contentType;
      buffer = await response.arrayBuffer();
    }

    const ext = contentType.includes("png") ? "png" : "jpg";
    const path = `${userId}/${outputId}_${index}.${ext}`;

    const { error: uploadError } = await serviceClient.storage
      .from(STORAGE_BUCKET)
      .upload(path, buffer, {
        contentType,
        upsert: true,
      });

    if (uploadError) {
      console.error("Storage upload error", uploadError);
      return null;
    }

    const { data } = serviceClient.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    return data?.publicUrl ?? null;
  } catch (err) {
    console.error("uploadToStorage exception", err);
    return null;
  }
}

function buildImagePrompt(userPrompt: string, visualStyleHint: string): string {
  if (!visualStyleHint) return userPrompt;
  return `${userPrompt}\n\nVisual aesthetic preference (subtle influence on color palette and mood only - do NOT add text, logos, business elements, or change the subject): ${visualStyleHint}`;
}

async function loadVisualStyleHint(
  supabase: ReturnType<typeof createClient>,
  userId: string
): Promise<string> {
  const { data, error } = await supabase
    .from("user_brand_contexts")
    .select("visual_identity_analysis")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data?.visual_identity_analysis) return "";

  return String(data.visual_identity_analysis).slice(0, 220).trim();
}

function errorResponse(message: string, status: number) {
  return new Response(JSON.stringify({ success: false, error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
