import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  ArrowLeft, 
  Bot, 
  Play, 
  Settings, 
  Sparkles, 
  Star, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Brain,
  Zap,
  Target,
  MessageCircle,
  FileText,
  Download,
  Share2,
  HelpCircle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import MarketplaceProdejceAgent from "./MarketplaceProdejceAgent";
import GrafikAgent from "./GrafikAgent";
import AnalytikAgent from "./AnalytikAgent";
import WebareAgent from "./WebareAgent";
import SalesAgent from "./SalesAgent";
import LeadsAgent from "./LeadsAgent";
import HunterAgent from "./HunterAgent";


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
}

interface AgentConfig {
  name: string;
  prompt: string;
  temperature: number;
  maxTokens: number;
  enableMemory: boolean;
  enableWeb: boolean;
  enableFiles: boolean;
  language: string;
  tone: string;
}

const ConfigureAgentPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("configure");
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  
  const [config, setConfig] = useState<AgentConfig>({
    name: "",
    prompt: "",
    temperature: 0.7,
    maxTokens: 2000,
    enableMemory: true,
    enableWeb: false,
    enableFiles: true,
    language: "czech",
    tone: "professional"
  });

  const [testInput, setTestInput] = useState("");
  const [testOutput, setTestOutput] = useState("");

  useEffect(() => {
    if (slug) {
      fetchAgent();
    }
  }, [slug]);

  const fetchAgent = async () => {
    if (!slug) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      
      setAgent(data);
      setConfig(prev => ({
        ...prev,
        name: `Můj ${data.name}`,
        prompt: `Jsi ${data.name}. ${data.description}\n\nPomoč uživateli s jeho úkolem profesionálně a efektivně.`
      }));
      
      // Increment view count
      await supabase
        .from("agents")
        .update({ views: data.views + 1 })
        .eq("id", data.id);
        
    } catch (error: any) {
      toast({
        title: "Chyba při načítání agenta",
        description: error.message,
        variant: "destructive"
      });
      navigate("/dashboard/vytvorit-agenta");
    } finally {
      setLoading(false);
    }
  };

  const saveConfiguration = async () => {
    setSaving(true);
    try {
      // Here you would save the configuration to your backend
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      // Log agent configuration activity
      await logAgentActivity('agent_edit', `Konfigurace agenta: ${agent?.name}`, `Upravena konfigurace agenta ${agent?.name}`);
      
      toast({
        title: "Konfigurace uložena",
        description: "Nastavení agenta bylo úspěšně uloženo"
      });
    } catch (error: any) {
      toast({
        title: "Chyba při ukládání",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const logAgentActivity = async (activityType: string, title: string, description: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: activityType,
          title: title,
          description: description,
          metadata: {
            agent_id: agent?.id,
            agent_name: agent?.name,
            agent_slug: agent?.slug,
            configuration: config
          }
        });

      if (error) {
        console.error('Error logging agent activity:', error);
      }
    } catch (error) {
      console.error('Error logging agent activity:', error);
    }
  };

  const handleTestAgent = async () => {
    if (!agent) return;
    
    // Log agent test activity
    await logAgentActivity('agent_usage', `Testování agenta: ${agent.name}`, `Uživatel testuje funkcionalitu agenta ${agent.name}`);
    
    // TODO: Implement actual agent testing logic here
    toast({
      title: "Test spuštěn",
      description: "Agent je testován s vašimi nastaveními"
    });
  };

  const handleActivateAgent = async () => {
    if (!agent) return;
    
    // Log agent activation activity
    await logAgentActivity('agent_activate', `Aktivace agenta: ${agent.name}`, `Uživatel aktivoval agenta ${agent.name} do produkčního použití`);
    
    // TODO: Implement actual agent activation logic here
    toast({
      title: "Agent aktivován",
      description: `Agent ${agent.name} byl úspěšně aktivován`
    });
  };

  const runAgent = async () => {
    if (!testInput.trim()) {
      toast({
        title: "Chyba",
        description: "Zadejte prosím text pro testování",
        variant: "destructive"
      });
      return;
    }

    setRunning(true);
    try {
      // Simulate AI response
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResponse = `Na základě vašeho dotazu "${testInput}" jako ${agent?.name} doporučuji následující řešení...\n\nToto je simulovaná odpověď AI agenta. V produkční verzi by zde byla skutečná odpověď od vašeho nakonfigurovaného agenta.`;
      
      setTestOutput(mockResponse);
      
      // Log agent activation
      await logAgentActivity('agent_activate', `Spuštěn agent: ${agent?.name}`, `Agent ${agent?.name} zpracoval dotaz: "${testInput.substring(0, 50)}..."`);
      
      toast({
        title: "Agent dokončen",
        description: "Agent úspěšně zpracoval váš dotaz"
      });
    } catch (error: any) {
      toast({
        title: "Chyba při spuštění",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setRunning(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="h-64 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="text-center py-12">
        <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Agent nenalezen</h3>
        <p className="text-gray-600 mb-4">Požadovaný agent neexistuje nebo byl smazán.</p>
        <Button onClick={() => navigate("/dashboard/vytvorit-agenta")}>
          Zpět na agenty
        </Button>
      </div>
    );
  }

      // Speciální handling pro Monstera Agenta
      if (agent && agent.slug === 'monstera') {
    return (
      <MarketplaceProdejceAgent 
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro Hunter Agenta
  if (agent && agent.slug === 'hunter') {
    return (
      <HunterAgent 
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro Grafik Agenta
  if (agent && (agent.slug === 'grafik' || agent.slug === 'ai-grafik')) {
    return (
      <GrafikAgent 
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro Analytik Agenta
  if (agent && agent.slug === 'analytik') {
    return (
      <AnalytikAgent 
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro Webař Agenta
  if (agent && agent.slug === 'webare') {
    return (
      <WebareAgent 
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro Sales Agenta
  if (agent && agent.slug === 'sales') {
    return (
      <SalesAgent
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  // Speciální handling pro AI Leads Agenta
  if (agent && agent.slug === 'ai-leads') {
    return (
      <LeadsAgent
        agentSlug={agent.slug}
        onBack={() => navigate("/dashboard/vytvorit-agenta")}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate("/dashboard/vytvorit-agenta")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
              <img src={agent.image_url} alt={agent.name} className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{agent.name}</h2>
              <p className="text-gray-600">Konfigurace a použití</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary">{agent.category}</Badge>
          
          <Dialog open={isHelpModalOpen} onOpenChange={setIsHelpModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="text-gray-700 border-gray-300 hover:bg-gray-50">
                <HelpCircle className="w-4 h-4 mr-2" />
                Jak tento agent funguje?
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden">
              <DialogHeader className="pb-4">
                <DialogTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-blue-500" />
                  {agent.name} - Jak funguje?
                </DialogTitle>
              </DialogHeader>
              
              <div className="overflow-y-auto max-h-[calc(85vh-120px)] px-1 space-y-4">
                {/* Agent Description */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Popis agenta:</h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {agent.description}
                  </p>
                </div>

                {/* Target Audience */}
                {agent.target_audience && (
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2">Cílová skupina:</h4>
                    <p className="text-sm text-green-800 leading-relaxed">
                      {agent.target_audience}
                    </p>
                  </div>
                )}

                {/* Features */}
                {agent.features && (
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Klíčové funkce:</h4>
                    <div className="space-y-2 text-sm text-blue-800">
                      {agent.features.split('•').filter(f => f.trim()).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{feature.trim()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Inputs and Outputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agent.inputs && (
                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                      <h4 className="font-semibold text-yellow-900 mb-2">Co potřebuje (vstupy):</h4>
                      <div className="space-y-1 text-sm text-yellow-800">
                        {agent.inputs.split('•').filter(f => f.trim()).map((input, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <span className="text-yellow-600 mt-0.5">•</span>
                            <span>{input.trim()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {agent.outputs && (
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <h4 className="font-semibold text-purple-900 mb-2">Co vytvoří (výstupy):</h4>
                      <div className="space-y-1 text-sm text-purple-800">
                        {agent.outputs.split('•').filter(f => f.trim()).map((output, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <span className="text-purple-600 mt-0.5">•</span>
                            <span>{output.trim()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Use Cases */}
                {agent.use_cases && (
                  <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                    <h4 className="font-semibold text-indigo-900 mb-2">Případy použití:</h4>
                    <p className="text-sm text-indigo-800 leading-relaxed">
                      {agent.use_cases}
                    </p>
                  </div>
                )}

                <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2">S čím tento agent nepomůže:</h4>
                  <div className="space-y-2 text-sm text-red-800">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Náhrada lidského úsudku u kritických rozhodnutí</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Přístup k aktuálním interním systémům (bez integrace)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Právní nebo lékařské poradenství</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Úkoly vyžadující fyzickou přítomnost</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">💡 Jak maximalizovat efektivitu:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Poskytněte agentovi co nejvíce kontextu o vašem byznysu</li>
                    <li>• Nahrajte relevantní dokumenty a manuály</li>
                    <li>• Definujte jasné instrukce a očekávání</li>
                    <li>• Pravidelně testujte a upravujte nastavení</li>
                  </ul>
                </div>

                <div className="text-center pt-4 border-t border-gray-200">
                  <Button onClick={() => setIsHelpModalOpen(false)} className="bg-blue-600 hover:bg-blue-700">
                    Rozumím, pokračovat v konfiguraci
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Process Flow */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Proces nastavení agenta</h3>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-green-600 font-medium">{agent.roi}x ROI</span>
            <span className="text-blue-600 font-medium">{agent.time_savings_per_month}h úspora</span>
            <span className="text-purple-600 font-medium">{Math.round(agent.money_savings_per_month / 1000)}K Kč</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeTab === 'configure' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-600'}`}>
              <span className="text-sm font-bold">1</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Nakonfigurujte</p>
              <p className="text-xs text-gray-600">Přizpůsobte svým datům</p>
            </div>
          </div>
          
          <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180" />
          
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeTab === 'test' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-600'}`}>
              <span className="text-sm font-bold">2</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Otestujte</p>
              <p className="text-xs text-gray-600">Ověřte funkčnost</p>
            </div>
          </div>
          
          <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180" />
          
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeTab === 'deploy' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-600'}`}>
              <span className="text-sm font-bold">3</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Aktivujte</p>
              <p className="text-xs text-gray-600">Nasaďte do provozu</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="configure" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Konfigurace
          </TabsTrigger>
          <TabsTrigger value="test" className="flex items-center gap-2">
            <Play className="w-4 h-4" />
            Testování
          </TabsTrigger>
          <TabsTrigger value="deploy" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Nasazení
          </TabsTrigger>
        </TabsList>

        <TabsContent value="configure" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Přizpůsobení vašemu byznysu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">Agent na míru vašim datům</h4>
                    <p className="text-sm text-blue-700">
                      Nahrajte své dokumenty, manuály nebo data a agent se naučí pracovat specificky s vaším byznesem a procesy.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent-name">Název agenta</Label>
                <Input
                  id="agent-name"
                  value={config.name}
                  onChange={(e) => setConfig({...config, name: e.target.value})}
                  placeholder="Zadejte název vašeho agenta"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent-prompt">Instrukce pro agenta</Label>
                <Textarea
                  id="agent-prompt"
                  value={config.prompt}
                  onChange={(e) => setConfig({...config, prompt: e.target.value})}
                  placeholder="Popište, jak má agent pracovat s vašimi procesy a daty..."
                  rows={6}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  Například: "Použij naše ceníky, produktové manuály a postupy pro zákaznickou podporu. Odpovídej v souladu s našimi firemními hodnotami..."
                </p>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-medium">Vaše firemní data</Label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                    <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">Dokumenty & Manuály</p>
                    <p className="text-xs text-gray-500 mt-1">PDF, Word, Excel soubory</p>
                  </div>
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                    <Brain className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">Databáze znalostí</p>
                    <p className="text-xs text-gray-500 mt-1">FAQ, postupy, pravidla</p>
                  </div>
                </div>
                
                <p className="text-xs text-center text-gray-500">
                  💡 Agent se naučí z vašich dat a bude odpovídat v souladu s vaší firemní kulturou
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Pokročilé nastavení
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Kreativita (Temperature): {config.temperature}</Label>
                <Slider
                  value={[config.temperature]}
                  onValueChange={(value) => setConfig({...config, temperature: value[0]})}
                  max={1}
                  min={0}
                  step={0.1}
                  className="w-full"
                />
                <p className="text-xs text-gray-500">
                  Nízká hodnota = konzistentní odpovědi, vysoká = kreativnější odpovědi
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Délka odpovědi (Max tokens): {config.maxTokens}</Label>
                <Slider
                  value={[config.maxTokens]}
                  onValueChange={(value) => setConfig({...config, maxTokens: value[0]})}
                  max={4000}
                  min={100}
                  step={100}
                  className="w-full"
                />
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <Label className="text-sm font-medium">Paměť</Label>
                    <p className="text-xs text-gray-500">Zapamatovat kontext</p>
                  </div>
                  <Switch
                    checked={config.enableMemory}
                    onCheckedChange={(checked) => setConfig({...config, enableMemory: checked})}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <Label className="text-sm font-medium">Web přístup</Label>
                    <p className="text-xs text-gray-500">Vyhledávání online</p>
                  </div>
                  <Switch
                    checked={config.enableWeb}
                    onCheckedChange={(checked) => setConfig({...config, enableWeb: checked})}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <Label className="text-sm font-medium">Soubory</Label>
                    <p className="text-xs text-gray-500">Načítání dokumentů</p>
                  </div>
                  <Switch
                    checked={config.enableFiles}
                    onCheckedChange={(checked) => setConfig({...config, enableFiles: checked})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={saveConfiguration} disabled={saving}>
              {saving ? "Ukládání..." : "Uložit konfiguraci"}
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="test" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Otestujte svého agenta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-purple-900 mb-1">Simulace reálné práce</h4>
                    <p className="text-sm text-purple-700">
                      Vyzkoušejte typické dotazy z vašeho byznysu. Agent odpovídá na základě vašich instrukcí a dat.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="test-input">Typický dotaz z vašeho byznysu</Label>
                <Textarea
                  id="test-input"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="Například: 'Jaká je cena našeho základního balíčku?' nebo 'Jak postupovat při reklamaci?'"
                  rows={4}
                />
                <p className="text-xs text-gray-500">
                  💡 Zkuste otázky, které dostáváte od zákazníků nebo kollegů
                </p>
              </div>

              <Button 
                onClick={runAgent} 
                disabled={running || !testInput.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700"
                size="lg"
              >
                {running ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Agent analyzuje dotaz...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Testovat odpověď
                  </>
                )}
              </Button>

              {testOutput && (
                <div className="space-y-4">
                  <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-green-900">Odpověď vašeho agenta</span>
                    </div>
                    <div className="prose prose-sm max-w-none">
                      <pre className="whitespace-pre-wrap text-sm text-green-800 bg-white p-3 rounded border">{testOutput}</pre>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Exportovat
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4 mr-2" />
                        Sdílet
                      </Button>
                    </div>
                    <Button 
                      onClick={() => setActiveTab("deploy")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Vypadá dobře, aktivovat agenta
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deploy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Aktivace agenta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-green-900 mb-1">Váš agent je připraven!</h4>
                    <p className="text-sm text-green-700">
                      Nakonfigurovali jste agenta dle vašich potřeb. Nyní ho můžete nasadit do vašich business procesů.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center py-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{config.name}</h3>
                <p className="text-gray-600 mb-6">
                  Vytvořený pro váš byznys • Trénovaný na vašich datech
                </p>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Co váš agent dokáže:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Brain className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="font-medium text-gray-800">Odpovídá za vás</p>
                      <p className="text-gray-600">24/7 dostupnost</p>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Target className="w-4 h-4 text-purple-600" />
                      </div>
                      <p className="font-medium text-gray-800">Konzistentní kvalita</p>
                      <p className="text-gray-600">Podle vašich pravidel</p>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                      <p className="font-medium text-gray-800">Měřitelné úspory</p>
                      <p className="text-gray-600">{agent.roi}x ROI garantována</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button 
                    onClick={handleActivateAgent}
                    className="w-full bg-green-600 hover:bg-green-700" 
                    size="lg"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Aktivovat agenta
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <FileText className="w-4 h-4 mr-2" />
                    Integrační guide
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConfigureAgentPage; 