import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Brain,
  Zap,
  FileText,
  ArrowRight,
  Sparkles,
  Upload,
  Target,
  Users,
  CheckCircle,
  Hand,
  TrendingUp,
  Database,
  BookOpen,
  Clock,
  Play,
  Star,
  Activity,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PersonalizedGreeting from './PersonalizedGreeting';
import { useOnboardingProgress } from "@/hooks/useOnboardingProgress";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";

interface UploadedFile {
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
  id: string;
}

interface UserUrl {
  id: string;
  url: string;
  title?: string;
  description?: string;
  content?: string;
  status: string;
  created_at: string;
}

interface UserText {
  id: string;
  title?: string;
  content: string;
  status: string;
  created_at: string;
}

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

interface UserOnboardingData {
  use_cases: string[];
  problems_expectations: string;
  company_info: any;
  phone_number: string;
  ai_preference: string;
  ai_savviness: string;
}

interface OverviewPageProps {
  user: any;
  uploadedFiles: UploadedFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  userActivities: UserActivity[];
  quickFunctionHistory: QuickFunctionHistory[];
  isLoadingActivities: boolean;
  isLoadingHistory: boolean;
  userOnboardingData?: UserOnboardingData | null;
}

// Spotify-like loading skeletons
const HeroSkeleton = () => (
  <div className="w-full h-64 bg-gradient-to-br from-muted/50 to-muted/30 rounded-3xl animate-pulse"></div>
);

const TileSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("bg-muted/50 rounded-2xl animate-pulse", className)}></div>
);

const OverviewPage = ({
  user,
  uploadedFiles,
  userUrls,
  userTexts,
  userActivities,
  quickFunctionHistory,
  isLoadingActivities,
  isLoadingHistory,
  userOnboardingData
}: OverviewPageProps) => {
  const navigate = useNavigate();
  const { progress, isLoading: isLoadingProgress } = useOnboardingProgress();

  // Check if user is new (less than 3 activities)
  const totalActivities = userActivities.length + quickFunctionHistory.length;
  const isNewUser = totalActivities < 3;

  // Stats for the main tiles
  const stats = {
    totalData: uploadedFiles.length + userUrls.length + userTexts.length,
    quickFunctions: quickFunctionHistory.length,
    activities: userActivities.length,
    completedSteps: progress.completedSteps
  };

  // Main action tiles in Spotify-like layout
  const mainTiles = [
    {
      id: 'agents',
      title: 'AI Agenti',
      subtitle: 'Specializované asistenty',
      count: 0,
      label: 'aktivních agentů',
      icon: <Brain className="h-8 w-8" />,
      gradient: 'from-emerald-600 to-emerald-700',
      bgGradient: 'bg-gradient-to-br from-emerald-50/80 to-green-50/60 dark:from-slate-800/30 dark:to-slate-900/50',
      borderColor: 'border-emerald-100 dark:border-slate-700/50',
      action: () => navigate('/dashboard/vytvorit-agenta'),
      size: 'large'
    },
    {
      id: 'quick-functions',
      title: 'Rychlé Funkce',
      subtitle: 'AI nástroje pro každodenní práci',
      count: stats.quickFunctions,
      label: 'použitých funkcí',
      icon: <Zap className="h-8 w-8" />,
      gradient: 'from-slate-600 to-slate-700',
      bgGradient: 'bg-gradient-to-br from-slate-50/80 to-gray-50/60 dark:from-slate-800/30 dark:to-slate-900/50',
      borderColor: 'border-slate-100 dark:border-slate-700/50',
      action: () => navigate('/dashboard/rychle-funkce'),
      size: 'large'
    },
    {
      id: 'brand-profile',
      title: 'Moje značka',
      subtitle: 'Profil a identita značky',
      count: stats.totalData,
      label: 'uložených souborů',
      icon: <Database className="h-6 w-6" />,
      gradient: 'from-indigo-600 to-indigo-700',
      bgGradient: 'bg-gradient-to-br from-indigo-50/80 to-blue-50/60 dark:from-slate-800/20 dark:to-slate-800/40',
      borderColor: 'border-indigo-100 dark:border-slate-700/40',
      action: () => navigate('/dashboard/moje-znacka'),
      size: 'medium'
    },
    {
      id: 'community',
      title: 'Komunita',
      subtitle: 'Sdílejte a objevujte',
      count: 0,
      label: 'příspěvků',
      icon: <Users className="h-6 w-6" />,
      gradient: 'from-amber-600 to-amber-700',
      bgGradient: 'bg-gradient-to-br from-amber-50/80 to-orange-50/60 dark:from-slate-800/20 dark:to-slate-800/40',
      borderColor: 'border-amber-100 dark:border-slate-700/40',
      action: () => navigate('/dashboard/komunita'),
      size: 'medium'
    },
    {
      id: 'academy',
      title: 'Akademie',
      subtitle: 'Vzdělávání a kurzy',
      count: 0,
      label: 'dokončených kurzů',
      icon: <BookOpen className="h-6 w-6" />,
      gradient: 'from-rose-600 to-rose-700',
      bgGradient: 'bg-gradient-to-br from-rose-50/80 to-pink-50/60 dark:from-slate-800/20 dark:to-slate-800/40',
      borderColor: 'border-rose-100 dark:border-slate-700/40',
      action: () => navigate('/dashboard/akademie'),
      size: 'medium'
    },
    {
      id: 'activities',
      title: 'Aktivity',
      subtitle: 'Vaše historie',
      count: stats.activities,
      label: 'záznamů',
      icon: <Activity className="h-6 w-6" />,
      gradient: 'from-cyan-600 to-cyan-700',
      bgGradient: 'bg-gradient-to-br from-cyan-50/80 to-blue-50/60 dark:from-slate-800/20 dark:to-slate-800/40',
      borderColor: 'border-cyan-100 dark:border-slate-700/40',
      action: () => navigate('/dashboard/historie'),
      size: 'small'
    }
  ];

  // Recent activities for the feed
  const recentActivities = userActivities.slice(0, 3);

  // Quick start recommendations
  const quickStartItems = [
    {
      title: 'Představte se v komunitě',
      description: 'Sdílejte svou zkušenost s ostatními členy',
      icon: <Globe className="h-5 w-5" />,
      color: 'text-emerald-600',
      action: () => navigate('/dashboard/komunita')
    },
    {
      title: 'Vyzkoušejte AI Grafik',
      description: 'Profesionální vizuální designér s 12 use-casy',
      icon: <Brain className="h-5 w-5" />,
      color: 'text-emerald-600',
      action: () => navigate('/dashboard/agent/ai-grafik')
    },
    {
      title: 'Vyzkoušejte LinkedIn Post',
      description: 'Vytvořte profesionální příspěvek za 30 sekund',
      icon: <Star className="h-5 w-5" />,
      color: 'text-slate-600',
      action: () => navigate('/dashboard/rychle-funkce?function=linkedin-post')
    },
    {
      title: 'Nahrajte první dokument',
      description: 'Personalizujte AI podle vašich potřeb',
      icon: <Upload className="h-5 w-5" />,
      color: 'text-indigo-600',
      action: () => navigate('/dashboard/moje-data')
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Spotify-like */}
      <div className="px-6 lg:px-8 pt-8 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Personalized Hero */}
          <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 p-8 lg:p-12 mb-8 border border-slate-200 dark:border-slate-700">
            <div className="relative z-10">
              <PersonalizedGreeting 
                user={user} 
                quickFunctionCount={stats.quickFunctions}
              />
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate('/dashboard/rychle-funkce')}
                  size="lg"
                  className="bg-slate-800 hover:bg-slate-900 dark:bg-white/90 dark:hover:bg-white text-white dark:text-slate-900 font-semibold px-8 py-3 rounded-full shadow-lg"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Začít s AI
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/moje-data')}
                  size="lg"
                  variant="outline"
                  className="border-slate-300 bg-white/50 hover:bg-white/80 text-slate-700 dark:border-white/30 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white backdrop-blur-sm px-8 py-3 rounded-full"
                >
                  <Upload className="h-5 w-5 mr-2" />
                  Nahrát data
                </Button>
              </div>
            </div>
          </div>

          {/* Main Tiles Grid - Spotify-like */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Large Primary Tiles */}
            <div className="lg:col-span-2 space-y-6">
              {mainTiles.filter(tile => tile.size === 'large').map((tile) => (
                <Card 
                  key={tile.id}
                  onClick={tile.action}
                  className={cn(
                    "group cursor-pointer transition-all duration-300 hover:shadow-xl overflow-hidden",
                    tile.bgGradient,
                    "border", tile.borderColor,
                    "h-40 hover:scale-[1.02] transform"
                  )}
                >
                  <CardContent className="p-8 h-full flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={cn(
                          "w-16 h-16 rounded-2xl bg-gradient-to-br text-white flex items-center justify-center shadow-lg",
                          tile.gradient
                        )}>
                          {tile.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">{tile.title}</h3>
                          <p className="text-sm text-muted-foreground">{tile.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-foreground">{tile.count}</span>
                        <span className="text-muted-foreground text-xs">{tile.label}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Medium & Small Tiles - All same height */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {mainTiles.filter(tile => tile.size !== 'large').map((tile) => (
                <Card 
                  key={tile.id}
                  onClick={tile.action}
                  className={cn(
                    "group cursor-pointer transition-all duration-300 hover:shadow-lg overflow-hidden",
                    tile.bgGradient,
                    "border", tile.borderColor,
                    "h-40 hover:scale-[1.02] transform"
                  )}
                >
                  <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3">
                      <div className={cn(
                        "w-14 h-14 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-md",
                        tile.gradient
                      )}>
                        {React.cloneElement(tile.icon, { className: "h-7 w-7" })}
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{tile.title}</h3>
                      <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{tile.subtitle}</p>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-foreground">{tile.count}</span>
                        <span className="text-xs text-muted-foreground">{tile.label}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Bottom Section - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {/* Recent Activities */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Nedávná aktivita</h2>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/dashboard/historie')}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Zobrazit vše
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              
              {isLoadingActivities ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <TileSkeleton key={i} className="h-20" />
                  ))}
                </div>
              ) : recentActivities.length > 0 ? (
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <Card key={activity.id} className="bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 text-white flex items-center justify-center shadow-md">
                            <Sparkles className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-1">{activity.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {new Date(activity.created_at).toLocaleDateString('cs-CZ', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <div className="text-muted-foreground">
                            <Clock className="h-4 w-4" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card/30 backdrop-blur-sm border-dashed border-border/50">
                  <CardContent className="p-12 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Activity className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Zatím žádné aktivity</h3>
                    <p className="text-muted-foreground mb-6">Začněte používáním AI funkcí a sledujte svůj pokrok</p>
                    <Button 
                      onClick={() => navigate('/dashboard/rychle-funkce')}
                      className="bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Začít teď
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Quick Start Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Rychlý start</h2>
                <div className="space-y-4">
                  {quickStartItems.map((item, index) => (
                    <Card 
                      key={index}
                      onClick={item.action}
                      className="group cursor-pointer bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 hover:shadow-lg transition-all duration-200"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={cn("w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center", item.color)}>
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-1 text-sm">{item.title}</h4>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Progress Card */}
                <Card className="mt-6 bg-gradient-to-br from-slate-50/80 to-slate-100/80 dark:from-primary/10 dark:to-primary/20 border-slate-200/50 dark:border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 dark:from-primary dark:to-primary/80 rounded-xl flex items-center justify-center text-white">
                        <Target className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Váš pokrok</h3>
                        <p className="text-sm text-muted-foreground">{progress.percentageComplete}% dokončeno</p>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-slate-600 to-slate-700 dark:from-primary dark:to-primary/80 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progress.percentageComplete}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage; 