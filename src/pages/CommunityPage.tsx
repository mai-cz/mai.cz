import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "@/components/LayoutWrapper";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import InteractiveGrid from "@/components/InteractiveGrid";
import { Helmet } from "react-helmet";

const CommunityPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Kontrola, zda je uživatel přihlášen
    const checkAuth = async () => {
      setIsLoading(true);
      const { data } = await supabase.auth.getSession();
      const authenticated = !!data.session;
      
      // Pro přihlášené uživatele přesměruj na dashboard komunitu
      if (authenticated) {
        navigate("/dashboard/komunita", { replace: true });
        return;
      }
      
      setIsLoading(false);
    };
    checkAuth();

    // Sledování změn autentizace
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      const authenticated = !!session;
      
      // Pro přihlášené uživatele přesměruj na dashboard komunitu
      if (authenticated) {
        navigate("/dashboard/komunita", { replace: true });
      }
    });
    
    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [navigate]);

  // Zobrazit načítací stav, pokud se kontroluje autentizace
  if (isLoading) {
    return <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
      </div>;
  }

  return (
    <LayoutWrapper>
      <Helmet>
        <title>AI Komunita v ČR – Diskutujte a sdílejte zkušenosti | MAI.cz</title>
        <meta name="description" content="Připojte se k české komunitě podnikatelů a nadšenců do umělé inteligence. Diskutujte, sdílejte use-cases a inspirujte se nejnovějšími AI postupy." />
        <link rel="canonical" href="https://www.mai.cz/komunita" />
        <meta property="og:title" content="AI Komunita v ČR | MAI.cz" />
        <meta property="og:description" content="Diskutujte s experty, sdílejte zkušenosti a objevte možnosti AI pro váš byznys." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/komunita" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Komunita v ČR | MAI.cz" />
        <meta name="twitter:description" content="Diskutujte s experty a sdílejte zkušenosti s umělou inteligencí." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
      </Helmet>
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
      <main className="flex-grow">
        {/* Hero sekce */}
        <div className="relative overflow-hidden bg-transparent">
          <InteractiveGrid />
          
          <div className="relative py-16 sm:py-20 md:py-24 z-10">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-4xl">
              <div className="text-center mb-12 sm:mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">🤖</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI Komunita</span>
                </div>
                
                <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em] mb-5">
                  Připojte se k AI komunitě v ČR
                </h1>
                
                <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed font-normal">
                  Diskutujte s experty, sdílejte zkušenosti a objevte nekonečné možnosti umělé inteligence. 
                  Staňte se součástí komunity, která mění budoucnost práce.
                </p>
              </div>

              {/* Funkce komunity */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-12 sm:mb-16">
                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">💬</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Live Diskuze</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Zapojte se do živých konverzací s AI experty, podnikateli a nadšenci. Získejte odpovědi v reálném čase.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">🎯</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Reálné Use-casy</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Sdílejte a objevujte konkrétní implementace AI v praxi. Od automatizace po kreativní projekty.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">⚡</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Pokročilé Automatizace</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Objevte nejnovější trendy v automatizaci a naučte se vytvářet vlastní AI workflows.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">📚</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Exkluzivní Vzdělávání</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Přístup k tutoriálům, webinářům a vzdělávacím materiálům od vedoucích AI expertů.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">💡</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Praktické Rady</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Získejte ověřené strategie a tipy od lidí, kteří AI používají denně ve svém byznysu.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-full -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                      <span className="text-base">🚀</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Networking</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Propojte se s podobně smýšlejícími lidmi a budujte profesní kontakty v AI komunitě.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA sekce */}
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-50 dark:to-white rounded-2xl p-10 sm:p-12 text-center shadow-xl border border-gray-800/50 dark:border-gray-200/50">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -ml-20 -mt-20"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -mr-20 -mb-20"></div>
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm mb-5 border border-white/20 dark:border-gray-900/20">
                    <span className="text-base">✨</span>
                    <span className="text-[11px] font-medium text-white dark:text-gray-900 tracking-[-0.01em]">Připojte se k nám</span>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white dark:text-gray-950 mb-4 tracking-[-0.02em]">
                    Začněte ještě dnes
                  </h2>
                  <p className="text-[15px] text-gray-100 dark:text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed font-normal">
                    Registrace je zdarma a trvá méně než minutu. Připojte se k tisícům lidí, kteří již využívají sílu AI.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button 
                      onClick={() => navigate('/registrace')}
                      className="w-full sm:w-auto bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-950 dark:text-white font-semibold px-8 h-11 text-[14px] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-200"
                    >
                      Připojit se zdarma
                    </button>
                    <button 
                      onClick={() => navigate('/platforma')}
                      className="w-full sm:w-auto bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-gray-900/20 text-white dark:text-gray-950 font-semibold px-8 h-11 text-[14px] rounded-xl border-2 border-white/30 dark:border-gray-900/30 hover:border-white/50 dark:hover:border-gray-900/50 transition-all duration-200"
                    >
                      Prozkoumat platformu
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </LayoutWrapper>
  );
};

export default CommunityPage; 