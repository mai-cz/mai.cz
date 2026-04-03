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
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.024)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          
          {/* Subtle radial gradient for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
          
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
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 sm:mb-16">
                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-blue-200/50 dark:border-blue-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">💬</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-blue-950 dark:text-blue-100 mb-2 tracking-[-0.01em]">Live Diskuze</h3>
                    <p className="text-[13px] text-blue-800 dark:text-blue-200 leading-relaxed font-normal">
                      Zapojte se do živých konverzací s AI experty, podnikateli a nadšenci. Získejte odpovědi v reálném čase.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-purple-200/50 dark:border-purple-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">🎯</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-purple-950 dark:text-purple-100 mb-2 tracking-[-0.01em]">Reálné Use-casy</h3>
                    <p className="text-[13px] text-purple-800 dark:text-purple-200 leading-relaxed font-normal">
                      Sdílejte a objevujte konkrétní implementace AI v praxi. Od automatizace po kreativní projekty.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-emerald-200/50 dark:border-emerald-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">⚡</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-emerald-950 dark:text-emerald-100 mb-2 tracking-[-0.01em]">Pokročilé Automatizace</h3>
                    <p className="text-[13px] text-emerald-800 dark:text-emerald-200 leading-relaxed font-normal">
                      Objevte nejnovější trendy v automatizaci a naučte se vytvářet vlastní AI workflows.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/30 dark:to-orange-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-orange-200/50 dark:border-orange-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">📚</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-orange-950 dark:text-orange-100 mb-2 tracking-[-0.01em]">Exkluzivní Vzdělávání</h3>
                    <p className="text-[13px] text-orange-800 dark:text-orange-200 leading-relaxed font-normal">
                      Přístup k tutoriálům, webinářům a vzdělávacím materiálům od vedoucích AI expertů.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-pink-50 to-pink-100/50 dark:from-pink-950/30 dark:to-pink-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-pink-200/50 dark:border-pink-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-pink-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-pink-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">💡</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-pink-950 dark:text-pink-100 mb-2 tracking-[-0.01em]">Praktické Rady</h3>
                    <p className="text-[13px] text-pink-800 dark:text-pink-200 leading-relaxed font-normal">
                      Získejte ověřené strategie a tipy od lidí, kteří AI používají denně ve svém byznysu.
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden group p-5 bg-gradient-to-br from-indigo-50 to-indigo-100/50 dark:from-indigo-950/30 dark:to-indigo-900/10 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-indigo-200/50 dark:border-indigo-800/50">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full -mr-10 -mt-10"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-indigo-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-xl">🚀</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-indigo-950 dark:text-indigo-100 mb-2 tracking-[-0.01em]">Networking</h3>
                    <p className="text-[13px] text-indigo-800 dark:text-indigo-200 leading-relaxed font-normal">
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