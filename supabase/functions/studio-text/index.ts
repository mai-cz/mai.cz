import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MODEL = "google/gemini-3-flash-preview";
const CREDIT_COST = 2;

type Length = "short" | "medium" | "long";
type Tone = "professional" | "friendly" | "playful";

interface RequestBody {
  prompt: string;
  used_brand?: boolean;
  used_memory?: boolean;
  input_data?: {
    length?: Length;
    tone?: Tone;
  };
}

const lengthInstructions: Record<Length, string> = {
  short: "Stručné, max 80 slov. Přímo k věci.",
  medium: "Standardní délka, 150-250 slov. Vyvážené, srozumitelné.",
  long: "Důkladné zpracování, 400-600 slov. Více detailů, kontextu, příkladů.",
};

const toneInstructions: Record<Tone, string> = {
  professional: "Profesionální, věcný, důvěryhodný tón. Bez superlativů.",
  friendly: "Vstřícný, lidský, přátelský tón. Občasné 'vy/váš'.",
  playful: "Hravý, energický, lehce neformální tón. Smí použít metafory.",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const openrouterKey = Deno.env.get("OPENROUTER_API_KEY");

    if (!supabaseUrl || !anonKey || !serviceKey || !openrouterKey) {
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

    const length: Length = (body.input_data?.length as Length) || "medium";
    const tone: Tone = (body.input_data?.tone as Tone) || "professional";
    const usedBrand = !!body.used_brand;
    const usedMemory = !!body.used_memory;

    const { data: outputRow, error: insertError } = await supabase
      .from("studio_outputs")
      .insert({
        user_id: user.id,
        modality: "text",
        prompt,
        model: MODEL,
        used_brand: usedBrand,
        used_memory: usedMemory,
        input_data: { length, tone },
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
      const brandContext = usedBrand ? await loadBrandContext(supabase, user.id) : "";
      const memoryContext = usedMemory ? await loadMemoryContext(supabase, user.id) : "";

      const systemPrompt = buildSystemPrompt({ tone, length, brandContext, memoryContext });

      const completion = await callOpenRouter(openrouterKey, systemPrompt, prompt);
      const generatedText = completion?.choices?.[0]?.message?.content?.trim();

      if (!generatedText) {
        throw new Error("OpenRouter vrátil prázdnou odpověď");
      }

      const { error: deductError } = await supabaseService.rpc("deduct_credits_atomic", {
        p_user_id: user.id,
        p_amount: CREDIT_COST,
        p_description: "AI Studio · Text",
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

      await supabase
        .from("studio_outputs")
        .update({
          status: "completed",
          output_text: generatedText,
          credits_spent: CREDIT_COST,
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
    console.error("studio-text fatal error", err);
    return errorResponse((err as Error)?.message ?? "Neznámá chyba", 500);
  }
});

async function loadBrandContext(supabase: ReturnType<typeof createClient>, userId: string): Promise<string> {
  const { data, error } = await supabase
    .from("user_brand_contexts")
    .select(
      "company_name, industry, description, target_audience, values, tone_summary, brand_essence, brand_personality, communication_patterns, keywords, cta_style"
    )
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return "";

  const parts: string[] = [];
  if (data.company_name) parts.push(`Značka: ${data.company_name}`);
  if (data.industry) parts.push(`Odvětví: ${data.industry}`);
  if (data.description) parts.push(`Popis značky: ${data.description}`);
  if (data.target_audience) parts.push(`Cílová skupina: ${data.target_audience}`);
  if (data.values) parts.push(`Hodnoty: ${data.values}`);
  if (data.tone_summary) parts.push(`Tón hlasu: ${data.tone_summary}`);
  if (data.brand_essence) parts.push(`Esence značky: ${data.brand_essence}`);
  if (data.brand_personality) parts.push(`Osobnost značky: ${data.brand_personality}`);
  if (data.communication_patterns) parts.push(`Vzorce komunikace: ${data.communication_patterns}`);
  if (Array.isArray(data.keywords) && data.keywords.length > 0) {
    parts.push(`Klíčová slova: ${data.keywords.join(", ")}`);
  }
  if (data.cta_style) parts.push(`Styl CTA: ${data.cta_style}`);

  return parts.length > 0 ? parts.join("\n") : "";
}

async function loadMemoryContext(supabase: ReturnType<typeof createClient>, userId: string): Promise<string> {
  const [textsRes, urlsRes] = await Promise.all([
    supabase
      .from("user_texts")
      .select("title, content")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("user_urls")
      .select("title, url, description, content")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const sections: string[] = [];

  const texts = (textsRes.data ?? []) as Array<{ title?: string | null; content?: string | null }>;
  if (texts.length > 0) {
    sections.push(
      "POZNÁMKY UŽIVATELE:\n" +
        texts
          .map((t, i) => {
            const title = t.title ? `${t.title}: ` : "";
            const snippet = (t.content ?? "").slice(0, 600);
            return `${i + 1}. ${title}${snippet}`;
          })
          .join("\n")
    );
  }

  const urls = (urlsRes.data ?? []) as Array<{
    title?: string | null;
    url?: string | null;
    description?: string | null;
    content?: string | null;
  }>;
  if (urls.length > 0) {
    sections.push(
      "ZDROJE / URL:\n" +
        urls
          .map((u, i) => {
            const title = u.title || u.url || "";
            const desc = u.description || (u.content ? u.content.slice(0, 200) : "");
            return `${i + 1}. ${title}${desc ? ` — ${desc}` : ""}`;
          })
          .join("\n")
    );
  }

  return sections.length > 0 ? sections.join("\n\n") : "";
}

function buildSystemPrompt(params: {
  tone: Tone;
  length: Length;
  brandContext: string;
  memoryContext: string;
}): string {
  const blocks: string[] = [
    "Jsi český AI copywriter. Píšeš výhradně česky, gramaticky správně, přirozeně a srozumitelně.",
    `Tonalita: ${toneInstructions[params.tone]}`,
    `Délka: ${lengthInstructions[params.length]}`,
    "Pravidla: žádné hashtagy navíc, žádný metakomentář o tom, že generuješ. Vrať pouze finální text.",
  ];

  if (params.brandContext) {
    blocks.push(
      "BRAND KONTEXT (použij přirozeně, neopakuj doslovně):\n" + params.brandContext
    );
  }

  if (params.memoryContext) {
    blocks.push(
      "PAMĚŤ UŽIVATELE (využij relevantní fakta, neopisuj):\n" + params.memoryContext
    );
  }

  return blocks.join("\n\n");
}

async function callOpenRouter(apiKey: string, systemPrompt: string, userPrompt: string) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://mai.cz",
      "X-Title": "Mai.cz AI Studio",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenRouter error ${response.status}: ${text.slice(0, 300)}`);
  }

  return response.json();
}

function errorResponse(message: string, status: number) {
  return new Response(JSON.stringify({ success: false, error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
