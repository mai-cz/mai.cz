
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

const AgentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState(agents.find((a) => a.id === id));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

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

  const colorSchemeHelpers = {
    getBorderColorClass: colorSchemes.getBorderColorClass,
    getButtonColorClass: colorSchemes.getButtonColorClass,
    getBackgroundGradient: colorSchemes.getBackgroundGradient,
    getIconColorClass: colorSchemes.getIconColorClass
  };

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
          <div className={`bg-gradient-to-b ${colorSchemes.getBackgroundGradient(agent.color)} p-6 sm:p-8 rounded-xl ${colorSchemes.getBorderColorClass(agent.color)} border shadow-sm mb-8`}>
            <AgentHeroSection 
              agent={agent} 
              colorScheme={colorSchemeHelpers} 
              lastUpdate={agentDetails.lastUpdate} 
            />

            {/* Agent Diagram */}
            <div className="mt-8">
              <h2 className="text-lg sm:text-xl font-semibold mb-4">Jak to funguje</h2>
              <AgentDiagram 
                examples={agentDetails.examples} 
                color={agent.color}
                getButtonColorClass={colorSchemes.getButtonColorClass}
                getBorderColorClass={colorSchemes.getBorderColorClass}
              />
            </div>

            {/* Agent Info Cards */}
            <AgentInfoCards 
              purpose={agentDetails.purpose}
              audience={agentDetails.audience}
              workflow={agentDetails.workflow}
              colorClass={colorSchemes.getBorderColorClass(agent.color)}
              backgroundGradient={colorSchemes.getButtonColorClass(agent.color)}
              iconColorClass={colorSchemes.getIconColorClass(agent.color)}
            />
            
            <div className="mt-6">
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {agent.description}
              </p>
              
              <AgentSpecsSection 
                agent={agent} 
                agentDetails={agentDetails} 
                colorScheme={colorSchemeHelpers}
              />
            </div>
          </div>

          {/* Agent examples - fixed section */}
          <div className="mt-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">Ukázky použití</h2>
            <AgentExamples 
              color={agent.color}
              examples={agentDetails.examples}
              agentName={agent.name}
              getBorderColorClass={colorSchemes.getBorderColorClass}
              getButtonColorClass={colorSchemes.getButtonColorClass}
              getBackgroundGradient={colorSchemes.getBackgroundGradient}
            />
          </div>

          {/* Tabs Section - simplified */}
          <div className="mt-8">
            <Tabs defaultValue="capabilities" className="w-full">
              <TabsList className="grid grid-cols-3 mb-8">
                <TabsTrigger value="capabilities" className="text-sm sm:text-base">Schopnosti</TabsTrigger>
                <TabsTrigger value="technical" className="text-sm sm:text-base">Technické parametry</TabsTrigger>
                <TabsTrigger value="faq" className="text-sm sm:text-base">FAQ</TabsTrigger>
              </TabsList>
              
              <TabsContent value="capabilities" className="mt-2">
                <AgentCapabilitiesSection 
                  capabilities={agentDetails.capabilities}
                  useCases={agentDetails.useCase}
                  languages={agentDetails.languages}
                  colorButtonClass={colorSchemes.getButtonColorClass(agent.color)}
                />
              </TabsContent>
              
              <TabsContent value="technical" className="space-y-4">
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
              
              <TabsContent value="faq">
                <AgentFaqSection faq={agentDetails.faq} />
              </TabsContent>
            </Tabs>
          </div>

          {/* CTA Section */}
          <AgentCtaSection agent={agent} colorScheme={colorSchemeHelpers} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetail;
