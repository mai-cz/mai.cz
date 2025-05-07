
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Agent } from "@/data/agents";
import { Link } from "react-router-dom";

interface AgentCardProps {
  agent: Agent;
}

const AgentCard = ({ agent }: AgentCardProps) => {
  const getColorClass = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "from-agent-purple/20 to-agent-purple/5";
      case "blue":
        return "from-agent-blue/20 to-agent-blue/5";
      case "red":
        return "from-agent-red/20 to-agent-red/5";
      case "orange":
        return "from-agent-orange/20 to-agent-orange/5";
      default:
        return "from-gray-100 to-white";
    }
  };

  const getBorderColorClass = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "border-agent-purple/20";
      case "blue":
        return "border-agent-blue/20";
      case "red":
        return "border-agent-red/20";
      case "orange":
        return "border-agent-orange/20";
      default:
        return "border-gray-200";
    }
  };

  const getButtonColorClass = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "bg-gradient-to-r from-agent-purple to-agent-purple/90 hover:opacity-90";
      case "blue":
        return "bg-gradient-to-r from-agent-blue to-agent-blue/90 hover:opacity-90";
      case "red":
        return "bg-gradient-to-r from-agent-red to-agent-red/90 hover:opacity-90";
      case "orange":
        return "bg-gradient-to-r from-agent-orange to-agent-orange/90 hover:opacity-90";
      default:
        return "bg-gradient-to-r from-gray-800 to-gray-700 hover:opacity-90";
    }
  };

  return (
    <Link to={`/agent/${agent.id}`} className="block">
      <Card className={`overflow-hidden border transition-all duration-300 hover:shadow-lg rounded-xl backdrop-blur-sm ${getBorderColorClass(agent.color)}`}>
        <div className={`h-1.5 w-full bg-gradient-to-r ${getColorClass(agent.color)}`} />
        <CardHeader className="p-6">
          <div className="flex justify-between items-start">
            <div className="flex gap-4 items-center">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getColorClass(agent.color)} flex items-center justify-center shadow-sm`}>
                <span className="text-2xl font-bold">{agent.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">{agent.name}</h3>
                <Badge variant="outline" className={`mt-1 font-medium ${getBorderColorClass(agent.color)}`}>{agent.category}</Badge>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500">★</span>
              <span className="ml-1 text-sm font-medium">{agent.rating}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-6">
          <p className="text-gray-600 line-clamp-3 leading-relaxed">{agent.description}</p>
        </CardContent>
        <CardFooter className="px-6 pb-6 pt-2 flex items-center justify-between">
          <span className="text-sm text-gray-500 font-medium">{agent.usageCount.toLocaleString()} použití</span>
          <Button className={`${getButtonColorClass(agent.color)} font-medium`}>
            Vyzkoušet agenta
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default AgentCard;
