
import { useState } from "react";
import { agents, categories } from "@/data/agents";
import AgentCard from "./AgentCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const AgentGrid = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isHovering, setIsHovering] = useState(false);

  const filteredAgents = activeCategory === "all" 
    ? agents 
    : agents.filter(agent => agent.category.toLowerCase() === activeCategory.toLowerCase());

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="container py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-agent-purple via-agent-blue to-agent-red bg-clip-text text-transparent animate-gradient bg-size-200">
              Podnikatelští AI Asistenti
            </span>
          </h2>
          <p className="text-gray-500 max-w-2xl">
            Objevte naše specializované AI agenty pro e-commerce, marketing a správu podnikání
          </p>
        </div>
        
        <Button 
          variant="outline" 
          className="border-gray-200 hover:bg-agent-purple hover:text-white hover:border-agent-purple font-medium transition-all duration-300"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <span className={`${isHovering ? 'transform translate-x-1' : ''} transition-transform duration-300`}>
            Zobrazit vše
          </span>
        </Button>
      </div>

      <Tabs defaultValue="all" className="mb-10">
        <div className="overflow-x-auto pb-4 scrollbar-none">
          <TabsList className="bg-transparent border-b border-gray-200 w-full justify-start px-0 h-auto">
            <TabsTrigger 
              value="all" 
              onClick={() => setActiveCategory("all")}
              className="text-base data-[state=active]:border-b-2 data-[state=active]:border-agent-purple data-[state=active]:text-agent-purple data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none"
            >
              Všichni agenti
            </TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category.toLowerCase()}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className="text-base data-[state=active]:border-b-2 data-[state=active]:border-agent-purple data-[state=active]:text-agent-purple data-[state=active]:shadow-none px-5 py-3 font-medium rounded-none"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={activeCategory} className="mt-8 pt-2">
          {filteredAgents.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {filteredAgents.map((agent) => (
                <motion.div 
                  key={agent.id} 
                  className="h-full" 
                  variants={item}
                >
                  <AgentCard agent={agent} />
                </motion.div>
              ))}
            </motion.div>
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
