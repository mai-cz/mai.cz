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
  <div className={cn("bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse", className)}></div>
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

  // Main action tiles - Clean Spotify Style
  const mainTiles = [
    {
      id: 'agents',
      title: 'AI Agenti',
      subtitle: 'Specializované asistenty',
      count: 0,
      label: 'aktivních agentů',
      icon: <Brain className="h-8 w-8" />,
      iconBg: 'bg-slate-700 dark:bg-slate-600',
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
      iconBg: 'bg-amber-600 dark:bg-amber-700',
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
      iconBg: 'bg-teal-600 dark:bg-teal-700',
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
      iconBg: 'bg-indigo-600 dark:bg-indigo-700',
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
      iconBg: 'bg-rose-600 dark:bg-rose-700',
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
      iconBg: 'bg-emerald-600 dark:bg-emerald-700',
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
      {/* Hero Section - Clean Spotify Style */}
      <div className="mb-8">
        <div className="max-w-7xl mx-auto">
          {/* Personalized Hero */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 p-8 lg:p-10 mb-8 border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="relative z-10">
              <PersonalizedGreeting 
                user={user} 
                quickFunctionCount={stats.quickFunctions}
              />
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  onClick={() => navigate('/dashboard/rychle-funkce')}
                  size="lg"
                  className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold px-8 h-12 rounded-full shadow-sm hover:shadow-md transition-all"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Začít s AI
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/moje-data')}
                  size="lg"
                  variant="outline"
                  className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 h-12 rounded-full"
                >
                  <Upload className="h-5 w-5 mr-2" />
                  Nahrát data
                </Button>
              </div>
            </div>
          </div>

          {/* Main Tiles Grid - Clean Spotify Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Large Primary Tiles */}
            <div className="lg:col-span-2 space-y-4">
              {mainTiles.filter(tile => tile.size === 'large').map((tile) => (
                <Card 
                  key={tile.id}
                  onClick={tile.action}
                  className="group cursor-pointer transition-all duration-200 hover:shadow-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl h-36 overflow-hidden"
                >
                  <CardContent className="p-6 h-full flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={cn(
                          "w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-sm",
                          tile.iconBg
                        )}>
                          {tile.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{tile.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{tile.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{tile.count}</span>
                        <span className="text-gray-600 dark:text-gray-400 text-xs">{tile.label}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Medium & Small Tiles */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mainTiles.filter(tile => tile.size !== 'large').map((tile) => (
                <Card 
                  key={tile.id}
                  onClick={tile.action}
                  className="group cursor-pointer transition-all duration-200 hover:shadow-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl h-36 overflow-hidden"
                >
                  <CardContent className="p-5 h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl text-white flex items-center justify-center shadow-sm",
                        tile.iconBg
                      )}>
                        {React.cloneElement(tile.icon, { className: "h-6 w-6" })}
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">{tile.title}</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{tile.subtitle}</p>
                      <div className="flex items-center gap-1">
                        <span className="text-xl font-bold text-gray-900 dark:text-white">{tile.count}</span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">{tile.label}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Bottom Section - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            {/* Recent Activities */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Nedávná aktivita</h2>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/dashboard/historie')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white h-9 px-4 rounded-full"
                >
                  Zobrazit vše
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              
              {isLoadingActivities ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <TileSkeleton key={i} className="h-20" />
                  ))}
                </div>
              ) : recentActivities.length > 0 ? (
                <div className="space-y-3">
                  {recentActivities.map((activity) => (
                    <Card key={activity.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors rounded-xl">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-slate-700 dark:bg-slate-600 text-white flex items-center justify-center shadow-sm">
                            <Sparkles className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{activity.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(activity.created_at).toLocaleDateString('cs-CZ', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <div className="text-gray-400 dark:text-gray-500">
                            <Clock className="h-4 w-4" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-white dark:bg-gray-900 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                  <CardContent className="p-12 text-center">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Activity className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Zatím žádné aktivity</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Začněte používáním AI funkcí a sledujte svůj pokrok</p>
                    <Button 
                      onClick={() => navigate('/dashboard/rychle-funkce')}
                      className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-full h-10 px-6 font-semibold"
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
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">Rychlý start</h2>
                <div className="space-y-3">
                  {quickStartItems.map((item, index) => (
                    <Card 
                      key={index}
                      onClick={item.action}
                      className="group cursor-pointer bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:shadow-md transition-all duration-200 rounded-xl"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">{item.title}</h4>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{item.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Progress Card */}
                <Card className="mt-5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-slate-700 dark:bg-slate-600 rounded-xl flex items-center justify-center text-white shadow-sm">
                        <Target className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Váš pokrok</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{progress.percentageComplete}% dokončeno</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                      <div 
                        className="bg-slate-700 dark:bg-slate-600 h-2 rounded-full transition-all duration-500"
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