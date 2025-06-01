import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { agents } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AgentDiagram from "@/components/AgentDiagram";
import AgentInfoCards from "@/components/AgentInfoCards";
import AgentExamples from "@/components/AgentExamples";
import { supabase } from "@/integrations/supabase/client";
import LoginPrompt from "@/components/agent/LoginPrompt";
import AgentHeroSection from "@/components/agent/AgentHeroSection";
import AgentSpecsSection from "@/components/agent/AgentSpecsSection";
import AgentCapabilitiesSection from "@/components/agent/AgentCapabilitiesSection";
import AgentTechnicalSpecs from "@/components/agent/AgentTechnicalSpecs";
import AgentFaqSection from "@/components/agent/AgentFaqSection";
import AgentCtaSection from "@/components/agent/AgentCtaSection";
import * as colorSchemes from "@/utils/colorSchemes";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";

const AgentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState(agents.find((a) => a.id === id));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();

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
    // Example input/output pairs for the diagram
    examples: [
      {
        input: "Vytvoř mi úvodní text pro e-shop s módou",
        output: "Vítejte v našem světě módy, kde styl potkává kvalitu. Objevte nejnovější trendy a nadčasové kousky, které promění váš šatník. Nakupujte chytře, vypadejte skvěle."
      },
      {
        input: "Analyzuj tato prodejní data a najdi trendy",
        output: "Z vašich dat vyplývá sezónní nárůst prodejů v říjnu (+28%) a pokles v únoru (-15%). Doporučuji posílit marketingové aktivity v únoru a připravit skladové zásoby na říjnovou špičku."
      },
      {
        input: "Jak mohu optimalizovat konverzní poměr mého e-shopu?",
        output: "Pro zvýšení konverzí doporučuji: 1) Zjednodušit proces nákupu, 2) Přidat recenze zákazníků, 3) Optimalizovat rychlost načítání stránek, 4) Implementovat A/B testování pro klíčové stránky."
      }
    ],
    // New fields for InfoCards
    purpose: "",
    audience: "",
    workflow: ""
  });

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error("Error checking auth status:", error);
        setIsAuthenticated(false);
        return;
      }
      setIsAuthenticated(!!data.session);
    };

    checkAuth();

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
  }, [agent, navigate]);

  // Listen for auth changes
  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setIsAuthenticated(!!session);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  if (!agent) return null;

  // If not authenticated, show login prompt instead of agent details
  if (isAuthenticated === false) {
    return <LoginPrompt />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-blue-50/10 to-purple-50/20">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/agenti")} 
            className="mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na přehled agentů
          </Button>

          {/* HERO sekce */}
          <Card className="mb-10 p-0 overflow-hidden border border-agent-blue/10 shadow-sm bg-white/90">
            <CardContent className="py-10 px-6 sm:px-12 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent">{agent.name}</h1>
              <p className="text-lg text-gray-700 mb-4 max-w-2xl mx-auto">{agentDetails.purpose}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
                <Button variant="gradient" className="text-lg font-bold px-8 py-4 rounded-xl">Vyzkoušet zdarma</Button>
                <Button variant="outline" className="border-agent-blue text-agent-blue hover:bg-agent-blue/10 px-8 py-4 text-lg font-bold rounded-xl" onClick={() => navigate('/kontakt')}>Nezávazná konzultace</Button>
              </div>
              <div className="text-sm text-gray-500">Poslední aktualizace: {agentDetails.lastUpdate}</div>
            </CardContent>
          </Card>

          {/* Conditionally rendered content - show blur overlay only for non-admin users */}
          <div className="relative">
            {!isAdmin && !rolesLoading && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center">
                <div className="backdrop-blur-md bg-white/70 w-full h-full absolute inset-0"></div>
                <div className="relative z-10 w-full flex flex-col items-center pt-12 pb-4">
                  <span className="text-3xl md:text-4xl font-bold text-agent-blue mb-2">Agenti jsou v přípravě</span>
                  <span className="text-lg text-gray-700 mb-2 text-center max-w-xl">Pracujeme na zpřístupnění této funkce. Pokud chcete být mezi prvními, <a href='/kontakt' className='text-agent-purple underline font-semibold'>kontaktujte nás</a> nebo si domluvte nezávaznou konzultaci.</span>
                </div>
              </div>
            )}
            <div className={!isAdmin && !rolesLoading ? "blur-sm select-none pointer-events-none" : ""} aria-hidden={!isAdmin && !rolesLoading}>
              {/* Jak to funguje a další sekce */}
              <Card className="mb-10 border border-agent-blue/10 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12">
                  <h2 className="text-2xl font-bold text-agent-blue mb-4 text-center">Jak to funguje?</h2>
                  <div className="max-w-3xl mx-auto">
                    <AgentDiagram 
                      examples={agentDetails.examples} 
                      color={agent.color}
                      getButtonColorClass={colorSchemes.getButtonColorClass}
                      getBorderColorClass={colorSchemes.getBorderColorClass}
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="mb-10 border border-agent-purple/10 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12">
                  <h2 className="text-2xl font-bold text-agent-purple mb-4 text-center">Nejčastější využití v byznysu</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {agentDetails.useCase.map((uc, i) => (
                      <Card key={i} className="group border border-agent-blue/10 bg-white/95 shadow-sm flex flex-col items-center p-6 hover:bg-agent-blue/10 transition">
                        <Badge className="mb-3 bg-agent-blue/10 text-agent-blue">Use-case</Badge>
                        <span className="font-bold text-lg mb-1 text-center">{uc}</span>
                        <span className="text-gray-500 text-sm text-center">{agentDetails.purpose}</span>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="mb-10 border border-agent-orange/10 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12">
                  <h2 className="text-2xl font-bold text-agent-orange mb-4 text-center">Automatizace & šablony</h2>
                  <div className="bg-orange-50/60 border border-orange-100 rounded-2xl p-8 text-center max-w-3xl mx-auto">
                    <p className="text-gray-700 mb-4">Zrychlete nasazení díky připraveným šablonám a workflow. Vyberte si z nejčastějších automatizací nebo si vytvořte vlastní na míru.</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <Badge className="bg-orange-100/60 border border-orange-200 text-orange-900 font-medium">Automatizace objednávek</Badge>
                      <Badge className="bg-orange-100/60 border border-orange-200 text-orange-900 font-medium">Reporting & analýzy</Badge>
                      <Badge className="bg-orange-100/60 border border-orange-200 text-orange-900 font-medium">Zákaznická podpora</Badge>
                      <Badge className="bg-orange-100/60 border border-orange-200 text-orange-900 font-medium">Marketingové kampaně</Badge>
                      <Badge className="bg-orange-100/60 border border-orange-200 text-orange-900 font-medium">Vlastní workflow</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="mb-10 border border-green-100 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12">
                  <h2 className="text-2xl font-bold text-green-600 mb-4 text-center">Přínosy & návratnost (ROI)</h2>
                  <div className="flex flex-wrap gap-6 justify-center mb-4">
                    <Card className="flex flex-col items-center border-0 bg-green-50/80 shadow-none p-6 w-56">
                      <span className="text-3xl mb-2">⏱️</span>
                      <span className="font-bold text-lg">Úspora času</span>
                      <span className="text-gray-600 text-sm text-center">Průměrná úspora 20+ hodin měsíčně</span>
                    </Card>
                    <Card className="flex flex-col items-center border-0 bg-green-50/80 shadow-none p-6 w-56">
                      <span className="text-3xl mb-2">💸</span>
                      <span className="font-bold text-lg">Snížení nákladů</span>
                      <span className="text-gray-600 text-sm text-center">Méně chyb, méně rutinní práce</span>
                    </Card>
                    <Card className="flex flex-col items-center border-0 bg-green-50/80 shadow-none p-6 w-56">
                      <span className="text-3xl mb-2">🚀</span>
                      <span className="font-bold text-lg">Rychlé nasazení</span>
                      <span className="text-gray-600 text-sm text-center">Hotovo za pár dní, ne měsíců</span>
                    </Card>
                  </div>
                  <div className="mt-4 text-sm text-gray-700 text-center">Chcete vidět konkrétní příklady? <a href="/community#knowhow" className="text-agent-blue underline font-medium">Podívejte se na zkušenosti firem v komunitě</a></div>
                </CardContent>
              </Card>
              <Card className="mb-10 border border-agent-blue/10 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12">
                  <h2 className="text-2xl font-bold text-agent-blue mb-4 text-center">Časté dotazy & technické detaily</h2>
                  <div className="max-w-3xl mx-auto">
                    <Tabs defaultValue="faq" className="w-full">
                      <TabsList className="grid grid-cols-2 mb-8">
                        <TabsTrigger value="faq" className="text-sm sm:text-base">FAQ</TabsTrigger>
                        <TabsTrigger value="technical" className="text-sm sm:text-base">Technické parametry</TabsTrigger>
                      </TabsList>
                      <TabsContent value="faq">
                        <AgentFaqSection faq={agentDetails.faq} />
                      </TabsContent>
                      <TabsContent value="technical">
                        <AgentTechnicalSpecs
                          tokens={agentDetails.tokens}
                          maxOutputTokens={agentDetails.maxOutputTokens}
                          latency={agentDetails.latency}
                          modelVersion={agentDetails.modelVersion}
                          responses={agentDetails.responses}
                          dataRetention={agentDetails.dataRetention}
                          pricingModel={agentDetails.pricingModel}
                          creator={agentDetails.creator}
                        />
                      </TabsContent>
                    </Tabs>
                  </div>
                </CardContent>
              </Card>
              <Card className="mb-8 border border-agent-blue/10 shadow-sm bg-white/90">
                <CardContent className="py-8 px-6 sm:px-12 text-center">
                  <h2 className="text-2xl font-bold mb-4">Chci nasadit agenta do svého byznysu</h2>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button variant="gradient" className="text-lg font-bold px-8 py-4 rounded-xl">Vyzkoušet zdarma</Button>
                    <Button variant="outline" className="border-agent-blue text-agent-blue hover:bg-agent-blue/10 px-8 py-4 text-lg font-bold rounded-xl" onClick={() => navigate('/kontakt')}>Nezávazná konzultace</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetail;
