import { useState } from "react";
import {
  Upload,
  Trash2,
  LinkIcon,
  Type,
  Zap,
  CreditCard,
  FileText,
  Clock,
  Copy,
  Brain,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ShoppingBag,
  Megaphone,
  Image,
  Video,
  Mic,
  Languages,
  Presentation,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface UserActivity {
  id: string;
  activity_type: string;
  title: string;
  description?: string;
  metadata?: any;
  created_at: string;
}

interface QuickFunctionHistory {
  id: string;
  function_type: string;
  function_title: string;
  input_data: any;
  generated_content: string;
  created_at: string;
}

interface HistoryPageProps {
  userActivities: UserActivity[];
  quickFunctionHistory: QuickFunctionHistory[];
  isLoadingActivities: boolean;
  isLoadingHistory: boolean;
  setSelectedHistoryItem: (item: QuickFunctionHistory | null) => void;
  setIsDetailModalOpen: (open: boolean) => void;
}

const HistoryPage = ({
  userActivities,
  quickFunctionHistory,
  isLoadingActivities,
  isLoadingHistory,
  setSelectedHistoryItem,
  setIsDetailModalOpen
}: HistoryPageProps) => {
  const [activeHistoryTab, setActiveHistoryTab] = useState("activities");
  const { toast } = useToast();

  const getActivityIcon = (activityType: string) => {
    switch (activityType) {
      case 'file_upload': return <Upload className="h-5 w-5" />;
      case 'file_delete': return <Trash2 className="h-5 w-5" />;
      case 'url_add': return <LinkIcon className="h-5 w-5" />;
      case 'text_add': return <Type className="h-5 w-5" />;
      case 'quick_function': return <Zap className="h-5 w-5" />;
      case 'data_delete': return <Trash2 className="h-5 w-5" />;
      case 'subscription_change': return <CreditCard className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getFunctionIcon = (functionType: string) => {
    switch (functionType) {
      case 'facebook': return <Facebook className="h-4 w-4 text-blue-600" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-pink-500" />;
      case 'twitter': return <Twitter className="h-4 w-4 text-blue-400" />;
      case 'youtube': return <Youtube className="h-4 w-4 text-red-500" />;
      case 'tiktok': return <div className="w-4 h-4 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>;
      case 'blog': return <FileText className="h-4 w-4 text-gray-600" />;
      case 'product': return <ShoppingBag className="h-4 w-4 text-green-600" />;
      case 'ads': return <Megaphone className="h-4 w-4 text-orange-500" />;
      case 'content-ideas': return <Brain className="h-4 w-4 text-purple-500" />;
      case 'ad-image-generator': return <Image className="h-4 w-4 text-blue-500" />;
      case 'video-transcription': return <Video className="h-4 w-4 text-purple-600" />;
      case 'audio-transcription': return <Mic className="h-4 w-4 text-red-500" />;
      case 'language-translation': return <Languages className="h-4 w-4 text-green-600" />;
      case 'presentation-maker': return <Presentation className="h-4 w-4 text-indigo-600" />;
      case 'logo-generator': return <Palette className="h-4 w-4 text-pink-600" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const viewQuickFunctionResult = (item: QuickFunctionHistory) => {
    setSelectedHistoryItem(item);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Historie aktivit</h2>
        <p className="text-gray-600">Přehled vašich rozpracovaných a dokončených aktivit</p>
      </div>

      <Tabs value={activeHistoryTab} onValueChange={setActiveHistoryTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="activities" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Aktivity uživatele ({userActivities.length})
          </TabsTrigger>
          <TabsTrigger value="quick-functions" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Rychlé funkce ({quickFunctionHistory.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="mt-6">
          {isLoadingActivities ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-500">Načítám aktivity...</p>
            </div>
          ) : userActivities.length === 0 ? (
            <div className="text-center py-8">
              <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">Zatím nemáte žádné aktivity</p>
              <p className="text-sm text-gray-400">
                Aktivity se zde zobrazí po nahrání souborů, vytvoření agentů a dalších akcích
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {userActivities.map((activity) => (
                <Card key={activity.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0 p-2 bg-gray-100 rounded-lg">
                          {getActivityIcon(activity.activity_type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-green-600 bg-green-100">
                              Dokončeno
                            </span>
                          </div>
                          
                          {activity.description && (
                            <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                          )}
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>
                                {new Date(activity.created_at).toLocaleDateString('cs-CZ', {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <span className="text-gray-400">•</span>
                            <span className="capitalize">{activity.activity_type.replace('_', ' ')}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {activity.metadata && (
                          <Button size="sm" variant="ghost">
                            Detail
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="quick-functions" className="mt-6">
          {isLoadingHistory ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-500">Načítám historii...</p>
            </div>
          ) : quickFunctionHistory.length === 0 ? (
            <div className="text-center py-8">
              <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">Zatím nemáte historii rychlých funkcí</p>
              <p className="text-sm text-gray-400">
                Vygenerované obsahy se zde zobrazí po použití rychlých funkcí
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {quickFunctionHistory.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg">
                          {getFunctionIcon(item.function_type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">{item.function_title}</h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-green-600 bg-green-100">
                              Dokončeno
                            </span>
                          </div>
                          
                          <div className="text-sm text-gray-600 mb-3">
                            <p className="mb-1">
                              <strong>Vstupní data:</strong> {
                                Object.entries(item.input_data || {})
                                  .filter(([key, value]) => value && key !== 'include_hashtags' && key !== 'include_seo')
                                  .map(([key, value]) => `${key}: ${value}`)
                                  .join(', ') || 'Není dostupné'
                              }
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              <strong>Náhled:</strong> {item.generated_content?.substring(0, 100)}...
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>
                                {new Date(item.created_at).toLocaleDateString('cs-CZ', {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => viewQuickFunctionResult(item)}
                        >
                          Zobrazit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            navigator.clipboard.writeText(item.generated_content);
                            toast({
                              title: "Zkopírováno!",
                              description: "Obsah byl zkopírován do schránky"
                            });
                          }}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HistoryPage; 