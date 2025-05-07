
import { useState } from "react";
import { agents, categories } from "@/data/agents";
import AgentCard from "./AgentCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AgentGrid = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredAgents = activeCategory === "all" 
    ? agents 
    : agents.filter(agent => agent.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section className="container py-20">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Populární AI Agenti</h2>
        <Button variant="outline" className="border-gray-300 hover:bg-agent-purple/5 hover:text-agent-purple hover:border-agent-purple/50 font-medium">Zobrazit vše</Button>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="mb-8 bg-gray-100/80 p-1 rounded-full">
          <TabsTrigger 
            value="all" 
            onClick={() => setActiveCategory("all")}
            className="text-base rounded-full data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm px-6 py-2.5 font-medium"
          >
            Všichni agenti
          </TabsTrigger>
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category.toLowerCase()}
              onClick={() => setActiveCategory(category.toLowerCase())}
              className="text-base rounded-full data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm px-6 py-2.5 font-medium"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeCategory} className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default AgentGrid;
