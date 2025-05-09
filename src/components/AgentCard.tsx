
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Agent } from "@/data/agents";
import { Link } from "react-router-dom";
import { Star, Check } from "lucide-react";

interface AgentCardProps {
  agent: Agent;
}

const AgentCard = ({ agent }: AgentCardProps) => {
  const getColorClass = (color: Agent["color"]) => {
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
        return "text-gray-700";
    }
  };

  const getBadgeColorClass = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "bg-purple-50 text-agent-purple";
      case "blue":
        return "bg-blue-50 text-agent-blue";
      case "red":
        return "bg-red-50 text-agent-red";
      case "orange":
        return "bg-orange-50 text-agent-orange";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const getIllustrationByCategory = (category: string) => {
    switch (category.toLowerCase()) {
      case "asistent":
        return "bg-[url('https://placehold.co/300x150/8B5CF6/ffffff?text=Asistent')] bg-cover bg-center";
      case "marketing":
        return "bg-[url('https://placehold.co/300x150/F97316/ffffff?text=Marketing')] bg-cover bg-center";
      case "kreativita":
        return "bg-[url('https://placehold.co/300x150/0EA5E9/ffffff?text=Kreativita')] bg-cover bg-center";
      case "analytika":
        return "bg-[url('https://placehold.co/300x150/ea384c/ffffff?text=Analytika')] bg-cover bg-center";
      default:
        return "bg-[url('https://placehold.co/300x150/9b87f5/ffffff?text=AI+Agent')] bg-cover bg-center";
    }
  };

  return (
    <Link to={`/agent/${agent.id}`} className="block transition-all duration-300 hover:-translate-y-1">
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl rounded-2xl bg-white transition-all duration-300">
        {/* Illustration banner */}
        <div className={`h-24 w-full ${getIllustrationByCategory(agent.category)}`}></div>
        
        <div className="p-5">
          {/* Agent Avatar and Rating */}
          <div className="flex justify-between items-start mb-4">
            <div className="flex gap-3 items-center">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getBadgeColorClass(agent.color)} shadow-md relative -mt-10 border-4 border-white`}>
                <span className={`text-xl font-medium ${getColorClass(agent.color)}`}>{agent.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-medium text-lg text-gray-900">{agent.name}</h3>
                <div className="flex items-center mt-0.5">
                  <Star className="h-4 w-4 text-yellow-400 mr-1 fill-yellow-400" />
                  <span className="text-sm font-medium text-gray-700">{agent.rating}</span>
                </div>
              </div>
            </div>
            <Badge variant="outline" className={`font-normal text-xs ${getBadgeColorClass(agent.color)} border-0 shadow-sm`}>
              {agent.category}
            </Badge>
          </div>

          {/* Description */}
          <CardContent className="p-0 mb-4">
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{agent.description}</p>
          </CardContent>
        </div>

        {/* Footer */}
        <CardFooter className="px-5 py-4 bg-gray-50 flex items-center justify-between border-t border-gray-100">
          <div className="flex items-center text-xs text-gray-500">
            <Check className="h-3.5 w-3.5 mr-1 stroke-2" />
            <span>{agent.usageCount.toLocaleString()} použití</span>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className={`px-4 py-1 font-medium rounded-full border border-gray-200 bg-white hover:bg-gray-50 shadow-sm hover:shadow ${getColorClass(agent.color)}`}
          >
            Vyzkoušet
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default AgentCard;
