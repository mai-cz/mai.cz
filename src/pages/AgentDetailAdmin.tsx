import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pencil } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import AgentDescriptionSection from "@/components/agent/AgentDescriptionSection";
import AgentUseCasesSection from "@/components/agent/AgentUseCasesSection";
import AgentResourcesSection from "@/components/agent/AgentResourcesSection";
import AgentFaqTechSection from "@/components/agent/AgentFaqTechSection";
import { AgentForm } from "@/components/admin/AgentForm";
import { useToast } from "@/hooks/use-toast";
import { Tables } from "@/integrations/supabase/types";

type Agent = Tables<"agents">;

const AgentDetailAdmin = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [agent, setAgent] = useState<Agent | null>(null);
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const [editAgentOpen, setEditAgentOpen] = useState(false);

  // Ukázkový obsah sekcí agenta - v reálné aplikaci by toto bylo načteno z databáze
  const [agentDetails, setAgentDetails] = useState({
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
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
    examples: [
      {
        input: "Vytvoř mi úvodní text pro e-shop s módou",
        output: "Vítejte v našem světě módy, kde styl potkává kvalitu. Objevte nejnovější trendy a nadčasové kousky, které promění váš šatník. Nakupujte chytře, vypadejte skvěle."
      },
      {
        input: "Analyzuj tato prodejní data a najdi trendy",
        output: "Z vašich dat vyplývá sezónní nárůst prodejů v říjnu (+28%) a pokles v únoru (-15%). Doporučuji posílit marketingové aktivity v únoru a připravit skladové zásoby na říjnovou špičku."
      }
    ],
    resources: [
      {
        title: "E-commerce Workflow Template",
        type: "n8n" as const,
        description: "Kompletní automatizace objednávek a zákaznické komunikace",
        downloadUrl: "#"
      },
      {
        title: "Marketing Automation Guide",
        type: "pdf" as const,
        description: "30-stránkový průvodce nastavením marketingových automatizací",
        downloadUrl: "#"
      },
      {
        title: "ROI Calculator Template",
        type: "excel" as const,
        description: "Šablona pro výpočet návratnosti investice do AI agentů",
        downloadUrl: "#"
      }
    ],
    realUseCases: [
      {
        company: "E-shop Móda Plus",
        useCase: "Automatizace produktových popisů",
        roi: "320% za 6 měsíců",
        timeSaved: "25 hodin týdně",
        description: "Automatické generování SEO optimalizovaných popisů produktů zvýšilo konverze o 45%"
      },
      {
        company: "Tech Startup",
        useCase: "Zákaznická podpora 24/7",
        roi: "280% za 4 měsíce", 
        timeSaved: "40 hodin týdně",
        description: "AI agent vyřešil 78% dotazů bez zásahu lidského operátora"
      },
      {
        company: "Marketing Agency",
        useCase: "Tvorba obsahu pro sociální sítě",
        roi: "250% za 3 měsíce",
        timeSaved: "15 hodin týdně",
        description: "Automatizace tvorby postů zvýšila engagement klientů o 60%"
      }
    ]
  });

  // Kontrola admin role
  useEffect(() => {
    if (!rolesLoading && !isAdmin) {
      toast({
        title: "Přístup odepřen",
        description: "Nemáte oprávnění pro přístup k této stránce.",
        variant: "destructive"
      });
      navigate("/administrace");
    }
  }, [isAdmin, rolesLoading, navigate, toast]);

  // Načtení dat agenta
  useEffect(() => {
    const fetchAgent = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        console.log("Fetching agent with ID:", id);
        
        const { data, error } = await supabase
          .from("agents")
          .select("*")
          .eq("id", id)
          .single();
        
        if (error) {
          throw error;
        }
        
        if (data) {
          console.log("Fetched agent data:", data);
          setAgent(data);
        } else {
          console.log("Agent not found");
          toast({
            title: "Agent nenalezen",
            description: "Požadovaný agent nebyl nalezen v databázi.",
            variant: "destructive"
          });
          navigate("/administrace");
        }
      } catch (error) {
        console.error("Error fetching agent:", error);
        toast({
          title: "Chyba při načítání",
          description: "Nepodařilo se načíst data agenta.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    if (isAdmin && !rolesLoading) {
      fetchAgent();
    }
  }, [id, isAdmin, rolesLoading, navigate, toast]);

  // Aktualizace dat agenta
  const handleUpdateAgent = async (updatedData: Partial<Agent>) => {
    if (!agent) return;
    
    try {
      const { error } = await supabase
        .from("agents")
        .update(updatedData)
        .eq("id", agent.id);
      
      if (error) throw error;
      
      setAgent(prev => prev ? { ...prev, ...updatedData } : prev);
      
      toast({
        title: "Úspěch",
        description: "Agent byl úspěšně aktualizován.",
      });
      
      setEditAgentOpen(false);
    } catch (error) {
      console.error("Error updating agent:", error);
      toast({
        title: "Chyba při aktualizaci",
        description: "Nepodařilo se aktualizovat data agenta.",
        variant: "destructive"
      });
    }
  };

  // Scrollování nahoru při načtení stránky
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Zobrazení loading stavu
  if (isLoading || rolesLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-agent-blue/30 border-t-agent-blue rounded-full animate-spin mb-4 mx-auto"></div>
            <p className="text-gray-500">Načítání detailu agenta...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Kontrola existence agenta
  if (!agent) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <Button 
            variant="outline" 
            onClick={() => navigate("/administrace")} 
            className="mb-8 flex items-center gap-2 hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na admin dashboard
          </Button>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center border border-gray-100">
                <span className="text-3xl font-bold text-gray-800">{agent.name.charAt(0)}</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
              {agent.name}
              <Button size="icon" variant="ghost" onClick={() => setEditAgentOpen(true)} className="ml-2">
                <Pencil className="h-5 w-5 text-agent-blue" />
              </Button>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              {agent.description}
            </p>
            <div className="flex justify-center items-center gap-4 mb-8">
              <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
                {agent.category}
              </Badge>
              <div className="text-sm text-gray-500">
                Poslední aktualizace: {new Date(agent.updated_at || agent.created_at).toLocaleDateString('cs-CZ')}
              </div>
            </div>
          </div>

          {/* Editable Sections */}
          <AgentVideoSection videoUrl={agentDetails.videoUrl} agentName={agent.name} />
          <AgentDescriptionSection 
            examples={agentDetails.examples}
            capabilities={agentDetails.capabilities}
          />
          <AgentUseCasesSection useCases={agentDetails.realUseCases} />
          <AgentResourcesSection resources={agentDetails.resources} />
          <AgentFaqTechSection 
            faq={agentDetails.faq}
            technicalSpecs={{
              tokens: agentDetails.tokens,
              maxOutputTokens: agentDetails.maxOutputTokens,
              latency: agentDetails.latency,
              modelVersion: agentDetails.modelVersion,
              responses: agentDetails.responses,
              dataRetention: agentDetails.dataRetention,
              pricingModel: agentDetails.pricingModel,
              creator: agentDetails.creator
            }}
          />
        </div>
      </main>
      <Footer />

      {/* Formulář pro úpravu agenta */}
      <AgentForm 
        open={editAgentOpen}
        onOpenChange={setEditAgentOpen}
        agent={agent}
        onSubmit={handleUpdateAgent}
      />
    </div>
  );
};

export default AgentDetailAdmin; 