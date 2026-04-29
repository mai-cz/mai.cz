import { cn } from "@/lib/utils";
import type { StudioPreset } from "@/types/studio";

interface PresetChipsProps {
  presets: StudioPreset[];
  onPick: (preset: StudioPreset) => void;
  className?: string;
}

const PresetChips = ({ presets, onPick, className }: PresetChipsProps) => {
  if (presets.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {presets.map((preset) => (
        <button
          key={preset.id}
          type="button"
          onClick={() => onPick(preset)}
          className="h-8 px-3 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
};

export default PresetChips;
