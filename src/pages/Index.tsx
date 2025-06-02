import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgentGrid from "@/components/AgentGrid";
import ContentSection from "@/components/ContentSection";
import AcademySection from "@/components/AcademySection";
import Footer from "@/components/Footer";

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
    <div className="min-h-screen flex flex-col relative">
      {/* Enhanced decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-agent-purple/15 to-agent-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-agent-orange/15 to-agent-red/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/3 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      <Navbar />
      <main className="flex-grow relative z-10">
        <HeroSection />
        <AgentGrid />
        <ContentSection />
        <AcademySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
