
import { useEffect, Suspense, lazy } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

// Lazy load těžké sekce (pokud jsou)
const AgentGrid = lazy(() => import("@/components/AgentGrid"));
const ContentSection = lazy(() => import("@/components/ContentSection"));
const AcademySection = lazy(() => import("@/components/AcademySection"));

const Index = () => {
  useEffect(() => {
    const saveLandingPageView = async () => {
      const sessionKey = 'web_session_id';
      let sessionId = localStorage.getItem(sessionKey);
      if (!sessionId) {
        sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
        localStorage.setItem(sessionKey, sessionId);
      }
      const userAgent = navigator.userAgent;
      const { error } = await supabase.from('landing_page_views').insert({
        session_id: sessionId,
        user_agent: userAgent
      });
      if (error) {
        console.error('Chyba při zápisu návštěvy landing page:', error);
      }
    };
    saveLandingPageView();
  }, []);

  return (
    <>
      {/* SEO & meta tagy */}
      <Helmet>
        <title>MAI.cz – #1 AI Platforma v České Republice</title>
        <meta name="description" content="Objevte specializované AI agenty pro e-commerce, marketing a automatizaci podnikání. Ušetřete čas, zvyšte efektivitu a získejte náskok s MAI.cz." />
        <meta property="og:title" content="MAI.cz – #1 AI Platforma v České Republice" />
        <meta property="og:description" content="Objevte specializované AI agenty pro e-commerce, marketing a automatizaci podnikání. Ušetřete čas, zvyšte efektivitu a získejte náskok s MAI.cz." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/" />
        <meta property="og:image" content="https://mai.cz/ai-platform-meta.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="cs_CZ" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MAI.cz – #1 AI Platforma v České Republice" />
        <meta name="twitter:description" content="Objevte specializované AI agenty pro e-commerce, marketing a automatizaciju podnikání." />
        <meta name="twitter:image" content="https://mai.cz/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mai.cz/" />
      </Helmet>
      {/* Dekorativní pozadí */}
      <div className="min-h-screen flex flex-col relative">
        <header>
          <Navbar />
        </header>
        <main className="flex-grow relative z-10" id="main-content">
          {/* Hero sekce */}
          <HeroSection />
          {/* Lazy loaded sekce pro rychlejší FCP */}
          <Suspense fallback={<div className="py-16 text-center">Načítám agenty…</div>}>
            <AgentGrid />
          </Suspense>
          <Suspense fallback={<div className="py-16 text-center">Načítám obsah…</div>}>
            <ContentSection />
          </Suspense>
          <Suspense fallback={<div className="py-16 text-center">Načítám akademii…</div>}>
            <AcademySection />
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
