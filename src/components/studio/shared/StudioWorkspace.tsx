import { useState, useRef, useEffect } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useStudioOutputs, type GenerateInput } from "@/hooks/useStudioOutputs";
import { STUDIO_CREDITS, type StudioModality, type StudioOutput, type StudioPreset } from "@/types/studio";
import StudioHeader from "./StudioHeader";
import ContextToggles from "./ContextToggles";
import PresetChips from "./PresetChips";
import OutputCard from "./OutputCard";
import { cn } from "@/lib/utils";

interface StudioWorkspaceProps {
  modality: StudioModality;
  title: string;
  subtitle: string;
  placeholder: string;
  presets: StudioPreset[];
  optionsArea?: React.ReactNode;
  buildInputData?: () => Record<string, unknown>;
  defaultModel?: string;
  showBrandToggle?: boolean;
  showMemoryToggle?: boolean;
  brandTooltip?: string;
  defaultUseBrand?: boolean;
  defaultUseMemory?: boolean;
}

const StudioWorkspace = ({
  modality,
  title,
  subtitle,
  placeholder,
  presets,
  optionsArea,
  buildInputData,
  defaultModel,
  showBrandToggle = true,
  showMemoryToggle = true,
  brandTooltip,
  defaultUseBrand = true,
  defaultUseMemory = true,
}: StudioWorkspaceProps) => {
  const { toast } = useToast();
  const { generate, recent, remove, isGenerating } = useStudioOutputs();
  const [prompt, setPrompt] = useState("");
  const [useBrand, setUseBrand] = useState(defaultUseBrand);
  const [useMemory, setUseMemory] = useState(defaultUseMemory);
  const [latest, setLatest] = useState<StudioOutput | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const history = recent(modality);
  const creditCost = STUDIO_CREDITS[modality];

  useEffect(() => {
    if (latest && outputRef.current) {
      outputRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [latest?.id]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Napište prompt",
        description: "Popište, co chcete vytvořit.",
        variant: "destructive",
      });
      return;
    }

    try {
      const input: GenerateInput = {
        modality,
        prompt: prompt.trim(),
        used_brand: useBrand,
        used_memory: useMemory,
        model: defaultModel,
        input_data: buildInputData?.(),
      };
      const result = await generate(input);
      setLatest(result);
    } catch (err: any) {
      toast({
        title: "Generování selhalo",
        description: err?.message ?? "Zkuste to znovu",
        variant: "destructive",
      });
    }
  };

  const handleRegenerate = async (output: StudioOutput) => {
    setPrompt(output.prompt);
    setUseBrand(output.used_brand);
    setUseMemory(output.used_memory);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <StudioHeader title={title} subtitle={subtitle} creditCost={creditCost} />

      <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <CardContent className="p-6 space-y-5">
          <div>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={placeholder}
              rows={4}
              className="resize-none border-0 shadow-none px-0 focus-visible:ring-0 text-base placeholder:text-gray-400 dark:placeholder:text-gray-600 bg-transparent"
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
            />
          </div>

          {presets.length > 0 && (
            <PresetChips
              presets={presets}
              onPick={(p) => setPrompt(p.prompt)}
            />
          )}

          {optionsArea && (
            <div className="pt-1 border-t border-gray-100 dark:border-gray-800">
              <div className="pt-4">{optionsArea}</div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
            <ContextToggles
              useBrand={useBrand}
              useMemory={useMemory}
              onBrandChange={setUseBrand}
              onMemoryChange={setUseMemory}
              showBrand={showBrandToggle}
              showMemory={showMemoryToggle}
              brandTooltip={brandTooltip}
            />

            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className={cn(
                "h-11 px-6 rounded-full font-semibold text-sm transition-all flex-shrink-0",
                "bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generuji...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Vytvořit · {creditCost} kreditů
                </>
              )}
            </Button>
          </div>

          <p className="text-[11px] text-gray-400 dark:text-gray-500">
            Tip: stiskněte ⌘ + Enter pro rychlé spuštění
          </p>
        </CardContent>
      </Card>

      {latest && (
        <div ref={outputRef} className="mt-10">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 px-1">
            Výstup
          </h2>
          <OutputCard
            output={latest}
            onRegenerate={handleRegenerate}
            onDelete={(id) => {
              remove(id);
              if (latest.id === id) setLatest(null);
            }}
          />
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-12">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 px-1">
            Historie
          </h2>
          <div
            className={cn(
              "grid gap-4",
              modality === "text"
                ? "grid-cols-1 lg:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {history
              .filter((o) => o.id !== latest?.id)
              .slice(0, 6)
              .map((output) => (
                <OutputCard
                  key={output.id}
                  output={output}
                  onRegenerate={handleRegenerate}
                  onDelete={remove}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudioWorkspace;
