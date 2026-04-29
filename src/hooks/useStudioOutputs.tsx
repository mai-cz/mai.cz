import { useCallback, useEffect, useRef, useState } from "react";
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

const STUDIO_FUNCTIONS: Record<StudioModality, string> = {
  text: "studio-text",
  image: "studio-image",
  video: "studio-video",
};

const VIDEO_POLL_INTERVAL_MS = 5000;
const VIDEO_POLL_TIMEOUT_MS = 10 * 60 * 1000;

export function useStudioOutputs() {
  const { user } = useAuth();
  const [outputs, setOutputs] = useState<StudioOutput[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const pollingRef = useRef<Map<string, { startedAt: number; timeoutId: number }>>(new Map());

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

  const updateOutput = useCallback((next: StudioOutput) => {
    setOutputs((prev) => {
      const exists = prev.some((o) => o.id === next.id);
      return exists ? prev.map((o) => (o.id === next.id ? next : o)) : [next, ...prev];
    });
  }, []);

  const stopPolling = useCallback((outputId: string) => {
    const entry = pollingRef.current.get(outputId);
    if (entry) {
      window.clearTimeout(entry.timeoutId);
      pollingRef.current.delete(outputId);
    }
  }, []);

  const pollVideoStatus = useCallback(
    async (outputId: string) => {
      try {
        const { data, error } = await supabase.functions.invoke("studio-video", {
          body: { output_id: outputId },
        });
        if (error) throw new Error(error.message);
        if (!data?.success || !data?.output) {
          throw new Error(data?.error || "Status check selhal");
        }
        const updated = data.output as StudioOutput;
        updateOutput(updated);

        if (updated.status === "completed" || updated.status === "failed") {
          stopPolling(outputId);
          return;
        }

        const entry = pollingRef.current.get(outputId);
        if (!entry) return;
        if (Date.now() - entry.startedAt > VIDEO_POLL_TIMEOUT_MS) {
          stopPolling(outputId);
          return;
        }

        const timeoutId = window.setTimeout(() => pollVideoStatus(outputId), VIDEO_POLL_INTERVAL_MS);
        pollingRef.current.set(outputId, { ...entry, timeoutId });
      } catch (err) {
        console.error("Video polling error", err);
        stopPolling(outputId);
      }
    },
    [stopPolling, updateOutput]
  );

  const startVideoPolling = useCallback(
    (outputId: string) => {
      if (pollingRef.current.has(outputId)) return;
      const timeoutId = window.setTimeout(() => pollVideoStatus(outputId), VIDEO_POLL_INTERVAL_MS);
      pollingRef.current.set(outputId, { startedAt: Date.now(), timeoutId });
    },
    [pollVideoStatus]
  );

  useEffect(() => {
    outputs
      .filter((o) => o.modality === "video" && o.status === "processing" && o.id && !o.id.startsWith("mock_"))
      .forEach((o) => startVideoPolling(o.id));
  }, [outputs, startVideoPolling]);

  useEffect(() => {
    return () => {
      pollingRef.current.forEach((entry) => window.clearTimeout(entry.timeoutId));
      pollingRef.current.clear();
    };
  }, []);

  const generate = useCallback(
    async (input: GenerateInput): Promise<StudioOutput> => {
      if (!user?.id) throw new Error("Uživatel není přihlášen");

      setIsGenerating(true);
      try {
        const result = await invokeStudioFunction(input);
        setOutputs((prev) => [result, ...prev]);
        if (input.modality === "video" && result.status === "processing") {
          startVideoPolling(result.id);
        }
        return result;
      } finally {
        setIsGenerating(false);
      }
    },
    [user?.id, startVideoPolling]
  );

  const remove = useCallback(
    async (id: string) => {
      stopPolling(id);
      setOutputs((prev) => prev.filter((o) => o.id !== id));
      if (id.startsWith("mock_")) return;
      try {
        const { error } = await supabase.from("studio_outputs").delete().eq("id", id);
        if (error) throw error;
      } catch (err) {
        console.error("Failed to delete studio output", err);
        await loadOutputs();
      }
    },
    [loadOutputs, stopPolling]
  );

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
