import { useEffect, Suspense, lazy, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load těžké sekce s dynamickými importy
const AgentGrid = lazy(() => import("@/components/AgentGrid"));
const ContentSection = lazy(() => import("@/components/ContentSection"));
const AcademySection = lazy(() => import("@/components/AcademySection"));

// Skeleton komponenty pro jednotlivé sekce
function AgentGridSkeleton() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Skeleton className="h-10 w-64 mx-auto mb-4" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border"
            >
              <div className="flex items-center gap-3 mb-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-[70%] mb-2" />
                  <Skeleton className="h-4 w-[50%]" />
                </div>
              </div>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-[80%] mb-4" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContentSectionSkeleton() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Skeleton className="h-10 w-48 mx-auto mb-4" />
          <Skeleton className="h-6 w-80 mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <Skeleton className="h-8 w-8 mb-4" />
              <Skeleton className="h-6 w-[80%] mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-[70%]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AcademySectionSkeleton() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Skeleton className="h-10 w-56 mx-auto mb-4" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border"
            >
              <Skeleton className="h-8 w-8 mb-4" />
              <Skeleton className="h-6 w-[80%] mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-[90%] mb-4" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const Index = () => {
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);
  const [shouldLoadSections, setShouldLoadSections] = useState(false);
  const [sectionsToLoad, setSectionsToLoad] = useState<string[]>([]);

  // Označíme hero jako loaded ihned
  useEffect(() => {
    setIsHeroLoaded(true);
    
    // Po krátkém timeoutu začneme načítat zbytek
    const timer = setTimeout(() => {
      setShouldLoadSections(true);
      
      // Postupně přidávej sekce k načtení
      setTimeout(() => setSectionsToLoad(prev => [...prev, 'agents']), 300);
      setTimeout(() => setSectionsToLoad(prev => [...prev, 'content']), 800);
      setTimeout(() => setSectionsToLoad(prev => [...prev, 'academy']), 1300);
    }, 500);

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
          
          {/* Postupné načítání sekcí */}
          {shouldLoadSections && (
            <>
              {/* Agenti sekce */}
              {sectionsToLoad.includes('agents') ? (
                <Suspense fallback={<AgentGridSkeleton />}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <AgentGrid />
                  </motion.div>
                </Suspense>
              ) : (
                <AgentGridSkeleton />
              )}
              
              {/* Content sekce */}
              {sectionsToLoad.includes('content') ? (
                <Suspense fallback={<ContentSectionSkeleton />}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <ContentSection />
                  </motion.div>
                </Suspense>
              ) : shouldLoadSections && (
                <ContentSectionSkeleton />
              )}
              
              {/* Academy sekce */}
              {sectionsToLoad.includes('academy') ? (
                <Suspense fallback={<AcademySectionSkeleton />}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <AcademySection />
                  </motion.div>
                </Suspense>
              ) : shouldLoadSections && (
                <AcademySectionSkeleton />
              )}
            </>
          )}
        </main>
        
        {/* Footer se načte až když jsou všechny sekce načtené */}
        {sectionsToLoad.length >= 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Footer />
          </motion.div>
        )}
      </div>
    </>
  );
};

export default Index;
