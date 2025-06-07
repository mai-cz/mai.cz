import { motion } from "framer-motion";
import { useProgressiveLoading } from "@/hooks/useProgressiveLoading";
import EnhancedAgentCard from "@/components/EnhancedAgentCard";
import { Skeleton } from "@/components/ui/skeleton";

interface ProgressiveAgentGridProps {
  agents: any[];
  viewMode: "grid" | "list";
  isLoading?: boolean;
}

function AgentCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-5 w-[70%] mb-2" />
          <Skeleton className="h-4 w-[50%]" />
        </div>
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-[80%] mb-4" />
      <div className="flex gap-2 mb-4">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg" />
    </div>
  );
}

export default function ProgressiveAgentGrid({ 
  agents, 
  viewMode, 
  isLoading = false 
}: ProgressiveAgentGridProps) {
  const { visibleCount } = useProgressiveLoading(agents.length, {
    delay: 200,
    staggerDelay: 80
  });

  if (isLoading) {
    // Zobraz skeleton pro loading stav
    return (
      <div className={`grid gap-6 ${
        viewMode === "grid" 
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
          : "grid-cols-1 max-w-4xl mx-auto"
      }`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={`skeleton-${i}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <AgentCardSkeleton />
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid gap-6 ${
      viewMode === "grid" 
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
        : "grid-cols-1 max-w-4xl mx-auto"
    }`}>
      {agents.map((agent, index) => {
        const shouldShow = index < visibleCount;
        
        if (!shouldShow) {
          // Zobraz skeleton místo prázdného místa
          return (
            <motion.div
              key={`loading-${agent.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <AgentCardSkeleton />
            </motion.div>
          );
        }

        return (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              delay: index * 0.08,
              duration: 0.4,
              ease: "easeOut"
            }}
            whileHover={{ 
              y: -4,
              transition: { duration: 0.2 }
            }}
          >
            <EnhancedAgentCard
              {...agent}
              className={viewMode === "list" ? "max-w-none" : ""}
            />
          </motion.div>
        );
      })}
    </div>
  );
} 