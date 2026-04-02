import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "@/components/LayoutWrapper";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
      <main className="flex-grow">
        {/* Hero sekce */}
        <div className="relative overflow-hidden bg-transparent">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          
          {/* Subtle radial gradient for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
          
          <div className="relative py-16 sm:py-20 md:py-24 z-10">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-5xl">
              <div className="text-center mb-10 sm:mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-5 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">🤖</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI Komunita</span>
                </div>
                
                <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em] mb-5">
                  Připojte se k AI komunitě v ČR
                </h1>
                
                <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                  Diskutujte s experty, sdílejte zkušenosti a objevte nekonečné možnosti umělé inteligence. 
                  Staňte se součástí komunity, která mění budoucnost práce.
                </p>
              </div>

              {/* Funkce komunity */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 sm:mb-12">
                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">💬</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Live Diskuze</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Zapojte se do živých konverzací s AI experty, podnikateli a nadšenci. Získejte odpovědi v reálném čase.
                  </p>
                </div>

                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">🎯</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Reálné Use-casy</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Sdílejte a objevujte konkrétní implementace AI v praxi. Od automatizace po kreativní projekty.
                  </p>
                </div>

                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">⚡</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Pokročilé Automatizace</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Objevte nejnovější trendy v automatizaci a naučte se vytvářet vlastní AI workflows.
                  </p>
                </div>

                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">📚</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Exkluzivní Vzdělávání</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Přístup k tutoriálům, webinářům a vzdělávacím materiálům od vedoucích AI expertů.
                  </p>
                </div>

                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">💡</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Praktické Rady</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Získejte ověřené strategie a tipy od lidí, kteří AI používají denně ve svém byznysu.
                  </p>
                </div>

                <div className="group p-5 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3.5 shadow-sm">
                    <span className="text-lg">🚀</span>
                  </div>
                  <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-2 tracking-[-0.01em]">Networking</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Propojte se s podobně smýšlejícími lidmi a budujte profesní kontakty v AI komunitě.
                  </p>
                </div>
              </div>

              {/* CTA sekce */}
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-50 rounded-lg p-8 sm:p-12 text-center shadow-md border border-gray-800/50 dark:border-gray-200/50">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
                </div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white dark:text-gray-950 mb-4 tracking-[-0.02em]">
                    Začněte ještě dnes
                  </h2>
                  <p className="text-[15px] text-gray-100 dark:text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed font-normal">
                    Registrace je zdarma a trvá méně než minutu. Připojte se k tisícům lidí, kteří již využívají sílu AI.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                    <button 
                      onClick={() => navigate('/registrace')}
                      className="w-full sm:w-auto bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-950 dark:text-white font-medium px-8 h-10 text-[13px] rounded-md shadow-sm hover:shadow transition-all duration-200"
                    >
                      Připojit se zdarma
                    </button>
                    <button 
                      onClick={() => navigate('/platforma')}
                      className="w-full sm:w-auto bg-transparent hover:bg-white/10 dark:hover:bg-gray-950/10 text-white dark:text-gray-950 font-medium px-8 h-10 text-[13px] rounded-md border border-white/30 dark:border-gray-950/30 hover:border-white/50 dark:hover:border-gray-950/50 transition-all duration-200"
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