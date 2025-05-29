import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityNavigation from "@/components/community/CommunityNavigation";
import CommunityChat from "@/components/community/CommunityChat";
import CommunitySidebar from "@/components/community/CommunitySidebar";
import DiscussionsSection from "@/components/community/sections/DiscussionsSection";
import UseCasesSection from "@/components/community/sections/UseCasesSection";
import ExperiencesSection from "@/components/community/sections/ExperiencesSection";
import AutomationSection from "@/components/community/sections/AutomationSection";
import LearningSection from "@/components/community/sections/LearningSection";
import { TabsContent } from "@/components/ui/tabs";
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
        description: "Prozkoumejte různé sekce komunity a spojte se s ostatními AI nadšenci.",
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
        {isAuthenticated ? (
          isMobile ? (
            <CommunityNavigation>
              <TabsContent value="discussions" className="mt-0">
                <DiscussionsSection />
              </TabsContent>
              <TabsContent value="use-cases" className="mt-0">
                <UseCasesSection />
              </TabsContent>
              <TabsContent value="experiences" className="mt-0">
                <ExperiencesSection />
              </TabsContent>
              <TabsContent value="automation" className="mt-0">
                <AutomationSection />
              </TabsContent>
              <TabsContent value="learning" className="mt-0">
                <LearningSection />
              </TabsContent>
              <TabsContent value="chat" className="mt-0">
                <CommunityChat />
              </TabsContent>
            </CommunityNavigation>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <CommunityNavigation>
                  <TabsContent value="discussions" className="mt-0">
                    <DiscussionsSection />
                  </TabsContent>
                  <TabsContent value="use-cases" className="mt-0">
                    <UseCasesSection />
                  </TabsContent>
                  <TabsContent value="experiences" className="mt-0">
                    <ExperiencesSection />
                  </TabsContent>
                  <TabsContent value="automation" className="mt-0">
                    <AutomationSection />
                  </TabsContent>
                  <TabsContent value="learning" className="mt-0">
                    <LearningSection />
                  </TabsContent>
                  <TabsContent value="chat" className="mt-0">
                    <CommunityChat />
                  </TabsContent>
                </CommunityNavigation>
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
          // Karta pro nepřihlášené uživatele
          <Card className="relative border border-gray-200 shadow-none bg-white p-0 text-center max-w-xl mx-auto overflow-hidden">
            <div className="pointer-events-none absolute inset-0 rounded-xl" style={{boxShadow: '0 0 0 6px rgba(30,41,59,0.08), 0 4px 32px 0 rgba(30,41,59,0.10)'}} />
            <CardContent className="relative flex flex-col items-center py-14 px-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-3xl">
                <span>💼</span>
              </div>
              <h2 className="text-2xl font-extrabold mb-3 text-gray-900">Získejte přístup do AI komunity</h2>
              <ul className="text-left mb-10 space-y-3 max-w-xs mx-auto text-gray-700 text-base">
                <li className="flex items-center gap-2"><span className="text-xl">🔒</span> Bezpečné sdílení firemních zkušeností</li>
                <li className="flex items-center gap-2"><span className="text-xl">💡</span> Praktické B2B use-casy a inspirace</li>
                <li className="flex items-center gap-2"><span className="text-xl">💬</span> Diskuse s experty a kolegy</li>
                <li className="flex items-center gap-2"><span className="text-xl">📈</span> ROI, efektivita a měřitelné výsledky</li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
                <Button onClick={() => navigate("/registrace")}
                  variant="gradient"
                  className="px-8 py-4 text-lg font-bold rounded-xl shadow bg-gradient-to-r from-agent-blue to-agent-purple hover:opacity-90 transition-all">
                  Získat přístup do komunity
                </Button>
                <Button variant="outline" onClick={() => navigate("/prihlaseni")}
                  className="border-agent-blue text-agent-blue hover:bg-agent-blue/10 px-8 py-4 text-lg font-bold rounded-xl">
                  Přihlásit se
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <Footer />
    </div>;
};

export default CommunityPage;
