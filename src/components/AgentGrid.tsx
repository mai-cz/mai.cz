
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
    <section className="container py-16">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">Popular AI Agents</h2>
        <Button variant="outline">View All</Button>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger 
            value="all" 
            onClick={() => setActiveCategory("all")}
            className="text-base"
          >
            All Agents
          </TabsTrigger>
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category.toLowerCase()}
              onClick={() => setActiveCategory(category.toLowerCase())}
              className="text-base"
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
