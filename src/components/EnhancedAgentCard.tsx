
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Agent } from "@/data/agents";
import { Link } from "react-router-dom";
import { 
  Clock, 
  DollarSign,
  Star,
  Users,
  TrendingUp,
  ShoppingBag,
  BarChart,
  MessageSquare,
  Package,
  Activity,
  User,
  Lightbulb,
  Heart,
  Book,
  Database,
  ArrowRight,
  Zap
} from "lucide-react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";

interface EnhancedAgentCardProps {
  agent: Agent;
  viewMode?: "grid" | "list";
}

const EnhancedAgentCard = ({ agent, viewMode = "grid" }: EnhancedAgentCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Get the appropriate icon and illustration based on the agent type
  const getAgentIcon = () => {
    switch (agent.name) {
      case "Marketingový agent":
        return <ShoppingBag className="h-6 w-6" />;
      case "SEO agent":
        return <BarChart className="h-6 w-6" />;
      case "Sales agent (outbound)":
        return <Users className="h-6 w-6" />;
      case "Support agent (mail/chat/voice)":
        return <MessageSquare className="h-6 w-6" />;
      case "Product content agent":
        return <Package className="h-6 w-6" />;
      case "Competitor intelligence agent":
        return <Activity className="h-6 w-6" />;
      case "Trend & news agent":
        return <TrendingUp className="h-6 w-6" />;
      case "Account manager agent":
        return <User className="h-6 w-6" />;
      case "Product idea validator":
        return <Lightbulb className="h-6 w-6" />;
      case "Terapeutický agent (Klidomat)":
        return <Heart className="h-6 w-6" />;
      case "Pohádkový agent (Pohadka.app)":
        return <Book className="h-6 w-6" />;
      case "AI chatbot z vlastních dat":
        return <Database className="h-6 w-6" />;
      default:
        return <ShoppingBag className="h-6 w-6" />;
    }
  };

  // Get illustration based on agent type
  const getAgentIllustration = () => {
    const baseStyle = "w-full h-32 object-cover rounded-t-lg";
    
    // Use gradients as placeholder illustrations
    switch (agent.category.toLowerCase()) {
      case "marketing":
        return (
          <div className="w-full h-32 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              {getAgentIcon()}
            </div>
          </div>
        );
      case "e-commerce":
        return (
          <div className="w-full h-32 bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              {getAgentIcon()}
            </div>
          </div>
        );
      case "podpora":
        return (
          <div className="w-full h-32 bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              {getAgentIcon()}
            </div>
          </div>
        );
      case "analytika":
        return (
          <div className="w-full h-32 bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              {getAgentIcon()}
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-32 bg-gradient-to-br from-gray-400 via-slate-400 to-zinc-400 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              {getAgentIcon()}
            </div>
          </div>
        );
    }
  };
  
  // Enhanced color styles
  const style = useMemo(() => {
    const getCardStyle = (color: Agent["color"]) => {
      switch (color) {
        case "primary":
          return {
            accent: "from-agent-purple to-agent-blue",
            text: "text-agent-purple",
            badge: "bg-agent-purple/10 text-agent-purple border-agent-purple/20",
            button: "bg-agent-purple hover:bg-agent-purple/90"
          };
        case "secondary":
          return {
            accent: "from-agent-blue to-cyan-500",
            text: "text-agent-blue",
            badge: "bg-agent-blue/10 text-agent-blue border-agent-blue/20",
            button: "bg-agent-blue hover:bg-agent-blue/90"
          };
        default:
          return {
            accent: "from-agent-orange to-agent-red",
            text: "text-gray-800",
            badge: "bg-gray-100 text-gray-700 border-gray-200",
            button: "bg-gray-800 hover:bg-gray-700"
          };
      }
    };
    
    return getCardStyle(agent.color);
  }, [agent.color]);

  const formattedMoney = useMemo(() => {
    return new Intl.NumberFormat('cs-CZ').format(agent.moneySavingsPerMonth);
  }, [agent.moneySavingsPerMonth]);

  if (viewMode === "list") {
    return (
      <Link to={`/agent/${agent.id}`}>
        <Card 
          className="overflow-hidden border shadow-sm hover:shadow-md transition-all duration-300 bg-white"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex">
            {/* Illustration */}
            <div className="w-32 h-32 flex-shrink-0">
              {getAgentIllustration()}
            </div>
            
            {/* Content */}
            <div className="flex-grow p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">{agent.name}</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={`font-normal border ${style.badge}`}>
                      {agent.category}
                    </Badge>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="text-sm font-medium">{agent.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-500 mr-1" />
                      <span className="text-sm text-gray-500">{agent.usageCount?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <Badge variant="outline" className={`font-semibold ${style.text} bg-white`}>
                  ROI {agent.roi}x
                </Badge>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {agent.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{agent.timeSavingsPerMonth}h/měsíc</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{formattedMoney} Kč/měsíc</span>
                  </div>
                </div>
                
                <Button size="sm" className={`${style.button} text-white`}>
                  Prozkoumat
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link to={`/agent/${agent.id}`}>
      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="h-full">
        <Card 
          className="relative h-full overflow-hidden border shadow-sm transition-all duration-300 bg-white hover:shadow-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Illustration */}
          {getAgentIllustration()}
          
          {/* Color accent line */}
          <div 
            className={`absolute top-32 left-0 right-0 h-1 bg-gradient-to-r ${style.accent} transform ${isHovered ? 'scale-x-100' : 'scale-x-0'} origin-left transition-transform duration-300`}
          />
          
          <div className="p-5">
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <div className="flex-grow">
                <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-1">
                  {agent.name}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`font-normal border ${style.badge}`}>
                    {agent.category}
                  </Badge>
                </div>
              </div>
              
              <Badge variant="outline" className={`font-semibold ${style.text} bg-white ml-2`}>
                <Zap className="h-3 w-3 mr-1" />
                {agent.roi}x
              </Badge>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-4 mb-3 text-sm">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                <span className="font-medium">{agent.rating}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 text-gray-500 mr-1" />
                <span className="text-gray-500">{agent.usageCount?.toLocaleString()}</span>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 flex-grow mb-4">
              {agent.description}
            </p>
            
            {/* Metrics */}
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Úspora času:</span>
                </div>
                <span className={`font-medium ${style.text}`}>
                  {agent.timeSavingsPerMonth}h/měsíc
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Úspora peněz:</span>
                </div>
                <span className={`font-medium ${style.text}`}>
                  {formattedMoney} Kč/měsíc
                </span>
              </div>
            </div>
            
            {/* CTA */}
            <Button 
              className={`w-full mt-4 ${style.button} text-white font-medium`}
              size="sm"
            >
              Vyzkoušet agenta
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
};

export default EnhancedAgentCard;
