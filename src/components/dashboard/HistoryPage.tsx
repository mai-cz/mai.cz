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
  Palette,
  Download,
  Settings,
  Users,
  MessageSquare,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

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
      case 'file_upload': return <Upload className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
      case 'file_delete': return <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />;
      case 'url_add': return <LinkIcon className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'text_add': return <Type className="h-5 w-5 text-purple-600 dark:text-purple-400" />;
      case 'quick_function': return <Zap className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case 'data_delete': return <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />;
      case 'subscription_change': return <CreditCard className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case 'agent_create': return <Brain className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />;
      case 'agent_edit': return <Settings className="h-5 w-5 text-orange-600 dark:text-orange-400" />;
      case 'agent_delete': return <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />;
      case 'agent_activate': return <Settings className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'community_post': return <MessageSquare className="h-5 w-5 text-blue-500 dark:text-blue-400" />;
      case 'community_comment': return <Users className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
      case 'community_like': return <Heart className="h-5 w-5 text-pink-600 dark:text-pink-400" />;
      case 'profile_update': return <Users className={`h-5 w-5 ${commonThemeClasses.textMuted}`} />;
      case 'data_export': return <Download className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />;
      default: return <FileText className={`h-5 w-5 ${commonThemeClasses.textMuted}`} />;
    }
  };

  const getFunctionIcon = (functionType: string) => {
    switch (functionType) {
      case 'facebook': return <Facebook className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-pink-500 dark:text-pink-400" />;
      case 'twitter': return <Twitter className="h-4 w-4 text-blue-400" />;
      case 'youtube': return <Youtube className="h-4 w-4 text-red-500 dark:text-red-400" />;
      case 'tiktok': return <div className="w-4 h-4 bg-black dark:bg-white rounded flex items-center justify-center text-white dark:text-black text-xs font-bold">T</div>;
      case 'blog': return <FileText className={`h-4 w-4 ${commonThemeClasses.textMuted}`} />;
      case 'product': return <ShoppingBag className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'ads': return <Megaphone className="h-4 w-4 text-orange-500 dark:text-orange-400" />;
      case 'content-ideas': return <Brain className="h-4 w-4 text-purple-500 dark:text-purple-400" />;
      case 'ad-image-generator': return <Image className="h-4 w-4 text-blue-500 dark:text-blue-400" />;
      case 'video-transcription': return <Video className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
      case 'audio-transcription': return <Mic className="h-4 w-4 text-red-500 dark:text-red-400" />;
      case 'language-translation': return <Languages className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'presentation-maker': return <Presentation className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />;
      case 'logo-generator': return <Palette className="h-4 w-4 text-pink-600 dark:text-pink-400" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const viewQuickFunctionResult = (item: QuickFunctionHistory) => {
    setSelectedHistoryItem(item);
    setIsDetailModalOpen(true);
  };

  return (
    <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
      <div>
        <h2 className={`text-2xl font-bold ${commonThemeClasses.headingPrimary} mb-2`}>Historie aktivit</h2>
        <p className={commonThemeClasses.textMuted}>Přehled vašich rozpracovaných a dokončených aktivit</p>
      </div>

      <Tabs value={activeHistoryTab} onValueChange={setActiveHistoryTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted border border-border rounded-lg mb-4">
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
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className={commonThemeClasses.textMuted}>Načítám aktivity...</p>
            </div>
          ) : userActivities.length === 0 ? (
            <div className="text-center py-8">
              <Brain className={`h-12 w-12 ${commonThemeClasses.textMuted}/60 mx-auto mb-4`} />
              <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte žádné aktivity</p>
              <p className={`text-sm ${commonThemeClasses.textMuted}/80`}>
                Aktivity se zde zobrazí po nahrání souborů, vytvoření agentů a dalších akcích
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {userActivities.map((activity) => (
                <Card key={activity.id} className={`${commonThemeClasses.cardHover} transition-shadow`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`flex-shrink-0 p-2 bg-muted rounded-lg`}>
                          {getActivityIcon(activity.activity_type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className={`font-semibold ${commonThemeClasses.headingPrimary}`}>{activity.title}</h3>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${themeColors.variants.badges.top}`}>
                              Dokončeno
                            </span>
                          </div>
                          
                          {activity.description && (
                            <p className={`text-sm ${commonThemeClasses.textMuted} mb-3`}>{activity.description}</p>
                          )}
                          
                          <div className={`flex items-center gap-4 text-xs ${commonThemeClasses.textMuted}`}>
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
                            <span className={`${commonThemeClasses.textMuted}/60`}>•</span>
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
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className={commonThemeClasses.textMuted}>Načítám historii...</p>
            </div>
          ) : quickFunctionHistory.length === 0 ? (
            <div className="text-center py-8">
              <Zap className={`h-12 w-12 ${commonThemeClasses.textMuted}/60 mx-auto mb-4`} />
              <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte historii rychlých funkcí</p>
              <p className={`text-sm ${commonThemeClasses.textMuted}/80`}>
                Vygenerované obsahy se zde zobrazí po použití rychlých funkcí
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {quickFunctionHistory.map((item) => (
                <Card key={item.id} className={`${commonThemeClasses.cardHover} transition-shadow border-l-4 ${themeColors.variants.highlightBorders.blue} border-l-blue-600 dark:border-l-blue-400`}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`flex-shrink-0 p-2 ${themeColors.variants.iconBackgrounds.blue} rounded-lg`}>
                            {getFunctionIcon(item.function_type)}
                          </div>
                          <div>
                            <h3 className={`font-semibold ${commonThemeClasses.headingPrimary} text-lg`}>{item.function_title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${themeColors.variants.badges.green}`}>
                                ✓ Dokončeno
                              </span>
                              <div className={`flex items-center gap-1 text-xs ${commonThemeClasses.textMuted}`}>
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
                        
                        <div className="flex gap-2 flex-shrink-0">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => viewQuickFunctionResult(item)}
                            className="text-xs"
                          >
                            Detail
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
                            className="text-xs"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              const element = document.createElement('a');
                              const file = new Blob([item.generated_content], { type: 'text/plain' });
                              element.href = URL.createObjectURL(file);
                              element.download = `${item.function_title.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.txt`;
                              document.body.appendChild(element);
                              element.click();
                              document.body.removeChild(element);
                              toast({
                                title: "Staženo!",
                                description: "Soubor byl úspěšně stažen"
                              });
                            }}
                            className="text-xs"
                          >
                            ⬇️
                          </Button>
                        </div>
                      </div>

                      {/* Content Preview */}
                      <div className={`${themeColors.variants.highlights.blue} rounded-lg p-4 ${themeColors.variants.highlightBorders.blue}`}>
                        <div className="mb-2">
                          <span className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>Náhled výstupu:</span>
                        </div>
                        <div className={`text-sm ${commonThemeClasses.headingPrimary} leading-relaxed max-h-24 overflow-hidden`}>
                          {item.generated_content?.substring(0, 200)}
                          {item.generated_content?.length > 200 && (
                            <span className={commonThemeClasses.textMuted}>...</span>
                          )}
                        </div>
                        {item.generated_content?.length > 200 && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`text-xs ${themeColors.variants.highlightTexts.blue} hover:text-blue-700 dark:hover:text-blue-300 p-0 h-auto mt-2`}
                            onClick={() => viewQuickFunctionResult(item)}
                          >
                            Zobrazit celý obsah →
                          </Button>
                        )}
                      </div>

                      {/* Input Summary */}
                      {item.input_data && Object.keys(item.input_data).length > 0 && (
                        <div className={`text-xs ${commonThemeClasses.textMuted} ${themeColors.variants.highlights.blue} rounded p-3`}>
                          <span className="font-medium">Parametry: </span>
                          {Object.entries(item.input_data)
                            .filter(([key, value]) => value && key !== 'include_hashtags' && key !== 'include_seo')
                            .map(([key, value]) => `${key}: ${String(value).substring(0, 30)}${String(value).length > 30 ? '...' : ''}`)
                            .join(' • ') || 'Bez parametrů'}
                        </div>
                      )}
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