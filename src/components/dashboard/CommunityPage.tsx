import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Brain,
  MessageSquare,
  Shield,
  Users,
  Plus,
  ShoppingBag,
  Megaphone,
  BarChart3,
  FileText,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunitySidebar from "@/components/community/CommunitySidebar";
import CommunityProfiles from "@/components/community/CommunityProfiles";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");
  const navigate = useNavigate();
  const { isAdmin, userRole, isLoading } = useUserRoles();

  return (
    <div className={`min-h-screen ${commonThemeClasses.pageContainer}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Enhanced Professional Design */}
        <div className="text-center space-y-4 mb-8 py-8">
          <div className="relative">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 bg-clip-text text-transparent mb-4">
              AI Komunita
            </h1>
            <div className={`absolute -inset-x-4 -inset-y-2 ${themeColors.variants.highlights.blue} rounded-2xl -z-10`}></div>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            <p className={`text-lg ${commonThemeClasses.headingPrimary} font-medium`}>
              Propojujeme firmy, experty a inovátory pro sdílení zkušeností a know-how
            </p>
            <p className={`text-sm ${commonThemeClasses.textMuted} leading-relaxed`}>
              Bezpečné prostředí pro výměnu praktických poznatků, diskuzi o výzvách a inspiraci při implementaci AI řešení ve vaší firmě
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={`grid w-full grid-cols-5 ${commonThemeClasses.card}`}>
            <TabsTrigger 
              value="predstavte-se" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-600/10 data-[state=active]:text-blue-700 dark:data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-200 dark:data-[state=active]:border-blue-800"
            >
              <span className="text-lg">👋</span>
              Představte se
            </TabsTrigger>
            <TabsTrigger 
              value="diskuze" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-600/10 data-[state=active]:text-blue-700 dark:data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-200 dark:data-[state=active]:border-blue-800"
            >
              <span className="text-lg">💬</span>
              Diskuze
            </TabsTrigger>
            <TabsTrigger 
              value="use-casy" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-600/10 data-[state=active]:text-blue-700 dark:data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-200 dark:data-[state=active]:border-blue-800"
            >
              <span className="text-lg">🧠</span>
              Use-casy
            </TabsTrigger>
            <TabsTrigger 
              value="problemy" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-600/10 data-[state=active]:text-blue-700 dark:data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-200 dark:data-[state=active]:border-blue-800"
            >
              <span className="text-lg">🛠️</span>
              Problémy
            </TabsTrigger>
            <TabsTrigger 
              value="live-chat" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-600/10 data-[state=active]:text-blue-700 dark:data-[state=active]:text-blue-300 data-[state=active]:border data-[state=active]:border-blue-200 dark:data-[state=active]:border-blue-800 relative"
            >
              <span className="text-lg">⚡</span>
              Live Chat
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="predstavte-se" className="mt-6">
            <div className="space-y-6">
              <div className={`text-center space-y-3 pb-6 border-b ${commonThemeClasses.border}`}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${themeColors.variants.highlights.blue} rounded-full`}>
                  <span className="text-2xl">👋</span>
                  <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">Představte se komunitě</h3>
                </div>
                <p className={`${commonThemeClasses.textMuted} max-w-md mx-auto leading-relaxed`}>
                  Poznejte ostatní členy a navažte nové profesní kontakty v bezpečném prostředí
                </p>
              </div>
              
              <CommunityProfiles />
            </div>
          </TabsContent>

          <TabsContent value="diskuze" className="mt-6">
            <div className="space-y-6">
              <div className={`text-center space-y-3 pb-6 border-b ${commonThemeClasses.border}`}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${themeColors.variants.highlights.blue} rounded-full`}>
                  <span className="text-2xl">💬</span>
                  <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">Diskuze & příspěvky</h3>
                </div>
                <p className={`${commonThemeClasses.textMuted} max-w-lg mx-auto leading-relaxed`}>
                  Sdílejte své zkušenosti, ptejte se na rady a inspirujte se řešeními ostatních expertů
                </p>
              </div>
              
              <CommunityFeed />
            </div>
          </TabsContent>

          <TabsContent value="use-casy" className="mt-6">
            <div className="space-y-6">
              <div className={`text-center space-y-3 pb-6 border-b ${commonThemeClasses.border}`}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${themeColors.variants.highlights.blue} rounded-full`}>
                  <span className="text-2xl">🧠</span>
                  <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">Firemní Use-casy & Inspirace</h3>
                </div>
                <p className={`${commonThemeClasses.textMuted} max-w-lg mx-auto leading-relaxed`}>
                  Praktické ukázky, reálné B2B zkušenosti a inspirace z úspěšných implementací AI ve firmách
                </p>
              </div>
              
            <Card className={commonThemeClasses.card}>
              <CardContent>
                <div className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className={`${themeColors.variants.highlights.green} ${themeColors.variants.highlightBorders.green}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-12 h-12 ${themeColors.variants.highlights.green} rounded-lg flex items-center justify-center`}>
                            <ShoppingBag className="h-6 w-6 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>AI v e-commerce</h3>
                            <p className={`text-sm ${commonThemeClasses.textMuted}`}>15+ případů</p>
                          </div>
                        </div>
                        <p className={`text-sm ${commonThemeClasses.textMuted} mb-4`}>
                          Automatizace zákaznického servisu, personalizace a predikce chování zákazníků
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className={`${themeColors.variants.highlights.blue} ${themeColors.variants.highlightBorders.blue}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-12 h-12 ${themeColors.variants.highlights.blue} rounded-lg flex items-center justify-center`}>
                            <Megaphone className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>Marketing & Content</h3>
                            <p className={`text-sm ${commonThemeClasses.textMuted}`}>23+ případů</p>
                          </div>
                        </div>
                        <p className={`text-sm ${commonThemeClasses.textMuted} mb-4`}>
                          Automatizace kampaní, tvorba obsahu a analýza výkonnosti s ROI 300%+
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className={`${themeColors.variants.highlights.blue} ${themeColors.variants.highlightBorders.blue}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-12 h-12 ${themeColors.variants.highlights.blue} rounded-lg flex items-center justify-center`}>
                            <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>Data & Analytics</h3>
                            <p className={`text-sm ${commonThemeClasses.textMuted}`}>12+ případů</p>
                          </div>
                        </div>
                        <p className={`text-sm ${commonThemeClasses.textMuted} mb-4`}>
                          Prediktivní modely, business intelligence a automatizace reportingu
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3">💡 Sdílejte svůj use-case</h3>
                      <p className="text-gray-600 mb-4">
                        Máte zajímavé řešení nebo úspěšnou implementaci AI? Sdílejte s komunitou!
                      </p>
                      <Button className="bg-green-600 hover:bg-green-700 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Přidat use-case
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
            </div>
          </TabsContent>

          <TabsContent value="problemy" className="mt-6">
            <div className="space-y-6">
              <div className={`text-center space-y-3 pb-6 border-b ${commonThemeClasses.border}`}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${themeColors.variants.highlights.orange} rounded-full`}>
                  <span className="text-2xl">🛠️</span>
                  <h3 className="text-xl font-bold text-orange-800 dark:text-orange-200">Problémy & Řešení</h3>
                </div>
                <p className={`${commonThemeClasses.textMuted} max-w-lg mx-auto leading-relaxed`}>
                  Diskutujte technické výzvy, hledejte řešení a pomozte ostatním překonat překážky
                </p>
              </div>
              
              <Card className={commonThemeClasses.card}>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <Shield className={`w-12 h-12 mx-auto mb-4 ${commonThemeClasses.textMuted}`} />
                    <h3 className={`text-lg font-semibold ${commonThemeClasses.headingPrimary} mb-2`}>Připravujeme pro vás</h3>
                    <p className={commonThemeClasses.textMuted}>
                      Sekce problémů a řešení bude spuštěna v příští aktualizaci
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="live-chat" className="mt-6">
            <div className="space-y-6">
              <div className={`text-center space-y-3 pb-6 border-b ${commonThemeClasses.border}`}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${themeColors.variants.highlights.green} rounded-full`}>
                  <span className="text-2xl">⚡</span>
                  <h3 className="text-xl font-bold text-green-800 dark:text-green-200">Live Chat</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <p className={`${commonThemeClasses.textMuted} max-w-lg mx-auto leading-relaxed`}>
                  Komunikujte v reálném čase s ostatními členy komunity
                </p>
              </div>
              
              <CommunityChat />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 