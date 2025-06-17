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

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Personalized Greeting */}
      <div className="pt-8 pb-4">
        <PersonalizedGreeting 
          user={user}
          lastActivity={userActivities[0]?.created_at}
          quickFunctionCount={quickFunctionHistory.length}
        />
      </div>

      {/* Quick Actions - Primary CTAs */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Kam chcete pokračovat?</h3>
          <p className="text-gray-600 text-sm">Vyberte si, co vás zajímá nejvíce</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {quickActions.map((action, index) => (
            <Card 
              key={index}
              onClick={action.action}
              className={`group cursor-pointer transition-all duration-200 hover:shadow-lg ${
                action.highlight 
                  ? 'ring-2 ring-blue-200 bg-blue-50/30 hover:ring-blue-300' 
                  : 'hover:shadow-md border-gray-200 hover:border-gray-300'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${action.color} text-white flex items-center justify-center shadow-sm`}>
                    {action.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{action.title}</h4>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Getting Started Steps - Minimalistic */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Začínáme</h3>
          <p className="text-gray-600 text-sm">
            {completedSteps === 4 ? 'Skvěle! Máte hotovo 🎉' : `${completedSteps}/4 kroků dokončeno`}
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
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
                      ? 'bg-green-50 border-green-200 hover:bg-green-100' 
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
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
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-gray-600">{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simple Progress for New Users */}
      {isNewUser && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
          <div className="text-center max-w-md mx-auto">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Vítejte v Mai.cz!</h3>
            <p className="text-gray-600 text-sm mb-4">
              Začněte s rychlými funkcemi a objevte sílu AI pro vaši práci
            </p>
            <Button 
              onClick={() => navigate('/dashboard/rychle-funkce')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6"
            >
              Začít používat AI
            </Button>
          </div>
        </div>
      )}

      {/* Minimal Stats - Only for Active Users */}
      {!isNewUser && (
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4">
          <button 
            onClick={() => navigate('/dashboard/moje-data')}
            className="group p-4 text-center bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {uploadedFiles.length + userUrls.length + userTexts.length}
            </div>
            <div className="text-xs text-gray-600 group-hover:text-gray-700">
              Uložená data
            </div>
          </button>
          
          <button 
            onClick={() => navigate('/dashboard/rychle-funkce')}
            className="group p-4 text-center bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
          >
            <div className="text-2xl font-bold text-blue-900 mb-1">
              {quickFunctionHistory.length}
            </div>
            <div className="text-xs text-blue-700 group-hover:text-blue-800">
              AI funkce
            </div>
          </button>
          
          <button 
            onClick={() => navigate('/dashboard/historie')}
            className="group p-4 text-center bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {totalActivities}
            </div>
            <div className="text-xs text-gray-600 group-hover:text-gray-700">
              Aktivity
            </div>
          </button>
        </div>
      )}

      {/* Secondary Navigation */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex justify-center gap-6 text-sm">
          <button 
            onClick={() => navigate('/dashboard/komunita')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Hand className="h-4 w-4" />
            Představte se 👋
          </button>
          <button 
            onClick={() => navigate('/dashboard/moje-data')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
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