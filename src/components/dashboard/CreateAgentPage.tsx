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
import { Bot, Sparkles, TrendingUp, Clock, ArrowRight, DollarSign, HelpCircle, Filter, Star, Play, Pause, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";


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
    { id: 'all', name: 'Všechny agenty', icon: '🤖' },
    { id: 'E-commerce & Prodej', name: 'E-commerce & Prodej', icon: '🛒' },
    { id: 'Marketing & Reklama', name: 'Marketing & Reklama', icon: '📢' },
    { id: 'Zákaznický servis', name: 'Zákaznický servis', icon: '🎧' },
    { id: 'Analýza & Výzkum', name: 'Analýza & Výzkum', icon: '📊' },
    { id: 'Plánování & Strategie', name: 'Plánování & Strategie', icon: '🎯' }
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
    const agentOutputs = getAgentOutputs(agent);

    return (
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 bg-card border border-border hover:border-border/80 group">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center group-hover:bg-muted/70 transition-colors duration-200">
              <span className="text-xl">{getCategoryEmoji(agent.category)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-card-foreground leading-tight text-base">
                {agent.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs px-2 py-1">
                  {agent.category}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">{agent.rating || 4.8}</span>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {agent.description}
          </p>
        </CardHeader>
        
        <CardContent className="pt-0 space-y-4">
          {/* Key Features - simplified like /agenti */}
          <div className="space-y-2">
            <h5 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Klíčové funkce:</h5>
            <div className="space-y-1">
              {agentFeatures.slice(0, 3).map((feature, index) => (
                <div key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>{feature.trim()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Value metrics - compact and clean like /agenti */}
          <div className="grid grid-cols-3 gap-3 py-3">
            <div className={`text-center p-3 ${themeColors.variants.highlights.green} rounded-lg border ${themeColors.variants.highlightBorders.green}`}>
              <Clock className={`h-4 w-4 ${themeColors.variants.icons.green} mx-auto mb-1`} />
              <div className={`text-lg font-semibold ${themeColors.variants.highlightTexts.green}`}>
                {agent.time_savings_per_month}h
              </div>
              <div className={`text-xs ${themeColors.variants.icons.green}`}>ušetří/měsíc</div>
            </div>
            
            <div className={`text-center p-3 ${themeColors.variants.highlights.blue} rounded-lg border ${themeColors.variants.highlightBorders.blue}`}>
              <span className={`text-sm font-bold ${themeColors.variants.icons.blue} mx-auto mb-1 block`}>Kč</span>
              <div className={`text-lg font-semibold ${themeColors.variants.highlightTexts.blue}`}>
                {Math.round(agent.money_savings_per_month / 1000)}K
              </div>
              <div className={`text-xs ${themeColors.variants.icons.blue}`}>úspora/měsíc</div>
            </div>
            
            <div className={`text-center p-3 ${themeColors.variants.highlights.blue} rounded-lg border ${themeColors.variants.highlightBorders.blue}`}>
              <TrendingUp className={`h-4 w-4 ${themeColors.variants.icons.blue} mx-auto mb-1`} />
              <div className={`text-lg font-semibold ${themeColors.variants.highlightTexts.blue}`}>
                {agent.roi}%
              </div>
              <div className={`text-xs ${themeColors.variants.icons.blue}`}>ROI</div>
            </div>
          </div>

          {/* Simple CTA like /agenti */}
          <Button 
            onClick={handleUseAgent}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 transition-colors duration-200"
            size="lg"
          >
            <Bot className="w-4 h-4 mr-2" />
            Použít agenta
            <ArrowRight className="w-4 h-4 ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </Button>
        </CardContent>
      </Card>
    );
  };

  const LoadingSkeleton = () => (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-8 w-full" />
        <div className="grid grid-cols-3 gap-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  );

  const toggleVideoPlayback = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-foreground tracking-tight mb-3">Sestavit tým AI agentů</h1>
          
          {/* Compact process steps */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 ${themeColors.variants.highlights.blue} rounded-full flex items-center justify-center`}>
                <span className={`text-xs font-bold ${themeColors.variants.icons.blue}`}>1</span>
              </div>
              <span className={`${commonThemeClasses.headingPrimary} font-medium`}>Vyberte</span>
            </div>
            <ArrowRight className={`w-3 h-3 ${commonThemeClasses.textMuted}`} />
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 ${themeColors.variants.highlights.blue} rounded-full flex items-center justify-center`}>
                <span className={`text-xs font-bold ${themeColors.variants.icons.blue}`}>2</span>
              </div>
              <span className={`${commonThemeClasses.headingPrimary} font-medium`}>Nakonfigurujte</span>
            </div>
            <ArrowRight className={`w-3 h-3 ${commonThemeClasses.textMuted}`} />
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 ${themeColors.variants.highlights.green} rounded-full flex items-center justify-center`}>
                <span className={`text-xs font-bold ${themeColors.variants.icons.green}`}>3</span>
              </div>
              <span className={`${commonThemeClasses.headingPrimary} font-medium`}>Aktivujte</span>
            </div>
            <div className={`ml-2 ${commonThemeClasses.textMuted}`}>→ Úspora 10-50h/měsíc</div>
          </div>
        </div>
        
        <Dialog open={isHelpDialogOpen} onOpenChange={setIsHelpDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <HelpCircle className="w-4 h-4 mr-2" />
              Jak to funguje?
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className={`w-5 h-5 ${themeColors.variants.icons.blue}`} />
                Jak začít s AI agenty?
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3">
                  <div className={`w-12 h-12 ${themeColors.variants.highlights.blue} rounded-full flex items-center justify-center mx-auto`}>
                    <span className={`text-lg font-bold ${themeColors.variants.icons.blue}`}>1</span>
                  </div>
                  <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>Vyberte agenta</h3>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém</p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className={`w-12 h-12 ${themeColors.variants.highlights.blue} rounded-full flex items-center justify-center mx-auto`}>
                    <span className={`text-lg font-bold ${themeColors.variants.icons.blue}`}>2</span>
                  </div>
                  <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>Nakonfigurujte</h3>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry</p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className={`w-12 h-12 ${themeColors.variants.highlights.green} rounded-full flex items-center justify-center mx-auto`}>
                    <span className={`text-lg font-bold ${themeColors.variants.icons.green}`}>3</span>
                  </div>
                  <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>Aktivujte</h3>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>Otestujte agenta a poté ho nasaďte do vašich business procesů</p>
                </div>
              </div>

              <div className={`${commonThemeClasses.highlightBlue} rounded-lg p-4`}>
                <h4 className={`font-semibold ${commonThemeClasses.headingPrimary} mb-4`}>🎥 Podívejte se, jak to funguje:</h4>
                
                {/* Mock video player */}
                <div className={`relative ${commonThemeClasses.emptyState} rounded-lg overflow-hidden aspect-video mb-4`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 to-purple-600/80 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/30 transition-colors duration-200" onClick={toggleVideoPlayback}>
                        {isVideoPlaying ? (
                          <Pause className="w-8 h-8 text-white" />
                        ) : (
                          <Play className="w-8 h-8 text-white ml-1" />
                        )}
                      </div>
                      <p className="text-sm font-medium">
                        {isVideoPlaying ? "Video se přehrává..." : "Klikněte pro přehrání"}
                      </p>
                      <p className="text-xs opacity-80 mt-1">Ukázka práce s AI agenty (3:45)</p>
                    </div>
                  </div>
                  
                  {/* Mock video progress bar */}
                  {isVideoPlaying && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full bg-white/80 w-1/3"></div>
                    </div>
                  )}
                </div>
                
                <div className="text-center">
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                    Krátké video ukáže reálný příklad použití AI agentů v praxi
                  </p>
                </div>
              </div>

              <div className="text-center">
                <p className={`text-sm ${commonThemeClasses.textMuted} mb-4`}>
                  Začněte s agentem, který vyřeší váš nejnaléhavější problém
                </p>
                <Button onClick={() => setIsHelpDialogOpen(false)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Rozumím, vyberu si agenta
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter */}
      <div className={`${commonThemeClasses.card} rounded-lg border p-4`}>
        <div className="flex items-center gap-2 mb-3">
          <Filter className={`h-4 w-4 ${commonThemeClasses.textMuted}`} />
          <span className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Filtrovat podle kategorie:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : `${commonThemeClasses.textMuted} bg-muted hover:bg-muted/80`
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Agent Grid - simpler layout like /agenti */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <LoadingSkeleton key={i} />)
        ) : filteredAgents.length > 0 ? (
          filteredAgents.map((agent) => (
            <div key={agent.id}>
              <AgentCard agent={agent} />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <Bot className={`w-16 h-16 ${commonThemeClasses.textMuted}/60 mx-auto mb-4`} />
            <h3 className={`text-lg font-medium ${commonThemeClasses.headingPrimary} mb-2`}>Žádní agenti</h3>
            <p className={commonThemeClasses.textMuted}>
              Zkuste vybrat jinou kategorii nebo resetovat filtr.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateAgentPage; 