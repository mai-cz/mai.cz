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
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
    });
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
        variant: "success",
      });
      setIsWelcomed(true);
    }
  }, [toast, isWelcomed, isLoading, isAuthenticated]);

  // Zobrazit načítací stav, pokud se kontroluje autentizace
  if (isLoading) {
    return <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
      </div>;
  }

  return <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow container py-8">
        {isAuthenticated ?
      // Obsah stránky pro přihlášené uživatele
      (isMobile ? (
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
      )) :
      // Karta pro nepřihlášené uživatele: decentní gradient, headline s emoji, body s Lucide ikonami, moderní tlačítka
      <Card className="border-none shadow-xl bg-gradient-to-br from-agent-blue/10 via-white to-agent-purple/10 p-0 text-center max-w-xl mx-auto overflow-hidden">
        <CardContent className="flex flex-col items-center py-12 px-6">
          <div className="w-16 h-16 bg-agent-blue/10 rounded-full flex items-center justify-center mb-6 text-3xl">
            <span>🤝</span>
          </div>
          <h2 className="text-2xl font-extrabold mb-3 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent flex items-center justify-center gap-2">
            Přidejte se ke komunitě
          </h2>
          <ul className="text-left mb-8 space-y-3 max-w-xs mx-auto text-gray-800 text-base">
            <li className="flex items-center gap-2"><Lock className="h-5 w-5 text-agent-blue" /> Diskuze a otázky k AI</li>
            <li className="flex items-center gap-2"><span className="inline-block w-5"><svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 text-agent-purple' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 16h-1v-4h-1m4 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' /></svg></span> Live chat s experty</li>
            <li className="flex items-center gap-2"><span className="inline-block w-5"><svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 text-agent-orange' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' /></svg></span> Tipy, novinky a soutěže</li>
            <li className="flex items-center gap-2"><span className="inline-block w-5"><svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 text-green-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' /></svg></span> Přístup zdarma, bez reklam</li>
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
            <Button onClick={() => navigate("/registrace")}
              variant="gradient"
              className="px-7 py-3 text-base font-semibold rounded-lg shadow-md bg-gradient-to-r from-agent-blue to-agent-purple hover:opacity-90 transition-all">
              Registrovat se zdarma
            </Button>
            <Button variant="outline" onClick={() => navigate("/prihlaseni")}
              className="border-agent-blue text-agent-blue hover:bg-agent-blue/10 px-7 py-3 text-base font-semibold rounded-lg">
              Přihlásit se
            </Button>
          </div>
        </CardContent>
      </Card>
    }
      </div>
      <Footer />
    </div>;
};

export default CommunityPage;
