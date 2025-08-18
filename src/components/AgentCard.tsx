import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tables } from "@/integrations/supabase/types";
import { Link } from "react-router-dom";
import { 
  Clock, 
  DollarSign,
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
import { useState, useMemo } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface AgentCardProps {
  agent: Tables<"agents"> & { slug: string };
}

const AgentCard = ({ agent }: AgentCardProps) => {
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
  
  // Enhanced color styles with improved contrast and blue theme
  const style = useMemo(() => {
    const getCardStyle = (color: string) => {
      switch (color) {
        case "primary":
          return {
            bg: "bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800",
            accent: "bg-gradient-to-r from-blue-600 to-blue-700",
            text: "text-blue-600 dark:text-blue-400",
            border: "border-blue-200 dark:border-blue-800",
            badge: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700",
            iconBg: "bg-blue-600 dark:bg-blue-500",
            iconText: "text-white"
          };
        case "secondary":
          return {
            bg: "bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800",
            accent: "bg-gradient-to-r from-blue-600 to-cyan-500",
            text: "text-blue-600 dark:text-blue-400",
            border: "border-blue-200 dark:border-blue-800",
            badge: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700",
            iconBg: "bg-blue-600 dark:bg-blue-500",
            iconText: "text-white"
          };
        default:
          return {
            bg: "bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800",
            accent: "bg-gradient-to-r from-blue-600 to-blue-700",
            text: "text-gray-800 dark:text-gray-200",
            border: "border-gray-200 dark:border-gray-700",
            badge: "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600",
            iconBg: "bg-blue-600 dark:bg-blue-500",
            iconText: "text-white"
          };
      }
    };
    
    return getCardStyle(agent.color);
  }, [agent.color]);

  // Memoize number formatting to prevent unnecessary recalculations
  const formattedMoney = useMemo(() => {
    return new Intl.NumberFormat('cs-CZ').format(agent.money_savings_per_month);
  }, [agent.money_savings_per_month]);

  return (
    <Link to={`/agenti/${agent.slug}`}>
      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="h-full">
        <Card 
          className={`relative h-full flex flex-col overflow-hidden border shadow-sm transition-all duration-300 ${style.bg} hover:shadow-md dark:border-gray-700`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Color accent line */}
          <div 
            className={`absolute top-0 left-0 right-0 h-1.5 ${style.accent} transform ${isHovered ? 'scale-x-100' : 'scale-x-0'} origin-left transition-transform duration-300`}
            aria-hidden="true"
          ></div>
          <div className="p-6 flex flex-col h-full flex-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                {/* Obrázek nebo ikona agenta */}
                {agent.slug === 'monstera' ? (
                  <img src="/monstera-agent.png" alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : agent.slug === 'reality-auto-asistent' ? (
                  <img src="/automoto-agent.png" alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : agent.slug === 'socialni-showman' ? (
                  <img src="/socialni-showman.png" alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : agent.slug === 'eshop-copy-architect' ? (
                  <img src="/eshop-mag.png" alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : agent.slug === 'ai-grafik' ? (
                  <img src="/ai-chatbot.png" alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : agent.image_url && agent.image_url !== "/placeholder.svg" ? (
                  <img src={agent.image_url} alt={agent.name} className={`w-10 h-10 rounded-lg shadow-md object-cover ${style.border}`} />
                ) : (
                  <Avatar className={`w-10 h-10 rounded-lg shadow-md ${style.border}`}>
                    <AvatarFallback className={`${style.iconBg} ${style.iconText}`}>{getAgentIcon()}</AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <motion.h3 
                    className="font-medium text-lg text-gray-800 dark:text-white"
                    animate={{ 
                      scale: isHovered ? 1.02 : 1,
                      transition: { duration: 0.3 }
                    }}
                  >
                    {agent.name}
                  </motion.h3>
                  <Badge className={`mt-1 font-normal border ${style.badge}`}>{agent.category}</Badge>
                </div>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">{agent.description}</p>
            <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                  <span className="text-gray-600 dark:text-gray-300">Úspora času:</span>
                </div>
                <Badge variant="outline" className={`font-medium ${style.text} border-0 bg-transparent px-0`}>
                  {agent.time_savings_per_month} hod/měsíc
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                  <span className="text-gray-600 dark:text-gray-300">Úspora peněz:</span>
                </div>
                <Badge variant="outline" className={`font-medium ${style.text} border-0 bg-transparent px-0`}>
                  {formattedMoney} Kč/měsíc
                </Badge>
              </div>
            </div>
          </div>
          {/* Zarovnané tlačítko dole */}
          <div className="px-6 pb-6 pt-2 mt-auto flex">
            <Button variant="default" className="w-full">Vyzkoušet agenta</Button>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
};

export default AgentCard;
