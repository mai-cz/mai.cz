import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { agents } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Star, Clock, Zap, Users, MessageSquare, Shield, Activity, Info, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AgentInfoCards from "@/components/AgentInfoCards";
import { useToast } from "@/hooks/use-toast";

const AgentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [agent, setAgent] = useState(agents.find((a) => a.id === id));

  // Sample additional agent details
  const [agentDetails, setAgentDetails] = useState({
    context: "Až 10,000 tokenů kontextu",
    responses: "Responzivní textové odpovědi s podporou kódu",
    speed: "Rychlá",
    latency: "Nízká (< 200ms)",
    tokens: 10000,
    maxOutputTokens: 4000,
    modelVersion: "5.2",
    lastUpdate: "10. května 2025",
    pricingModel: "Kredit za použití",
    creator: "AI Lab",
    privacyLevel: "Vysoká",
    dataRetention: "30 dní",
    capabilities: [
      "Text a kód", 
      "Multimodální vstupy", 
      "Analýza dat", 
      "Asistence při programování", 
      "Konverzační paměť"
    ],
    useCase: [
      "Programování", 
      "Analýza dat", 
      "Psaní obsahu", 
      "Vzdělávání"
    ],
    languages: ["Čeština", "Angličtina", "Němčina", "Slovenština"],
    faq: [
      {
        question: "Jak agent zpracovává mé osobní údaje?",
        answer: "Agent nezachovává žádné osobní údaje po uzavření konverzace. Veškerá data jsou šifrována a zpracovávána v souladu s GDPR."
      },
      {
        question: "Mohu agenta používat pro komerční účely?",
        answer: "Ano, agent je dostupný i pro komerční využití. Pro větší firmy nabízíme speciální balíčky s rozšířenými funkcemi."
      },
      {
        question: "Jaké jazyky agent podporuje?",
        answer: "Agent primárně podporuje češtinu a angličtinu, ale dokáže pracovat i s několika dalšími evropskými jazyky."
      }
    ],
    // New fields for InfoCards
    purpose: "",
    audience: "",
    workflow: ""
  });

  useEffect(() => {
    // Pokud nenajdeme agenta, přesměrujeme na hlavní stránku
    if (!agent) {
      navigate("/");
      return;
    }
    
    // Rolování na začátek stránky při načtení
    window.scrollTo(0, 0);
    
    // Set purpose, audience and workflow based on agent category
    const details = { ...agentDetails };
    
    if (agent.category === "E-commerce") {
      details.purpose = "Automatizace a optimalizace různých aspektů vašeho e-shopu pro zvýšení prodejů a efektivity.";
      details.audience = "Majitelé e-shopů a obchodů, kteří chtějí zvýšit prodeje a zefektivnit fungování svého online podnikání.";
      details.workflow = "Analýza dat e-shopu, vytváření doporučení a automatizace rutinních procesů ve vašem obchodě.";
    } else if (agent.category === "Marketing") {
      details.purpose = "Vytváření a optimalizace marketingových kampaní, obsahu a strategií pro maximalizaci dosahu.";
      details.audience = "Marketéři, obsahoví tvůrci a majitelé firem, kteří chtějí zlepšit svou online přítomnost a marketingové výsledky.";
      details.workflow = "Analýza marketingových dat, tvorba obsahových strategií a optimalizace reklamních kampaní.";
    } else if (agent.category === "Podpora") {
      details.purpose = "Automatizace zákaznické podpory a pomoc s řešením nejčastějších dotazů a problémů zákazníků.";
      details.audience = "Týmy zákaznické podpory a majitelé podniků, kteří chtějí zlepšit zákaznickou zkušenost.";
      details.workflow = "Zpracování dotazů, kategorizace požadavků a poskytování řešení nejčastějších problémů zákazníkům.";
    } else if (agent.category === "Finance") {
      details.purpose = "Analýza finančních dat a poskytování přehledů a doporučení pro finanční rozhodování.";
      details.audience = "Finanční manažeři, účetní a majitelé firem, kteří chtějí optimalizovat finanční výsledky.";
      details.workflow = "Zpracování finančních dat, vytváření reportů a predikcí, doporučení pro optimalizaci financí.";
    } else if (agent.category === "Analytika") {
      details.purpose = "Zpracování a analýza velkého množství dat pro získání hodnotných obchodních informací.";
      details.audience = "Datoví analytici, marketéři a rozhodovatelé, kteří potřebují data-driven přístup.";
      details.workflow = "Sběr, čištění a analýza dat, vizualizace výsledků a tvorba akčních doporučení.";
    } else if (agent.category === "Logistika") {
      details.purpose = "Optimalizace logistických procesů, správy zásob a dodavatelského řetězce.";
      details.audience = "Logističtí manažeři a majitelé e-shopů, kteří chtějí zefektivnit provozní procesy.";
      details.workflow = "Analýza skladových dat, optimalizace skladovacích procesů a predikce poptávky.";
    } else {
      details.purpose = "Automatizace a optimalizace různých aspektů vašeho podnikání.";
      details.audience = "Podnikatelé a firmy hledající zvýšení efektivity pomocí AI technologií.";
      details.workflow = "Analýza dat, vytváření doporučení a automatizace rutinních procesů.";
    }
    
    setAgentDetails(details);
    
    // Show notification when agent page loads
    toast({
      title: `${agent.name} je připraven`,
      description: "Podívejte se na detailní informace o tomto AI agentovi.",
    });
    
  }, [agent, navigate, toast]);

  // Listen for auth changes
  useEffect(() => {
    // ... keep existing code
  }, []);

  const getBorderColorClass = (color: string) => {
    switch (color) {
      case "purple":
        return "border-agent-purple/20";
      case "blue":
        return "border-agent-blue/20";
      case "red":
        return "border-agent-red/20";
      case "orange":
        return "border-agent-orange/20";
      default:
        return "border-gray-200";
    }
  };

  const getBackgroundGradient = (color: string) => {
    switch (color) {
      case "purple":
        return "from-agent-purple/10 to-agent-purple/5";
      case "blue":
        return "from-agent-blue/10 to-agent-blue/5";
      case "red":
        return "from-agent-red/10 to-agent-red/5";
      case "orange":
        return "from-agent-orange/10 to-agent-orange/5";
      default:
        return "from-gray-100 to-gray-50";
    }
  };

  const getButtonColorClass = (color: string) => {
    switch (color) {
      case "purple":
        return "bg-gradient-to-r from-agent-purple to-agent-purple/90 hover:opacity-90";
      case "blue":
        return "bg-gradient-to-r from-agent-blue to-agent-blue/90 hover:opacity-90";
      case "red":
        return "bg-gradient-to-r from-agent-red to-agent-red/90 hover:opacity-90";
      case "orange":
        return "bg-gradient-to-r from-agent-orange to-agent-orange/90 hover:opacity-90";
      default:
        return "bg-gradient-to-r from-gray-800 to-gray-700 hover:opacity-90";
    }
  };

  const getIconColorClass = (color: string) => {
    switch (color) {
      case "purple":
        return "text-agent-purple";
      case "blue":
        return "text-agent-blue";
      case "red":
        return "text-agent-red";
      case "orange":
        return "text-agent-orange";
      default:
        return "text-gray-600";
    }
  };

  if (!agent) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")} 
            className="mb-4 sm:mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na hlavní stránku
          </Button>

          {/* Hero section */}
          <div className={`bg-gradient-to-b ${getBackgroundGradient(agent.color)} p-6 sm:p-8 rounded-xl ${getBorderColorClass(agent.color)} border shadow-sm mb-8`}>
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-${agent.color === "purple" ? "agent-purple" : agent.color === "blue" ? "agent-blue" : agent.color === "red" ? "agent-red" : "agent-orange"}/20 to-${agent.color === "purple" ? "agent-purple" : agent.color === "blue" ? "agent-blue" : agent.color === "red" ? "agent-red" : "agent-orange"}/5 flex items-center justify-center shadow-sm overflow-hidden`}>
                <span className="text-4xl sm:text-5xl font-bold">{agent.name.charAt(0)}</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start flex-col lg:flex-row gap-4">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-bold">{agent.name}</h1>
                    <div className="flex items-center flex-wrap gap-3 mt-2">
                      <Badge variant="outline" className={`font-medium ${getBorderColorClass(agent.color)}`}>
                        {agent.category}
                      </Badge>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="ml-1 font-medium">{agent.rating}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-gray-500 mr-1" />
                        <span className="text-sm text-gray-500 font-medium">
                          {agent.usageCount.toLocaleString()} použití
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <span className="text-sm text-gray-500 font-medium">
                          Aktualizováno: {agentDetails.lastUpdate}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <Button className={`${getButtonColorClass(agent.color)} font-medium sm:text-base py-2.5`}>
                      Vyzkoušet zdarma
                    </Button>
                    <Button variant="outline" className="font-medium sm:text-base py-2.5">
                      Sdílet
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Info Cards - New Component */}
            <AgentInfoCards 
              purpose={agentDetails.purpose}
              audience={agentDetails.audience}
              workflow={agentDetails.workflow}
              colorClass={getBorderColorClass(agent.color)}
              backgroundGradient={getButtonColorClass(agent.color)}
              iconColorClass={getIconColorClass(agent.color)}
            />

            <div className="mt-6 sm:mt-8">
              <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">O agentovi</h2>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                {agent.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6 sm:mt-8">
                <div className={`p-4 sm:p-5 rounded-xl border ${getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)} bg-opacity-10`}>
                      <Zap className={`h-4 w-4 ${agent.color === "purple" ? "text-agent-purple" : agent.color === "blue" ? "text-agent-blue" : agent.color === "red" ? "text-agent-red" : "text-agent-orange"}`} />
                    </div>
                    <h3 className="font-medium text-sm">Rychlost</h3>
                  </div>
                  <p className="font-semibold">{agentDetails.speed}</p>
                </div>
                
                <div className={`p-4 sm:p-5 rounded-xl border ${getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)} bg-opacity-10`}>
                      <MessageSquare className={`h-4 w-4 ${agent.color === "purple" ? "text-agent-purple" : agent.color === "blue" ? "text-agent-blue" : agent.color === "red" ? "text-agent-red" : "text-agent-orange"}`} />
                    </div>
                    <h3 className="font-medium text-sm">Kontext</h3>
                  </div>
                  <p className="font-semibold">{agentDetails.context}</p>
                </div>
                
                <div className={`p-4 sm:p-5 rounded-xl border ${getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)} bg-opacity-10`}>
                      <Shield className={`h-4 w-4 ${agent.color === "purple" ? "text-agent-purple" : agent.color === "blue" ? "text-agent-blue" : agent.color === "red" ? "text-agent-red" : "text-agent-orange"}`} />
                    </div>
                    <h3 className="font-medium text-sm">Soukromí</h3>
                  </div>
                  <p className="font-semibold">{agentDetails.privacyLevel}</p>
                </div>
                
                <div className={`p-4 sm:p-5 rounded-xl border ${getBorderColorClass(agent.color)} bg-white/50 backdrop-blur-sm`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)} bg-opacity-10`}>
                      <Activity className={`h-4 w-4 ${agent.color === "purple" ? "text-agent-purple" : agent.color === "blue" ? "text-agent-blue" : agent.color === "red" ? "text-agent-red" : "text-agent-orange"}`} />
                    </div>
                    <h3 className="font-medium text-sm">Model</h3>
                  </div>
                  <p className="font-semibold">Verze {agentDetails.modelVersion}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-8">
            <Tabs defaultValue="capabilities" className="w-full">
              <TabsList className="grid grid-cols-4 mb-8">
                <TabsTrigger value="capabilities" className="text-sm sm:text-base">Schopnosti</TabsTrigger>
                <TabsTrigger value="technical" className="text-sm sm:text-base">Technické parametry</TabsTrigger>
                <TabsTrigger value="usage" className="text-sm sm:text-base">Použití</TabsTrigger>
                <TabsTrigger value="faq" className="text-sm sm:text-base">FAQ</TabsTrigger>
              </TabsList>
              
              <TabsContent value="capabilities" className="mt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)}`}>
                          <Database className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold">Schopnosti</h3>
                      </div>
                      <ul className="space-y-2">
                        {agentDetails.capabilities.map((capability, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getButtonColorClass(agent.color)}`}></div>
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)}`}>
                          <Users className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold">Případy použití</h3>
                      </div>
                      <ul className="space-y-2">
                        {agentDetails.useCase.map((useCase, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getButtonColorClass(agent.color)}`}></div>
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)}`}>
                          <MessageSquare className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold">Podporované jazyky</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {agentDetails.languages.map((language, index) => (
                          <Badge key={index} variant="secondary">{language}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="technical" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Technické specifikace</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Maximální kontext</span>
                        <span className="font-medium">{agentDetails.tokens.toLocaleString()} tokenů</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Max. výstupní tokeny</span>
                        <span className="font-medium">{agentDetails.maxOutputTokens.toLocaleString()} tokenů</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Latence</span>
                        <span className="font-medium">{agentDetails.latency}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Verze modelu</span>
                        <span className="font-medium">{agentDetails.modelVersion}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Typ odpovědí</span>
                        <span className="font-medium">{agentDetails.responses}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Uchování dat</span>
                        <span className="font-medium">{agentDetails.dataRetention}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Cenový model</span>
                        <span className="font-medium">{agentDetails.pricingModel}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Tvůrce</span>
                        <span className="font-medium">{agentDetails.creator}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="usage" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getButtonColorClass(agent.color)}`}>
                        <Info className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold">Jak používat tohoto agenta</h3>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row gap-4 items-start">
                        <div className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center font-semibold text-gray-600 flex-shrink-0">1</div>
                        <div>
                          <h4 className="font-medium text-lg mb-1">Zadejte svůj dotaz nebo úkol</h4>
                          <p className="text-gray-600">Popište svůj požadavek co nejpřesněji. Čím je váš vstup detailnější, tím přesnější bude odpověď.</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col md:flex-row gap-4 items-start">
                        <div className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center font-semibold text-gray-600 flex-shrink-0">2</div>
                        <div>
                          <h4 className="font-medium text-lg mb-1">Upřesněte zadání</h4>
                          <p className="text-gray-600">Nebojte se položit doplňující otázky nebo upravit původní požadavek. Agent dokáže pracovat iterativně.</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col md:flex-row gap-4 items-start">
                        <div className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center font-semibold text-gray-600 flex-shrink-0">3</div>
                        <div>
                          <h4 className="font-medium text-lg mb-1">Využijte rozšířené možnosti</h4>
                          <p className="text-gray-600">Můžete nahrávat soubory, sdílet odkazy nebo využít další funkce pro lepší výsledky.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="faq">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Často kladené otázky</h3>
                    <Accordion type="single" collapsible className="w-full">
                      {agentDetails.faq.map((item, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                          <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                          <AccordionContent>{item.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* CTA Section */}
          <div className={`mt-12 p-8 rounded-xl bg-gradient-to-br ${getBackgroundGradient(agent.color)} border ${getBorderColorClass(agent.color)}`}>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Připraveni začít s agentem {agent.name}?</h2>
              <p className="mb-6 text-gray-600 text-lg">Vyzkoušejte agenta hned teď a objevte, jak vám může pomoci s vašimi úkoly.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className={`${getButtonColorClass(agent.color)} font-medium py-5 sm:py-6 px-8 sm:px-10 text-base sm:text-lg`}>
                  Vyzkoušet agenta
                </Button>
                <Button variant="outline" className="font-medium py-5 sm:py-6 px-8 sm:px-10 text-base sm:text-lg">
                  Zobrazit další agenty
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetail;
