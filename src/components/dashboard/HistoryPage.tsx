import React, { useState } from "react";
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
  Heart,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { useNavigate } from "react-router-dom";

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

interface OutputItem {
  id: string;
  type: 'quick_function' | 'agent_output';
  title: string;
  description?: string;
  content: string;
  source_type: string;
  metadata?: any;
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
  const navigate = useNavigate();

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
      case 'agent_usage': return <Brain className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
      case 'agent_test': return <Brain className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case 'community_post': return <MessageSquare className="h-5 w-5 text-blue-500 dark:text-blue-400" />;
      case 'community_comment': return <Users className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
      case 'community_like': return <Heart className="h-5 w-5 text-pink-600 dark:text-pink-400" />;
      case 'community_participate': return <Users className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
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

  const getOutputItems = (): OutputItem[] => {
    const outputs: OutputItem[] = [];
    
    quickFunctionHistory.forEach(item => {
      outputs.push({
        id: item.id,
        type: 'quick_function',
        title: item.function_title,
        content: item.generated_content,
        source_type: item.function_type,
        metadata: item.input_data,
        created_at: item.created_at
      });
    });
    
    userActivities.forEach(activity => {
      if (
        activity.activity_type === 'agent_usage' || 
        activity.activity_type === 'agent_test' ||
        (activity.metadata && activity.metadata.output_content)
      ) {
        outputs.push({
          id: activity.id,
          type: 'agent_output',
          title: activity.title,
          description: activity.description,
          content: activity.metadata?.output_content || activity.description || '',
          source_type: activity.activity_type,
          metadata: activity.metadata,
          created_at: activity.created_at
        });
      }
    });
    
    return outputs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  };

  const getOutputIcon = (sourceType: string) => {
    if (sourceType.startsWith('agent')) {
      return <Brain className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
    }
    return getFunctionIcon(sourceType);
  };

  const viewOutputDetail = (item: OutputItem) => {
    if (item.type === 'quick_function') {
      // Navigate to the result page instead of opening modal
      const params = new URLSearchParams({
        content: item.content,
        title: item.title,
        type: item.source_type,
        id: item.id,
        inputData: encodeURIComponent(JSON.stringify(item.metadata || {}))
      });
      navigate(`/quick-function-result/${item.id}?${params.toString()}`);
    } else {
      navigator.clipboard.writeText(item.content);
      toast({
        title: "Zkopírováno!",
        description: "Výstup byl zkopírován do schránky"
      });
    }
  };

  const handleActivityClick = async (activity: UserActivity) => {
    // Check if this is a marketplace agent activity
    if ((activity.activity_type === 'agent_usage' || 
         activity.activity_type === 'content_generation' || 
         activity.activity_type === 'image_analysis' || 
         activity.activity_type === 'url_analysis') && 
        activity.metadata?.agent_slug === 'monstera') {
      
      // Determine navigation based on activity title/description
      const isAnalysisActivity = activity.title?.includes('Analýza') || 
                                 activity.description?.includes('Analýza') ||
                                 activity.metadata?.analysis_type === 'image_analysis' ||
                                 activity.metadata?.analysis_type === 'url_analysis';
      
      const isGenerationActivity = activity.title?.includes('Generování') || 
                                   activity.description?.includes('Generování') ||
                                   activity.description?.includes('generování');
      
      if (activity.metadata?.analysis_id) {
        if (isAnalysisActivity) {
          // Navigate to analysis detail page for analysis activities
          navigate(`/marketplace/analysis/${activity.metadata.analysis_id}`);
          return;
        } else if (isGenerationActivity) {
          // Navigate to Monstera agent with loaded data for generation activities
          navigate(`/dashboard/monstera?loadAnalysis=${activity.metadata.analysis_id}`);
          return;
        } else {
          // Default to analysis detail for other activities with analysis_id
          navigate(`/marketplace/analysis/${activity.metadata.analysis_id}`);
          return;
        }
      }
      
      // If no specific analysis ID, try to get it from the metadata
      if (activity.metadata?.itemId) {
        if (isAnalysisActivity) {
          navigate(`/marketplace/analysis/${activity.metadata.itemId}`);
          return;
        } else if (isGenerationActivity) {
          navigate(`/dashboard/monstera?loadAnalysis=${activity.metadata.itemId}`);
          return;
        } else {
          navigate(`/marketplace/analysis/${activity.metadata.itemId}`);
          return;
        }
      }
      
      // Last fallback - try activity ID itself (in case it references an analysis)
      if (activity.id) {
        if (isAnalysisActivity) {
          navigate(`/marketplace/analysis/${activity.id}`);
          return;
        } else if (isGenerationActivity) {
          navigate(`/dashboard/monstera?loadAnalysis=${activity.id}`);
          return;
        } else {
          navigate(`/marketplace/analysis/${activity.id}`);
          return;
        }
      }
      
      // Fallback - just navigate to Monstera agent
      navigate('/dashboard/monstera');
      return;
    }
    
    // For other activities, handle as before
    if (activity.activity_type === 'quick_function' && activity.metadata) {
      // Navigate to result page for quick function activities
      const params = new URLSearchParams({
        content: activity.metadata.output_content || activity.description || '',
        title: activity.title,
        type: activity.metadata.function_type || 'unknown',
        id: activity.id,
        inputData: encodeURIComponent(JSON.stringify(activity.metadata.input_data || {}))
      });
      navigate(`/quick-function-result/${activity.id}?${params.toString()}`);
    } else if (activity.metadata) {
      // This will open the detail modal for non-marketplace activities
      toast({
        title: "Detail aktivity",
        description: activity.description || "Detaily aktivity"
      });
    }
  };

  const isMarketplaceActivity = (activity: UserActivity): boolean => {
    return (activity.activity_type === 'agent_usage' || 
            activity.activity_type === 'content_generation' || 
            activity.activity_type === 'image_analysis' || 
            activity.activity_type === 'url_analysis') && 
           activity.metadata?.agent_slug === 'monstera';
  };

  return (
    <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-2xl font-bold ${commonThemeClasses.headingPrimary} mb-2`}>Historie aktivit</h2>
          <p className={commonThemeClasses.textMuted}>Přehled vašich rozpracovaných a dokončených aktivit</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              // Tuto funkci budeme muset předat z parent komponenty nebo implementovat přes context
              toast({
                title: "Info",
                description: "Manuální fetch je dostupný přímo v AI Grafik agentovi",
              });
            }}
            className="text-xs"
          >
            📥 Načíst z fronty
          </Button>
        </div>
      </div>

      <Tabs value={activeHistoryTab} onValueChange={setActiveHistoryTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted border border-border rounded-lg mb-4">
          <TabsTrigger value="activities" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Aktivity uživatele ({userActivities.length})
          </TabsTrigger>
          <TabsTrigger value="outputs" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Výstupy ({getOutputItems().length})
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
                <Card key={activity.id} className={`${commonThemeClasses.cardHover} transition-shadow cursor-pointer`}>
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
                        {isMarketplaceActivity(activity) ? (
                          <Button 
                            size="sm" 
                            variant="default"
                            onClick={() => handleActivityClick(activity)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Brain className="h-4 w-4 mr-1" />
                            Otevřít analýzu
                          </Button>
                        ) : activity.activity_type === 'quick_function' && activity.metadata ? (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleActivityClick(activity)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Zobrazit výsledek
                          </Button>
                        ) : activity.metadata ? (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleActivityClick(activity)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Detail
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="outputs" className="mt-6">
          {isLoadingHistory ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className={commonThemeClasses.textMuted}>Načítám výstupy...</p>
            </div>
          ) : getOutputItems().length === 0 ? (
            <div className="text-center py-8">
              <FileText className={`h-12 w-12 ${commonThemeClasses.textMuted}/60 mx-auto mb-4`} />
              <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte žádné výstupy</p>
              <p className={`text-sm ${commonThemeClasses.textMuted}/80`}>
                Výstupy z agentů a rychlých funkcí se zde zobrazí po jejich použití
              </p>
            </div>
          ) : (
                         <div className="space-y-3">
               {getOutputItems().map((item) => (
                 <Card key={item.id} className={`${commonThemeClasses.cardHover} transition-all hover:shadow-sm border-l-2 ${
                   item.type === 'agent_output' 
                     ? 'border-l-blue-500 hover:border-l-blue-600' 
                     : 'border-l-green-500 hover:border-l-green-600'
                 }`}>
                   <CardContent className="p-4">
                     <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 p-2 bg-muted rounded-lg mt-0.5`}>
                        {getOutputIcon(item.source_type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className={`font-medium ${commonThemeClasses.headingPrimary} text-sm truncate`}>
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                item.type === 'agent_output' 
                                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                                  : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                              }`}>
                                {item.type === 'agent_output' ? 'Agent' : 'Rychlá funkce'}
                              </span>
                              <span className={`text-xs ${commonThemeClasses.textMuted}`}>
                                {new Date(item.created_at).toLocaleDateString('cs-CZ', {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex gap-1 flex-shrink-0">
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => viewOutputDetail(item)}
                              className="text-xs h-7 px-2"
                            >
                              {item.type === 'quick_function' ? 'Detail' : 'Kopírovat'}
                            </Button>
                            {item.type === 'quick_function' && (
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={() => {
                                  navigator.clipboard.writeText(item.content);
                                  toast({
                                    title: "Zkopírováno!",
                                    description: "Obsah byl zkopírován do schránky"
                                  });
                                }}
                                className="text-xs h-7 px-2"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                        
                                                 <div className={`bg-muted/50 rounded-md p-3 ${commonThemeClasses.textMuted}`}>
                           <p className="text-xs leading-relaxed overflow-hidden" style={{ 
                             display: '-webkit-box', 
                             WebkitLineClamp: 2, 
                             WebkitBoxOrient: 'vertical' 
                           }}>
                             {item.content?.substring(0, 150)}
                             {item.content?.length > 150 && '...'}
                           </p>
                         </div>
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