
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Agent } from "@/data/agents";
import {
  ShoppingBag,
  BarChart,
  Users,
  MessageSquare,
  Package,
  Activity,
  TrendingUp,
  User,
  Lightbulb,
  Heart,
  Book,
  Database
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface AgentListItemProps {
  agent: Agent;
  index: number;
}

export const AgentListItem = ({ agent, index }: AgentListItemProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Get the appropriate icon based on the agent type
  const getAgentIcon = () => {
    switch (agent.name) {
      case "Marketingový agent":
        return <ShoppingBag className="h-5 w-5" />;
      case "SEO optimalizátor":
      case "SEO agent":
        return <BarChart className="h-5 w-5" />;
      case "Sales agent (outbound)":
        return <Users className="h-5 w-5" />;
      case "Support agent (mail/chat/voice)":
        return <MessageSquare className="h-5 w-5" />;
      case "Product content agent":
        return <Package className="h-5 w-5" />;
      case "Competitor intelligence agent":
        return <Activity className="h-5 w-5" />;
      case "Trend & news agent":
        return <TrendingUp className="h-5 w-5" />;
      case "Account manager agent":
        return <User className="h-5 w-5" />;
      case "Product idea validator":
        return <Lightbulb className="h-5 w-5" />;
      case "Terapeutický agent (Klidomat)":
        return <Heart className="h-5 w-5" />;
      case "Pohádkový agent (Pohadka.app)":
        return <Book className="h-5 w-5" />;
      case "AI chatbot z vlastních dat":
        return <Database className="h-5 w-5" />;
      default:
        return <ShoppingBag className="h-5 w-5" />;
    }
  };

  // Define color schemes based on agent category
  const getColorScheme = () => {
    const category = agent.category.toLowerCase();
    if (category === "marketing" || category.includes("prodej")) {
      return {
        gradientFrom: "from-agent-purple/60",
        gradientTo: "to-agent-blue/60",
        iconBg: "bg-agent-purple",
        textHighlight: "text-agent-purple",
        badgeClass: "bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple border-agent-purple/20"
      };
    } else if (category === "e-commerce") {
      return {
        gradientFrom: "from-agent-blue/60",
        gradientTo: "to-cyan-500/60",
        iconBg: "bg-agent-blue",
        textHighlight: "text-agent-blue",
        badgeClass: "bg-gradient-to-r from-agent-blue/10 to-cyan-500/10 text-agent-blue border-agent-blue/20"
      };
    } else if (category === "podpora") {
      return {
        gradientFrom: "from-teal-500/60",
        gradientTo: "to-emerald-500/60",
        iconBg: "bg-teal-500",
        textHighlight: "text-teal-600",
        badgeClass: "bg-gradient-to-r from-teal-500/10 to-emerald-500/10 text-teal-600 border-teal-600/20"
      };
    } else {
      return {
        gradientFrom: "from-agent-orange/60",
        gradientTo: "to-agent-red/60",
        iconBg: "bg-agent-orange",
        textHighlight: "text-agent-orange",
        badgeClass: "bg-gradient-to-r from-agent-orange/10 to-agent-red/10 text-agent-orange border-agent-orange/20"
      };
    }
  };

  const colorScheme = getColorScheme();
  
  // Animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.div
      custom={index}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.01 }}
      className="w-full"
    >
      <Link to={`/agent/${agent.id}`}>
        <div
          className="relative bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Animated gradient line on top */}
          <div
            className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorScheme.gradientFrom} ${colorScheme.gradientTo} transform ${
              isHovered ? "scale-x-100" : "scale-x-0"
            } origin-left transition-transform duration-300`}
          />
          
          <div className="p-5 flex items-start gap-4">
            {/* Icon section with dynamic background */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${colorScheme.iconBg} bg-opacity-10 flex items-center justify-center text-white shadow-sm`}>
              <div className={`${isHovered ? "scale-110" : "scale-100"} transition-transform duration-300`}>
                {getAgentIcon()}
              </div>
            </div>
            
            {/* Content section */}
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-gray-900">
                    {agent.name}
                  </h3>
                  <Badge className={`font-normal ${colorScheme.badgeClass}`}>
                    {agent.category}
                  </Badge>
                </div>
                
                {/* ROI Badge */}
                {agent.roi && (
                  <div className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg px-2.5 py-0.5 text-sm border-gray-100 border ${colorScheme.textHighlight} font-medium`}>
                    ROI {agent.roi}x
                  </div>
                )}
              </div>
              
              <p className="mt-3 text-gray-600 text-sm line-clamp-2">
                {agent.description}
              </p>
              
              {/* Metrics section - animated on hover */}
              <motion.div 
                className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 gap-4"
                animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0.8, y: 0 }}
              >
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs mb-0.5">Úspora času</span>
                  <span className={`text-sm font-medium ${colorScheme.textHighlight}`}>
                    {agent.timeSavingsPerMonth} h/měsíc
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs mb-0.5">Úspora nákladů</span>
                  <span className={`text-sm font-medium ${colorScheme.textHighlight}`}>
                    {new Intl.NumberFormat('cs-CZ').format(agent.moneySavingsPerMonth)} Kč
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default AgentListItem;
