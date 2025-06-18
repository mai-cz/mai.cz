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

  return <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      <div className="flex-grow container py-16">
        {/* Karta pro nepřihlášené uživatele */}
        <Card className="relative border border-gray-200 dark:border-gray-700 shadow-none bg-white dark:bg-gray-900 p-0 text-center max-w-xl mx-auto overflow-hidden">
          <div className="pointer-events-none absolute inset-0 rounded-xl" style={{boxShadow: '0 0 0 6px rgba(30,41,59,0.08), 0 4px 32px 0 rgba(30,41,59,0.10)'}} />
          <CardContent className="relative flex flex-col items-center py-14 px-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-full flex items-center justify-center mb-6 text-3xl">
              <span>🤖</span>
            </div>
            <h2 className="text-2xl font-extrabold mb-3 text-gray-900 dark:text-white">Připojte se k AI komunitě</h2>
            <ul className="text-left mb-10 space-y-3 max-w-xs mx-auto text-gray-700 dark:text-gray-300 text-base">
              <li className="flex items-center gap-2"><span className="text-xl">💬</span> Diskutujte o AI agentech s experty</li>
              <li className="flex items-center gap-2"><span className="text-xl">🎯</span> Sdílejte reálné use-casy a projekty</li>
              <li className="flex items-center gap-2"><span className="text-xl">⚡</span> Objevte pokročilé automatizace</li>
              <li className="flex items-center gap-2"><span className="text-xl">📚</span> Přístup k exkluzivním vzdělávacím materiálům</li>
              <li className="flex items-center gap-2"><span className="text-xl">💡</span> Získejte zkušenosti od praktiků</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
              <Button onClick={() => navigate("/registrace")}
                variant="gradient"
                className="px-8 py-4 text-lg font-bold rounded-xl shadow bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 hover:opacity-90 transition-all">
                Připojit se zdarma
              </Button>
              <Button variant="outline" onClick={() => navigate("/prihlaseni")}
                className="border-blue-600 text-blue-600 hover:bg-blue-600/10 dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-500/10 px-8 py-4 text-lg font-bold rounded-xl">
                Přihlásit se
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>;
};

export default CommunityPage; 