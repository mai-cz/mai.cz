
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
  Database,
  Lock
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

  // Define enhanced color schemes with better contrast
  const getColorScheme = () => {
    const category = agent.category.toLowerCase();
    if (category === "marketing" || category.includes("prodej")) {
      return {
        iconBg: "bg-agent-purple",
        iconColor: "text-white",
        textHighlight: "text-agent-purple",
        badgeClass: "bg-agent-purple/15 text-agent-purple border-agent-purple/30"
      };
    } else if (category === "e-commerce") {
      return {
        iconBg: "bg-agent-blue",
        iconColor: "text-white",
        textHighlight: "text-agent-blue",
        badgeClass: "bg-agent-blue/15 text-agent-blue border-agent-blue/30"
      };
    } else if (category === "podpora") {
      return {
        iconBg: "bg-teal-600",
        iconColor: "text-white",
        textHighlight: "text-teal-600",
        badgeClass: "bg-teal-500/15 text-teal-600 border-teal-600/30"
      };
    } else {
      return {
        iconBg: "bg-agent-orange",
        iconColor: "text-white",
        textHighlight: "text-agent-orange",
        badgeClass: "bg-agent-orange/15 text-agent-orange border-agent-orange/30"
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
            className={`absolute top-0 left-0 right-0 h-1 ${colorScheme.iconBg} transform ${
              isHovered ? "scale-x-100" : "scale-x-0"
            } origin-left transition-transform duration-300`}
          />
          
          {/* "Premium" lock indicator - absolute positioned in top right */}
          <div className="absolute top-3 right-3">
            <div className="flex items-center gap-1 bg-gray-800/75 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full">
              <Lock className="h-3 w-3" />
              <span>Premium</span>
            </div>
          </div>
          
          <div className="p-5 flex items-start gap-4">
            {/* Icon section with improved contrast */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${colorScheme.iconBg} flex items-center justify-center ${colorScheme.iconColor} shadow-md`}>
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
                  <Badge className={`font-normal border ${colorScheme.badgeClass}`}>
                    {agent.category}
                  </Badge>
                </div>
                
                {/* ROI Badge with improved contrast */}
                {agent.roi && (
                  <div className={`bg-white rounded-lg px-2.5 py-1 text-sm border shadow-sm ${colorScheme.textHighlight} font-medium`}>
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
