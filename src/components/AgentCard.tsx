
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Agent } from "@/data/agents";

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
        return "border-agent-purple/30";
      case "blue":
        return "border-agent-blue/30";
      case "red":
        return "border-agent-red/30";
      case "orange":
        return "border-agent-orange/30";
      default:
        return "border-gray-200";
    }
  };

  const getButtonColorClass = (color: Agent["color"]) => {
    switch (color) {
      case "purple":
        return "bg-agent-purple hover:bg-agent-purple/90";
      case "blue":
        return "bg-agent-blue hover:bg-agent-blue/90";
      case "red":
        return "bg-agent-red hover:bg-agent-red/90";
      case "orange":
        return "bg-agent-orange hover:bg-agent-orange/90";
      default:
        return "bg-gray-800 hover:bg-gray-700";
    }
  };

  return (
    <Card className={`overflow-hidden border transition-all duration-300 hover:shadow-lg ${getBorderColorClass(agent.color)}`}>
      <div className={`h-2 w-full bg-gradient-to-r ${getColorClass(agent.color)}`} />
      <CardHeader className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getColorClass(agent.color)} flex items-center justify-center`}>
              <span className="text-2xl font-bold">{agent.name.charAt(0)}</span>
            </div>
            <div>
              <h3 className="font-bold text-xl">{agent.name}</h3>
              <Badge variant="outline" className="mt-1">{agent.category}</Badge>
            </div>
          </div>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1 text-sm font-medium">{agent.rating}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-6">
        <p className="text-gray-600 line-clamp-3">{agent.description}</p>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-2 flex items-center justify-between">
        <span className="text-sm text-gray-500">{agent.usageCount.toLocaleString()} uses</span>
        <Button className={`${getButtonColorClass(agent.color)}`}>
          Try Agent
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AgentCard;
