
import React from "react";
import { MessageSquare, Shield, Activity, Clock } from "lucide-react";
import { Agent } from "@/data/agents";

interface AgentSpecsSectionProps {
  agent: Agent;
  agentDetails: {
    context: string;
    privacyLevel: string;
    modelVersion: string;
    speed: string;
  };
  colorScheme: {
    getBorderColorClass: (color: string) => string;
    getIconColorClass: (color: string) => string;
  };
}

const AgentSpecsSection = ({ agent, agentDetails, colorScheme }: AgentSpecsSectionProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      <div className={`p-4 rounded-xl border ${colorScheme.getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
        <div className="flex items-center gap-2 mb-1">
          <MessageSquare className={`h-4 w-4 ${colorScheme.getIconColorClass(agent.color)}`} />
          <h3 className="font-medium text-sm">Kontext</h3>
        </div>
        <p className="font-semibold text-sm">{agentDetails.context}</p>
      </div>
      
      <div className={`p-4 rounded-xl border ${colorScheme.getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
        <div className="flex items-center gap-2 mb-1">
          <Shield className={`h-4 w-4 ${colorScheme.getIconColorClass(agent.color)}`} />
          <h3 className="font-medium text-sm">Soukromí</h3>
        </div>
        <p className="font-semibold text-sm">{agentDetails.privacyLevel}</p>
      </div>
      
      <div className={`p-4 rounded-xl border ${colorScheme.getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
        <div className="flex items-center gap-2 mb-1">
          <Activity className={`h-4 w-4 ${colorScheme.getIconColorClass(agent.color)}`} />
          <h3 className="font-medium text-sm">Model</h3>
        </div>
        <p className="font-semibold text-sm">Verze {agentDetails.modelVersion}</p>
      </div>
      
      <div className={`p-4 rounded-xl border ${colorScheme.getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
        <div className="flex items-center gap-2 mb-1">
          <Clock className={`h-4 w-4 ${colorScheme.getIconColorClass(agent.color)}`} />
          <h3 className="font-medium text-sm">Rychlost</h3>
        </div>
        <p className="font-semibold text-sm">{agentDetails.speed}</p>
      </div>
    </div>
  );
};

export default AgentSpecsSection;
