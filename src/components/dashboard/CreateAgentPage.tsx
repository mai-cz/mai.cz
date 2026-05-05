import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot, Sparkles, Brain, Grid3X3, BarChart3, Target, Headphones, ShoppingCart, Megaphone, Lock, ArrowRight, Package } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

interface Agent {
  id: string;
  name: string;
  description: string;
  category: string;
  target_audience?: string;
  features?: string;
  inputs?: string;
  outputs?: string;
  use_cases?: string;
  roi: number;
  time_savings_per_month: number;
  money_savings_per_month: number;
  image_url: string;
  color: string;
  rating?: number;
  usage_count?: number;
  views: number;
  slug: string;
  created_at: string;
  updated_at?: string;
}

interface NewAgentForm {
  name: string;
  description: string;
  category: string;
  roi: number;
  time_savings_per_month: number;
  money_savings_per_month: number;
  color: string;
}

const CreateAgentPage = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Agent name mappings according to required order and renames from /agenti page
  const agentNameMappings: { [key: string]: { newName: string; order: number } } = {
    "AI Webař": { newName: "AI Webař", order: 0 },
    "AI Grafik": { newName: "AI Grafik", order: 1 },
    "AI Analytik": { newName: "AI Analytik", order: 2 },
    "Monstera Agent": { newName: "Monstera Agent", order: 3 },
    "Marketplace Prodejce": { newName: "Monstera Agent", order: 3 },
    "AI Sales Agent": { newName: "AI Sales Agent", order: 3.5 },
    "AI Leads": { newName: "AI Leads", order: 3.6 },
    "Reality & Auto Asistent": { newName: "Reality a Auto Asistent", order: 4 },
    "Sociální Showman": { newName: "Sociální showman", order: 5 },
    "E-shop Copy Architect": { newName: "E-shop Mág", order: 6 },
    "Reklamní Komando": { newName: "Reklamní komando", order: 7 },
    "AI Výkupář / Sběrač příležitostí": { newName: "AI Výkupář / Sběrač příležitostí", order: 8 },
    "Zákaznický AI Supporter": { newName: "Zákaznický AI Supporťák", order: 9 },
    "Tržní Analytik & Konkurence Radar": { newName: "Tržní analytik a konkurence radar", order: 10 },
    "Rok v prodeji – Sezónní Plánovač": { newName: "Byznys stratég", order: 11 },
    "AI Recenzní Architekt": { newName: "Recenzní architekt", order: 12 }
  };

  // Categories with full transparency in light mode
  const categories = [
    { 
      id: 'all', 
      name: 'Všechny agenty', 
      icon: Grid3X3, 
      color: 'text-slate-700 dark:text-slate-300',
      bgColor: 'bg-slate-100/80 dark:bg-slate-800/50',
      gradient: 'from-transparent to-transparent dark:from-slate-800 dark:to-slate-900'
    },
    { 
      id: 'E-commerce & Prodej', 
      name: 'E-commerce & Prodej', 
      icon: ShoppingCart, 
      color: 'text-emerald-700 dark:text-emerald-300',
      bgColor: 'bg-emerald-100/80 dark:bg-emerald-900/30',
      gradient: 'from-transparent to-transparent dark:from-emerald-900/20 dark:to-emerald-800/30'
    },
    { 
      id: 'Marketing & Reklama', 
      name: 'Marketing & Reklama', 
      icon: Megaphone, 
      color: 'text-blue-700 dark:text-blue-300',
      bgColor: 'bg-blue-100/80 dark:bg-blue-900/30',
      gradient: 'from-transparent to-transparent dark:from-blue-900/20 dark:to-blue-800/30'
    },
    { 
      id: 'Zákaznický servis', 
      name: 'Zákaznický servis', 
      icon: Headphones, 
      color: 'text-purple-700 dark:text-purple-300',
      bgColor: 'bg-purple-100/80 dark:bg-purple-900/30',
      gradient: 'from-transparent to-transparent dark:from-purple-900/20 dark:to-purple-800/30'
    },
    { 
      id: 'Analýza & Výzkum', 
      name: 'Analýza & Výzkum', 
      icon: BarChart3, 
      color: 'text-orange-700 dark:text-orange-300',
      bgColor: 'bg-orange-100/80 dark:bg-orange-900/30',
      gradient: 'from-transparent to-transparent dark:from-orange-900/20 dark:to-orange-800/30'
    },
    { 
      id: 'Plánování & Strategie', 
      name: 'Plánování & Strategie', 
      icon: Target, 
      color: 'text-indigo-700 dark:text-indigo-300',
      bgColor: 'bg-indigo-100/80 dark:bg-indigo-900/30',
      gradient: 'from-transparent to-transparent dark:from-indigo-900/20 dark:to-indigo-800/30'
    }
  ];

  useEffect(() => {
    fetchAgents();
    
    // Zkontroluj, zda je to první návštěva této stránky
    const hasVisitedCreateAgentPage = localStorage.getItem('hasVisitedCreateAgentPage');
    
    if (!hasVisitedCreateAgentPage) {
      // Otevři modal při první návštěvě
      setIsHelpDialogOpen(true);
      // Označ, že uživatel navštívil stránku
      localStorage.setItem('hasVisitedCreateAgentPage', 'true');
    }
  }, []);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('agents')
        .select('*');

      if (error) {
        console.error('Error fetching agents:', error);
        toast({
          title: "Chyba",
          description: "Nepodařilo se načíst agenty. Zkuste to prosím znovu.",
          variant: "destructive",
        });
        return;
      }

      // Apply name mappings and sort by order
      const processedAgents = (data || []).map(agent => {
        const mapping = agentNameMappings[agent.name];
        return {
          ...agent,
          name: mapping?.newName || agent.name,
          order: mapping?.order !== undefined ? mapping.order : 999
        };
      }).sort((a, b) => {
        // Sort by order first, then by created_at for agents with same order
        if (a.order !== b.order) {
          return a.order - b.order;
        }
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      });

      setAgents(processedAgents);
    } catch (error) {
      console.error('Error fetching agents:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst agenty. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getCategoryData = (category: string) => {
    return categories.find(cat => cat.id === category) || categories[0];
  };

  // Get real agent data functions with smart truncation
  const getAgentFeatures = (agent: Agent) => {
    if (agent.features) {
      return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
    }
    return [
      "24/7 dostupnost",
      "Instantní odpovědi", 
      "Učení z vašich dat"
    ];
  };

  // Smart truncate for pills - keep it short and clean
  const truncateFeature = (text: string, maxLength: number = 20): string => {
    if (text.length <= maxLength) return text;
    
    // Try to truncate at word boundary
    const truncated = text.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(' ');
    
    if (lastSpace > maxLength * 0.6) {
      return truncated.substring(0, lastSpace) + '...';
    }
    
    return truncated + '...';
  };

  const getAgentOutputs = (agent: Agent) => {
    if (agent.outputs) {
      return agent.outputs.split(' • ').filter(output => output.trim().length > 0);
    }
    return ["Připravený obsah pro použití"];
  };

  // Check if agent is available 
  const isAgentAvailable = (agent: Agent) => {
    return agent.name === "Monstera Agent" || 
           agent.name === "AI Grafik" ||
           agent.name === "AI Webař" ||
           agent.name === "AI Sales Agent" ||
           agent.name === "AI Leads" ||
           agent.name === "AI Hunter" ||
           agent.slug === "ai-grafik" ||
           agent.slug === "analytik" ||
           agent.slug === "webare" ||
           agent.slug === "sales" ||
           agent.slug === "ai-leads" ||
           agent.slug === "hunter";
  };

  const AgentTile = ({ agent }: { agent: Agent }) => {
    const isAvailable = isAgentAvailable(agent);
    
    const handleUseAgent = () => {
      if (isAvailable) {
        if (agent.name === "AI Grafik" || agent.slug === "ai-grafik") {
          navigate(`/dashboard/agent/ai-grafik`);
        } else {
          navigate(`/dashboard/agent/${agent.slug}`);
        }
      } else {
        toast({
          title: "Agent v přípravě",
          description: "Tento agent ještě není dostupný. Sledujte naše novinky pro aktualizace!",
          variant: "default",
        });
      }
    };

    const categoryData = getCategoryData(agent.category);
    const IconComponent = categoryData.icon;

    return (
      <button
        onClick={handleUseAgent}
        className="text-left group focus:outline-none"
      >
        <Card 
          className={cn(
            "relative overflow-hidden h-full transition-all duration-200",
            "bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30",
            "border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm",
            "hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5",
            !isAvailable && "opacity-60"
          )}
        >
          <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full -mr-14 -mt-14 transition-opacity group-hover:from-blue-500/15 group-hover:to-purple-500/15"></div>
          
          {!isAvailable && (
            <div className="absolute top-4 right-4 z-20">
              <div className="bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                <Lock className="w-3 h-3" />
                Připravujeme
              </div>
            </div>
          )}
          
          <CardContent className="relative z-10 p-7 flex flex-col h-full min-h-[280px]">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mb-5",
              "bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-sm",
              "overflow-hidden"
            )}>
              {agent.name === "AI Grafik" ? (
                <img 
                  src="/ai-grafik.png" 
                  alt="AI Grafik" 
                  className="w-full h-full object-cover"
                />
              ) : agent.name === "Monstera Agent" ? (
                <img 
                  src="/monstera-agent.png" 
                  alt="Monstera Agent" 
                  className="w-full h-full object-cover"
                />
              ) : agent.name === "AI Hunter" || agent.slug === "hunter" ? (
                <Package className="w-6 h-6 text-white dark:text-gray-900" />
              ) : agent.name === "Reality a Auto Asistent" ? (
                <img 
                  src="/automoto-agent.png" 
                  alt="Reality a Auto Asistent" 
                  className="w-full h-full object-cover"
                />
              ) : agent.name === "Sociální showman" ? (
                <img 
                  src="/socialni-showman.png" 
                  alt="Sociální showman" 
                  className="w-full h-full object-cover"
                />
              ) : agent.name === "E-shop Mág" ? (
                <img 
                  src="/eshop-mag.png" 
                  alt="E-shop Mág" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <IconComponent className="w-6 h-6 text-white dark:text-gray-900" />
              )}
            </div>
            
            <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">
              {agent.name}
            </h3>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-2 min-h-[2.5rem]">
              {agent.description}
            </p>
            
            <div className="flex flex-wrap gap-1.5 mb-5">
              {getAgentFeatures(agent).slice(0, 3).map((feature, i) => (
                <span 
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                  title={feature.length > 20 ? feature : undefined}
                >
                  {truncateFeature(feature, 20)}
                </span>
              ))}
            </div>
            
            <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400 font-medium">
                  {agent.category}
                </span>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  <span className="font-semibold">Otevřít</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </button>
    );
  };

  const TileSkeleton = () => (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl h-[280px] animate-pulse" />
  );

  const filteredAgents = agents.filter(agent => {
    const isAvailable = isAgentAvailable(agent);
    const matchesCategory = selectedCategory === "all" || agent.category === selectedCategory;
    return isAvailable && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Hero */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm">
            <Brain className="h-4 w-4" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            AI Agenti
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
          Sestavte svůj AI tým
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-normal max-w-2xl">
          Specializovaní agenti pro váš byznys - marketing, prodej, analýzy a podporu.
        </p>
      </div>

      {/* Categories Filter - Horizontal Pills */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200",
                  "flex items-center gap-2 whitespace-nowrap",
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
              >
                <IconComponent className="w-3.5 h-3.5" />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <TileSkeleton key={i} />)
        ) : filteredAgents.length > 0 ? (
          filteredAgents.map((agent) => (
            <AgentTile key={agent.id} agent={agent} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Žádní agenti
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Zkuste vybrat jinou kategorii.
            </p>
            <Button 
              onClick={() => setSelectedCategory("all")}
              variant="outline"
            >
              Zobrazit všechny agenty
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateAgentPage; 