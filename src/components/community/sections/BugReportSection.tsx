import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Bug,
  Clock,
  AlertTriangle,
  CheckCircle,
  Send,
  Trash2,
  Plus
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { useUserRoles } from "@/hooks/useUserRoles";
import { commonThemeClasses } from "@/lib/theme-colors";

type BugReport = {
  id: string;
  user_id: string;
  author_name: string;
  author_avatar: string | null;
  content: string;
  created_at: string;
  likes: number;
  comments: number;
  media_url: string | null;
  media_type: string | null;
};

type BugReportFormData = {
  title: string;
  description: string;
  category: string;
  priority: string;
};

const BugReportSection = () => {
  const [bugReports, setBugReports] = useState<BugReport[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userName, setUserName] = useState<string>("Uživatel");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { isAdmin } = useUserRoles();

  const [formData, setFormData] = useState<BugReportFormData>({
    title: "",
    description: "",
    category: "",
    priority: ""
  });

  const categories = [
    { value: "ui", label: "🎨 Rozhraní/UI", color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:hover:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800" },
    { value: "functionality", label: "⚙️ Funkcionalita", color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:hover:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800" },
    { value: "performance", label: "🚀 Výkon", color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:hover:bg-green-900/50 dark:text-green-300 dark:border-green-800" },
    { value: "security", label: "🔒 Bezpečnost", color: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:hover:bg-red-900/50 dark:text-red-300 dark:border-red-800" },
    { value: "mobile", label: "📱 Mobilní verze", color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:hover:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800" },
    { value: "other", label: "🔧 Ostatní", color: "bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-950/30 dark:hover:bg-gray-900/50 dark:text-gray-300 dark:border-gray-800" }
  ];

  const priorities = [
    { value: "low", label: "Nízká", color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300" },
    { value: "medium", label: "Střední", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300" },
    { value: "high", label: "Vysoká", color: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300" },
    { value: "critical", label: "Kritická", color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300" }
  ];

  useEffect(() => {
    fetchCurrentUser();
    fetchBugReports();
  }, []);

  const fetchCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setCurrentUser(user);
      const displayName = user.user_metadata?.full_name || 
                         user.user_metadata?.name ||
                         user.email?.split('@')[0] || 
                         "Uživatel";
      setUserName(displayName);
    }
  };

  const fetchBugReports = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .like('content', '%#bug-report%')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching bug reports:", error);
        setBugReports([]);
      } else {
        setBugReports(data || []);
      }
    } catch (error) {
      console.error("Error fetching bug reports:", error);
      setBugReports([]);
    }
    setIsLoading(false);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.category || !formData.priority) {
      toast.error("Prosím vyplňte všechna povinná pole");
      return;
    }

    if (!currentUser) {
      toast.error("Musíte být přihlášeni pro hlášení chyb");
      return;
    }

    setIsSubmitting(true);

    try {
      const content = `🐛 **${formData.title}**

📝 **Popis:** ${formData.description}

🏷️ **Kategorie:** ${categories.find(c => c.value === formData.category)?.label}
⚡ **Priorita:** ${priorities.find(p => p.value === formData.priority)?.label}

#bug-report #${formData.category} #priority-${formData.priority}`;

      const newBugReport = {
        user_id: currentUser.id,
        author_name: userName,
        author_avatar: userName.charAt(0).toUpperCase(),
        content: content,
      };

      const { data, error } = await supabase
        .from('community_posts')
        .insert(newBugReport)
        .select()
        .single();

      if (error) {
        console.error("Error creating bug report:", error);
        toast.error("Nepodařilo se odeslat hlášení chyby");
        return;
      }

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        priority: ""
      });

      setShowForm(false);
      fetchBugReports();
      toast.success("Hlášení chyby bylo úspěšně odesláno!");
    } catch (error) {
      console.error("Error creating bug report:", error);
      toast.error("Nepodařilo se odeslat hlášení chyby");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (bugReportId: string) => {
    if (!isAdmin) return;

    try {
      const { error } = await supabase
        .from('community_posts')
        .delete()
        .eq('id', bugReportId);

      if (error) {
        console.error("Error deleting bug report:", error);
        toast.error("Nepodařilo se smazat hlášení chyby");
        return;
      }

      fetchBugReports();
      toast.success("Hlášení chyby bylo smazáno");
    } catch (error) {
      console.error("Error deleting bug report:", error);
      toast.error("Nepodařilo se smazat hlášení chyby");
    }
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { 
        addSuffix: true,
        locale: cs 
      });
    } catch (error) {
      return "neznámo";
    }
  };

  const getCategoryInfo = (content: string) => {
    const categoryMatch = content.match(/#(ui|functionality|performance|security|mobile|other)/);
    const categoryValue = categoryMatch ? categoryMatch[1] : 'other';
    return categories.find(cat => cat.value === categoryValue) || categories[categories.length - 1];
  };

  const getPriorityInfo = (content: string) => {
    const priorityMatch = content.match(/#priority-(low|medium|high|critical)/);
    const priorityValue = priorityMatch ? priorityMatch[1] : 'medium';
    return priorities.find(p => p.value === priorityValue) || priorities[1];
  };

  const extractTitle = (content: string) => {
    const titleMatch = content.match(/🐛 \*\*(.*?)\*\*/);
    return titleMatch ? titleMatch[1] : "Hlášení chyby";
  };

  const extractDescription = (content: string) => {
    const descMatch = content.match(/📝 \*\*Popis:\*\* (.*?)(?=\n\n|$)/s);
    return descMatch ? descMatch[1].trim() : content.substring(0, 200) + "...";
  };

  const handleInputChange = (field: keyof BugReportFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isLoading) {
    return <div className="flex justify-center py-8">Načítám hlášení chyb...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header Section with enhanced styling */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-xl">
                <Bug className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hlášení chyb a návrhů</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Pomozte nám vylepšit platformu - nahlaste chyby nebo navrhněte nové funkce
                </p>
              </div>
            </div>
            <Button 
              size="sm" 
              onClick={() => setShowForm(!showForm)}
              className="bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg transition-all duration-200"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nahlásit problém
            </Button>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Category Filters */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Kategorie problémů</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant="outline"
              size="lg"
              className={`
                group flex items-center justify-center gap-2 px-4 py-3 h-auto min-h-[60px] 
                rounded-xl border-2 font-medium transition-all duration-300 ease-out
                ${category.color} border-current hover:scale-[1.02] transform shadow-sm hover:shadow-md
              `}
            >
              <span className="text-base">{category.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Bug Report Form */}
      {showForm && currentUser && (
        <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bug className="h-5 w-5 text-red-600" />
              Nahlásit problém
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Název problému *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Stručně popište problém"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Kategorie *
                </label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vyberte kategorii" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Priorita *
                </label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vyberte prioritu" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority.value} value={priority.value}>
                        {priority.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Detailní popis *
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Popište problém co nejdetailněji. Uveďte kroky k reprodukci, očekávané chování a skutečné chování."
                  rows={6}
                  className="w-full"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button 
                variant="outline" 
                onClick={() => setShowForm(false)}
                className="px-6"
              >
                Zrušit
              </Button>
              <Button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className="bg-red-600 hover:bg-red-700 text-white px-6"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Odesílám...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Odeslat hlášení
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bug Reports List */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Nahlášené problémy</h3>
        <div className="grid gap-6">
          {bugReports.map((report) => {
            const categoryInfo = getCategoryInfo(report.content);
            const priorityInfo = getPriorityInfo(report.content);
            const title = extractTitle(report.content);
            const description = extractDescription(report.content);

            return (
              <Card key={report.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="h-12 w-12 flex-shrink-0">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-600 text-white text-lg">
                          {report.author_avatar}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">
                            {title}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className={priorityInfo.color}>
                            {priorityInfo.label}
                          </Badge>
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                            <Clock className="h-3 w-3 mr-1" />
                            Otevřeno
                          </Badge>
                          <Badge variant="outline" className="border-gray-300 text-gray-600 dark:border-gray-600 dark:text-gray-300">
                            {categoryInfo.label}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                          {description}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            <span>{report.author_name}</span>
                            <span className="mx-2">•</span>
                            <span>{formatTimeAgo(report.created_at)}</span>
                          </div>
                          
                          {isAdmin && (
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleDelete(report.id)}
                                className="hover:bg-red-50 hover:border-red-200 text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          {bugReports.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bug className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Zatím nejsou nahlášeny žádné problémy
              </h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                Pomožte nám vylepšit platformu nahlášením chyb nebo návrhy nových funkcí.
              </p>
              <Button 
                onClick={() => setShowForm(true)}
                className="mt-6 bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Nahlásit první problém
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BugReportSection; 