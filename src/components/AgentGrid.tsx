
import { useState, useEffect, useCallback } from "react";
import { agents, categories } from "@/data/agents";
import AgentCard from "./AgentCard";
import AgentListItem from "./AgentListItem";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Grid, List, ChevronRight } from "lucide-react";

const AgentGrid = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list"); // Default to list view
  const isMobile = useIsMobile();
  const [visibleItems, setVisibleItems] = useState(isMobile ? 4 : agents.length);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  
  // Reset visible items count when category changes
  useEffect(() => {
    setVisibleItems(isMobile ? 4 : 12);
  }, [activeCategory, isMobile]);

  // Sort agents by ROI (highest first) - moved outside render cycle for better performance
  const sortedAgents = [...agents].sort((a, b) => b.roi - a.roi);
  
  const filteredAgents = activeCategory === "all" 
    ? sortedAgents 
    : sortedAgents.filter(agent => agent.category.toLowerCase() === activeCategory.toLowerCase());
  
  const displayedAgents = filteredAgents.slice(0, visibleItems);
  const hasMoreItems = displayedAgents.length < filteredAgents.length;

  // Calculate maximum height across all tabs to prevent layout shifts
  useEffect(() => {
    const calculateMaxHeight = () => {
      // Get all tab contents
      const tabContents = document.querySelectorAll('[data-state="inactive"]');
      let maxHeight = 0;
      
      // Find the maximum height
      tabContents.forEach(content => {
        const height = content.scrollHeight;
        if (height > maxHeight) {
          maxHeight = height;
        }
      });
      
      // Add active tab height too
      const activeTab = document.querySelector('[data-state="active"]');
      if (activeTab) {
        const activeHeight = activeTab.scrollHeight;
        if (activeHeight > maxHeight) {
          maxHeight = activeHeight;
        }
      }
      
      return maxHeight > 0 ? maxHeight : null;
    };
    
    // Set initial height
    setContentHeight(calculateMaxHeight());
    
    // Update height on window resize
    const handleResize = () => {
      setContentHeight(calculateMaxHeight());
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeCategory, visibleItems]);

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

  // Manage tab change without scroll jump
  const handleTabChange = (value: string) => {
    // Get the current scroll position
    const scrollY = window.scrollY;
    
    // Change the tab
    setActiveCategory(value);
    
    // Return to the same scroll position
    setTimeout(() => {
      window.scrollTo(0, scrollY);
    }, 0);
  };

  // Enhanced category labels
  const getCategoryLabel = (category: string) => {
    switch(category.toLowerCase()) {
      case "marketing": return "Marketing";
      case "e-commerce": return "E-commerce";
      case "podpora": return "Podpora";
      case "analytika": return "Analytika";
      case "finance": return "Finance";
      case "logistika": return "Logistika";
      default: return category;
    }
  };

  const categoryGroups = [
    {
      id: "sales",
      title: "🛍️ Agenti pro prodej a marketing",
      categories: ["Marketing", "E-commerce"]
    },
    {
      id: "analytics",
      title: "📊 Agenti pro přehled a strategii",
      categories: ["Analytika", "Finance"]
    },
    {
      id: "other",
      title: "💡 Agenti pro péči, edukaci a wow efekt",
      categories: ["Podpora", "Logistika"]
    }
  ];

  return (
    <section className="container px-4 sm:px-6 py-12 sm:py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              AI Pracovníci
            </span>
          </motion.h1>
          <motion.p 
            className="text-gray-500 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Objevte naše specializované AI agenty pro e-commerce, marketing a správu podnikání, 
            řazené podle návratnosti investic
          </motion.p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* View mode toggle */}
          <div className="bg-gray-100 p-1 rounded-md flex items-center mr-3">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded ${
                viewMode === "list" 
                  ? "bg-white text-gray-800 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              } transition-colors`}
              aria-label="Seznam"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded ${
                viewMode === "grid" 
                  ? "bg-white text-gray-800 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              } transition-colors`}
              aria-label="Mřížka"
            >
              <Grid className="h-4 w-4" />
            </button>
          </div>
          
          <Button variant="outline" className="font-medium transition-all duration-300 border-gray-300">
            <span className="transition-transform duration-300 mr-1">
              Zobrazit vše
            </span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-10" onValueChange={handleTabChange}>
        <div className="overflow-x-auto pb-4 scrollbar-none">
          <TabsList className="bg-transparent border-b border-gray-200 w-full justify-start px-0 h-auto">
            <TabsTrigger 
              value="all" 
              className="text-base data-[state=active]:border-b-2 data-[state=active]:border-gray-800 data-[state=active]:text-gray-800 data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none"
            >
              Všichni agenti
            </TabsTrigger>
            {categories.map(category => (
              <TabsTrigger 
                key={category} 
                value={category.toLowerCase()}
                className="text-base data-[state=active]:border-b-2 data-[state=active]:border-gray-800 data-[state=active]:text-gray-800 data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none"
              >
                {getCategoryLabel(category)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="relative min-h-[200px]" style={contentHeight ? { minHeight: `${contentHeight}px` } : {}}>
          <TabsContent value={activeCategory} className="w-full">
            {displayedAgents.length > 0 ? (
              <>
                <motion.div 
                  className={`${
                    viewMode === "grid" 
                      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                      : "grid grid-cols-1 md:grid-cols-2 gap-4"
                  }`}
                  variants={container} 
                  initial="hidden" 
                  animate="show"
                  key={`${activeCategory}-${viewMode}`} // Add key to reset animation when category changes
                >
                  {displayedAgents.map((agent, index) => (
                    viewMode === "grid" ? (
                      <motion.div key={agent.id} className="h-full"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: 1, 
                          y: 0,
                          transition: { delay: index * 0.05, duration: 0.4 }
                        }}
                      >
                        <AgentCard agent={agent} />
                      </motion.div>
                    ) : (
                      <AgentListItem key={agent.id} agent={agent} index={index} />
                    )
                  ))}
                </motion.div>
                
                {hasMoreItems && (
                  <motion.div 
                    className="flex justify-center mt-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button 
                      variant="outline" 
                      onClick={loadMore}
                      className="px-8 border-gray-300 hover:bg-gray-50 transition-all"
                    >
                      Načíst více
                    </Button>
                  </motion.div>
                )}
              </>
            ) : (
              <div className="text-center py-20 bg-gray-50/50 rounded-xl">
                <p className="text-gray-500">Žádní agenti nebyli nalezeni pro tuto kategorii.</p>
              </div>
            )}
          </TabsContent>
        </div>
      </Tabs>

      {/* Category groups section */}
      <div className="mt-16 space-y-16">
        {categoryGroups.map((group) => (
          <div key={group.id} className="space-y-6">
            <motion.h2 
              className="text-2xl md:text-3xl font-semibold text-gray-800"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {group.title}
            </motion.h2>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {filteredAgents
                .filter(agent => 
                  group.categories.some(cat => 
                    agent.category.toLowerCase() === cat.toLowerCase()
                  )
                )
                .slice(0, 4)
                .map((agent, index) => (
                  <AgentListItem key={agent.id} agent={agent} index={index} />
                ))
              }
            </motion.div>
            
            {filteredAgents.filter(agent => 
              group.categories.some(cat => 
                agent.category.toLowerCase() === cat.toLowerCase()
              )
            ).length > 4 && (
              <div className="flex justify-center">
                <Button variant="outline" className="font-medium border-gray-300">
                  Zobrazit více {group.id === "sales" ? "prodejních" : group.id === "analytics" ? "analytických" : "care"} agentů
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default AgentGrid;
