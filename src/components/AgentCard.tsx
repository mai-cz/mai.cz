
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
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
        return "bg-purple-50 text-agent-purple border-purple-100";
      case "blue":
        return "bg-blue-50 text-agent-blue border-blue-100";
      case "red":
        return "bg-red-50 text-agent-red border-red-100";
      case "orange":
        return "bg-orange-50 text-agent-orange border-orange-100";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <Link to={`/agent/${agent.id}`} className="block transition-all duration-300 hover:translate-y-[-4px]">
      <Card className="overflow-hidden border border-gray-200/60 hover:border-gray-300/80 transition-all duration-300 shadow-sm hover:shadow-md rounded-xl bg-white">
        <CardHeader className="p-5">
          <div className="flex justify-between items-start space-y-0">
            <div className="flex gap-3 items-center">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-white border ${getBadgeColorClass(agent.color)}`}>
                <span className={`text-xl font-medium ${getColorClass(agent.color)}`}>{agent.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className={`font-medium text-lg ${getColorClass(agent.color)}`}>{agent.name}</h3>
                <Badge variant="outline" className={`mt-1 font-normal ${getBadgeColorClass(agent.color)}`}>
                  {agent.category}
                </Badge>
              </div>
            </div>
            <div className="flex items-center bg-gray-50 px-2 py-1 rounded-full">
              <Star className="h-3.5 w-3.5 text-yellow-400 mr-1 fill-yellow-400" />
              <span className="text-xs font-medium">{agent.rating}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-0">
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{agent.description}</p>
        </CardContent>
        <CardFooter className="px-5 py-4 flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-500">
            <Check className="h-3.5 w-3.5 mr-1 stroke-2" />
            <span>{agent.usageCount.toLocaleString()} použití</span>
          </div>
          <Button variant="outline" size="sm" className={`font-medium rounded-full ${getColorClass(agent.color)} hover:bg-gray-50`}>
            Vyzkoušet
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default AgentCard;
