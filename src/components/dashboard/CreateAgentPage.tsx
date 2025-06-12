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
import { Bot, Sparkles, TrendingUp, Clock, ArrowRight, DollarSign, HelpCircle, Filter, Star, Play, Pause } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";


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
        .select("*")
        .order("roi", { ascending: false });

      if (error) throw error;
      setAgents(data || []);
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

  const AgentCard = ({ agent }: { agent: Agent }) => {
    const handleUseAgent = () => {
      navigate(`/dashboard/agent/${agent.slug}`);
    };

    // Generate modern avatars based on agent name
    const getAgentAvatar = (agent: Agent) => {
      const avatars: { [key: string]: string } = {
        'Marketplace Prodejce': '🛍️',
        'E-shop Copy Architect': '✍️',
        'Reklamní Komando': '🎯',
        'Sociální Showman': '📱',
        'Reality & Auto Asistent': '🏠',
        'Zákaznický AI Supporter': '🎧',
        'Tržní Analytik & Konkurence Radar': '📊',
        'AI Recenzní Architekt': '⭐',
        'Rok v prodeji – Sezónní Plánovač': '📅',
        'AI Výkupář / Sběrač příležitostí': '💎'
      };
      
      return avatars[agent.name] || (
        agent.category === 'Marketing & Reklama' ? '📢' :
        agent.category === 'E-commerce & Prodej' ? '🛒' :
        agent.category === 'Zákaznický servis' ? '🤝' :
        agent.category === 'Analýza & Výzkum' ? '📈' :
        agent.category === 'Plánování & Strategie' ? '🎯' :
        '🤖'
      );
    };

    const avatar = getAgentAvatar(agent);

    return (
      <Card className="relative overflow-hidden hover:shadow-xl transition-shadow duration-200 cursor-pointer group bg-white border border-gray-200 hover:border-gray-300">
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-purple-50/0 to-blue-50/0 group-hover:from-blue-50/30 group-hover:via-purple-50/20 group-hover:to-blue-50/30 transition-opacity duration-200"></div>
        
        <CardHeader className="relative pb-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center group-hover:from-blue-50 group-hover:to-purple-50 transition-colors duration-200 border border-gray-200 group-hover:border-blue-200">
              <span className="text-2xl">{avatar}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 group-hover:text-gray-800 transition-colors leading-tight">
                {agent.name}
              </h3>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                {agent.category}
              </span>
            </div>
          </div>
          
          {/* Description */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
              {agent.description}
            </p>
          </div>

          {/* Target Audience */}
          {agent.target_audience && (
            <div className="mt-3 p-2 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs font-medium text-blue-800 mb-1">Pro koho:</p>
              <p className="text-xs text-blue-700 leading-relaxed">
                {agent.target_audience}
              </p>
            </div>
          )}
        </CardHeader>
        
        <CardContent className="relative pt-0 space-y-4">
          {/* Key Features */}
          {agent.features && (
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-gray-800 uppercase tracking-wide">Klíčové funkce:</h5>
              <div className="text-xs text-gray-600 leading-relaxed">
                {agent.features.split('•').filter(f => f.trim()).slice(0, 3).map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 mb-1">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>{feature.trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Impact metrics - compact but visible */}
          <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg group-hover:bg-blue-50/50 transition-colors duration-200">
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900">{agent.roi}x</p>
              <p className="text-xs text-gray-500">ROI</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900">{agent.time_savings_per_month}h</p>
              <p className="text-xs text-gray-500">úspora/měsíc</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900">{Math.round(agent.money_savings_per_month / 1000)}K</p>
              <p className="text-xs text-gray-500">Kč úspora</p>
            </div>
          </div>

          {/* Inputs and Outputs - Expandable */}
          {(agent.inputs || agent.outputs) && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                {agent.inputs && (
                  <div className="p-2 bg-green-50 rounded border border-green-100">
                    <p className="font-semibold text-green-800 mb-1">Vstupy:</p>
                    <p className="text-green-700 line-clamp-2">
                      {agent.inputs.split('•')[1]?.trim() || agent.inputs.split('•')[0]?.trim()}
                    </p>
                  </div>
                )}
                {agent.outputs && (
                  <div className="p-2 bg-purple-50 rounded border border-purple-100">
                    <p className="font-semibold text-purple-800 mb-1">Výstupy:</p>
                    <p className="text-purple-700 line-clamp-2">
                      {agent.outputs.split('•')[0]?.trim()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <Button 
            onClick={handleUseAgent}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 transition-colors duration-200 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:shadow-lg"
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
          <Skeleton className="w-12 h-12 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-18" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-8 w-full" />
      </CardContent>
    </Card>
  );

  const toggleVideoPlayback = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-3">Sestavit tým AI agentů</h1>
          
          {/* Compact process steps */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-blue-600">1</span>
              </div>
              <span className="text-gray-700 font-medium">Vyberte</span>
            </div>
            <ArrowRight className="w-3 h-3 text-gray-400" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-purple-600">2</span>
              </div>
              <span className="text-gray-700 font-medium">Nakonfigurujte</span>
            </div>
            <ArrowRight className="w-3 h-3 text-gray-400" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-green-600">3</span>
              </div>
              <span className="text-gray-700 font-medium">Aktivujte</span>
            </div>
            <div className="ml-2 text-gray-500">→ Úspora 10-50h/měsíc</div>
          </div>
        </div>
        
        <Dialog open={isHelpDialogOpen} onOpenChange={setIsHelpDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
              <HelpCircle className="w-4 h-4 mr-2" />
              Jak to funguje?
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                Jak začít s AI agenty?
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Vyberte agenta</h3>
                  <p className="text-sm text-gray-600">Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém</p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-purple-600">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Nakonfigurujte</h3>
                  <p className="text-sm text-gray-600">Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry</p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-green-600">3</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">Aktivujte</h3>
                  <p className="text-sm text-gray-600">Otestujte agenta a poté ho nasaďte do vašich business procesů</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-4">🎥 Podívejte se, jak to funguje:</h4>
                
                {/* Mock video player */}
                <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video mb-4">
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
                  <p className="text-sm text-gray-600">
                    Krátké video ukáže reálný příklad použití AI agentů v praxi
                  </p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Začněte s agentem, který vyřeší váš nejnaléhavější problém
                </p>
                <Button onClick={() => setIsHelpDialogOpen(false)} className="bg-blue-600 hover:bg-blue-700">
                  Rozumím, vyberu si agenta
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filtrovat podle kategorie:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Agent Grid */}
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
            <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Žádní agenti</h3>
            <p className="text-gray-600">
              Zkuste vybrat jinou kategorii nebo resetovat filtr.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateAgentPage; 