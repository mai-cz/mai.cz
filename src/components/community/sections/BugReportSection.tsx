import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Bug, CheckCircle, Clock, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { useUserRoles } from "@/hooks/useUserRoles";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

type BugReport = {
  id: string;
  user_id: string;
  author_name: string;
  author_avatar: string | null;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  created_at: string;
  updated_at: string;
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
  const { isAdmin } = useUserRoles();

  const [formData, setFormData] = useState<BugReportFormData>({
    title: "",
    description: "",
    category: "",
    priority: ""
  });

  const categories = [
    { value: "ui", label: "🎨 Rozhraní/UI" },
    { value: "functionality", label: "⚙️ Funkcionalita" },
    { value: "performance", label: "🚀 Výkon" },
    { value: "security", label: "🔒 Bezpečnost" },
    { value: "mobile", label: "📱 Mobilní verze" },
    { value: "other", label: "🔧 Ostatní" }
  ];

  const priorities = [
    { value: "low", label: "Nízká", color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300" },
    { value: "medium", label: "Střední", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300" },
    { value: "high", label: "Vysoká", color: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300" },
    { value: "critical", label: "Kritická", color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300" }
  ];

  const statuses = [
    { value: "open", label: "Otevřeno", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300", icon: Clock },
    { value: "in_progress", label: "Řešíme", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300", icon: AlertTriangle },
    { value: "resolved", label: "Vyřešeno", color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300", icon: CheckCircle }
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
        .from('bug_reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching bug reports:", error);
        // If table doesn't exist yet, we'll show empty state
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
      const newBugReport = {
        user_id: currentUser.id,
        author_name: userName,
        author_avatar: userName.charAt(0).toUpperCase(),
        title: formData.title,
        description: formData.description,
        category: formData.category,
        priority: formData.priority,
        status: 'open'
      };

      const { data, error } = await supabase
        .from('bug_reports')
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

      // Refresh bug reports
      fetchBugReports();

      toast.success("Hlášení chyby bylo úspěšně odesláno");
    } catch (error) {
      console.error("Error creating bug report:", error);
      toast.error("Nepodařilo se odeslat hlášení chyby");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (bugId: string, newStatus: string) => {
    if (!isAdmin) return;

    try {
      const { error } = await supabase
        .from('bug_reports')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', bugId);

      if (error) {
        console.error("Error updating bug status:", error);
        toast.error("Nepodařilo se změnit stav hlášení");
        return;
      }

      // Update local state
      setBugReports(prev => 
        prev.map(bug => 
          bug.id === bugId 
            ? { ...bug, status: newStatus, updated_at: new Date().toISOString() }
            : bug
        )
      );

      toast.success("Stav hlášení byl změněn");
    } catch (error) {
      console.error("Error updating bug status:", error);
      toast.error("Nepodařilo se změnit stav hlášení");
    }
  };

  const handleDelete = async (bugId: string) => {
    if (!isAdmin) return;

    if (!window.confirm('Opravdu chcete smazat toto hlášení?')) return;

    try {
      const { error } = await supabase
        .from('bug_reports')
        .delete()
        .eq('id', bugId);

      if (error) {
        console.error("Error deleting bug report:", error);
        toast.error("Nepodařilo se smazat hlášení");
        return;
      }

      setBugReports(prev => prev.filter(bug => bug.id !== bugId));
      toast.success("Hlášení bylo smazáno");
    } catch (error) {
      console.error("Error deleting bug report:", error);
      toast.error("Nepodařilo se smazat hlášení");
    }
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), {
        addSuffix: true,
        locale: cs
      });
    } catch (error) {
      return "";
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    return priorities.find(p => p.value === priority)?.color || "bg-gray-100 text-gray-800";
  };

  const getStatusBadgeColor = (status: string) => {
    return statuses.find(s => s.value === status)?.color || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status: string) => {
    const statusObj = statuses.find(s => s.value === status);
    const IconComponent = statusObj?.icon || Clock;
    return <IconComponent className="h-3 w-3" />;
  };

  const getCategoryLabel = (category: string) => {
    return categories.find(c => c.value === category)?.label || category;
  };

  return (
    <div className="space-y-6">
      {/* Bug Report Form */}
      {currentUser && (
        <Card className={commonThemeClasses.card}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bug className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              Nahlásit chybu nebo problém
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                  Název problému *
                </label>
                <Input
                  placeholder="Stručný popis problému..."
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                  Kategorie *
                </label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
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
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Priorita *
              </label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
              >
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

            <div className="space-y-2">
              <label className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
                Detailní popis *
              </label>
              <Textarea
                placeholder="Popište problém co nejpodrobněji - co se stalo, kde, kdy, za jakých okolností..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="min-h-[100px] resize-none"
              />
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting || !formData.title.trim() || !formData.description.trim() || !formData.category || !formData.priority}
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? "Odesílám..." : "Odeslat hlášení"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bug Reports List */}
      <Card className={commonThemeClasses.card}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            Hlášené problémy ({bugReports.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-orange-600" />
            </div>
          ) : bugReports.length === 0 ? (
            <div className="text-center py-8">
              <Bug className={`w-12 h-12 mx-auto mb-4 ${commonThemeClasses.textMuted}`} />
              <h3 className={`text-lg font-semibold ${commonThemeClasses.headingPrimary} mb-2`}>
                Zatím žádné hlášené problémy
              </h3>
              <p className={commonThemeClasses.textMuted}>
                {currentUser 
                  ? "Buďte první, kdo nahlásí chybu nebo problém"
                  : "Přihlaste se pro hlášení chyb a problémů"
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bugReports.map((bug) => (
                <div
                  key={bug.id}
                  className={`p-4 rounded-lg border ${commonThemeClasses.border} hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <Avatar className="h-8 w-8 flex-shrink-0">
                        <AvatarFallback className="text-sm bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300">
                          {bug.author_avatar || bug.author_name.charAt(0)}
                        </AvatarFallback>
                        <AvatarImage 
                          src={bug.author_avatar?.startsWith('http') 
                            ? bug.author_avatar 
                            : `https://api.dicebear.com/7.x/personas/svg?seed=${bug.author_name}`
                          } 
                        />
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className={`font-semibold ${commonThemeClasses.headingPrimary} truncate`}>
                            {bug.title}
                          </h4>
                          <Badge className={getPriorityBadgeColor(bug.priority)}>
                            {priorities.find(p => p.value === bug.priority)?.label}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2 text-sm">
                          <span className={commonThemeClasses.textMuted}>
                            {getCategoryLabel(bug.category)}
                          </span>
                          <span className={commonThemeClasses.textMuted}>•</span>
                          <span className={commonThemeClasses.textMuted}>
                            {bug.author_name}
                          </span>
                          <span className={commonThemeClasses.textMuted}>•</span>
                          <span className={commonThemeClasses.textMuted}>
                            {formatTimeAgo(bug.created_at)}
                          </span>
                        </div>
                        
                        <p className={`text-sm ${commonThemeClasses.textMuted} mb-3`}>
                          {bug.description}
                        </p>
                        
                        <div className="flex items-center gap-2">
                          {isAdmin ? (
                            <Select
                              value={bug.status}
                              onValueChange={(value) => handleStatusChange(bug.id, value)}
                            >
                              <SelectTrigger className="w-32">
                                <div className="flex items-center gap-1">
                                  {getStatusIcon(bug.status)}
                                  <SelectValue />
                                </div>
                              </SelectTrigger>
                              <SelectContent>
                                {statuses.map((status) => (
                                  <SelectItem key={status.value} value={status.value}>
                                    <div className="flex items-center gap-2">
                                      <status.icon className="h-3 w-3" />
                                      {status.label}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                            <Badge className={`${getStatusBadgeColor(bug.status)} flex items-center gap-1`}>
                              {getStatusIcon(bug.status)}
                              {statuses.find(s => s.value === bug.status)?.label}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {isAdmin && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(bug.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BugReportSection; 