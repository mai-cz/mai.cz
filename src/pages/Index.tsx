import { useEffect, Suspense, lazy, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

// Lazy load těžké sekce s dynamickými importy
const AgentGrid = lazy(() => import("@/components/AgentGrid"));
const ContentSection = lazy(() => import("@/components/ContentSection"));
const AcademySection = lazy(() => import("@/components/AcademySection"));

const Index = () => {
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);
  const [shouldLoadSections, setShouldLoadSections] = useState(false);

  // Označíme hero jako loaded ihned
  useEffect(() => {
    setIsHeroLoaded(true);
    
    // Po krátkém timeoutu začneme načítat zbytek
    const timer = setTimeout(() => {
      setShouldLoadSections(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Odložené logování návštěvy až po načtení hero sekce
  useEffect(() => {
    if (!isHeroLoaded) return;
    
    const saveLandingPageView = async () => {
      try {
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
      } catch (error) {
        console.error('Chyba při logování návštěvy:', error);
      }
    };
    
    // Spustíme s dalším timeoutem pro neblokování UI
    const timer = setTimeout(saveLandingPageView, 2000);
    return () => clearTimeout(timer);
  }, [isHeroLoaded]);

  return (
    <>
      {/* SEO & meta tagy */}
      <Helmet>
        <title>MAI.cz – AI agenti pro firmy, marketing a e-commerce</title>
        <meta name="description" content="Objevte AI agenty pro automatizaci, marketing, podporu a analýzu. Ušetřete čas, zvyšte efektivitu a získejte náskok s MAI.cz." />
        <meta property="og:title" content="MAI.cz – AI agenti pro firmy, marketing a e-commerce" />
        <meta property="og:description" content="Objevte AI agenty pro automatizaci, marketing, podporu a analýzu. Ušetřete čas, zvyšte efektivitu a získejte náskok s MAI.cz." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/" />
        <meta property="og:image" content="/og-image.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      {/* Základní layout co se načte ihned */}
      <div className="min-h-screen flex flex-col relative">
        <header>
          <Navbar />
        </header>
        
        <main className="flex-grow relative z-10" id="main-content">
          {/* Hero sekce - priorita #1 */}
          <HeroSection />
          
          {/* Podmíněné načítání zbytku obsahu */}
          {shouldLoadSections && (
            <>
              {/* Lazy loaded sekce s lepším fallbackem */}
              <Suspense fallback={
                <div className="py-20 text-center">
                  <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-64 mx-auto"></div>
                  </div>
                </div>
              }>
                <AgentGrid />
              </Suspense>
              
              <Suspense fallback={
                <div className="py-16 text-center">
                  <div className="animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-40 mx-auto mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-56 mx-auto"></div>
                  </div>
                </div>
              }>
                <ContentSection />
              </Suspense>
              
              <Suspense fallback={
                <div className="py-16 text-center">
                  <div className="animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-36 mx-auto mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-52 mx-auto"></div>
                  </div>
                </div>
              }>
                <AcademySection />
              </Suspense>
            </>
          )}
        </main>
        
        {/* Footer se načte až nakonec */}
        {shouldLoadSections && <Footer />}
      </div>
    </>
  );
};

export default Index;
