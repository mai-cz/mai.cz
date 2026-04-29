import { cn } from "@/lib/utils";

export interface OptionItem {
  value: string;
  label: string;
  hint?: string;
}

interface OptionGroupProps {
  label: string;
  value: string;
  options: OptionItem[];
  onChange: (value: string) => void;
  className?: string;
}

const OptionGroup = ({
  label,
  value,
  options,
  onChange,
  className,
}: OptionGroupProps) => {
  return (
    <div className={cn("space-y-2", className)}>
      <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              title={option.hint}
              className={cn(
                "h-9 px-3 rounded-lg border text-xs font-medium transition-all",
                active
                  ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white shadow-sm"
                  : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OptionGroup;
