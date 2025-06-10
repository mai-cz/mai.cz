import { useNavigate } from "react-router-dom";
import {
  Brain,
  Database,
  Zap,
  BarChart3,
  FileText,
  Plus,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Upload,
  Target,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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

  // Kombinuj user activities a quick function history
  const getAllActivities = () => {
    const combinedActivities = [
      ...userActivities.map(activity => ({
        ...activity,
        type: 'user_activity',
        timestamp: new Date(activity.created_at).getTime()
      })),
      ...quickFunctionHistory.map(func => ({
        id: func.id,
        title: `${func.function_title}`,
        description: `${func.function_type}`,
        activity_type: 'quick_function',
        created_at: func.created_at,
        type: 'quick_function',
        timestamp: new Date(func.created_at).getTime()
      }))
    ];
    
    return combinedActivities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 4);
  };

  const allActivities = getAllActivities();

  // Check if user is new (less than 5 total activities)
  const isNewUser = allActivities.length < 5;

  // Get simplified personalized recommendations
  const getPersonalizedRecommendations = () => {
    if (!userOnboardingData?.use_cases?.length) {
      return [
        {
          title: 'Vyzkoušejte rychlé funkce',
          description: 'Začněte s AI nástroji',
          action: () => navigate('/dashboard/rychle-funkce'),
          icon: <Zap className="h-4 w-4" />,
          color: 'bg-blue-500'
        },
        {
          title: 'Vytvořte AI agenta',
          description: 'Specializovaný asistent',
          action: () => navigate('/dashboard/vytvorit-agenta'),
          icon: <Brain className="h-4 w-4" />,
          color: 'bg-purple-500'
        }
      ];
    }

    const recommendations = [];
    const useCases = userOnboardingData.use_cases;

    if (useCases.includes('marketing')) {
      recommendations.push({
        title: 'Marketing obsah',
        description: 'LinkedIn, reklamy, články',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <Target className="h-4 w-4" />,
        color: 'bg-purple-500'
      });
    }

    if (useCases.includes('customer-service')) {
      recommendations.push({
        title: 'Zákaznický servis',
        description: 'Email odpovědi, FAQ',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <Zap className="h-4 w-4" />,
        color: 'bg-blue-500'
      });
    }

    if (useCases.includes('content')) {
      recommendations.push({
        title: 'Tvorba obsahu',
        description: 'Blog, prezentace',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <FileText className="h-4 w-4" />,
        color: 'bg-green-500'
      });
    }

    if (useCases.includes('automation') || useCases.includes('data-analysis')) {
      recommendations.push({
        title: 'Analýza dat',
        description: 'Reporty, transkripce',
        action: () => navigate('/dashboard/rychle-funkce'),
        icon: <BarChart3 className="h-4 w-4" />,
        color: 'bg-orange-500'
      });
    }

    // Always add create agent
    if (recommendations.length < 2) {
      recommendations.push({
        title: 'Vytvořte AI agenta',
        description: 'Specializovaný asistent',
        action: () => navigate('/dashboard/vytvorit-agenta'),
        icon: <Brain className="h-4 w-4" />,
        color: 'bg-red-500'
      });
    }

    return recommendations.slice(0, 2); // Max 2
  };

  const personalizedRecommendations = getPersonalizedRecommendations();

  const totalData = uploadedFiles.length + userUrls.length + userTexts.length;
  const totalActivities = userActivities.length + quickFunctionHistory.length;

  // Compact getting started steps
  const gettingStartedSteps = [
    {
      id: 'data',
      title: 'Nahrajte data',
      description: 'Dokumenty pro personalizaci',
      icon: Upload,
      action: () => navigate('/dashboard/moje-data'),
      completed: uploadedFiles.length > 0 || userUrls.length > 0 || userTexts.length > 0,
      color: 'bg-green-500'
    },
    {
      id: 'functions',
      title: 'Rychlé funkce',
      description: 'Jednoduché AI nástroje',
      icon: Zap,
      action: () => navigate('/dashboard/rychle-funkce'),
      completed: quickFunctionHistory.length > 0,
      color: 'bg-blue-500'
    },
    {
      id: 'agent',
      title: 'Vytvořte agenta',
      description: 'Specializovaný asistent',
      icon: Brain,
      action: () => navigate('/dashboard/vytvorit-agenta'),
      completed: false,
      color: 'bg-purple-500'
    },
    {
      id: 'community',
      title: 'Komunita',
      description: 'Sdílejte zkušenosti',
      icon: Users,
      action: () => navigate('/dashboard/komunita'),
      completed: false,
      color: 'bg-orange-500'
    }
  ];

  const completedSteps = gettingStartedSteps.filter(step => step.completed).length;

  return (
    <div className="space-y-6">
      {/* Simplified Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Vítejte, {user?.user_metadata?.first_name || "Agente"}! 👋
        </h2>
        <p className="text-gray-600">
          Váš AI dashboard je připraven k použití
        </p>
      </div>

      {/* Main Action Cards - Most Important */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {personalizedRecommendations.map((rec, index) => (
          <Card 
            key={index}
            onClick={rec.action}
            className="group cursor-pointer hover:shadow-md transition-shadow duration-200 border-2 hover:border-blue-200"
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${rec.color} text-white flex items-center justify-center shadow-sm`}>
                  {rec.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{rec.title}</h3>
                  <p className="text-sm text-gray-600">{rec.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats - Compact */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
        <div className="text-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => navigate('/dashboard/moje-data')}>
          <div className="text-2xl font-bold text-gray-900">{totalData}</div>
          <div className="text-xs text-gray-600">Uložená data</div>
        </div>
        
        <div className="text-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => navigate('/dashboard/rychle-funkce')}>
          <div className="text-2xl font-bold text-gray-900">{quickFunctionHistory.length}</div>
          <div className="text-xs text-gray-600">AI funkce</div>
        </div>
        
        <div className="text-center p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => navigate('/dashboard/historie')}>
          <div className="text-2xl font-bold text-gray-900">{totalActivities}</div>
          <div className="text-xs text-gray-600">Aktivity</div>
        </div>
      </div>

      {/* Getting Started - Compact version for new users */}
      {isNewUser && (
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 max-w-4xl mx-auto">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-900">
                <Sparkles className="h-5 w-5 text-blue-600" />
                Začínáme - Váš rychlý start
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {completedSteps}/4 hotovo
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-800 mb-6 text-sm">
              Dokončte tyto kroky a naplno využijte potenciál AI
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {gettingStartedSteps.map((step, index) => (
                <div
                  key={step.id}
                  onClick={step.action}
                  className="group p-4 rounded-lg border-2 border-white bg-white hover:bg-blue-50 cursor-pointer transition-colors duration-200 hover:shadow-sm hover:border-blue-200"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg ${step.color} text-white flex items-center justify-center text-xs font-bold shadow-sm`}>
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 text-sm truncate">{step.title}</h4>
                        {step.completed && (
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity - Simplified */}
      {!isNewUser && allActivities.length > 0 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-gray-600" />
                <span className="text-lg">Nedávná aktivita</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate("/dashboard/historie")}
                className="text-xs"
              >
                Zobrazit vše
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {allActivities.map((activity) => (
                <div key={`${activity.type}-${activity.id}`} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.activity_type === 'file_upload' ? 'bg-green-500' :
                    activity.activity_type === 'url_add' ? 'bg-blue-500' :
                    activity.activity_type === 'text_add' ? 'bg-purple-500' :
                    activity.activity_type === 'quick_function' ? 'bg-orange-500' :
                    'bg-gray-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{activity.title}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(activity.created_at).toLocaleDateString('cs-CZ', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default OverviewPage; 