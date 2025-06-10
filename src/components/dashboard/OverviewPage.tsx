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
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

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

interface OverviewPageProps {
  user: any;
  uploadedFiles: UploadedFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  userActivities: UserActivity[];
  quickFunctionHistory: QuickFunctionHistory[];
  isLoadingActivities: boolean;
  isLoadingHistory: boolean;
}

const OverviewPage = ({
  user,
  uploadedFiles,
  userUrls,
  userTexts,
  userActivities,
  quickFunctionHistory,
  isLoadingActivities,
  isLoadingHistory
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
        title: `${func.function_title} vygenerován`,
        description: `Vytvořen obsah pomocí ${func.function_type}`,
        activity_type: 'quick_function',
        created_at: func.created_at,
        type: 'quick_function',
        timestamp: new Date(func.created_at).getTime()
      }))
    ];
    
    return combinedActivities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 6);
  };

  const allActivities = getAllActivities();

  // Check if user is new (always show for now, or when they have less than 5 total activities)
  const isNewUser = allActivities.length < 5;

  const gettingStartedSteps = [
    {
      id: 'community',
      title: 'Představte se',
      description: 'Připojte se k našim uživatelům a sdílejte zkušenosti',
      icon: Users,
      action: () => navigate('/dashboard/komunita'),
      completed: false,
      color: 'from-blue-500 to-cyan-500',
      number: 1
    },
    {
      id: 'data',
      title: 'Nahrajte data',
      description: 'Přidejte dokumenty pro personalizované AI agenty',
      icon: Upload,
      action: () => navigate('/dashboard/moje-data'),
      completed: uploadedFiles.length > 0 || userUrls.length > 0 || userTexts.length > 0,
      color: 'from-green-500 to-emerald-500',
      number: 2
    },
    {
      id: 'functions',
      title: 'Vyzkoušejte rychlé funkce',
      description: 'Začněte s jednoduchými AI nástroji',
      icon: Zap,
      action: () => navigate('/dashboard/rychle-funkce'),
      completed: quickFunctionHistory.length > 0,
      color: 'from-orange-500 to-yellow-500',
      number: 3
    },
    {
      id: 'agent',
      title: 'Použijte agenta',
      description: 'Vytvořte specializovaného AI asistenta',
      icon: Target,
      action: () => navigate('/dashboard/vytvorit-agenta'),
      completed: false,
      color: 'from-purple-500 to-pink-500',
      number: 4
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Vítejte zpět, {user?.user_metadata?.first_name || "Agente"}! 👋
        </h2>
        <p className="text-gray-600 text-lg">
          Zde je přehled vašich AI projektů a aktivit
        </p>
      </div>

      {/* Getting Started Section */}
      {isNewUser && (
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Začínáme - Váš rychlý start
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-800 mb-6 font-medium">
              Dokončte tyto kroky a naplno využijte potenciál AI pro váš byznys
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gettingStartedSteps.map((step, index) => (
                <div
                  key={step.id}
                  onClick={step.action}
                  className="group p-5 rounded-xl border-2 border-white bg-white hover:bg-blue-50 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-200"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg bg-gradient-to-r ${step.color} shadow-md`}>
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-gray-900">{step.title}</h4>
                        {step.completed && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="group hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/dashboard/moje-data')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3 text-slate-900">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Brain className="h-5 w-5 text-slate-600" />
              </div>
              Uložená data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 mb-1">
              {uploadedFiles.length + userUrls.length + userTexts.length}
            </div>
            <p className="text-slate-600 text-sm">souborů, URL a textů</p>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/dashboard/rychle-funkce')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3 text-slate-900">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Zap className="h-5 w-5 text-slate-600" />
              </div>
              Rychlé funkce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 mb-1">
              {quickFunctionHistory.length}
            </div>
            <p className="text-slate-600 text-sm">vygenerovaných obsahů</p>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/dashboard/historie')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-3 text-slate-900">
              <div className="p-2 bg-slate-100 rounded-lg">
                <BarChart3 className="h-5 w-5 text-slate-600" />
              </div>
              Celkové aktivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 mb-1">
              {userActivities.length + quickFunctionHistory.length}
            </div>
            <p className="text-slate-600 text-sm">provedených akcí</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <BarChart3 className="h-5 w-5 text-slate-600" />
              </div>
              Nedávné aktivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(isLoadingActivities || isLoadingHistory) ? (
              <div className="text-center py-6">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-3"></div>
                <p className="text-sm text-gray-500">Načítám aktivity...</p>
              </div>
            ) : allActivities.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-1 font-medium">Zatím nemáte žádné aktivity</p>
                <p className="text-sm text-gray-400">
                  Začněte nahráním dat nebo použitím rychlých funkcí
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {allActivities.map((activity) => (
                  <div key={`${activity.type}-${activity.id}`} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                      activity.activity_type === 'file_upload' ? 'bg-green-100' :
                      activity.activity_type === 'url_add' ? 'bg-blue-100' :
                      activity.activity_type === 'text_add' ? 'bg-purple-100' :
                      activity.activity_type === 'quick_function' ? 'bg-orange-100' :
                      activity.activity_type === 'data_delete' ? 'bg-red-100' :
                      'bg-gray-100'
                    }`}>
                      <div className={`w-3 h-3 rounded-full ${
                        activity.activity_type === 'file_upload' ? 'bg-green-500' :
                        activity.activity_type === 'url_add' ? 'bg-blue-500' :
                        activity.activity_type === 'text_add' ? 'bg-purple-500' :
                        activity.activity_type === 'quick_function' ? 'bg-orange-500' :
                        activity.activity_type === 'data_delete' ? 'bg-red-500' :
                        'bg-gray-500'
                      }`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate group-hover:text-gray-800">{activity.title}</p>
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
                {allActivities.length >= 6 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full mt-4 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                    onClick={() => navigate("/dashboard/historie")}
                  >
                    Zobrazit všechny aktivity
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Zap className="h-5 w-5 text-slate-600" />
              </div>
              Rychlé akce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button 
                onClick={() => navigate("/dashboard/vytvorit-agenta")}
                className="w-full justify-start bg-slate-900 hover:bg-slate-800 text-white" 
                variant="default"
              >
                <Plus className="h-4 w-4 mr-3" />
                Vytvořit nového agenta
              </Button>
              <Button 
                onClick={() => navigate("/dashboard/rychle-funkce")}
                className="w-full justify-start" 
                variant="outline"
              >
                <Zap className="h-4 w-4 mr-3" />
                Rychlé AI funkce
              </Button>
              <Button 
                onClick={() => navigate("/dashboard/moje-data")}
                className="w-full justify-start" 
                variant="outline"
              >
                <Database className="h-4 w-4 mr-3" />
                Nahrát data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OverviewPage; 