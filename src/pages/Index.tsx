import { useEffect, Suspense, lazy } from "react";
import { supabase } from "@/integrations/supabase/client";
import LayoutWrapper from "@/components/LayoutWrapper";
import HeroSection from "@/components/HeroSection";
import { Helmet } from "react-helmet";

const AgentGrid = lazy(() => import("@/components/AgentGrid"));
const AcademySection = lazy(() => import("@/components/AcademySection"));

// Helper function for analytics
const usePageAnalytics = () => {
  useEffect(() => {
    const saveLandingPageView = async () => {
      const sessionKey = 'web_session_id';
      let sessionId = localStorage.getItem(sessionKey);
      if (!sessionId) {
        sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        localStorage.setItem(sessionKey, sessionId);
      }

      try {
        await supabase.from('landing_page_views').insert({
          session_id: sessionId,
          user_agent: navigator.userAgent
        });
      } catch (error) {
        console.log('Analytics error:', error);
      }
    };

    saveLandingPageView();
  }, []);
};

// SEO metadata configuration
const seoConfig = {
  title: "MAI.cz - AI Agenti pro váš byznys | Automatizujte své procesy",
  description: "Objevte sílu AI agentů pro váš business. Automatizujte prodej, marketing a podporu s inteligentními řešeními na míru. Začněte zdarma!",
  keywords: "AI agent, umělá inteligence, automatizace, chatbot, customer support, prodej, marketing, digitální zaměstnanci",
  canonical: "https://www.mai.cz/",
  ogTitle: "MAI.cz - AI Agenti pro váš byznys",
  ogDescription: "Objevte sílu AI agentů pro váš business. Automatizujte prodej, marketing a podporu s inteligentními řešeními na míru.",
  ogImage: "https://www.mai.cz/ai-platform-meta.png",
  ogUrl: "https://www.mai.cz/"
};

const Index = () => {
  // Use analytics hook
  usePageAnalytics();

  return (
    <>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <meta name="keywords" content={seoConfig.keywords} />
        <link rel="canonical" href={seoConfig.canonical} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoConfig.ogUrl} />
        <meta property="og:title" content={seoConfig.ogTitle} />
        <meta property="og:description" content={seoConfig.ogDescription} />
        <meta property="og:image" content={seoConfig.ogImage} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={seoConfig.ogUrl} />
        <meta property="twitter:title" content={seoConfig.ogTitle} />
        <meta property="twitter:description" content={seoConfig.ogDescription} />
        <meta property="twitter:image" content={seoConfig.ogImage} />

        {/* Structured Data for AI & Search Engines */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "MAI.cz",
            "url": "https://www.mai.cz",
            "description": seoConfig.description,
            "publisher": {
              "@type": "Organization",
              "name": "Mai Digital s.r.o.",
              "url": "https://www.mai.cz",
              "logo": "https://www.mai.cz/favicon.png"
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.mai.cz/hledat?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
      </Helmet>
      
      <LayoutWrapper>
        <div className="bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
          <HeroSection />
          
          <Suspense fallback={<div className="h-64 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div></div>}>
            <AgentGrid />
          </Suspense>
          
          {/* Academy Section - dočasně skryto */}
          {/* <Suspense fallback={<div className="h-48 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div></div>}>
            <AcademySection />
          </Suspense> */}
        </div>
      </LayoutWrapper>
    </>
  );
};

export default Index;
