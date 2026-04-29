import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Copy,
  Download,
  Trash2,
  Check,
  Sparkles,
  Database,
  RefreshCw,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import type { StudioOutput } from "@/types/studio";

interface OutputCardProps {
  output: StudioOutput;
  onDelete?: (id: string) => void;
  onRegenerate?: (output: StudioOutput) => void;
  className?: string;
}

const OutputCard = ({ output, onDelete, onRegenerate, className }: OutputCardProps) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    if (output.modality === "text" && output.output_text) {
      await navigator.clipboard.writeText(output.output_text);
    } else if (output.output_urls?.[0]) {
      await navigator.clipboard.writeText(output.output_urls[0]);
    } else {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast({ title: "Zkopírováno", duration: 1500 });
  };

  const handleDownload = () => {
    if (output.modality === "text" && output.output_text) {
      const blob = new Blob([output.output_text], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `studio-text-${output.id}.md`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    output.output_urls?.forEach((url) => window.open(url, "_blank"));
  };

  const isProcessing = output.status === "processing" || output.status === "pending";
  const isFailed = output.status === "failed";
  const urls = output.output_urls ?? [];
  const isImageGrid = output.modality === "image" && urls.length > 1;
  const isVideo = output.modality === "video";
  const processingMessage = isVideo
    ? "Renderuji video..."
    : "Generuji...";

  return (
    <Card
      className={cn(
        "relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm",
        className
      )}
    >
      <CardContent className="p-0">
        {/* Visual content */}
        {output.modality === "text" ? (
          <div className="p-6">
            {isProcessing ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full" />
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
              </div>
            ) : isFailed ? (
              <div className="text-sm text-red-600 dark:text-red-400">
                Generování selhalo. Zkuste prosím znovu.
              </div>
            ) : (
              <pre className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
                {output.output_text}
              </pre>
            )}
          </div>
        ) : isImageGrid && !isProcessing && !isFailed ? (
          <div
            className={cn(
              "grid bg-gray-100 dark:bg-gray-800 gap-px p-px",
              urls.length === 2 ? "grid-cols-2" : "grid-cols-2"
            )}
          >
            {urls.map((url, i) => (
              <a
                key={`${output.id}-${i}`}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square overflow-hidden bg-gray-200 dark:bg-gray-900"
              >
                <img
                  src={url}
                  alt={`${output.prompt} (${i + 1})`}
                  className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        ) : (
          <div
            className={cn(
              "relative w-full bg-gray-100 dark:bg-gray-800",
              output.modality === "image" ? "aspect-square" : "aspect-video"
            )}
          >
            {isProcessing ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 border-2 border-gray-700 dark:border-gray-300 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {processingMessage}
                  </span>
                  {isVideo && (
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">
                    Může to chvíli trvat (1-3 minuty)
                    </span>
                  )}
                </div>
              </div>
            ) : isFailed ? (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-red-600 dark:text-red-400 px-4 text-center">
                Generování selhalo
              </div>
            ) : isVideo && urls[0] ? (
              <video
                src={urls[0]}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              />
            ) : urls[0] ? (
              <a href={urls[0]} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                <img
                  src={urls[0]}
                  alt={output.prompt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </a>
            ) : null}
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-700 dark:text-gray-300 line-clamp-1">
              {output.prompt}
            </p>
            <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500 dark:text-gray-500">
              {output.model && <span>{output.model}</span>}
              {output.used_brand && (
                <span className="flex items-center gap-0.5">
                  <Sparkles className="h-2.5 w-2.5" />
                  značka
                </span>
              )}
              {output.used_memory && (
                <span className="flex items-center gap-0.5">
                  <Database className="h-2.5 w-2.5" />
                  paměť
                </span>
              )}
            </div>
          </div>

          {!isProcessing && !isFailed && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                onClick={handleCopy}
                title="Kopírovat"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                onClick={handleDownload}
                title="Stáhnout"
              >
                <Download className="h-4 w-4" />
              </Button>
              {onRegenerate && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                  onClick={() => onRegenerate(output)}
                  title="Vygenerovat znovu"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                  onClick={() => onDelete(output.id)}
                  title="Smazat"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default OutputCard;
