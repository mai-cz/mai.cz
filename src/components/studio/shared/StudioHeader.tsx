import { ArrowLeft, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface StudioHeaderProps {
  title: string;
  subtitle?: string;
  creditCost?: number;
  className?: string;
}

const StudioHeader = ({ title, subtitle, creditCost, className }: StudioHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className={cn("flex items-start justify-between gap-4 mb-8", className)}>
      <div className="flex items-start gap-3 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/dashboard/studio")}
          className="h-9 w-9 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 flex-shrink-0 mt-0.5"
          aria-label="Zpět do Studia"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-950 dark:text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 font-normal">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {typeof creditCost === "number" && (
        <div className="flex items-center gap-1.5 px-3 h-9 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium flex-shrink-0">
          <Coins className="h-3.5 w-3.5" />
          {creditCost} kreditů
        </div>
      )}
    </div>
  );
};

export default StudioHeader;
