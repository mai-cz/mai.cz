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

  // Agent name mappings according to required order and renames from /agenti page
  const agentNameMappings: { [key: string]: { newName: string; order: number } } = {
    "Monstera Agent": { newName: "Monstera Agent", order: 1 },
    "Marketplace Prodejce": { newName: "Monstera Agent", order: 1 },
    "Reality & Auto Asistent": { newName: "Reality a Auto Asistent", order: 2 },
    "Sociální Showman": { newName: "Sociální showman", order: 3 },
    "E-shop Copy Architect": { newName: "E-shop Mág", order: 4 },
    "Reklamní Komando": { newName: "Reklamní komando", order: 5 },
    "AI Výkupář / Sběrač příležitostí": { newName: "AI Výkupář / Sběrač příležitostí", order: 6 },
    "Zákaznický AI Supporter": { newName: "Zákaznický AI Supporťák", order: 7 },
    "Tržní Analytik & Konkurence Radar": { newName: "Tržní analytik a konkurence radar", order: 8 },
    "Rok v prodeji – Sezónní Plánovač": { newName: "Byznys stratég", order: 9 },
    "AI Recenzní Architekt": { newName: "Recenzní architekt", order: 10 }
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
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching agents:', error);
        toast({
          title: "Chyba",
          description: "Nepodařilo se načíst agenty. Zkuste to prosím znovu.",
          variant: "destructive",
        });
        return;
      }

      // Apply name mappings and sort
      const processedAgents = (data || []).map(agent => {
        const mapping = agentNameMappings[agent.name];
        return {
          ...agent,
          name: mapping?.newName || agent.name,
          order: mapping?.order || 999
        };
      }).sort((a, b) => a.order - b.order);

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

  // Check if agent is available (only Monstera Agent is available for now)
  const isAgentAvailable = (agent: Agent) => {
    return agent.name === "Monstera Agent";
  };

  // Spotify-style Agent Tile Card
  const AgentTile = ({ agent }: { agent: Agent }) => {
    const isAvailable = isAgentAvailable(agent);
    
    const handleUseAgent = () => {
      if (isAvailable) {
        navigate(`/dashboard/agent/${agent.slug}`);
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
          "group cursor-pointer transition-all duration-300 ease-out",
          "hover:scale-[1.02] hover:shadow-2xl hover:shadow-slate-500/10",
          "shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50",
          "bg-gradient-to-br border border-white/20 dark:border-slate-700/30 backdrop-blur-sm",
          categoryData.gradient,
          "relative overflow-hidden min-h-[320px]",
          !isAvailable && "opacity-75"
        )}
      >
        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Minimalist lock overlay for unavailable agents */}
        {!isAvailable && (
          <div className="absolute inset-0 bg-white/60 dark:bg-gray-900/60 backdrop-blur-[1px] z-10">
            {/* Simple lock indicator in top right */}
            <div className="absolute top-6 right-6">
              <div className="w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center shadow-sm border border-gray-200 dark:border-gray-700">
                <Lock className="w-4 h-4 text-gray-400 dark:text-gray-500" />
              </div>
            </div>
            
            {/* Simple status badge in top left */}
            <div className="absolute top-6 left-6">
              <div className="bg-white/90 dark:bg-gray-800/90 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 shadow-sm border border-gray-200 dark:border-gray-700">
                Připravujeme
              </div>
            </div>
          </div>
        )}
        
        <CardContent className="p-8 relative h-full">
          <div className="flex items-start gap-6 h-full">
            {/* Category Icon / Avatar */}
            <div className={cn(
              "w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0",
              "bg-white/20 dark:bg-black/20 backdrop-blur-sm shadow-lg",
              "group-hover:scale-110 transition-transform duration-300",
              "overflow-hidden"
            )}>
              {agent.name === "Monstera Agent" ? (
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
                <IconComponent className={cn("w-8 h-8", categoryData.color)} />
              )}
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col h-full">
              {/* Agent Name */}
              <div className="mb-4">
                <h3 className="font-bold text-2xl text-gray-900 dark:text-gray-100 truncate">
                  {agent.name}
                </h3>
              </div>
              
              {/* Description */}
              <p className="text-base text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                {agent.description}
              </p>
              
              {/* Key Features - only for Monstera Agent */}
              {agent.name === "Monstera Agent" && (
                <div className="mb-4">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      AI analýza produktu z fotky nebo URL
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      Generování obsahu na míru platformě
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      Přizpůsobení vaší identitě a stylu
                    </div>
                  </div>
                </div>
              )}
              
              {/* Stats Row */}
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "text-sm font-semibold px-5 py-2.5 rounded-full",
                      categoryData.bgColor,
                      categoryData.color,
                      "border-0 shadow-sm"
                    )}
                  >
                    {agent.category}
                  </Badge>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {agent.time_savings_per_month}h
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                    úspora/měsíc
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hover Arrow - only for available agents */}
          {isAvailable && (
            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <div className="w-12 h-12 rounded-2xl bg-white/30 dark:bg-black/30 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <ArrowRight className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  // Spotify-style loading skeleton
  const TileSkeleton = () => (
    <div className="bg-gradient-to-br from-transparent to-transparent dark:from-slate-800/30 dark:to-slate-900/50 rounded-3xl h-48 animate-pulse border border-border/30" />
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
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 space-y-6">
        
        {/* Premium Hero Section */}
        <div className="relative overflow-hidden">
          {/* Clean background layers for light mode */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50/50 to-slate-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 rounded-3xl" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100/20 via-slate-100/15 to-gray-100/20 dark:from-blue-500/15 dark:via-purple-500/10 dark:to-indigo-500/15 rounded-3xl" />
          
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-3 dark:opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent rounded-3xl" />
          </div>
          
          {/* Clean border */}
          <div className="absolute inset-0 rounded-3xl border border-gray-200/60 dark:border-slate-700/50 shadow-lg shadow-gray-500/5 dark:shadow-slate-900/20" />
          
          <div className="relative px-8 py-8">
            <div className="flex items-center justify-between">
              {/* Left side - Title */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100/60 to-slate-100/40 dark:from-blue-400/30 dark:to-purple-400/30 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-md shadow-gray-500/10 dark:shadow-slate-900/20 border border-gray-200/50 dark:border-slate-700/30">
                  <Brain className="h-8 w-8 text-slate-600 dark:text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                    Sestavte svůj AI tým
                  </h1>
                  <p className="text-slate-600 dark:text-slate-300 text-base font-medium">
                    Specializovaní agenti pro váš byznys
                  </p>
                </div>
              </div>
              
              {/* Right side - Actions */}
              <div className="flex gap-4">
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 px-6 py-2.5 font-semibold"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Začít
                </Button>
                
                <Dialog open={isHelpDialogOpen} onOpenChange={setIsHelpDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline"
                      className="bg-white/20 hover:bg-white/30 text-slate-700 border-white/30 hover:border-white/50 dark:bg-slate-800/20 dark:hover:bg-slate-800/30 dark:text-white dark:border-slate-700/50 dark:hover:border-slate-600/50 backdrop-blur-sm shadow-lg transition-all duration-300 px-6 py-2.5 font-semibold"
                    >
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Pomoc
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3 text-xl">
                        <Sparkles className="w-6 h-6 text-primary" />
                        Jak začít s AI agenty?
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center space-y-3">
                          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                            <span className="text-lg font-bold text-primary-foreground">1</span>
                          </div>
                          <h3 className="font-bold text-foreground">Vyberte agenta</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém</p>
                        </div>
                        
                        <div className="text-center space-y-3">
                          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                            <span className="text-lg font-bold text-primary-foreground">2</span>
                          </div>
                          <h3 className="font-bold text-foreground">Nakonfigurujte</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry</p>
                        </div>
                        
                        <div className="text-center space-y-3">
                          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                            <span className="text-lg font-bold text-primary-foreground">3</span>
                          </div>
                          <h3 className="font-bold text-foreground">Aktivujte</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">Otestujte agenta a poté ho nasaďte do vašich business procesů</p>
                        </div>
                      </div>

                      <div className="bg-transparent dark:bg-slate-800/20 rounded-2xl p-6 border border-border/30">
                        <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                          <Play className="w-5 h-5" />
                          Podívejte se, jak to funguje:
                        </h4>
                        
                        <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video mb-4">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/70 to-primary/50 flex items-center justify-center">
                            <div className="text-center text-white">
                              <div 
                                className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm" 
                                onClick={toggleVideoPlayback}
                              >
                                {isVideoPlaying ? (
                                  <Pause className="w-7 h-7" />
                                ) : (
                                  <Play className="w-7 h-7 ml-1" />
                                )}
                              </div>
                              <p className="text-sm font-medium mb-1">
                                {isVideoPlaying ? "Video se přehrává..." : "Klikněte pro přehrání"}
                              </p>
                              <p className="text-xs opacity-75">Ukázka práce s AI agenty (3:45)</p>
                            </div>
                          </div>
                          
                          {isVideoPlaying && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                              <div className="h-full bg-white/80 w-1/3 transition-all duration-300"></div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-center">
                        <Button 
                          onClick={() => setIsHelpDialogOpen(false)} 
                          size="lg"
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Rozumím, vyberu si agenta
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Search & Filter Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          {/* Search Bar */}
          <div className="w-full sm:max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Hledat agenty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 rounded-xl border-0 bg-white/40 dark:bg-white/5 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Categories Filter - Elegant Pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-medium transition-all duration-200",
                    "flex items-center gap-2 whitespace-nowrap border",
                    selectedCategory === category.id
                      ? 'bg-white dark:bg-white/10 text-foreground shadow-md border-border scale-105'
                      : 'bg-white/20 dark:bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/40 dark:hover:bg-white/10 border-transparent hover:border-border/50'
                  )}
                >
                  <IconComponent className="w-3 h-3" />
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