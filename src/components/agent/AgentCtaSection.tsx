
import React from "react";
import { Button } from "@/components/ui/button";
import { Agent } from "@/data/agents";

interface AgentCtaSectionProps {
  agent: Agent;
  colorScheme: {
    getBorderColorClass: (color: string) => string;
    getButtonColorClass: (color: string) => string;
    getBackgroundGradient: (color: string) => string;
  };
}

const AgentCtaSection = ({ agent, colorScheme }: AgentCtaSectionProps) => {
  return (
    <div className={`mt-12 p-6 sm:p-8 rounded-xl bg-gradient-to-br ${colorScheme.getBackgroundGradient(agent.color)} border ${colorScheme.getBorderColorClass(agent.color)}`}>
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-3">Připraveni začít s agentem {agent.name}?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className={`${colorScheme.getButtonColorClass(agent.color)} font-medium py-2.5 px-6 sm:px-8 text-base`}>
            Vyzkoušet agenta
          </Button>
          <Button variant="outline" className="font-medium py-2.5 px-6 sm:px-8 text-base">
            Zobrazit další agenty
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AgentCtaSection;
