
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Users, Clock } from "lucide-react";
import { Agent } from "@/data/agents";

interface AgentHeroSectionProps {
  agent: Agent;
  colorScheme: {
    getBorderColorClass: (color: string) => string;
    getButtonColorClass: (color: string) => string;
    getBackgroundGradient: (color: string) => string;
    getIconColorClass: (color: string) => string;
  };
  lastUpdate: string;
}

const AgentHeroSection = ({ agent, colorScheme, lastUpdate }: AgentHeroSectionProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-${agent.color === "primary" ? "agent-purple" : agent.color === "secondary" ? "agent-blue" : "gray-200"}/20 to-${agent.color === "primary" ? "agent-purple" : agent.color === "secondary" ? "agent-blue" : "gray-200"}/5 flex items-center justify-center shadow-sm overflow-hidden`}>
        <span className="text-4xl sm:text-5xl font-bold">{agent.name.charAt(0)}</span>
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-start flex-col lg:flex-row gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">{agent.name}</h1>
            <div className="flex items-center flex-wrap gap-3 mt-2">
              <Badge variant="outline" className={`font-medium ${colorScheme.getBorderColorClass(agent.color)}`}>
                {agent.category}
              </Badge>
              {agent.rating && (
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="ml-1 font-medium">{agent.rating}</span>
                </div>
              )}
              {agent.usageCount && (
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-sm text-gray-500 font-medium">
                    {agent.usageCount.toLocaleString()} použití
                  </span>
                </div>
              )}
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-gray-500 mr-1" />
                <span className="text-sm text-gray-500 font-medium">
                  Aktualizováno: {lastUpdate}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Button className={`${colorScheme.getButtonColorClass(agent.color)} font-medium sm:text-base py-2.5`}>
              Vyzkoušet zdarma
            </Button>
            <Button variant="outline" className="font-medium sm:text-base py-2.5">
              Sdílet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentHeroSection;
