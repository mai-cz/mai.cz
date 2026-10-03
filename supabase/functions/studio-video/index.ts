import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const STORAGE_BUCKET = "studio-outputs";
const CREDIT_COST = 30;

type ModelId = "kling" | "veo";
type AspectRatio = "16:9" | "9:16" | "1:1";

interface SubmitBody {
  prompt: string;
  used_brand?: boolean;
  used_memory?: boolean;
  input_data?: {
    model?: ModelId;
    aspect?: AspectRatio;
    duration_seconds?: number;
  };
}

interface StatusBody {
  output_id: string;
}

const modelLabels: Record<ModelId, string> = {
  kling: "Kling 2.1",
  veo: "Veo 3",
};

const falModelPaths: Record<ModelId, string> = {
  kling: "fal-ai/kling-video/v2/pro/text-to-video",
  veo: "fal-ai/veo3",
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

    if (!supabaseUrl || !anonKey || !serviceKey || !falKey) {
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

    const body = await req.json();

    if (typeof (body as StatusBody)?.output_id === "string") {
      return await handleStatus({
        outputId: (body as StatusBody).output_id,
        userId: user.id,
        supabase,
        supabaseService,
        falKey,
        authHeader,
      });
    }

    return await handleSubmit({
      body: body as SubmitBody,
      userId: user.id,
      supabase,
      falKey,
    });
  } catch (err) {
    console.error("studio-video fatal error", err);
    return errorResponse((err as Error)?.message ?? "Neznámá chyba", 500);
  }
});

async function handleSubmit(params: {
  body: SubmitBody;
  userId: string;
  supabase: ReturnType<typeof createClient>;
  falKey: string;
}) {
  const { body, userId, supabase, falKey } = params;
  const prompt = body.prompt?.trim();
  if (!prompt) return errorResponse("Prompt nesmí být prázdný", 400);

  const model: ModelId = (body.input_data?.model as ModelId) || "kling";
  const aspect: AspectRatio = (body.input_data?.aspect as AspectRatio) || "9:16";
  const duration = Math.max(5, Math.min(body.input_data?.duration_seconds ?? 5, 10));
  const usedBrand = !!body.used_brand;
  const usedMemory = !!body.used_memory;

  const { data: outputRow, error: insertError } = await supabase
    .from("studio_outputs")
    .insert({
      user_id: userId,
      modality: "video",
      prompt,
      model: modelLabels[model],
      used_brand: usedBrand,
      used_memory: usedMemory,
      input_data: { model, aspect, duration_seconds: duration },
      status: "processing",
      credits_spent: 0,
    })
    .select("*")
    .single();

  if (insertError || !outputRow) {
    console.error("Failed to insert studio_outputs row", insertError);
    return errorResponse("Nepodařilo se inicializovat záznam výstupu", 500);
  }

  const outputId = outputRow.id as string;

  try {
    const falPayload = buildFalPayload(model, prompt, aspect, duration);
    const submitResp = await fetch(`https://queue.fal.run/${falModelPaths[model]}`, {
      method: "POST",
      headers: {
        Authorization: `Key ${falKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(falPayload),
    });

    if (!submitResp.ok) {
      const text = await submitResp.text();
      throw new Error(`FAL submit error ${submitResp.status}: ${text.slice(0, 300)}`);
    }

    const submitJson = await submitResp.json();
    const requestId: string | undefined = submitJson?.request_id;

    if (!requestId) {
      throw new Error("FAL nevrátil request_id");
    }

    await supabase
      .from("studio_outputs")
      .update({ job_id: requestId })
      .eq("id", outputId);

    const updatedRow = { ...outputRow, job_id: requestId, status: "processing" };

    return new Response(
      JSON.stringify({ success: true, output: updatedRow }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (genError) {
    const message = (genError as Error)?.message ?? "Neznámá chyba submitu";
    console.error("Submit failed", genError);

    await supabase
      .from("studio_outputs")
      .update({ status: "failed", error_message: message })
      .eq("id", outputId);

    return errorResponse(message, 500);
  }
}

async function handleStatus(params: {
  outputId: string;
  userId: string;
  supabase: ReturnType<typeof createClient>;
  supabaseService: ReturnType<typeof createClient>;
  falKey: string;
  authHeader: string;
}) {
  const { outputId, userId, supabase, supabaseService, falKey, authHeader } = params;

  const { data: row, error: fetchError } = await supabase
    .from("studio_outputs")
    .select("*")
    .eq("id", outputId)
    .eq("user_id", userId)
    .maybeSingle();

  if (fetchError || !row) {
    return errorResponse("Záznam nenalezen", 404);
  }

  if (row.status === "completed" || row.status === "failed") {
    return new Response(
      JSON.stringify({ success: true, output: row }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  if (!row.job_id) {
    return errorResponse("Záznam nemá job_id", 400);
  }

  const modelId = (row.input_data?.model as ModelId) || "kling";
  const modelPath = falModelPaths[modelId];

  try {
    const statusResp = await fetch(
      `https://queue.fal.run/${modelPath}/requests/${row.job_id}/status`,
      {
        method: "GET",
        headers: { Authorization: `Key ${falKey}` },
      }
    );

    if (!statusResp.ok) {
      const text = await statusResp.text();
      throw new Error(`FAL status error ${statusResp.status}: ${text.slice(0, 200)}`);
    }

    const statusJson = await statusResp.json();
    const status: string = statusJson?.status;

    if (status === "COMPLETED") {
      const resultResp = await fetch(
        `https://queue.fal.run/${modelPath}/requests/${row.job_id}`,
        {
          method: "GET",
          headers: { Authorization: `Key ${falKey}` },
        }
      );

      if (!resultResp.ok) {
        const text = await resultResp.text();
        throw new Error(`FAL result fetch error ${resultResp.status}: ${text.slice(0, 200)}`);
      }

      const result = await resultResp.json();
      const videoUrl: string | undefined = result?.video?.url || result?.url;

      if (!videoUrl) {
        throw new Error("FAL nevrátil URL videa");
      }

      const storedUrl = await uploadVideoToStorage(
        supabaseService,
        videoUrl,
        userId,
        outputId
      );
      const finalUrl = storedUrl || videoUrl;

      const { error: deductError } = await supabaseService.rpc("deduct_credits_atomic", {
        p_user_id: userId,
        p_amount: CREDIT_COST,
        p_description: `AI Studio · Video (${row.model})`,
      });

      if (deductError) {
        console.error("Credit deduction failed", deductError);
        await supabase
          .from("studio_outputs")
          .update({
            status: "failed",
            error_message: "Nepodařilo se odečíst kredity",
          })
          .eq("id", outputId);

        return errorResponse("Nepodařilo se odečíst kredity", 402);
      }

      const { data: updatedRow } = await supabase
        .from("studio_outputs")
        .update({
          status: "completed",
          output_urls: [finalUrl],
          credits_spent: CREDIT_COST,
        })
        .eq("id", outputId)
        .select("*")
        .single();

      return new Response(
        JSON.stringify({ success: true, output: updatedRow ?? row }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (status === "FAILED") {
      const message =
        statusJson?.error?.message ||
        statusJson?.error ||
        "Generování videa selhalo na FAL";

      const { data: updatedRow } = await supabase
        .from("studio_outputs")
        .update({ status: "failed", error_message: String(message).slice(0, 500) })
        .eq("id", outputId)
        .select("*")
        .single();

      return new Response(
        JSON.stringify({ success: true, output: updatedRow ?? row }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, output: row, fal_status: status }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Status check error", err);
    return errorResponse((err as Error)?.message ?? "Status check selhal", 500);
  }
}

function buildFalPayload(
  model: ModelId,
  prompt: string,
  aspect: AspectRatio,
  duration: number
): Record<string, unknown> {
  if (model === "veo") {
    return {
      prompt,
      aspect_ratio: aspect,
    };
  }
  return {
    prompt,
    aspect_ratio: aspect,
    duration: String(duration),
    negative_prompt: "blur, distort, low quality, watermark",
  };
}

async function uploadVideoToStorage(
  serviceClient: ReturnType<typeof createClient>,
  videoUrl: string,
  userId: string,
  outputId: string
): Promise<string | null> {
  try {
    const response = await fetch(videoUrl);
    if (!response.ok) {
      console.error("Failed to fetch video", response.status);
      return null;
    }

    const buffer = await response.arrayBuffer();
    const path = `${userId}/${outputId}.mp4`;

    const { error: uploadError } = await serviceClient.storage
      .from(STORAGE_BUCKET)
      .upload(path, buffer, {
        contentType: "video/mp4",
        upsert: true,
      });

    if (uploadError) {
      console.error("Video storage upload error", uploadError);
      return null;
    }

    const { data } = serviceClient.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    return data?.publicUrl ?? null;
  } catch (err) {
    console.error("uploadVideoToStorage exception", err);
    return null;
  }
}

function errorResponse(message: string, status: number) {
  return new Response(JSON.stringify({ success: false, error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
