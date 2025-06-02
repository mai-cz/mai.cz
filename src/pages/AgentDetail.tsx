import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { agents } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import AgentDescriptionSection from "@/components/agent/AgentDescriptionSection";
import AgentUseCasesSection from "@/components/agent/AgentUseCasesSection";
import AgentResourcesSection from "@/components/agent/AgentResourcesSection";
import AgentFaqTechSection from "@/components/agent/AgentFaqTechSection";
import { supabase } from "@/integrations/supabase/client";

const AgentDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<any>(null);
  const { userRole, isAdmin, isLoading: rolesLoading } = useUserRoles();
  const isGuest = userRole === null;

  // Sample additional agent details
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
        id: "resource-1",
        title: "E-commerce Workflow Template",
        type: "n8n",
        description: "Kompletní automatizace objednávek a zákaznické komunikace",
        downloadUrl: "#"
      },
      {
        id: "resource-2",
        title: "Marketing Automation Guide",
        type: "pdf",
        description: "30-stránkový průvodce nastavením marketingových automatizací",
        downloadUrl: "#"
      },
      {
        id: "resource-3",
        title: "ROI Calculator Template",
        type: "excel",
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

  useEffect(() => {
    if (!slug) return;
    const fetchAgent = async () => {
      // 1. Načti agenta podle slugu
      const { data: agentData, error } = await supabase
        .from("agents")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error || !agentData) {
        navigate("/agenti");
        return;
      }
      // 2. Inkrementuj views stejně jako u novinek
      let updatedViews = agentData.views;
      try {
        const { data: updated, error: updateError } = await supabase
          .from("agents")
          .update({ views: (agentData.views || 0) + 1 })
          .eq("id", agentData.id)
          .select()
          .single();
        if (!updateError && updated) {
          updatedViews = updated.views;
        }
      } catch (e) { /* ignore */ }
      setAgent({ ...agentData, views: updatedViews });
    };
    fetchAgent();
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  if (!agent) return null;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <Button 
            variant="outline" 
            onClick={() => navigate("/agenti")} 
            className="mb-8 flex items-center gap-2 hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na přehled agentů
          </Button>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center border border-gray-100">
                <span className="text-3xl font-bold text-gray-800">{agent.name.charAt(0)}</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{agent.name}</h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              Automatizace a optimalizace vašeho byznysu pomocí AI. Ušetřete čas, snižte náklady a zvyšte efektivitu.
            </p>
            <div className="flex justify-center items-center gap-4 mb-8">
              <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
                {agent.category}
              </Badge>
              <div className="text-sm text-gray-500">
                Poslední aktualizace: {agentDetails.lastUpdate}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 py-3 text-lg font-semibold">
                Vyzkoušet zdarma
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg font-semibold" onClick={() => navigate('/kontakt')}>
                Nezávazná konzultace
              </Button>
            </div>
          </div>

          {/* Od sekce popisu agenta až dolů - blur pro nepřihlášené */}
          <div className="relative">
            {isGuest && !rolesLoading && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center">
                <div className="backdrop-blur-md bg-white/70 w-full h-full absolute inset-0"></div>
                <div className="relative z-10 w-full flex flex-col items-center pt-12 pb-4">
                  <span className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">Pro zobrazení detailu agenta se přihlaste</span>
                  <span className="text-lg text-gray-700 mb-2 text-center max-w-xl">Zaregistrujte se nebo se přihlaste a získejte plný přístup k funkcím a detailům AI agentů.</span>
                </div>
              </div>
            )}
            <div className={isGuest && !rolesLoading ? "blur-sm select-none pointer-events-none" : ""} aria-hidden={isGuest && !rolesLoading}>
              {/* Video Section */}
              <AgentVideoSection videoUrl={agentDetails.videoUrl} agentName={agent.name} />

              {/* Description Section */}
              <AgentDescriptionSection 
                examples={agentDetails.examples}
                capabilities={agentDetails.capabilities}
              />

              {/* Use Cases Section */}
              <AgentUseCasesSection useCases={agentDetails.realUseCases} />

              {/* Resources Section */}
              <AgentResourcesSection resources={agentDetails.resources.map(r => ({ ...r, type: r.type as 'n8n' | 'pdf' | 'excel' | 'template' }))} />

              {/* FAQ & Technical Section */}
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

              {/* CTA Section */}
              <Card className="mt-16 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-100">
                <CardContent className="py-12 px-8 text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Připraveni začít s agentem {agent.name}?
                  </h2>
                  <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Začněte ještě dnes a objevte, jak AI může transformovat váš byznys. 
                    Žádné dlouhé smlouvy, žádné skryté poplatky.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="px-8 py-3 text-lg font-semibold">
                      Začít zdarma
                    </Button>
                    <Button variant="outline" size="lg" className="px-8 py-3 text-lg font-semibold" onClick={() => navigate('/kontakt')}>
                      Domluvit konzultaci
                    </Button>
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
