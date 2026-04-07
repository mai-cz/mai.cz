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
      case 'file_upload': return <Upload className="h-5 w-5 text-white" />;
      case 'file_delete': return <Trash2 className="h-5 w-5 text-white" />;
      case 'url_add': return <LinkIcon className="h-5 w-5 text-white" />;
      case 'text_add': return <Type className="h-5 w-5 text-white" />;
      case 'quick_function': return <Zap className="h-5 w-5 text-white" />;
      case 'data_delete': return <Trash2 className="h-5 w-5 text-white" />;
      case 'subscription_change': return <CreditCard className="h-5 w-5 text-white" />;
      case 'agent_create': return <Brain className="h-5 w-5 text-white" />;
      case 'agent_edit': return <Settings className="h-5 w-5 text-white" />;
      case 'agent_delete': return <Trash2 className="h-5 w-5 text-white" />;
      case 'agent_activate': return <Settings className="h-5 w-5 text-white" />;
      case 'agent_usage': return <Brain className="h-5 w-5 text-white" />;
      case 'agent_test': return <Brain className="h-5 w-5 text-white" />;
      case 'community_post': return <MessageSquare className="h-5 w-5 text-white" />;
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
      case 'facebook': return <Facebook className="h-4 w-4 text-white" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-white" />;
      case 'twitter': return <Twitter className="h-4 w-4 text-white" />;
      case 'youtube': return <Youtube className="h-4 w-4 text-white" />;
      case 'tiktok': return <div className="w-4 h-4 bg-white rounded flex items-center justify-center text-slate-700 text-xs font-bold">T</div>;
      case 'blog': return <FileText className="h-4 w-4 text-white" />;
      case 'product': return <ShoppingBag className="h-4 w-4 text-white" />;
      case 'ads': return <Megaphone className="h-4 w-4 text-white" />;
      case 'content-ideas': return <Brain className="h-4 w-4 text-white" />;
      case 'ad-image-generator': return <Image className="h-4 w-4 text-white" />;
      case 'video-transcription': return <Video className="h-4 w-4 text-white" />;
      case 'audio-transcription': return <Mic className="h-4 w-4 text-white" />;
      case 'language-translation': return <Languages className="h-4 w-4 text-white" />;
      case 'presentation-maker': return <Presentation className="h-4 w-4 text-white" />;
      case 'logo-generator': return <Palette className="h-4 w-4 text-white" />;
      default: return <Zap className="h-4 w-4 text-white" />;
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
      return <Brain className="h-4 w-4 text-white" />;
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
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-12 -mt-12"></div>
        
        <div className="flex items-center justify-between relative z-10">
          <div>
            <h2 className="text-xl font-semibold text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Historie aktivit</h2>
            <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">Přehled vašich rozpracovaných a dokončených aktivit</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                toast({
                  title: "Info",
                  description: "Manuální fetch je dostupný přímo v AI Grafik agentovi",
                });
              }}
              className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg h-9 px-4 text-[12px] font-normal"
            >
              📥 Načíst z fronty
            </Button>
          </div>
        </div>
      </div>

      <Tabs value={activeHistoryTab} onValueChange={setActiveHistoryTab} className="w-full">
        <TabsList className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
          <TabsTrigger value="activities" className="flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
            <Brain className="h-4 w-4" />
            Aktivity ({userActivities.length})
          </TabsTrigger>
          <TabsTrigger value="outputs" className="flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
            <FileText className="h-4 w-4" />
            Výstupy ({getOutputItems().length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activities">
          {isLoadingActivities ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 dark:border-slate-400 border-t-transparent mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Načítám aktivity...</p>
            </div>
          ) : userActivities.length === 0 ? (
            <div className="relative overflow-hidden text-center py-12 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10">
                <Brain className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                <p className="text-gray-950 dark:text-white font-semibold mb-2 text-[15px]">Zatím nemáte žádné aktivity</p>
                <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                  Aktivity se zde zobrazí po nahrání souborů, vytvoření agentů a dalších akcích
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {userActivities.map((activity) => (
                <Card key={activity.id} className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all duration-200 rounded-xl cursor-pointer shadow-sm">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardContent className="p-5 relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
                          {React.cloneElement(getActivityIcon(activity.activity_type), { className: "h-5 w-5 text-white dark:text-gray-900" })}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-950 dark:text-white text-[14px]">{activity.title}</h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-normal bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                              Dokončeno
                            </span>
                          </div>
                          
                          {activity.description && (
                            <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-3 font-normal">{activity.description}</p>
                          )}
                          
                          <div className="flex items-center gap-4 text-[11px] text-gray-500 dark:text-gray-400 font-normal">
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
                        {isMarketplaceActivity(activity) ? (
                          <Button 
                            size="sm" 
                            variant="default"
                            onClick={() => handleActivityClick(activity)}
                            className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 rounded-lg h-9 px-4 shadow-sm text-[12px] font-semibold"
                          >
                            <Brain className="h-4 w-4 mr-1.5" />
                            Otevřít analýzu
                          </Button>
                        ) : activity.activity_type === 'quick_function' && activity.metadata ? (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleActivityClick(activity)}
                            className="rounded-lg h-9 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 text-[12px] font-normal"
                          >
                            <Eye className="h-4 w-4 mr-1.5" />
                            Zobrazit výsledek
                          </Button>
                        ) : activity.metadata ? (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleActivityClick(activity)}
                            className="rounded-lg h-9 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 text-[12px] font-normal"
                          >
                            <Eye className="h-4 w-4 mr-1.5" />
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

        <TabsContent value="outputs">
          {isLoadingHistory ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 dark:border-slate-400 border-t-transparent mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Načítám výstupy...</p>
            </div>
          ) : getOutputItems().length === 0 ? (
            <div className="relative overflow-hidden text-center py-12 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10">
                <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                <p className="text-gray-950 dark:text-white font-semibold mb-2 text-[15px]">Zatím nemáte žádné výstupy</p>
                <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                  Výstupy z agentů a rychlých funkcí se zde zobrazí po jejich použití
                </p>
              </div>
            </div>
          ) : (
                         <div className="space-y-3">
               {getOutputItems().map((item) => (
                 <Card key={item.id} className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all duration-200 rounded-xl shadow-sm">
                   {/* Subtle decorative element */}
                   <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                   
                   <CardContent className="p-5 relative z-10">
                     <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
                        {React.cloneElement(getOutputIcon(item.source_type), { className: "h-4 w-4 text-white dark:text-gray-900" })}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-950 dark:text-white text-[14px] truncate mb-2">
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-normal bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                {item.type === 'agent_output' ? 'Agent' : 'Rychlá funkce'}
                              </span>
                              <span className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
                                {new Date(item.created_at).toLocaleDateString('cs-CZ', {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex gap-1.5 flex-shrink-0">
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => viewOutputDetail(item)}
                              className="text-[12px] h-8 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 font-normal"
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
                                className="text-[12px] h-8 w-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 p-0"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </Button>
                            )}
                          </div>
                        </div>
                        
                                                 <div className="bg-white dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                           <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed overflow-hidden font-normal" style={{ 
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