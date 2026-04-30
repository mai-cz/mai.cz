import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Brain,
  Zap,
  ArrowRight,
  Sparkles,
  Upload,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PersonalizedGreeting from './PersonalizedGreeting';
import { useOnboardingProgress } from "@/hooks/useOnboardingProgress";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import OutputCard from "@/components/studio/shared/OutputCard";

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
  const [studioOutputs, setStudioOutputs] = useState<any[]>([]);
  const [isLoadingStudioOutputs, setIsLoadingStudioOutputs] = useState(true);

  useEffect(() => {
    const loadStudioOutputs = async () => {
      if (!user?.id) return;
      
      try {
        const { data, error } = await supabase
          .from('studio_outputs')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'completed')
          .order('created_at', { ascending: false })
          .limit(6);
        
        if (!error && data) {
          setStudioOutputs(data);
        }
      } catch (err) {
        console.error('Error loading studio outputs:', err);
      } finally {
        setIsLoadingStudioOutputs(false);
      }
    };

    loadStudioOutputs();
  }, [user?.id]);

  const stats = {
    quickFunctions: quickFunctionHistory.length
  };

  // Main action tiles - Clean Spotify Style (only 2 main tiles)
  const mainTiles = [
    {
      id: 'agents',
      title: 'AI Agenti',
      subtitle: 'Specializované asistenty',
      count: 0,
      label: 'aktivních agentů',
      icon: <Brain className="h-8 w-8" />,
      action: () => navigate('/dashboard/vytvorit-agenta')
    },
    {
      id: 'quick-functions',
      title: 'AI Studio',
      subtitle: 'Tvorba textů, obrázků a videí',
      count: stats.quickFunctions,
      label: 'vytvořených obsahů',
      icon: <Zap className="h-8 w-8" />,
      action: () => navigate('/dashboard/studio')
    }
  ];

  // Recent activities for the feed - use studio outputs instead
  const recentStudioOutputs = studioOutputs.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section - Clean Spotify Style */}
      <div className="mb-8">
        <div className="max-w-7xl mx-auto">
          {/* Personalized Hero */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 p-8 lg:p-10 mb-8 border border-gray-200 dark:border-gray-800 shadow-sm">
            {/* Subtle decorative elements - 25% more intense */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-emerald-500/8 to-cyan-500/8 rounded-full -ml-12 -mb-12"></div>
            
            <div className="relative z-10">
              <PersonalizedGreeting 
                user={user} 
                quickFunctionCount={stats.quickFunctions}
              />
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => navigate('/dashboard/studio')}
                  size="lg"
                  className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 font-semibold px-8 h-11 rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Začít s AI
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/moje-data')}
                  size="lg"
                  variant="outline"
                  className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 h-11 rounded-lg"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Nahrát data
                </Button>
              </div>
            </div>
          </div>

          {/* Main Tiles - 2 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {mainTiles.map((tile) => (
              <Card 
                key={tile.id}
                onClick={tile.action}
                className="relative group cursor-pointer transition-all duration-200 hover:shadow-md bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-xl h-44 overflow-hidden shadow-sm"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-12 -mt-12"></div>
                
                <CardContent className="p-8 h-full flex flex-col justify-between relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm flex-shrink-0">
                      {React.cloneElement(tile.icon, { className: "h-8 w-8" })}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">{tile.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-normal">{tile.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-3xl font-bold text-gray-950 dark:text-white">{tile.count}</span>
                    <span className="text-gray-600 dark:text-gray-400 text-xs font-normal">{tile.label}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Studio Recent Outputs - Full Width */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Studio · Nedávné výstupy</h2>
              <Button 
                variant="ghost" 
                onClick={() => navigate('/dashboard/studio')}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white h-9 px-4 rounded-full"
              >
                Zobrazit vše
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            
            {isLoadingStudioOutputs ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                  <TileSkeleton key={i} className="h-64" />
                ))}
              </div>
            ) : recentStudioOutputs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentStudioOutputs.map((output) => (
                  <OutputCard 
                    key={output.id} 
                    output={output}
                  />
                ))}
              </div>
            ) : (
              <Card className="bg-white dark:bg-gray-900 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Zatím žádné výstupy</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Vytvořte svůj první text, obrázek nebo video v AI Studiu</p>
                  <Button
                    onClick={() => navigate('/dashboard/studio')}
                    className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-full h-10 px-6 font-semibold"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Začít teď
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage; 