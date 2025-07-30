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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero sekce */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.05),transparent_50%)]"></div>
          
          <div className="relative py-20 md:py-32">
            <div className="container mx-auto px-6 max-w-6xl">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 shadow-sm mb-6">
                  <span className="text-2xl">🤖</span>
                  <span className="text-sm font-medium text-blue-700">AI Komunita</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  Připojte se k <br />
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI komunitě v ČR</span>
                </h1>
                
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Diskutujte s experty, sdílejte zkušenosti a objevte nekonečné možnosti umělé inteligence. 
                  Staňte se součástí komunity, která mění budoucnost práce.
                </p>
              </div>

              {/* Funkce komunity */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">💬</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Live Diskuze</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Zapojte se do živých konverzací s AI experty, podnikateli a nadšenci. Získejte odpovědi v reálném čase.
                  </p>
                </div>

                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Reálné Use-casy</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Sdílejte a objevujte konkrétní implementace AI v praxi. Od automatizace po kreativní projekty.
                  </p>
                </div>

                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Pokročilé Automatizace</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Objevte nejnovější trendy v automatizaci a naučte se vytvářet vlastní AI workflows.
                  </p>
                </div>

                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">📚</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Exkluzivní Vzdělávání</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Přístup k tutoriálům, webinářům a vzdělávacím materiálům od vedoucích AI expertů.
                  </p>
                </div>

                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">💡</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Praktické Rady</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Získejte ověřené strategie a tipy od lidí, kteří AI používají denně ve svém byznysu.
                  </p>
                </div>

                <div className="group p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Networking</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Propojte se s podobně smýšlejícími lidmi a budujte profesní kontakty v AI komunitě.
                  </p>
                </div>
              </div>

              {/* CTA sekce */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Začněte ještě dnes
                </h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Registrace je zdarma a trvá méně než minutu. Připojte se k tisícům lidí, kteří již využívají sílu AI.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => navigate('/registrace')}
                    className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    Připojit se zdarma
                  </button>
                  <button 
                    onClick={() => navigate('/platforma')}
                    className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300"
                  >
                    Prozkoumat platformu
                  </button>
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