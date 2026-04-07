import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, Sparkles, TrendingUp, Clock, ArrowRight, DollarSign, HelpCircle, Filter, Star, Play, Pause, CheckCircle, Users, Zap, Brain, Search, Grid3X3, BarChart3, Target, Headphones, ShoppingCart, Megaphone, ChevronRight, MousePointer, Rocket, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { UnifiedHelpModal } from "@/components/ui/unified-help-modal";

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
  const [isHelpDialogOpen, setIsHelpDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Create agent onboarding logic - odstraněno, používáme pouze UnifiedHelpModal
  
  // Handler pro kliknutí na tlačítko Pomoc
  const handleHelpClick = () => {
    setIsHelpDialogOpen(true);
  };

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

  // Get real agent data functions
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
           agent.slug === "ai-grafik" ||
           agent.slug === "analytik" ||
           agent.slug === "webare" ||
           agent.slug === "sales" ||
           agent.slug === "ai-leads";
  };

  // Spotify-style Agent Tile Card
  const AgentTile = ({ agent }: { agent: Agent }) => {
    const isAvailable = isAgentAvailable(agent);
    
    const handleUseAgent = () => {
      if (isAvailable) {
        // Speciální handling pro AI Grafik agenta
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
      <Card 
        onClick={handleUseAgent}
        className={cn(
          "group cursor-pointer transition-all duration-200",
          "hover:shadow-md",
          "bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30",
          "border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm",
          "relative overflow-hidden",
          !isAvailable && "opacity-60"
        )}
      >
        {/* Subtle decorative element */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
        
        {/* Lock overlay for unavailable agents */}
        {!isAvailable && (
          <div className="absolute inset-0 bg-white/40 dark:bg-gray-900/40 backdrop-blur-[2px] z-10">
            <div className="absolute top-4 right-4">
              <div className="w-9 h-9 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center shadow-sm">
                <Lock className="w-4 h-4 text-gray-500" />
              </div>
            </div>
            <div className="absolute top-4 left-4">
              <div className="bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400">
                Připravujeme
              </div>
            </div>
          </div>
        )}
        
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className={cn(
              "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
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
                <IconComponent className="w-7 h-7 text-white" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base text-gray-950 dark:text-white mb-2 truncate">
                {agent.name}
              </h3>
              
              <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-3 line-clamp-2 font-normal">
                {agent.description}
              </p>
              
              {/* Stats Row */}
              <div className="flex items-center justify-between gap-3 mt-3">
                <Badge 
                  variant="secondary" 
                  className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-[11px] font-normal px-2.5 py-1 rounded-md border-0"
                >
                  {agent.category}
                </Badge>
                
                <div className="text-right">
                  <div className="text-base font-bold text-gray-950 dark:text-white">
                    {agent.time_savings_per_month}h
                  </div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                    úspora/měsíc
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Spotify loading skeleton
  const TileSkeleton = () => (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl h-44 animate-pulse" />
  );

  const toggleVideoPlayback = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  // Filter agents based on selected category and search query
  const filteredAgents = agents.filter(agent => {
    const matchesCategory = selectedCategory === "all" || agent.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Stripe Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm">
          {/* Subtle decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="flex items-center justify-between relative z-10">
            {/* Left side - Title */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
                <Brain className="h-6 w-6 text-white dark:text-gray-900" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-950 dark:text-white mb-1">
                  Sestavte svůj AI tým
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-[13px] font-normal">
                  Specializovaní agenti pro váš byznys
                </p>
              </div>
            </div>
            
            {/* Right side - Actions */}
            <div className="flex gap-3">
              <Button 
                className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 rounded-lg px-6 h-10 shadow-sm font-semibold"
              >
                  <Play className="h-4 w-4 mr-2" />
                  Začít
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-6 h-10 rounded-lg font-normal"
                  onClick={handleHelpClick}
                >
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Pomoc
                </Button>
                
                <UnifiedHelpModal
                  isOpen={isHelpDialogOpen}
                  onOpenChange={setIsHelpDialogOpen}
                  type="create-agent"
                  onVideoPlay={toggleVideoPlayback}
                  isVideoPlaying={isVideoPlaying}
                />
              </div>
            </div>
        </div>

        {/* Spotify Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          {/* Search Bar */}
          <div className="w-full sm:max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Hledat agenty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-10 rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-gray-400 dark:focus:border-gray-600 shadow-sm"
              />
            </div>
          </div>

          {/* Categories Filter - Spotify Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200",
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

        {/* Compact Section Header */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-foreground">
            {selectedCategory === "all" ? "Všichni agenti" : categories.find(c => c.id === selectedCategory)?.name}
          </h2>
          <p className="text-sm text-muted-foreground">
            {filteredAgents.length} {filteredAgents.length === 1 ? 'agent' : filteredAgents.length < 5 ? 'agenti' : 'agentů'}
            {searchQuery && ` pro "${searchQuery}"`}
          </p>
        </div>

        {/* Premium Agents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <TileSkeleton key={i} />)
          ) : filteredAgents.length > 0 ? (
            filteredAgents.map((agent) => (
              <AgentTile key={agent.id} agent={agent} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 bg-transparent dark:bg-slate-800/20 border border-border/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground/60" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {searchQuery ? "Žádné výsledky" : "Žádní agenti"}
              </h3>
              <p className="text-muted-foreground mb-4 max-w-md mx-auto">
                {searchQuery 
                  ? `Nenašli jsme žádné agenty pro "${searchQuery}". Zkuste jiný výraz.`
                  : "Zkuste vybrat jinou kategorii nebo resetovat filtr."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {searchQuery && (
                  <Button 
                    onClick={() => setSearchQuery("")}
                    variant="outline"
                    size="sm"
                  >
                    Vymazat hledání
                  </Button>
                )}
                <Button 
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  size="sm"
                >
                  Zobrazit všechny agenty
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateAgentPage; 