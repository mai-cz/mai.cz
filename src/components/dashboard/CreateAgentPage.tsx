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
import { Bot, Sparkles, TrendingUp, Clock, ArrowRight, DollarSign, HelpCircle, Filter, Star, Play, Pause, CheckCircle, Users, Zap, Brain } from "lucide-react";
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
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Agent name mappings according to required order and renames from /agenti page
  const agentNameMappings: { [key: string]: { newName: string; order: number } } = {
    "Marketplace Prodejce": { newName: "Marketplace prodejce", order: 1 },
    "Sociální Showman": { newName: "Sociální showman", order: 2 },
    "Reality & Auto Asistent": { newName: "Reality a Auto Asistent", order: 3 },
    "Reklamní Komando": { newName: "Reklamní komando", order: 4 },
    "AI Výkupář / Sběrač příležitostí": { newName: "AI Výkupář / Sběrač příležitostí", order: 5 },
    "E-shop Copy Architect": { newName: "E-shop Auditor", order: 6 },
    "Zákaznický AI Supporter": { newName: "Zákaznický AI Supporťák", order: 7 },
    "Tržní Analytik & Konkurence Radar": { newName: "Tržní analytik a konkurence radar", order: 8 },
    "Rok v prodeji – Sezónní Plánovač": { newName: "Byznys stratég", order: 9 },
    "AI Recenzní Architekt": { newName: "Recenzní architekt", order: 10 }
  };

  const categories = [
    { id: 'all', name: 'Všechny agenty', icon: '🤖', gradient: 'from-slate-600 to-slate-700' },
    { id: 'E-commerce & Prodej', name: 'E-commerce & Prodej', icon: '🛒', gradient: 'from-emerald-600 to-emerald-700' },
    { id: 'Marketing & Reklama', name: 'Marketing & Reklama', icon: '📢', gradient: 'from-blue-600 to-blue-700' },
    { id: 'Zákaznický servis', name: 'Zákaznický servis', icon: '🎧', gradient: 'from-purple-600 to-purple-700' },
    { id: 'Analýza & Výzkum', name: 'Analýza & Výzkum', icon: '📊', gradient: 'from-orange-600 to-orange-700' },
    { id: 'Plánování & Strategie', name: 'Plánování & Strategie', icon: '🎯', gradient: 'from-rose-600 to-rose-700' }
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
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*");

      if (error) throw error;
      
      // Apply name mappings and sort by required order from /agenti page
      const mappedAgents = (data || []).map(agent => {
        const mapping = agentNameMappings[agent.name];
        if (mapping) {
          return {
            ...agent,
            name: mapping.newName,
            originalName: agent.name,
            sortOrder: mapping.order
          };
        }
        return { ...agent, sortOrder: 999 }; // Put unmapped agents at the end
      });

      // Sort by required order (same as /agenti page)
      mappedAgents.sort((a: any, b: any) => a.sortOrder - b.sortOrder);
      
      setAgents(mappedAgents);
    } catch (error: any) {
      toast({
        title: "Chyba při načítání agentů",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredAgents = selectedCategory === "all" 
    ? agents 
    : agents.filter(agent => agent.category === selectedCategory);

  // Get category emoji
  const getCategoryEmoji = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'Marketing & Reklama': '📢',
      'E-commerce & Prodej': '🛒',
      'Zákaznický servis': '🎧',
      'Analýza & Výzkum': '📊',
      'Plánování & Strategie': '🎯',
    };
    return categoryMap[category] || '🤖';
  };

  // Get category gradient
  const getCategoryGradient = (category: string) => {
    const gradientMap: { [key: string]: string } = {
      'Marketing & Reklama': 'from-blue-600 to-blue-700',
      'E-commerce & Prodej': 'from-emerald-600 to-emerald-700',
      'Zákaznický servis': 'from-purple-600 to-purple-700',
      'Analýza & Výzkum': 'from-orange-600 to-orange-700',
      'Plánování & Strategie': 'from-rose-600 to-rose-700',
    };
    return gradientMap[category] || 'from-slate-600 to-slate-700';
  };

  // Get real agent data functions (same as AgentsList)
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

  const AgentCard = ({ agent }: { agent: Agent }) => {
    const handleUseAgent = () => {
      navigate(`/dashboard/agent/${agent.slug}`);
    };

    const agentFeatures = getAgentFeatures(agent);
    const categoryGradient = getCategoryGradient(agent.category);

    return (
      <Card className="group relative overflow-hidden bg-background/95 backdrop-blur-sm border border-border/30 hover:border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 hover:scale-[1.02] transform cursor-pointer rounded-2xl h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="pb-6 relative z-10 p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className={cn(
              "w-16 h-16 rounded-2xl bg-gradient-to-br text-white flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 flex-shrink-0",
              categoryGradient
            )}>
              <span className="text-2xl">{getCategoryEmoji(agent.category)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground leading-tight text-lg mb-2 line-clamp-1">
                {agent.name}
              </h3>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-muted/40 text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                  {agent.category}
                </Badge>
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground font-medium">{agent.rating || 4.8}</span>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {agent.description}
          </p>
        </CardHeader>
        
        <CardContent className="pt-0 pb-6 px-6 space-y-6 relative z-10">
          {/* Key Features - Spotify expansive style */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Klíčové funkce</h5>
            <div className="space-y-3">
              {agentFeatures.slice(0, 2).map((feature, index) => (
                <div key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{feature.trim()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Value metrics - Expansive Spotify-style cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-green-50/60 to-green-100/30 dark:from-green-950/20 dark:to-green-900/10 rounded-xl border border-green-200/30 dark:border-green-800/20">
              <Clock className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-green-700 dark:text-green-300 leading-none">
                {agent.time_savings_per_month}h
              </div>
              <div className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">ušetří</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-50/60 to-blue-100/30 dark:from-blue-950/20 dark:to-blue-900/10 rounded-xl border border-blue-200/30 dark:border-blue-800/20">
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mx-auto mb-2 block">Kč</span>
              <div className="text-lg font-bold text-blue-700 dark:text-blue-300 leading-none">
                {Math.round(agent.money_savings_per_month / 1000)}K
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">úspora</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-50/60 to-purple-100/30 dark:from-purple-950/20 dark:to-purple-900/10 rounded-xl border border-purple-200/30 dark:border-purple-800/20">
              <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-purple-700 dark:text-purple-300 leading-none">
                {agent.roi}%
              </div>
              <div className="text-xs text-purple-600 dark:text-purple-400 font-medium mt-1">ROI</div>
            </div>
          </div>

          {/* CTA Button - Expansive Spotify-style */}
          <Button 
            onClick={handleUseAgent}
            className={cn(
              "w-full bg-gradient-to-r text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-sm",
              categoryGradient
            )}
            size="lg"
          >
            <Bot className="w-5 h-5 mr-3" />
            Použít agenta
            <ArrowRight className="w-5 h-5 ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
          </Button>
        </CardContent>
      </Card>
    );
  };

  const LoadingSkeleton = () => (
    <Card className="overflow-hidden bg-background/95 backdrop-blur-sm border border-border/30 rounded-2xl h-full">
      <CardHeader className="pb-6 p-6">
        <div className="flex items-start gap-4 mb-4">
          <Skeleton className="w-16 h-16 rounded-2xl flex-shrink-0" />
          <div className="space-y-3 flex-1">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardHeader>
      <CardContent className="space-y-6 px-6">
        <div className="space-y-3">
          <Skeleton className="h-3 w-1/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
      </CardContent>
    </Card>
  );

  const toggleVideoPlayback = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 space-y-6">
        {/* Hero Section - Compact Spotify Premium Style */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6 lg:p-8 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/8 to-purple-600/8" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-blue-500/15 to-purple-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-br from-emerald-500/15 to-blue-500/15 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-4xl">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 bg-gradient-to-br from-white/15 to-white/8 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-1">
                  Sestavte svůj AI tým
                </h1>
                <p className="text-lg text-white/75 font-medium">
                  Specializovaní agenti pro každou oblast vašeho byznysu
                </p>
              </div>
            </div>
            
            {/* Process steps - Compact */}
            <div className="flex items-center gap-6 mb-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-white/15 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-xs font-bold">1</span>
                </div>
                <span className="font-semibold">Vyberte</span>
              </div>
              <ArrowRight className="w-3 h-3 text-white/50" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-white/15 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-xs font-bold">2</span>
                </div>
                <span className="font-semibold">Nakonfigurujte</span>
              </div>
              <ArrowRight className="w-3 h-3 text-white/50" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-green-900">3</span>
                </div>
                <span className="font-semibold">Aktivujte</span>
              </div>
              <div className="ml-3 text-white/60 font-medium text-sm">→ Úspora 10-50h/měsíc</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                size="default"
                className="bg-white text-slate-900 hover:bg-white/90 font-semibold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                <Play className="h-4 w-4 mr-2" />
                Začít s agenty
              </Button>
              <Dialog open={isHelpDialogOpen} onOpenChange={setIsHelpDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="default"
                    className="border-white/25 bg-white/8 hover:bg-white/15 text-white backdrop-blur-sm px-6 py-2.5 rounded-full font-semibold"
                  >
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Jak to funguje?
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-card/95 backdrop-blur-sm border border-border/50">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-lg">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      Jak začít s AI agenty?
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto">
                          <span className="text-lg font-bold text-white">1</span>
                        </div>
                        <h3 className="font-semibold text-foreground">Vyberte agenta</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém</p>
                      </div>
                      
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
                          <span className="text-lg font-bold text-white">2</span>
                        </div>
                        <h3 className="font-semibold text-foreground">Nakonfigurujte</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry</p>
                      </div>
                      
                      <div className="text-center space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto">
                          <span className="text-lg font-bold text-white">3</span>
                        </div>
                        <h3 className="font-semibold text-foreground">Aktivujte</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">Otestujte agenta a poté ho nasaďte do vašich business procesů</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50/40 to-purple-50/40 dark:from-blue-950/15 dark:to-purple-950/15 rounded-xl p-4 border border-blue-200/40 dark:border-blue-800/25">
                      <h4 className="font-semibold text-foreground mb-3">🎥 Podívejte se, jak to funguje:</h4>
                      
                      {/* Mock video player - Compact */}
                      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg overflow-hidden aspect-video mb-3">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/70 to-purple-600/70 flex items-center justify-center">
                          <div className="text-center text-white">
                            <div className="w-16 h-16 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-white/25 transition-colors duration-200 backdrop-blur-sm" onClick={toggleVideoPlayback}>
                              {isVideoPlaying ? (
                                <Pause className="w-6 h-6 text-white" />
                              ) : (
                                <Play className="w-6 h-6 text-white ml-0.5" />
                              )}
                            </div>
                            <p className="text-sm font-semibold">
                              {isVideoPlaying ? "Video se přehrává..." : "Klikněte pro přehrání"}
                            </p>
                            <p className="text-xs opacity-75 mt-1">Ukázka práce s AI agenty (3:45)</p>
                          </div>
                        </div>
                        
                        {/* Mock video progress bar */}
                        {isVideoPlaying && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15">
                            <div className="h-full bg-white/70 w-1/3 rounded-full"></div>
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">
                          Krátké video ukáže reálný příklad použití AI agentů v praxi
                        </p>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-muted-foreground mb-4">
                        Začněte s agentem, který vyřeší váš nejnaléhavější problém
                      </p>
                      <Button 
                        onClick={() => setIsHelpDialogOpen(false)} 
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-2.5 rounded-full"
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

        {/* Category Filter - Compact */}
        <div className="bg-background/60 backdrop-blur-sm rounded-xl border border-border/30 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-base font-semibold text-foreground">Kategorie agentů</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-[1.02]",
                  selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.gradient} text-white shadow-md`
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <span className="mr-1.5">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Agent Grid - Expansive Spotify-style tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <LoadingSkeleton key={i} />)
          ) : filteredAgents.length > 0 ? (
            filteredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-muted/60 to-muted/40 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Bot className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Žádní agenti</h3>
              <p className="text-muted-foreground mb-4">
                Zkuste vybrat jinou kategorii nebo resetovat filtr.
              </p>
              <Button 
                onClick={() => setSelectedCategory("all")}
                className="bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold px-6 py-2.5 rounded-full"
              >
                Zobrazit všechny agenty
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateAgentPage; 