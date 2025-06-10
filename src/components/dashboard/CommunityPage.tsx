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

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("predstavte-se");
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">AI Komunita</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Propojujeme firmy, experty a inovátory. Získejte odpovědi, know-how i kontakty.
        </p>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="predstavte-se" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Představte se
          </TabsTrigger>
          <TabsTrigger value="diskuze" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Diskuze
          </TabsTrigger>
          <TabsTrigger value="use-casy" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Use-casy
          </TabsTrigger>
          <TabsTrigger value="problemy" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Problémy
          </TabsTrigger>
          <TabsTrigger value="live-chat" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Live Chat
          </TabsTrigger>
        </TabsList>

        {/* Tab Content */}
        <TabsContent value="predstavte-se" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Představte se komunitě
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CommunityProfiles />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="diskuze" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  Diskuze & příspěvky
                </CardTitle>
                <Button 
                  onClick={() => navigate('/community/new')} 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nový příspěvek
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CommunityFeed />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="use-casy" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-green-600" />
                Firemní Use-casy & Inspirace
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <p className="text-gray-600">
                  Praktické ukázky, reálné B2B zkušenosti a inspirace z firemní praxe
                </p>
                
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
        </TabsContent>

        <TabsContent value="problemy" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-red-600" />
                Problémy & Řešení
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <p className="text-gray-600">
                  Narazili jste na problém s AI implementací? Najděte řešení nebo požádejte o pomoc.
                </p>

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
        </TabsContent>

        <TabsContent value="live-chat" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Chat */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    Live Chat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Rychlé rady a diskuze v reálném čase s ostatními členy komunity
                  </p>
                  <CommunityChat />
                </CardContent>
              </Card>
            </div>

            {/* Community Stats */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-purple-600" />
                    Statistiky komunity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CommunitySidebar />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityPage; 