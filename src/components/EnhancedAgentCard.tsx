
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
  
  // Get professional illustration based on the agent type
  const getAgentIllustration = () => {
    // Using actual images from the knowledge base for professional look
    switch (agent.category.toLowerCase()) {
      case "marketing":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
            <img 
              src="/lovable-uploads/0235ec47-d51d-4a4b-b18f-ecd837c17cc6.png" 
              alt="Marketing Agent"
              className="w-full h-full object-cover"
            />
          </div>
        );
      case "e-commerce":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <div className="w-12 h-12 bg-blue-500 rounded-xl"></div>
              </div>
              <div className="text-sm font-medium text-gray-700">E-commerce</div>
            </div>
          </div>
        );
      case "podpora":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <div className="w-12 h-12 bg-green-500 rounded-xl"></div>
              </div>
              <div className="text-sm font-medium text-gray-700">Podpora</div>
            </div>
          </div>
        );
      case "analytika":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-orange-50 to-amber-100 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <div className="w-12 h-12 bg-orange-500 rounded-xl"></div>
              </div>
              <div className="text-sm font-medium text-gray-700">Analytika</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-48 bg-gradient-to-br from-gray-50 to-slate-100 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <div className="w-12 h-12 bg-gray-500 rounded-xl"></div>
              </div>
              <div className="text-sm font-medium text-gray-700">AI Agent</div>
            </div>
          </div>
        );
    }
  };
  
  // Minimalist color styles
  const style = useMemo(() => {
    return {
      accent: "from-slate-800 to-gray-900",
      text: "text-slate-800",
      badge: "bg-slate-100 text-slate-700 border-slate-200",
      button: "bg-slate-800 hover:bg-slate-900 text-white",
      roi: "bg-blue-50 text-blue-700 border-blue-200"
    };
  }, []);

  const formattedMoney = useMemo(() => {
    return new Intl.NumberFormat('cs-CZ').format(agent.moneySavingsPerMonth);
  }, [agent.moneySavingsPerMonth]);

  if (viewMode === "list") {
    return (
      <Link to={`/agent/${agent.id}`}>
        <Card 
          className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex">
            {/* Illustration */}
            <div className="w-40 h-32 flex-shrink-0">
              {getAgentIllustration()}
            </div>
            
            {/* Content */}
            <div className="flex-grow p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">{agent.name}</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={`font-normal border ${style.badge}`}>
                      {agent.category}
                    </Badge>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500 mr-1" />
                      <span className="text-sm font-medium text-slate-700">{agent.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-slate-500 mr-1" />
                      <span className="text-sm text-slate-600">{agent.usageCount?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <Badge variant="outline" className={`font-semibold ${style.roi}`}>
                  <Zap className="h-3 w-3 mr-1" />
                  ROI {agent.roi}x
                </Badge>
              </div>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                {agent.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-600">{agent.timeSavingsPerMonth}h/měsíc</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-600">{formattedMoney} Kč/měsíc</span>
                  </div>
                </div>
                
                <Button size="sm" className={style.button}>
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
          className="relative h-full overflow-hidden border-slate-200 shadow-sm transition-all duration-300 bg-white hover:shadow-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Illustration */}
          {getAgentIllustration()}
          
          {/* Subtle accent line */}
          <div 
            className={`absolute top-48 left-0 right-0 h-0.5 bg-slate-800 transform ${isHovered ? 'scale-x-100' : 'scale-x-0'} origin-left transition-transform duration-300`}
          />
          
          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-grow">
                <h3 className="font-semibold text-xl text-slate-900 mb-2 line-clamp-2">
                  {agent.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={`font-normal border text-xs ${style.badge}`}>
                    {agent.category}
                  </Badge>
                </div>
              </div>
              
              <Badge variant="outline" className={`font-semibold ${style.roi} ml-2`}>
                <Zap className="h-3 w-3 mr-1" />
                {agent.roi}x
              </Badge>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-4 mb-4 text-sm">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500 mr-1" />
                <span className="font-medium text-slate-700">{agent.rating}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 text-slate-500 mr-1" />
                <span className="text-slate-600">{agent.usageCount?.toLocaleString()}</span>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 flex-grow mb-6">
              {agent.description}
            </p>
            
            {/* Metrics */}
            <div className="border-t border-slate-100 pt-4 space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-slate-500" />
                  <span className="text-slate-600">Úspora času:</span>
                </div>
                <span className="font-medium text-slate-800">
                  {agent.timeSavingsPerMonth}h/měsíc
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4 text-slate-500" />
                  <span className="text-slate-600">Úspora peněz:</span>
                </div>
                <span className="font-medium text-slate-800">
                  {formattedMoney} Kč/měsíc
                </span>
              </div>
            </div>
            
            {/* CTA */}
            <Button 
              className={`w-full ${style.button} font-medium`}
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
