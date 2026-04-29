import { Sparkles, Database, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContextTogglesProps {
  useBrand: boolean;
  useMemory: boolean;
  onBrandChange: (value: boolean) => void;
  onMemoryChange: (value: boolean) => void;
  showBrand?: boolean;
  showMemory?: boolean;
  brandTooltip?: string;
  memoryTooltip?: string;
  className?: string;
}

const ContextToggles = ({
  useBrand,
  useMemory,
  onBrandChange,
  onMemoryChange,
  showBrand = true,
  showMemory = true,
  brandTooltip = "Vložit váš tón hlasu a brand profil do kontextu",
  memoryTooltip = "Použít vaše uložené soubory, URL a texty",
  className,
}: ContextTogglesProps) => {
  if (!showBrand && !showMemory) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {showBrand && (
        <ToggleChip
          active={useBrand}
          onChange={onBrandChange}
          icon={<Sparkles className="h-3.5 w-3.5" />}
          label="Moje Značka"
          tooltip={brandTooltip}
        />
      )}
      {showMemory && (
        <ToggleChip
          active={useMemory}
          onChange={onMemoryChange}
          icon={<Database className="h-3.5 w-3.5" />}
          label="Moje Paměť"
          tooltip={memoryTooltip}
        />
      )}
    </div>
  );
};

interface ToggleChipProps {
  active: boolean;
  onChange: (v: boolean) => void;
  icon: React.ReactNode;
  label: string;
  tooltip?: string;
}

const ToggleChip = ({ active, onChange, icon, label, tooltip }: ToggleChipProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={active}
    onClick={() => onChange(!active)}
    title={tooltip}
    className={cn(
      "group flex items-center gap-2 h-9 pl-3 pr-3.5 rounded-full border transition-all duration-150 text-xs font-medium",
      active
        ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white shadow-sm"
        : "bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-500 border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 hover:text-gray-900 dark:hover:text-white"
    )}
  >
    <span
      className={cn(
        "flex items-center justify-center transition-colors",
        active ? "text-white dark:text-gray-900" : "text-gray-400 dark:text-gray-600"
      )}
    >
      {icon}
    </span>
    <span>{label}</span>
    {active && <Check className="h-3 w-3 opacity-80" />}
  </button>
);

export default ContextToggles;
