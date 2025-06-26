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
  Hand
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

// **RYCHLOST**: Skeleton komponenta pro instant UI
const QuickStatsSkeleton = () => (
  <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="p-4 text-center bg-card rounded-xl border border-border">
        <div className="h-6 bg-muted animate-pulse rounded mb-1"></div>
        <div className="h-3 bg-muted animate-pulse rounded w-16 mx-auto"></div>
      </div>
    ))}
  </div>
);

const RecentActivitiesSkeleton = () => (
  <div className="space-y-3">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
        <div className="w-8 h-8 bg-muted animate-pulse rounded-full"></div>
        <div className="flex-1">
          <div className="h-4 bg-muted animate-pulse rounded mb-1"></div>
          <div className="h-3 bg-muted animate-pulse rounded w-24"></div>
        </div>
      </div>
    ))}
  </div>
);

// **OPTIMALIZACE**: Rychlé loading states
const QuickActionsPlaceholder = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[...Array(2)].map((_, i) => (
      <div key={i} className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-muted animate-pulse rounded-lg"></div>
          <div className="flex-1">
            <div className="h-5 bg-muted animate-pulse rounded mb-1"></div>
            <div className="h-3 bg-muted animate-pulse rounded w-3/4"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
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

  // Getting started steps - nyní použijeme skutečný progress
  const gettingStartedSteps = [
    {
      id: 'data',
      title: 'Nahrajte data',
      description: 'Dokumenty pro personalizaci',
      icon: Upload,
      action: () => navigate('/dashboard/moje-data'),
      completed: progress.hasUploadedData,
      color: 'bg-green-600'
    },
    {
      id: 'functions',
      title: 'Rychlé funkce',
      description: 'Jednoduché AI nástroje',
      icon: Zap,
      action: () => navigate('/dashboard/rychle-funkce'),
      completed: progress.hasUsedQuickFunctions,
      color: 'bg-blue-600'
    },
    {
      id: 'agent',
      title: 'Vytvořte agenta',
      description: 'Specializovaný asistent',
      icon: Brain,
      action: () => navigate('/dashboard/vytvorit-agenta'),
      completed: progress.hasCreatedAgent,
      color: 'bg-purple-600'
    },
    {
      id: 'community',
      title: 'Komunita',
      description: 'Sdílejte zkušenosti',
      icon: Users,
      action: () => navigate('/dashboard/komunita'),
      completed: progress.hasParticipatedInCommunity,
      color: 'bg-orange-600'
    }
  ];

  const completedSteps = progress.completedSteps;

  // Get the most relevant quick actions for the user
  const getQuickActions = () => {
    const hasData = uploadedFiles.length > 0 || userUrls.length > 0 || userTexts.length > 0;
    const hasUsedFunctions = quickFunctionHistory.length > 0;

    // For new users - show getting started actions
    if (isNewUser) {
      return [
        {
          title: 'Rychlé funkce',
          description: 'Začněte s AI nástroji',
          action: () => navigate('/dashboard/rychle-funkce'),
          icon: <Zap className="h-5 w-5" />,
          color: 'bg-blue-600',
          highlight: true
        },
        {
          title: 'Nahrajte data',
          description: 'Pro lepší personalizaci',
          action: () => navigate('/dashboard/moje-data'),
          icon: <Upload className="h-5 w-5" />,
          color: 'bg-green-600',
          highlight: false
        }
      ];
    }

    // For returning users - personalized based on their usage
    const actions = [];

    if (hasData && !hasUsedFunctions) {
      actions.push({
        title: 'Využijte svá data',
        description: 'Vyzkoušejte AI funkce',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <Sparkles className="h-5 w-5" />,
        color: 'bg-purple-600',
        highlight: true
      });
    } else {
      actions.push({
        title: 'AI funkce',
        description: 'Pokračujte v práci',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <Zap className="h-5 w-5" />,
        color: 'bg-blue-600',
        highlight: true
      });
    }

    // Second action based on use cases
    const useCases = userOnboardingData?.use_cases || [];
    if (useCases.includes('marketing')) {
      actions.push({
        title: 'Marketing obsah',
        description: 'Texty a kreativy',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <Target className="h-5 w-5" />,
        color: 'bg-orange-600',
        highlight: false
      });
    } else if (useCases.includes('content')) {
      actions.push({
        title: 'Tvorba obsahu',
        description: 'Články a texty',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <FileText className="h-5 w-5" />,
        color: 'bg-green-600',
        highlight: false
      });
    } else {
      actions.push({
        title: 'Vytvořit agenta',
        description: 'Specializovaný AI asistent',
        action: () => navigate('/dashboard/vytvorit-agenta'),
        icon: <Brain className="h-5 w-5" />,
        color: 'bg-purple-600',
        highlight: false
      });
    }

    return actions;
  };

  const quickActions = getQuickActions();

  // **OPTIMALIZACE**: Conditional rendering pro immediate UI
  const OverviewContent = () => (
    <div className="space-y-8">
      {/* **OPTIMALIZACE**: Personalized greeting se zobrazí okamžitě */}
      <PersonalizedGreeting user={user} userOnboardingData={userOnboardingData} />

      {/* **RYCHLOST**: Quick stats s fallback loading */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-6">Rychlý přehled</h2>
        {isLoadingActivities && isLoadingHistory ? (
          <QuickStatsSkeleton />
        ) : (
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className={cn("p-4 text-center rounded-xl border", commonThemeClasses.card)}>
              <div className="text-2xl font-bold">{uploadedFiles.length + userUrls.length + userTexts.length}</div>
              <div className="text-sm text-muted-foreground">Dokumenty</div>
            </div>
            <div className={cn("p-4 text-center rounded-xl border", commonThemeClasses.card)}>
              <div className="text-2xl font-bold">{quickFunctionHistory.length}</div>
              <div className="text-sm text-muted-foreground">Rychlé funkce</div>
            </div>
            <div className={cn("p-4 text-center rounded-xl border", commonThemeClasses.card)}>
              <div className="text-2xl font-bold">{userActivities.length}</div>
              <div className="text-sm text-muted-foreground">Aktivity</div>
            </div>
          </div>
        )}
      </div>

      {/* **OPTIMALIZACE**: Quick actions s immediate fallback */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Rychlé akce</h3>
        {isLoadingActivities ? (
          <QuickActionsPlaceholder />
        ) : (
          // Render quick actions based on user state
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <Card 
                key={index}
                onClick={action.action}
                className={`group cursor-pointer transition-all duration-200 hover:shadow-lg border ${
                  action.highlight 
                    ? 'ring-2 ring-primary/20 bg-primary/5 hover:ring-primary/30 border-primary/20' 
                    : 'hover:shadow-md border-border hover:border-border/80 bg-card'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${action.color} text-white flex items-center justify-center shadow-sm`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-card-foreground mb-1">{action.title}</h4>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* **OPTIMALIZACE**: Recent activities s progressive loading */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Nedávné aktivity</h3>
        {isLoadingActivities ? (
          <RecentActivitiesSkeleton />
        ) : userActivities.length > 0 ? (
          <div className="space-y-3">
            {userActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{activity.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(activity.created_at).toLocaleDateString('cs-CZ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-8 text-muted-foreground">
            <Hand className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Zatím žádné aktivity</p>
            <p className="text-sm">Začněte používáním rychlých funkcí</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* **OPTIMALIZACE**: Personalized greeting se zobrazí okamžitě */}
      <div className="pt-8 pb-4">
        <OverviewContent />
      </div>

      {/* Getting Started Steps - Minimalistic */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">Začínáme</h3>
          <p className="text-muted-foreground text-sm">
            {completedSteps === 4 ? 'Skvěle! Máte hotovo 🎉' : `${completedSteps}/4 kroků dokončeno`}
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {/* Progress bar */}
          <div className="w-full bg-muted rounded-full h-2 mb-6">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress.percentageComplete}%` }}
            ></div>
          </div>
          
          {/* Steps grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {gettingStartedSteps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <button
                  key={step.id}
                  onClick={step.action}
                  className={`group p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    step.completed 
                      ? 'bg-green-500/10 border-green-500/30 hover:bg-green-500/15' 
                      : 'bg-muted/50 border-border hover:bg-muted/70 hover:border-border/80'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg ${step.color} text-white flex items-center justify-center text-sm font-bold`}>
                      {step.completed ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    {step.completed && (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    )}
                  </div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simple Progress for New Users */}
      {isNewUser && (
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/20">
          <div className="text-center max-w-md mx-auto">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Vítejte v Mai.cz!</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Začněte s rychlými funkcemi a objevte sílu AI pro vaši práci
            </p>
            <Button 
              onClick={() => navigate('/dashboard/rychle-funkce')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
            >
              Začít používat AI
            </Button>
          </div>
        </div>
      )}

      {/* Minimal Stats - Only for Active Users */}
      {!isNewUser && (
        <>
          {/* **RYCHLOST**: Skeleton loading when data not ready */}
          {(isLoadingActivities || isLoadingHistory || (uploadedFiles.length === 0 && userUrls.length === 0 && userTexts.length === 0)) ? (
            <QuickStatsSkeleton />
          ) : (
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4">
              <button 
                onClick={() => navigate('/dashboard/moje-data')}
                className="group p-4 text-center bg-card hover:bg-muted rounded-xl border border-border transition-colors"
              >
                <div className="text-2xl font-bold text-foreground mb-1">
                  {uploadedFiles.length + userUrls.length + userTexts.length}
                </div>
                <div className="text-xs text-muted-foreground group-hover:text-foreground">
                  Uložená data
                </div>
              </button>
              
              <button 
                onClick={() => navigate('/dashboard/rychle-funkce')}
                className="group p-4 text-center bg-primary/10 hover:bg-primary/20 rounded-xl border border-primary/20 transition-colors"
              >
                <div className="text-2xl font-bold text-primary mb-1">
                  {quickFunctionHistory.length}
                </div>
                <div className="text-xs text-primary group-hover:text-primary-foreground">
                  AI funkce
                </div>
              </button>
              
              <button 
                onClick={() => navigate('/dashboard/historie')}
                className="group p-4 text-center bg-card hover:bg-muted rounded-xl border border-border transition-colors"
              >
                <div className="text-2xl font-bold text-foreground mb-1">
                  {totalActivities}
                </div>
                <div className="text-xs text-muted-foreground group-hover:text-foreground">
                  Aktivity
                </div>
              </button>
            </div>
          )}
        </>
      )}

      {/* Secondary Navigation */}
      <div className="pt-4 border-t border-border">
        <div className="flex justify-center gap-6 text-sm">
          <button 
            onClick={() => navigate('/dashboard/komunita')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Hand className="h-4 w-4" />
            Představte se 👋
          </button>
          <button 
            onClick={() => navigate('/dashboard/moje-data')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Upload className="h-4 w-4" />
            Nahrajte svá data 🔒
          </button>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage; 