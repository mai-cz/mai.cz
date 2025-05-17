
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Agent } from "@/data/agents";
import { Link } from "react-router-dom";
import { Clock, DollarSign, Cpu } from "lucide-react";
import { useState, useMemo } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AgentCardProps {
  agent: Agent;
}

const AgentCard = ({ agent }: AgentCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Define consistent, professional color schemes with a bit more vibrancy
  const style = useMemo(() => {
    const getCardStyle = (color: Agent["color"]) => {
      switch (color) {
        case "primary":
          return {
            bg: "bg-gradient-to-br from-gray-50 to-gray-100",
            accent: "bg-agent-purple",
            text: "text-agent-purple",
            border: "border-agent-purple/10",
            badge: "bg-agent-purple/10 text-agent-purple border-agent-purple/20",
            icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
            glow: "after:bg-agent-purple/10"
          };
        case "secondary":
          return {
            bg: "bg-gradient-to-br from-gray-50 to-gray-100",
            accent: "bg-agent-blue",
            text: "text-agent-blue",
            border: "border-agent-blue/10",
            badge: "bg-agent-blue/10 text-agent-blue border-agent-blue/20",
            icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
            glow: "after:bg-agent-blue/10"
          };
        default:
          return {
            bg: "bg-gradient-to-br from-gray-50 to-gray-100",
            accent: "bg-gray-600",
            text: "text-gray-600",
            border: "border-gray-200",
            badge: "bg-gray-100 text-gray-600 border-gray-200",
            icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
            glow: "after:bg-gray-200/40"
          };
      }
    };
    
    return getCardStyle(agent.color);
  }, [agent.color]);

  // Memoize number formatting to prevent unnecessary recalculations
  const formattedMoney = useMemo(() => {
    return new Intl.NumberFormat('cs-CZ').format(agent.moneySavingsPerMonth);
  }, [agent.moneySavingsPerMonth]);

  return (
    <Link to={`/agent/${agent.id}`} className="group">
      <Card 
        className={`relative h-full overflow-hidden border shadow-sm transition-all duration-500 ${style.bg} 
          hover:shadow-md hover:translate-y-[-4px] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full 
          after:h-[120px] after:opacity-0 ${style.glow} after:blur-2xl after:rounded-full 
          after:transition-opacity after:duration-700 group-hover:after:opacity-30`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Color accent line with improved animation */}
        <div 
          className={`absolute top-0 left-0 right-0 h-1.5 ${style.accent} transform origin-left
          transition-all duration-500 scale-x-0 group-hover:scale-x-100`}
          aria-hidden="true"
        ></div>
        
        <div className="p-6 flex flex-col h-full relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <Avatar className={`w-10 h-10 rounded-lg shadow-sm bg-white ${style.border}
                transition-all duration-300 group-hover:shadow-md group-hover:scale-105`}>
                <AvatarFallback className={`bg-white ${style.text}`}>
                  {style.icon}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <h3 className={`font-medium text-lg text-gray-800 transition-all duration-300 
                  group-hover:${style.text} group-hover:font-semibold`}>
                  {agent.name}
                </h3>
                <Badge className={`mt-1 font-normal border ${style.badge} transition-all duration-300
                  group-hover:shadow-sm`}>
                  {agent.category}
                </Badge>
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 flex-grow mb-4
            transition-all duration-300 group-hover:text-gray-700">
            {agent.description}
          </p>
          
          <div className={`border-t border-gray-100 pt-4 space-y-2 transition-all duration-300
            group-hover:border-${agent.color === "primary" ? "agent-purple/20" : agent.color === "secondary" ? "agent-blue/20" : "gray-200"}`}>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5">
                <Clock className={`h-4 w-4 text-gray-500 transition-all duration-300 group-hover:${style.text}`} aria-hidden="true" />
                <span className="text-gray-600 transition-all duration-300 group-hover:text-gray-700">Úspora času:</span>
              </div>
              <Badge variant="outline" className={`font-medium ${style.text} border-0 bg-transparent px-0
                transition-all duration-300 group-hover:scale-105`}>
                {agent.timeSavingsPerMonth} hod/měsíc
              </Badge>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5">
                <DollarSign className={`h-4 w-4 text-gray-500 transition-all duration-300 group-hover:${style.text}`} aria-hidden="true" />
                <span className="text-gray-600 transition-all duration-300 group-hover:text-gray-700">Úspora peněz:</span>
              </div>
              <Badge variant="outline" className={`font-medium ${style.text} border-0 bg-transparent px-0
                transition-all duration-300 group-hover:scale-105`}>
                {formattedMoney} Kč/měsíc
              </Badge>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default AgentCard;
