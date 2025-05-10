
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunitySidebar from "@/components/community/CommunitySidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

const CommunityPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isWelcomed, setIsWelcomed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Kontrola, zda je uživatel přihlášen
    const checkAuth = async () => {
      setIsLoading(true);
      const { data } = await supabase.auth.getSession();
      setIsAuthenticated(!!data.session);
      setIsLoading(false);
    };

    checkAuth();
    
    // Sledování změn autentizace
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setIsAuthenticated(!!session);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    // Zobrazit uvítací toast pouze při prvním načtení a pokud je uživatel přihlášen
    if (!isLoading && isAuthenticated && !isWelcomed) {
      toast({
        title: "Vítejte v komunitě!",
        description: "Sdílejte své zkušenosti a spojte se s ostatními AI nadšenci.",
      });
      setIsWelcomed(true);
    }
  }, [toast, isWelcomed, isLoading, isAuthenticated]);

  // Zobrazit načítací stav, pokud se kontroluje autentizace
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow container py-8">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Komunita</h1>
        <p className="text-gray-600 mb-6">Připojte se k diskuzím, sdílejte své zkušenosti a objevujte novinky z AI světa.</p>
        
        {isAuthenticated ? (
          // Obsah stránky pro přihlášené uživatele
          isMobile ? (
            <Tabs defaultValue="feed" className="w-full">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="feed" className="flex-1">Příspěvky</TabsTrigger>
                <TabsTrigger value="chat" className="flex-1">Live Chat</TabsTrigger>
              </TabsList>
              <TabsContent value="feed" className="mt-0">
                <CommunityFeed />
              </TabsContent>
              <TabsContent value="chat" className="mt-0">
                <CommunityChat />
              </TabsContent>
            </Tabs>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <CommunityFeed />
              </div>
              <div className="lg:col-span-4">
                <div className="space-y-6 sticky top-24">
                  <CommunityChat />
                  <CommunitySidebar />
                </div>
              </div>
            </div>
          )
        ) : (
          // Zamčený obsah pro nepřihlášené uživatele
          <Card className="border-none shadow-xl bg-gradient-to-r from-gray-50 to-gray-100 p-8 text-center max-w-2xl mx-auto">
            <CardContent className="flex flex-col items-center py-12">
              <div className="w-20 h-20 bg-agent-purple/10 rounded-full flex items-center justify-center mb-6">
                <Lock className="h-10 w-10 text-agent-purple" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Komunita pouze pro registrované uživatele</h2>
              <p className="text-gray-600 mb-8 max-w-md">
                Prostor pro diskuze a sdílení zkušeností je k dispozici pouze pro registrované uživatele. 
                Zaregistrujte se zdarma a získejte přístup k celé komunitě.
              </p>
              <div className="space-x-4">
                <Button 
                  onClick={() => navigate("/registrace")}
                  className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 px-6"
                >
                  Registrovat se zdarma
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/prihlaseni")}
                  className="border-purple-200 hover:border-agent-purple/50 hover:bg-agent-purple/5"
                >
                  Přihlásit se
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default CommunityPage;
