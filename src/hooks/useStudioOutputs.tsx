import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./use-auth";
import { supabase } from "@/lib/supabase";
import type { StudioModality, StudioOutput } from "@/types/studio";

export interface GenerateInput {
  modality: StudioModality;
  prompt: string;
  model?: string;
  used_brand: boolean;
  used_memory: boolean;
  input_data?: Record<string, unknown>;
}

const MOCK_DELAY_MS = 1800;

const VIDEO_MOCK_URL =
  "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80";

const STUDIO_FUNCTIONS: Record<StudioModality, string> = {
  text: "studio-text",
  image: "studio-image",
  video: "studio-video",
};

export function useStudioOutputs() {
  const { user } = useAuth();
  const [outputs, setOutputs] = useState<StudioOutput[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const loadOutputs = useCallback(async () => {
    if (!user?.id) {
      setOutputs([]);
      return;
    }
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("studio_outputs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      setOutputs((data as StudioOutput[]) ?? []);
    } catch (err) {
      console.error("Studio outputs load failed", err);
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadOutputs();
  }, [loadOutputs]);

  const generate = useCallback(
    async (input: GenerateInput): Promise<StudioOutput> => {
      if (!user?.id) throw new Error("Uživatel není přihlášen");

      setIsGenerating(true);
      try {
        if (input.modality === "video") {
          const mocked = await generateMockVideo(input, user.id);
          setOutputs((prev) => [mocked, ...prev]);
          return mocked;
        }

        const result = await invokeStudioFunction(input);
        setOutputs((prev) => [result, ...prev]);
        return result;
      } finally {
        setIsGenerating(false);
      }
    },
    [user?.id]
  );

  const remove = useCallback(async (id: string) => {
    setOutputs((prev) => prev.filter((o) => o.id !== id));
    if (id.startsWith("mock_")) return;
    try {
      const { error } = await supabase.from("studio_outputs").delete().eq("id", id);
      if (error) throw error;
    } catch (err) {
      console.error("Failed to delete studio output", err);
      await loadOutputs();
    }
  }, [loadOutputs]);

  const recent = useCallback(
    (modality?: StudioModality, limit = 12) =>
      outputs
        .filter((o) => (modality ? o.modality === modality : true))
        .slice(0, limit),
    [outputs]
  );

  return {
    outputs,
    recent,
    isLoading,
    isGenerating,
    generate,
    remove,
    reload: loadOutputs,
  };
}

async function invokeStudioFunction(input: GenerateInput): Promise<StudioOutput> {
  const functionName = STUDIO_FUNCTIONS[input.modality];
  const { data, error } = await supabase.functions.invoke(functionName, {
    body: {
      prompt: input.prompt,
      used_brand: input.used_brand,
      used_memory: input.used_memory,
      input_data: input.input_data ?? {},
    },
  });

  if (error) {
    throw new Error(error.message || `Generování (${input.modality}) selhalo`);
  }
  if (!data?.success || !data?.output) {
    throw new Error(data?.error || `Generování (${input.modality}) selhalo`);
  }

  return data.output as StudioOutput;
}

async function generateMockVideo(
  input: GenerateInput,
  userId: string
): Promise<StudioOutput> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  return {
    id: `mock_${Date.now()}`,
    user_id: userId,
    modality: input.modality,
    prompt: input.prompt,
    model: input.model ?? null,
    used_brand: input.used_brand,
    used_memory: input.used_memory,
    input_data: input.input_data ?? null,
    output_text: null,
    output_urls: [VIDEO_MOCK_URL],
    status: "completed",
    job_id: null,
    credits_spent: 0,
    created_at: new Date().toISOString(),
  };
}
