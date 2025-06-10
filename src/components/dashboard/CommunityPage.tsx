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

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");
  const navigate = useNavigate();
  const { isAdmin, userRole, isLoading } = useUserRoles();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Enhanced Professional Design */}
        <div className="text-center space-y-4 mb-8 py-8">
          <div className="relative">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              AI Komunita
            </h1>
            <div className="absolute -inset-x-4 -inset-y-2 bg-gradient-to-r from-purple-100/20 via-blue-100/20 to-emerald-100/20 rounded-2xl -z-10"></div>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            <p className="text-lg text-gray-700 font-medium">
              Propojujeme firmy, experty a inovátory pro sdílení zkušeností a know-how
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Bezpečné prostředí pro výměnu praktických poznatků, diskuzi o výzvách a inspiraci při implementaci AI řešení ve vaší firmě
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-white border border-gray-200">
            <TabsTrigger 
              value="predstavte-se" 
              className="flex items-center gap-2 data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700 data-[state=active]:border-purple-200"
            >
              <span className="text-lg">👋</span>
              Představte se
            </TabsTrigger>
            <TabsTrigger 
              value="diskuze" 
              className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-blue-200"
            >
              <span className="text-lg">💬</span>
              Diskuze
            </TabsTrigger>
            <TabsTrigger 
              value="use-casy" 
              className="flex items-center gap-2 data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-green-200"
            >
              <span className="text-lg">🧠</span>
              Use-casy
            </TabsTrigger>
            <TabsTrigger 
              value="problemy" 
              className="flex items-center gap-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700 data-[state=active]:border-red-200"
            >
              <span className="text-lg">🛠️</span>
              Problémy
            </TabsTrigger>
            <TabsTrigger 
              value="live-chat" 
              className="flex items-center gap-2 data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:border-emerald-200 relative"
            >
              <span className="text-lg">⚡</span>
              Live Chat
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="predstavte-se" className="mt-6">
            <div className="space-y-6">
              <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full">
                  <span className="text-2xl">👋</span>
                  <h3 className="text-xl font-bold text-purple-800">Představte se komunitě</h3>
                </div>
                <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                  Poznejte ostatní členy a navažte nové profesní kontakty v bezpečném prostředí
                </p>
              </div>
              
              <CommunityProfiles />
            </div>
          </TabsContent>

          <TabsContent value="diskuze" className="mt-6">
            <div className="space-y-6">
              <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full">
                  <span className="text-2xl">💬</span>
                  <h3 className="text-xl font-bold text-blue-800">Diskuze & příspěvky</h3>
                </div>
                <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Sdílejte své zkušenosti, ptejte se na rady a inspirujte se řešeními ostatních expertů
                </p>
              </div>
              
              <CommunityFeed />
            </div>
          </TabsContent>

          <TabsContent value="use-casy" className="mt-6">
            <div className="space-y-6">
              <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full">
                  <span className="text-2xl">🧠</span>
                  <h3 className="text-xl font-bold text-green-800">Firemní Use-casy & Inspirace</h3>
                </div>
                <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Praktické ukázky, reálné B2B zkušenosti a inspirace z úspěšných implementací AI ve firmách
                </p>
              </div>
              
            <Card>
              <CardContent>
                <div className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">AI v e-commerce</h3>
                            <p className="text-sm text-gray-500">15+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Automatizace zákaznického servisu, personalizace a predikce chování zákazníků
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Megaphone className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Marketing & Content</h3>
                            <p className="text-sm text-gray-500">23+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Automatizace kampaní, tvorba obsahu a analýza výkonnosti s ROI 300%+
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-purple-200 bg-purple-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <BarChart3 className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Data & Analytics</h3>
                            <p className="text-sm text-gray-500">12+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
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
              <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full">
                  <span className="text-2xl">🛠️</span>
                  <h3 className="text-xl font-bold text-red-800">Problémy & Řešení</h3>
                </div>
                <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Narazili jste na problém s AI implementací? Najděte řešení nebo požádejte komunitu o pomoc
                </p>
              </div>
              
            <Card>
              <CardContent>
                <div className="space-y-6">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-red-200 bg-red-50">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-3">🚨 Častye problémy</h3>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Pomalé API response</p>
                              <p className="text-xs text-gray-500">Optimalizace výkonu</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Vysoké náklady na tokeny</p>
                              <p className="text-xs text-gray-500">Cost management strategie</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Integrace s legacy systémy</p>
                              <p className="text-xs text-gray-500">Architektura a best practices</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-3">✅ Rychlá řešení</h3>
                        <div className="space-y-3">
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <FileText className="h-4 w-4 mr-2" />
                            Knowledge Base
                          </Button>
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <Users className="h-4 w-4 mr-2" />
                            Komunita expertů
                          </Button>
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            1:1 Konzultace
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3">🆘 Potřebujete pomoc?</h3>
                      <p className="text-gray-600 mb-4">
                        Popište svůj problém a komunita vám pomůže najít řešení.
                      </p>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Nahlásit problém
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
            </div>
          </TabsContent>

          <TabsContent value="live-chat" className="mt-6">
            <div className="space-y-6">
              <div className="text-center space-y-3 pb-6 border-b border-gray-100">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full">
                  <span className="text-2xl">⚡</span>
                  <h3 className="text-xl font-bold text-emerald-800">Live Chat</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Rychlé rady, networking a diskuze v reálném čase s aktivními členy komunity
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <CommunityChat />
                </div>
                <div className="space-y-4">
                  <CommunitySidebar />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CommunityPage; 