
import { Broadcast, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveIndicatorProps {
  className?: string;
  variant?: "default" | "minimal" | "with-text";
}

export const LiveIndicator = ({ 
  className, 
  variant = "default" 
}: LiveIndicatorProps) => {
  if (variant === "minimal") {
    return (
      <div className={cn("flex items-center", className)}>
        <Circle className="h-2 w-2 fill-agent-red text-agent-red animate-pulse mr-1.5" />
      </div>
    );
  }

  if (variant === "with-text") {
    return (
      <div className={cn("flex items-center gap-1.5 bg-agent-red/10 px-2.5 py-1 rounded-full", className)}>
        <Circle className="h-2 w-2 fill-agent-red text-agent-red animate-pulse" />
        <span className="text-agent-red font-medium text-xs uppercase">Live</span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-1.5 bg-agent-red/10 px-2.5 py-1 rounded-full", className)}>
      <Broadcast className="h-3.5 w-3.5 text-agent-red animate-pulse" />
      <span className="text-agent-red font-medium text-xs uppercase">Live</span>
    </div>
  );
};
