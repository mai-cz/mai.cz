
import { useState, useEffect, memo, useCallback } from "react";
import { agents, categories } from "@/data/agents";
import AgentCard from "./AgentCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

// Memoized AgentCard component to prevent unnecessary re-renders
const MemoizedAgentCard = memo(AgentCard);

const AgentGrid = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const isMobile = useIsMobile();
  const [visibleItems, setVisibleItems] = useState(isMobile ? 4 : agents.length);

  // Reset visible items count when category changes
  useEffect(() => {
    setVisibleItems(isMobile ? 4 : agents.length);
  }, [activeCategory, isMobile]);

  // Sort agents by ROI (highest first) - moved outside render cycle for better performance
  const sortedAgents = [...agents].sort((a, b) => b.roi - a.roi);
  
  const filteredAgents = activeCategory === "all" 
    ? sortedAgents 
    : sortedAgents.filter(agent => agent.category.toLowerCase() === activeCategory.toLowerCase());
  
  const displayedAgents = filteredAgents.slice(0, visibleItems);
  const hasMoreItems = displayedAgents.length < filteredAgents.length;

  // Memoized loadMore function to prevent unnecessary re-renders
  const loadMore = useCallback(() => {
    setVisibleItems(prev => prev + 4);
  }, []);

  // Animation variants
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="container py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">AI Pracovníci</span>
          </h1>
          <p className="text-gray-500 max-w-2xl">
            Objevte naše specializované AI agenty pro e-commerce, marketing a správu podnikání, řazené podle návratnosti investic
          </p>
        </div>
        
        <Button variant="outline" className="font-medium transition-all duration-300 border-gray-300">
          <span className="transition-transform duration-300">
            Zobrazit vše
          </span>
        </Button>
      </div>

      <Tabs defaultValue="all" className="mb-10" onValueChange={setActiveCategory}>
        <div className="overflow-x-auto pb-4 scrollbar-none">
          <TabsList className="bg-transparent border-b border-gray-200 w-full justify-start px-0 h-auto">
            <TabsTrigger value="all" className="text-base data-[state=active]:border-b-2 data-[state=active]:border-gray-800 data-[state=active]:text-gray-800 data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none">
              Všichni agenti
            </TabsTrigger>
            {categories.map(category => (
              <TabsTrigger 
                key={category} 
                value={category.toLowerCase()}
                className="text-base data-[state=active]:border-b-2 data-[state=active]:border-gray-800 data-[state=active]:text-gray-800 data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={activeCategory} className="mt-8 pt-2">
          {displayedAgents.length > 0 ? (
            <>
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                variants={container} 
                initial="hidden" 
                animate="show"
                key={activeCategory} // Add key to reset animation when category changes
              >
                {displayedAgents.map(agent => (
                  <motion.div key={agent.id} className="h-full" variants={item}>
                    <MemoizedAgentCard agent={agent} />
                  </motion.div>
                ))}
              </motion.div>
              
              {hasMoreItems && (
                <div className="flex justify-center mt-10">
                  <Button 
                    variant="outline" 
                    onClick={loadMore}
                    className="px-8 border-gray-300"
                  >
                    Načíst více
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-gray-50/50 rounded-xl">
              <p className="text-gray-500">Žádní agenti nebyli nalezeni pro tuto kategorii.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default AgentGrid;
