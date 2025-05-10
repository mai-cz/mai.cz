
import { useState } from "react";
import { agents, categories } from "@/data/agents";
import AgentCard from "./AgentCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AgentGrid = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isHovering, setIsHovering] = useState(false);

  const filteredAgents = activeCategory === "all" 
    ? agents 
    : agents.filter(agent => agent.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section className="container py-16">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent animate-gradient bg-size-200">
          Populární AI Agenti
        </h2>
        <Button 
          variant="outline" 
          className="border-gray-300 hover:bg-agent-purple/5 hover:text-agent-purple hover:border-agent-purple/50 font-medium transition-all duration-300 group"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <span className={`${isHovering ? 'translate-x-1' : ''} transition-transform duration-300`}>Zobrazit vše</span>
        </Button>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <div className="overflow-x-auto pb-4 scrollbar-none">
          <TabsList className="mb-8 bg-gray-100/80 p-1 rounded-full inline-flex min-w-max">
            <TabsTrigger 
              value="all" 
              onClick={() => setActiveCategory("all")}
              className="text-base rounded-full data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm px-6 py-2.5 font-medium transition-all duration-300 data-[state=active]:scale-105"
            >
              Všichni agenti
            </TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category.toLowerCase()}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className="text-base rounded-full data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm px-6 py-2.5 font-medium transition-all duration-300 data-[state=active]:scale-105"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={activeCategory} className="mt-0 transition-all duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredAgents.length > 0 ? (
              filteredAgents.map((agent, index) => (
                <div 
                  key={agent.id} 
                  className="transition-all duration-300 animate-fade-in" 
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <AgentCard agent={agent} />
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-10">
                <p className="text-gray-500">Žádní agenti nebyli nalezeni pro tuto kategorii.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default AgentGrid;
