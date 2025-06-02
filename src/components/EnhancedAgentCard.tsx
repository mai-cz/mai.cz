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
  Zap,
  TrendingUp,
  CheckCircle,
  Search,
  Megaphone,
  ShoppingCart,
  HeadphonesIcon,
  BarChart3,
  Lightbulb,
  Bot,
  Heart,
  BookOpen,
  Eye
} from "lucide-react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";

interface EnhancedAgentCardProps {
  agent: Agent & { slug: string; views?: number };
  viewMode?: "grid" | "list";
}

const EnhancedAgentCard = ({ agent, viewMode = "grid" }: EnhancedAgentCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Get professional illustration based on the agent type with proper images
  const getAgentIllustration = () => {
    const agentName = agent.name.toLowerCase();
    
    // Check for specific agent types first
    if (agentName.includes("marketing") || agentName.includes("marketingový")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-100/40 to-pink-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Megaphone className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-purple-800">Marketing</div>
            <div className="text-sm text-purple-600 mt-1">Digitální růst</div>
          </div>
        </div>
      );
    }
    
    if (agentName.includes("seo")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100/40 to-emerald-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <Search className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-green-800">SEO</div>
            <div className="text-sm text-green-600 mt-1">Optimalizace vyhledávání</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("sales") || agentName.includes("outbound")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100/40 to-amber-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-orange-800">Prodej</div>
            <div className="text-sm text-orange-600 mt-1">Obchodní růst</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("support") || agentName.includes("podpora")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 to-purple-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                <HeadphonesIcon className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-blue-800">Zákaznická podpora</div>
            <div className="text-sm text-blue-600 mt-1">24/7 asistent</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("product") && agentName.includes("content")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-teal-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-cyan-800">Obsah produktů</div>
            <div className="text-sm text-cyan-600 mt-1">Popisky a texty</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("competitor") || agentName.includes("intelligence")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-100/40 to-pink-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-red-800">Konkurenční analýza</div>
            <div className="text-sm text-red-600 mt-1">Sledování trhu</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("trend") || agentName.includes("news")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-100/40 to-purple-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-violet-800">Trendy a novinky</div>
            <div className="text-sm text-violet-600 mt-1">Aktuální informace</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("account") || agentName.includes("manager")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/40 to-blue-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-indigo-800">Správa klientů</div>
            <div className="text-sm text-indigo-600 mt-1">Vztahy s klienty</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("product") && agentName.includes("idea")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/40 to-amber-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-yellow-800">Validace nápadů</div>
            <div className="text-sm text-yellow-600 mt-1">Ověření poptávky</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("terapeutický") || agentName.includes("klidomat")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/40 to-green-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-emerald-800">Terapeutická podpora</div>
            <div className="text-sm text-emerald-600 mt-1">Duševní pohoda</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("pohádkový") || agentName.includes("pohadka")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100/40 to-rose-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-pink-800">Pohádkový agent</div>
            <div className="text-sm text-pink-600 mt-1">Personalizované příběhy</div>
          </div>
        </div>
      );
    }

    if (agentName.includes("chatbot") || agentName.includes("vlastních dat")) {
      return (
        <div className="w-full h-48 bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100/40 to-gray-100/40" />
          <div className="relative z-10 text-center p-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-500 to-gray-500 rounded-2xl flex items-center justify-center">
                <Bot className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-lg font-semibold text-slate-800">Vlastní chatbot</div>
            <div className="text-sm text-slate-600 mt-1">Z vašich dat</div>
          </div>
        </div>
      );
    }
    
    // Fall back to category-based illustrations
    switch (agent.category.toLowerCase()) {
      case "marketing":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100/40 to-pink-100/40" />
            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <Megaphone className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-lg font-semibold text-purple-800">Marketing</div>
              <div className="text-sm text-purple-600 mt-1">Digitální růst</div>
            </div>
          </div>
        );
      case "e-commerce":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/40 to-cyan-100/40" />
            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                  <ShoppingCart className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-lg font-semibold text-emerald-800">E-commerce</div>
              <div className="text-sm text-emerald-600 mt-1">Prodejní síla</div>
            </div>
          </div>
        );
      case "podpora":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 to-purple-100/40" />
            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                  <HeadphonesIcon className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-lg font-semibold text-blue-800">Podpora</div>
              <div className="text-sm text-blue-600 mt-1">24/7 asistent</div>
            </div>
          </div>
        );
      case "analytika":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/40 to-orange-100/40" />
            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-lg font-semibold text-amber-800">Analytika</div>
              <div className="text-sm text-amber-600 mt-1">Datové přehledy</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-48 bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100/40 to-gray-100/40" />
            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-500 to-gray-500 rounded-2xl flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-lg font-semibold text-slate-800">AI Agent</div>
              <div className="text-sm text-slate-600 mt-1">Univerzální pomocník</div>
            </div>
          </div>
        );
    }
  };
  
  const formattedMoney = useMemo(() => {
    return new Intl.NumberFormat('cs-CZ').format(agent.moneySavingsPerMonth);
  }, [agent.moneySavingsPerMonth]);

  if (viewMode === "list") {
    return (
      <Link to={`/agenti/${agent.slug}`}>
        <motion.div
          whileHover={{ scale: 1.01, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
          transition={{ duration: 0.2 }}
        >
          <Card 
            className="overflow-hidden border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 bg-white group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="flex">
              {/* Illustration */}
              <div className="w-48 h-36 flex-shrink-0 relative">
                {getAgentIllustration()}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                {/* Views badge */}
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/80 rounded-full px-2 py-0.5 shadow text-xs text-gray-600">
                  <Eye className="h-4 w-4 text-blue-400" />
                  <span>{agent.views ?? 0}</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-grow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-grow">
                    <h3 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                      {agent.name}
                    </h3>
                    <div className="flex items-center gap-4 mb-3">
                      <Badge className="font-medium border bg-slate-50 text-slate-700 border-slate-200 px-3 py-1">
                        {agent.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-semibold text-slate-700">{agent.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-slate-500" />
                        <span className="text-sm text-slate-600 font-medium">{agent.usageCount?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="font-bold bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-blue-200 px-3 py-1">
                    <Zap className="h-3 w-3 mr-1 text-blue-500" />
                    ROI {agent.roi}x
                  </Badge>
                </div>
                
                <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {agent.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8 text-sm">
                    <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span className="text-green-700 font-medium">{agent.timeSavingsPerMonth}h/měsíc</span>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                      <DollarSign className="h-4 w-4 text-blue-600" />
                      <span className="text-blue-700 font-medium">{formattedMoney} Kč/měsíc</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Eye className="h-4 w-4 text-blue-400" />
                    <span>{agent.views ?? 0}</span>
                  </div>
                  <Button className="bg-slate-800 hover:bg-slate-900 text-white font-semibold px-6 group-hover:scale-105 transition-transform duration-200">
                    Prozkoumat
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link to={`/agenti/${agent.slug}`}>
      <motion.div 
        whileHover={{ 
          scale: 1.05,
          rotateY: 2,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
        }} 
        transition={{ duration: 0.3, ease: "easeOut" }} 
        className="h-full perspective-1000"
      >
        <Card 
          className="relative h-full overflow-hidden border-slate-200 shadow-md transition-all duration-500 bg-white hover:shadow-2xl group transform-gpu flex flex-col"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Illustration */}
          <div className="relative">
            {getAgentIllustration()}
            
            {/* Hover overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            
            {/* ROI Badge - positioned over image */}
            <div className="absolute top-4 right-4">
              <Badge variant="outline" className="font-bold bg-white/95 backdrop-blur-sm text-blue-700 border-blue-200 px-3 py-1 shadow-lg">
                <Zap className="h-3 w-3 mr-1 text-blue-500" />
                {agent.roi}x ROI
              </Badge>
            </div>
            {/* Views badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/80 rounded-full px-2 py-0.5 shadow text-xs text-gray-600">
              <Eye className="h-4 w-4 text-blue-400" />
              <span>{agent.views ?? 0}</span>
            </div>
          </div>
          
          {/* Gradient accent line */}
          <div 
            className={`absolute top-48 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 transform ${isHovered ? 'scale-x-100' : 'scale-x-0'} origin-left transition-transform duration-500`}
          />
          
          {/* Content - flexible container */}
          <div className="p-6 flex flex-col flex-grow">
            {/* Header */}
            <div className="mb-4">
              <h3 className="font-bold text-xl text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                {agent.name}
              </h3>
              <div className="flex items-center justify-between mb-4">
                <Badge className="font-medium border bg-slate-50 text-slate-700 border-slate-200 px-3 py-1">
                  {agent.category}
                </Badge>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span className="font-semibold text-slate-700">{agent.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-600 font-medium">{agent.usageCount?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
              {agent.description}
            </p>
            
            {/* Metrics with enhanced styling */}
            <div className="border-t border-slate-100 pt-4 space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span className="text-green-700 font-medium text-sm">
                    {agent.timeSavingsPerMonth}h/měsíc
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium">Úspora času</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-700 font-medium text-sm">
                    {formattedMoney} Kč/měsíc
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-medium">Úspora peněz</span>
              </div>
            </div>
            
            {/* Enhanced CTA - positioned at bottom */}
            <div className="mt-auto">
              <Button 
                className="w-full bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                size="sm"
              >
                <span className="mr-2">Vyzkoušet agenta</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>
          </div>
          
          {/* Subtle glow effect on hover */}
          <div className={`absolute inset-0 rounded-lg bg-gradient-to-br from-blue-400/10 via-transparent to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
        </Card>
      </motion.div>
    </Link>
  );
};

export default EnhancedAgentCard;
