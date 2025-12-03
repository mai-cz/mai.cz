import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero sekce - Spotify clean style */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="relative py-16 sm:py-20 md:py-28">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
              <div className="text-center mb-12 sm:mb-16">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                  <span className="text-xl sm:text-2xl">🤖</span>
                  <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">AI Komunita</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight mb-6 sm:mb-8">
                  Připojte se k <br />
                  <span className="text-blue-600 dark:text-blue-400">AI komunitě v ČR</span>
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
                  Diskutujte s experty, sdílejte zkušenosti a objevte nekonečné možnosti umělé inteligence. 
                  Staňte se součástí komunity, která mění budoucnost práce.
                </p>
              </div>

              {/* Funkce komunity - Spotify clean cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">💬</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Live Diskuze</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Zapojte se do živých konverzací s AI experty, podnikateli a nadšenci. Získejte odpovědi v reálném čase.
                  </p>
                </div>

                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">🎯</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Reálné Use-casy</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Sdílejte a objevujte konkrétní implementace AI v praxi. Od automatizace po kreativní projekty.
                  </p>
                </div>

                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">⚡</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Pokročilé Automatizace</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Objevte nejnovější trendy v automatizaci a naučte se vytvářet vlastní AI workflows.
                  </p>
                </div>

                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">📚</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Exkluzivní Vzdělávání</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Přístup k tutoriálům, webinářům a vzdělávacím materiálům od vedoucích AI expertů.
                  </p>
                </div>

                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">💡</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Praktické Rady</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Získejte ověřené strategie a tipy od lidí, kteří AI používají denně ve svém byznysu.
                  </p>
                </div>

                <div className="group p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                    <span className="text-xl sm:text-2xl">🚀</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">Networking</h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    Propojte se s podobně smýšlejícími lidmi a budujte profesní kontakty v AI komunitě.
                  </p>
                </div>
              </div>

              {/* CTA sekce - Premium Spotify style */}
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-3xl p-10 sm:p-16 text-center">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
                </div>
                
                <div className="relative z-10">
                  <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-5 sm:mb-6 tracking-tight">
                    Začněte ještě dnes
                  </h2>
                  <p className="text-lg sm:text-xl text-blue-50 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
                    Registrace je zdarma a trvá méně než minutu. Připojte se k tisícům lidí, kteří již využívají sílu AI.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                      onClick={() => navigate('/registrace')}
                      className="w-full sm:w-auto bg-white hover:bg-gray-50 text-blue-600 font-bold px-10 h-14 text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                    >
                      Připojit se zdarma
                    </button>
                    <button 
                      onClick={() => navigate('/platforma')}
                      className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold px-10 h-14 text-base rounded-full border-2 border-white/30 hover:border-white/50 transition-all duration-200"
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
      
      <Footer />
    </div>
  );
};

export default CommunityPage; 