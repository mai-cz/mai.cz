import { lazy, Suspense, memo } from 'react';
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

// Lazy loaded komponenty pro rychlejší první načtení
const AgentGrid = lazy(() => import("@/components/AgentGrid"));
const ContentSection = lazy(() => import("@/components/ContentSection"));
const AcademySection = lazy(() => import("@/components/AcademySection"));
const Footer = lazy(() => import("@/components/Footer"));

// Loading komponenta pro lazy loaded sekce
const SectionLoading = () => (
  <div className="w-full h-48 animate-pulse bg-gray-50 rounded-md"></div>
);

// Optimalizovaná hlavní stránka s postupným načítáním
const Index = memo(() => {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background elementy */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-agent-purple/15 to-agent-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-agent-orange/15 to-agent-red/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/3 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      {/* Kritická část UI - okamžitě načtená */}
      <Navbar />
      <main className="flex-grow relative z-10">
        {/* Hero sekce je součástí kritické cesty - načítá se okamžitě */}
        <HeroSection />
        
        {/* Postupné načítání zbytku obsahu pro lepší výkon */}
        <Suspense fallback={<SectionLoading />}>
          <AgentGrid />
        </Suspense>
        
        <Suspense fallback={<SectionLoading />}>
          <ContentSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoading />}>
          <AcademySection />
        </Suspense>
      </main>
      
      {/* Footer až nakonec */}
      <Suspense fallback={<div className="h-16"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
});

// Přidání display name pro lepší debugging
Index.displayName = 'Index';

export default Index;
