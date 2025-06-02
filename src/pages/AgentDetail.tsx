import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, Suspense, lazy } from "react";
import { agents } from "@/data/agents";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import { Helmet } from "react-helmet";
import { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";

// Lazy load těžké sekce (pokud jsou)
const AgentDescriptionSection = lazy(() => import("@/components/agent/AgentDescriptionSection"));
const AgentResourcesSection = lazy(() => import("@/components/agent/AgentResourcesSection"));

/**
 * Detail AI agenta
 * - Semantic HTML, SEO, přístupnost
 * - Overlay pro nepřihlášené
 */
const AgentDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Tables<"agents"> | null>(null);
  const { userRole, isAdmin, isLoading: rolesLoading } = useUserRoles();
  const isGuest = userRole === null;
  const [loading, setLoading] = useState(true);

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
      setLoading(true);
      const { data: agentData, error } = await supabase
        .from("agents")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error || !agentData) {
        navigate("/agenti");
        return;
      }
      setAgent(agentData);
      setLoading(false);
      // Inkrementace views
      await supabase.rpc("increment_agent_views", { agent_slug: slug });
    };
    fetchAgent();
  }, [slug, navigate]);

  if (loading || !agent) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-lg text-slate-500">Načítání agenta…</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {/* SEO & meta tagy */}
      <Helmet>
        <title>{agent.name} | AI Agent | MAI.cz</title>
        <meta name="description" content={agent.description} />
        <meta property="og:title" content={`${agent.name} | AI Agent | MAI.cz`} />
        <meta property="og:description" content={agent.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://mai.cz/agenti/${agent.slug}`} />
        <meta property="og:image" content={agent.image_url || "/og-image.png"} />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow" id="main-content">
          <article className="container py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" aria-labelledby="agent-title">
            <header className="mb-8">
              <Button 
                variant="outline" 
                onClick={() => navigate("/agenti")} 
                className="mb-8 flex items-center gap-2"
                aria-label="Zpět na přehled agentů"
              >
                ← Zpět na agenty
              </Button>
              <h1 id="agent-title" className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {agent.name}
              </h1>
              <p className="text-lg text-slate-600 mb-4">
                {agent.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="inline-block bg-slate-100 text-slate-700 rounded px-3 py-1 text-sm font-medium">
                  Kategorie: {agent.category}
                </span>
                <span className="inline-block bg-slate-100 text-slate-700 rounded px-3 py-1 text-sm font-medium">
                  ROI: {agent.roi}
                </span>
              </div>
            </header>
            {/* Popis agenta a zdroje */}
            <Suspense fallback={<div>Načítání detailu…</div>}>
              <section className="mb-8">
                <AgentDescriptionSection examples={agentDetails.examples} capabilities={agentDetails.capabilities} />
              </section>
              <section className="mb-8">
                <AgentResourcesSection resources={agentDetails.resources.map(r => ({ ...r, type: r.type as 'n8n' | 'pdf' | 'excel' | 'template' }))} />
              </section>
            </Suspense>
            {/* Overlay pro nepřihlášené */}
            <div className="relative">
              {isGuest && !rolesLoading && (
                <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center">
                  <div className="backdrop-blur-md bg-white/70 w-full h-full absolute inset-0"></div>
                  <div className="relative z-10 w-full flex flex-col items-center pt-12 pb-4">
                    <span className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">Pro zobrazení detailu agenta se přihlaste</span>
                    <span className="text-lg text-gray-700 mb-2 text-center max-w-xl">Zaregistrujte se nebo se přihlaste a získejte plný přístup k detailům a zdrojům AI agentů.</span>
                  </div>
                </div>
              )}
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AgentDetail;
