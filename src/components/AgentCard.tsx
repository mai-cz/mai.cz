
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Agent } from "@/data/agents";
import { Link } from "react-router-dom";
import { Star, MousePointer, Sparkles, Cpu, Brain, Zap } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AgentCardProps {
  agent: Agent;
}

const AgentCard = ({ agent }: AgentCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const getBgGradient = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "bg-gradient-to-br from-purple-500/10 to-purple-600/5";
      case "blue":
        return "bg-gradient-to-br from-blue-500/10 to-blue-600/5";
      case "red":
        return "bg-gradient-to-br from-red-500/10 to-red-600/5";
      case "orange":
        return "bg-gradient-to-br from-orange-500/10 to-orange-600/5";
      default:
        return "bg-gradient-to-br from-gray-500/10 to-gray-600/5";
    }
  };

  const getAccentColor = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "bg-agent-purple";
      case "blue":
        return "bg-agent-blue";
      case "red":
        return "bg-agent-red";
      case "orange":
        return "bg-agent-orange";
      default:
        return "bg-gray-600";
    }
  };

  const getTextColor = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "text-agent-purple";
      case "blue":
        return "text-agent-blue";
      case "red":
        return "text-agent-red";
      case "orange":
        return "text-agent-orange";
      default:
        return "text-gray-600";
    }
  };

  // Get the appropriate icon based on agent color
  const getAgentIcon = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return <Sparkles className="h-5 w-5" />;
      case "blue":
        return <Cpu className="h-5 w-5" />;
      case "red":
        return <Zap className="h-5 w-5" />;
      case "orange":
        return <Brain className="h-5 w-5" />;
      default:
        return <Sparkles className="h-5 w-5" />;
    }
  };

  return (
    <Link to={`/agent/${agent.id}`}>
      <Card 
        className={`relative group h-full overflow-hidden border-0 shadow-sm transition-all duration-300 ${getBgGradient(agent.color)}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Color accent line */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${getAccentColor(agent.color)} transform ${isHovered ? 'scale-x-100' : 'scale-x-0'} origin-left transition-transform duration-300`}></div>
        
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <Avatar className={`w-12 h-12 rounded-xl shadow-md ${isHovered ? 'shadow-lg' : ''} bg-gradient-to-b from-white to-gray-50 border border-transparent ${isHovered ? 'ring-2' : 'ring-0'} ${getTextColor(agent.color)} ring-offset-2 ring-offset-white transition-all duration-300`}>
                <AvatarFallback className={`bg-white/80 backdrop-blur-sm ${getTextColor(agent.color)} flex items-center justify-center`}>
                  {getAgentIcon(agent.color)}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <h3 className={`font-medium text-lg ${getTextColor(agent.color)}`}>
                  {agent.name}
                </h3>
                <Badge variant="outline" className={`mt-1 border ${getTextColor(agent.color)} border-opacity-30 font-normal`}>
                  {agent.category}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center bg-white bg-opacity-50 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
              <Star className="h-3.5 w-3.5 text-yellow-400 mr-1 fill-yellow-400" />
              <span className="text-xs font-medium">{agent.rating}</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 flex-grow mb-4">
            {agent.description}
          </p>
          
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              {agent.usageCount.toLocaleString()} použití
            </span>
            
            <div 
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                isHovered 
                  ? `${getAccentColor(agent.color)} text-white transform translate-y-0 opacity-100` 
                  : 'bg-white/50 backdrop-blur-sm text-gray-500 transform translate-y-1 opacity-90'
              }`}
            >
              {isHovered ? 'Vyzkoušet' : 'Detaily'}
            </div>
          </div>
        </div>
        
        {/* Hover indicator */}
        {isHovered && (
          <div className="absolute bottom-3 right-3 bg-white p-1.5 rounded-full shadow-sm animate-pulse">
            <MousePointer size={12} className="text-gray-400" />
          </div>
        )}
      </Card>
    </Link>
  );
};

export default AgentCard;
