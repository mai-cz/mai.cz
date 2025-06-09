import { useNavigate } from "react-router-dom";
import {
  Brain,
  Database,
  Zap,
  BarChart3,
  FileText,
  Plus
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Vítejte zpět, {user?.user_metadata?.first_name || "Agente"}! 👋
        </h2>
        <p className="text-gray-600">
          Zde je přehled vašich AI projektů a aktivit
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Brain className="h-5 w-5" />
              Uložená data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-900 mb-1">
              {uploadedFiles.length + userUrls.length + userTexts.length}
            </div>
            <p className="text-blue-700 text-sm">souborů, URL a textů</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-green-900">
              <Zap className="h-5 w-5" />
              Rychlé funkce
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-900 mb-1">
              {quickFunctionHistory.length}
            </div>
            <p className="text-green-700 text-sm">vygenerovaných obsahů</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <BarChart3 className="h-5 w-5" />
              Celkové aktivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-900 mb-1">
              {userActivities.length + quickFunctionHistory.length}
            </div>
            <p className="text-purple-700 text-sm">provedených akcí</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Nedávné aktivity</CardTitle>
          </CardHeader>
          <CardContent>
            {(isLoadingActivities || isLoadingHistory) ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-500">Načítám aktivity...</p>
              </div>
            ) : allActivities.length === 0 ? (
              <div className="text-center py-6">
                <FileText className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500 mb-1">Zatím nemáte žádné aktivity</p>
                <p className="text-xs text-gray-400">
                  Začněte nahráním dat nebo použitím rychlých funkcí
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {allActivities.map((activity) => (
                  <div key={`${activity.type}-${activity.id}`} className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.activity_type === 'file_upload' ? 'bg-green-500' :
                      activity.activity_type === 'url_add' ? 'bg-blue-500' :
                      activity.activity_type === 'text_add' ? 'bg-purple-500' :
                      activity.activity_type === 'quick_function' ? 'bg-orange-500' :
                      activity.activity_type === 'data_delete' ? 'bg-red-500' :
                      'bg-gray-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{activity.title}</p>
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
                    className="w-full mt-2"
                    onClick={() => navigate("/dashboard/historie")}
                  >
                    Zobrazit všechny aktivity
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rychlé akce</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button 
                onClick={() => navigate("/dashboard/vytvorit-agenta")}
                className="w-full justify-start" 
                variant="outline"
              >
                <Plus className="h-4 w-4 mr-2" />
                Vytvořit nového agenta
              </Button>
              <Button 
                onClick={() => navigate("/dashboard/rychle-funkce")}
                className="w-full justify-start" 
                variant="outline"
              >
                <Zap className="h-4 w-4 mr-2" />
                Rychlé AI funkce
              </Button>
              <Button 
                onClick={() => navigate("/dashboard/moje-data")}
                className="w-full justify-start" 
                variant="outline"
              >
                <Database className="h-4 w-4 mr-2" />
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