import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Star,
  Eye,
  Heart,
  TrendingUp,
  Clock,
  DollarSign,
  Building2,
  Send,
  Trash2,
  Target,
  Lightbulb,
  CheckCircle,
  AlertCircle,
  Users,
  Plus,
  X
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { useUserRoles } from "@/hooks/useUserRoles";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

type UseCaseSubmission = {
  id: string;
  user_id: string;
  author_name: string;
  author_avatar: string | null;
  title: string;
  description: string;
  category: string;
  company?: string;
  industry?: string;
  roi_achieved?: string;
  time_saved?: string;
  cost_saved?: string;
  implementation_time?: string;
  tools_used: string[];
  challenges?: string;
  results?: string;
  recommendations?: string;
  contact_info?: string;
  is_featured: boolean;
  likes: number;
  views: number;
  status: string;
  created_at: string;
  updated_at: string;
};

type UseCaseFormData = {
  title: string;
  description: string;
  category: string;
  company: string;
  industry: string;
  roi_achieved: string;
  time_saved: string;
  implementation_time: string;
  tools_used: string;
  results: string;
  challenges: string;
  recommendations: string;
  contact_info: string;
};

const UseCaseSection = () => {
  const [useCases, setUseCases] = useState<UseCaseSubmission[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userName, setUserName] = useState<string>("Uživatel");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { isAdmin } = useUserRoles();

  const [formData, setFormData] = useState<UseCaseFormData>({
    title: "",
    description: "",
    category: "",
    company: "",
    industry: "",
    roi_achieved: "",
    time_saved: "",
    implementation_time: "",
    tools_used: "",
    results: "",
    challenges: "",
    recommendations: "",
    contact_info: ""
  });

  const categories = [
    { value: "e-commerce", label: "E-commerce & Retail", icon: "🛒" },
    { value: "marketing", label: "Marketing & Reklama", icon: "📢" },
    { value: "customer-service", label: "Zákaznický servis", icon: "🎧" },
    { value: "data-analytics", label: "Data & Analytics", icon: "📊" },
    { value: "automation", label: "Automatizace procesů", icon: "⚙️" },
    { value: "content-creation", label: "Tvorba obsahu", icon: "✍️" },
    { value: "sales", label: "Prodej & Lead generation", icon: "💼" },
    { value: "hr", label: "HR & Nábor", icon: "👥" },
    { value: "finance", label: "Finance & Účetnictví", icon: "💰" },
    { value: "other", label: "Ostatní", icon: "🔧" }
  ];

  useEffect(() => {
    fetchCurrentUser();
    fetchUseCases();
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

  const fetchUseCases = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await (supabase as any)
        .from('use_case_submissions')
        .select('*')
        .eq('status', 'approved')
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching use cases:", error);
        setUseCases([]);
      } else {
        setUseCases(data || []);
      }
    } catch (error) {
      console.error("Error fetching use cases:", error);
      setUseCases([]);
    }
    setIsLoading(false);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.category || !formData.results.trim()) {
      toast.error("Prosím vyplňte všechna povinná pole");
      return;
    }

    if (!currentUser) {
      toast.error("Musíte být přihlášeni pro sdílení use-case");
      return;
    }

    setIsSubmitting(true);

    try {
      const toolsArray = formData.tools_used 
        ? formData.tools_used.split(',').map(tool => tool.trim()).filter(tool => tool.length > 0)
        : [];

      const newUseCase = {
        user_id: currentUser.id,
        author_name: userName,
        author_avatar: userName.charAt(0).toUpperCase(),
        title: formData.title,
        description: formData.description,
        category: formData.category,
        company: formData.company || null,
        industry: formData.industry || null,
        roi_achieved: formData.roi_achieved || null,
        time_saved: formData.time_saved || null,
        implementation_time: formData.implementation_time || null,
        tools_used: toolsArray,
        results: formData.results,
        challenges: formData.challenges || null,
        recommendations: formData.recommendations || null,
        contact_info: formData.contact_info || null,
        status: 'approved'
      };

      const { data, error } = await (supabase as any)
        .from('use_case_submissions')
        .insert(newUseCase)
        .select()
        .single();

      if (error) {
        console.error("Error creating use case:", error);
        toast.error("Nepodařilo se odeslat use-case");
        return;
      }

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        company: "",
        industry: "",
        roi_achieved: "",
        time_saved: "",
        implementation_time: "",
        tools_used: "",
        results: "",
        challenges: "",
        recommendations: "",
        contact_info: ""
      });

      setShowForm(false);
      fetchUseCases();
      toast.success("Use-case byl úspěšně sdílen!");
    } catch (error) {
      console.error("Error creating use case:", error);
      toast.error("Nepodařilo se odeslat use-case");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (useCaseId: string) => {
    if (!isAdmin) return;

    try {
      const { error } = await (supabase as any)
        .from('use_case_submissions')
        .delete()
        .eq('id', useCaseId);

      if (error) {
        console.error("Error deleting use case:", error);
        toast.error("Nepodařilo se smazat use-case");
        return;
      }

      fetchUseCases();
      toast.success("Use-case byl smazán");
    } catch (error) {
      console.error("Error deleting use case:", error);
      toast.error("Nepodařilo se smazat use-case");
    }
  };

  const handleToggleFeatured = async (useCaseId: string, currentFeatured: boolean) => {
    if (!isAdmin) return;

    try {
      const { error } = await (supabase as any)
        .from('use_case_submissions')
        .update({ is_featured: !currentFeatured })
        .eq('id', useCaseId);

      if (error) {
        console.error("Error toggling featured status:", error);
        toast.error("Nepodařilo se změnit doporučený stav");
        return;
      }

      fetchUseCases();
      toast.success(!currentFeatured ? "Use-case byl označen jako doporučený" : "Use-case již není doporučený");
    } catch (error) {
      console.error("Error toggling featured status:", error);
      toast.error("Nepodařilo se změnit doporučený stav");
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

  const getCategoryInfo = (category: string) => {
    return categories.find(cat => cat.value === category) || { label: category, icon: "🔧" };
  };

  const handleInputChange = (field: keyof UseCaseFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className={`h-8 ${commonThemeClasses.border} rounded w-1/3`}></div>
          <div className={`h-32 ${commonThemeClasses.border} rounded`}></div>
          <div className={`h-4 ${commonThemeClasses.border} rounded w-1/2`}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Simple Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className={`text-2xl font-bold ${commonThemeClasses.headingPrimary}`}>
            Use Cases komunity
          </h2>
          <p className={`${commonThemeClasses.textMuted} mt-1`}>
            Reálné zkušenosti s implementací AI ve firmách
          </p>
        </div>
        
        {currentUser && (
          <Button
            onClick={() => setShowForm(!showForm)}
            className={`${showForm ? 'bg-gray-500 hover:bg-gray-600' : 'bg-green-600 hover:bg-green-700'} text-white`}
          >
            {showForm ? <X className="h-4 w-4 mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
            {showForm ? "Zrušit" : "Sdílet case study"}
          </Button>
        )}
      </div>

      {/* Clean Submission Form */}
      {showForm && currentUser && (
        <Card className={commonThemeClasses.card}>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lightbulb className="h-5 w-5 text-green-600" />
              Nový use case
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Essential Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  Název projektu *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Např. AI chatbot pro zákaznický servis"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  Kategorie *
                </label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vyberte kategorii" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        <span className="flex items-center gap-2">
                          <span>{category.icon}</span>
                          {category.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  Firma
                </label>
                <Input
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="Název firmy"
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                Popis a kontext *
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Jaký problém jste řešili a jak jste k tomu přistoupili..."
                className="min-h-[80px]"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                Výsledky a dopady *
              </label>
              <Textarea
                value={formData.results}
                onChange={(e) => handleInputChange('results', e.target.value)}
                placeholder="Jaké konkrétní výsledky jste dosáhli..."
                className="min-h-[80px]"
              />
            </div>

            {/* Optional metrics in clean grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  ROI / Přínosy
                </label>
                <Input
                  value={formData.roi_achieved}
                  onChange={(e) => handleInputChange('roi_achieved', e.target.value)}
                  placeholder="300% ROI..."
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  Ušetřený čas
                </label>
                <Input
                  value={formData.time_saved}
                  onChange={(e) => handleInputChange('time_saved', e.target.value)}
                  placeholder="20 hodin týdně"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                  Doba implementace
                </label>
                <Input
                  value={formData.implementation_time}
                  onChange={(e) => handleInputChange('implementation_time', e.target.value)}
                  placeholder="2 měsíce"
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                Použité AI nástroje
              </label>
              <Input
                value={formData.tools_used}
                onChange={(e) => handleInputChange('tools_used', e.target.value)}
                placeholder="ChatGPT, Claude, Make.com (oddělte čárkami)"
              />
            </div>

            {/* Optional details - collapsed by default */}
            <details className="group">
              <summary className={`cursor-pointer text-sm font-medium ${commonThemeClasses.headingPrimary} hover:text-green-600`}>
                Další detaily (volitelné)
              </summary>
              <div className="mt-4 space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                    Výzvy a překážky
                  </label>
                  <Textarea
                    value={formData.challenges}
                    onChange={(e) => handleInputChange('challenges', e.target.value)}
                    placeholder="Jaké problémy jste řešili během implementace?"
                    className="min-h-[60px]"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                    Doporučení pro ostatní
                  </label>
                  <Textarea
                    value={formData.recommendations}
                    onChange={(e) => handleInputChange('recommendations', e.target.value)}
                    placeholder="Co byste doporučili ostatním?"
                    className="min-h-[60px]"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                    Kontakt
                  </label>
                  <Input
                    value={formData.contact_info}
                    onChange={(e) => handleInputChange('contact_info', e.target.value)}
                    placeholder="Email nebo LinkedIn (volitelné)"
                  />
                </div>
              </div>
            </details>

            <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? "Odesílám..." : "Sdílet use case"}
              </Button>
              <Button
                onClick={() => setShowForm(false)}
                variant="outline"
              >
                Zrušit
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Clean Use Cases Display */}
      <div className="space-y-6">
        {useCases.length === 0 ? (
          <Card className={commonThemeClasses.card}>
            <CardContent className="text-center py-16">
              <Target className={`h-16 w-16 ${commonThemeClasses.textMuted} mx-auto mb-6`} />
              <h3 className={`text-xl font-semibold ${commonThemeClasses.headingPrimary} mb-3`}>
                Zatím žádné use cases
              </h3>
              <p className={`${commonThemeClasses.textMuted} mb-6 max-w-md mx-auto`}>
                Buďte první, kdo sdílí svou zkušenost s implementací AI
              </p>
              {currentUser && (
                <Button
                  onClick={() => setShowForm(true)}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Sdílet první use case
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          useCases.map((useCase) => (
            <Card key={useCase.id} className={`${commonThemeClasses.card} ${useCase.is_featured ? 'ring-2 ring-yellow-400/50' : ''}`}>
              <CardContent className="p-6">
                {/* Clean Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg">
                        {useCase.author_avatar}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-bold ${commonThemeClasses.headingPrimary} text-xl leading-tight`}>
                          {useCase.title}
                        </h3>
                        {useCase.is_featured && (
                          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {useCase.author_name}
                        </span>
                        {useCase.company && (
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {useCase.company}
                          </span>
                        )}
                        <span>{formatTimeAgo(useCase.created_at)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                          <span className="mr-1">{getCategoryInfo(useCase.category).icon}</span>
                          {getCategoryInfo(useCase.category).label}
                        </Badge>
                        {useCase.industry && (
                          <Badge variant="outline" className="text-xs">
                            {useCase.industry}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleFeatured(useCase.id, useCase.is_featured)}
                      >
                        <Star className={`h-4 w-4 ${useCase.is_featured ? 'fill-current text-yellow-500' : ''}`} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(useCase.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Clean Content */}
                <div className="space-y-6">
                  <p className={`${commonThemeClasses.textMuted} leading-relaxed text-base`}>
                    {useCase.description}
                  </p>

                  {/* Clean Metrics */}
                  {(useCase.roi_achieved || useCase.time_saved || useCase.implementation_time) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {useCase.roi_achieved && (
                        <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
                          <TrendingUp className="h-5 w-5 text-green-600" />
                          <div>
                            <div className="text-xs font-medium text-green-800 dark:text-green-300">ROI/Přínosy</div>
                            <div className="font-bold text-green-700 dark:text-green-400">{useCase.roi_achieved}</div>
                          </div>
                        </div>
                      )}
                      {useCase.time_saved && (
                        <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <div>
                            <div className="text-xs font-medium text-blue-800 dark:text-blue-300">Ušetřený čas</div>
                            <div className="font-bold text-blue-700 dark:text-blue-400">{useCase.time_saved}</div>
                          </div>
                        </div>
                      )}
                      {useCase.implementation_time && (
                        <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/10 rounded-lg">
                          <Clock className="h-5 w-5 text-purple-600" />
                          <div>
                            <div className="text-xs font-medium text-purple-800 dark:text-purple-300">Implementace</div>
                            <div className="font-bold text-purple-700 dark:text-purple-400">{useCase.implementation_time}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Results Section */}
                  {useCase.results && (
                    <div className="border-l-4 border-green-500 pl-4 py-2">
                      <h4 className={`font-semibold ${commonThemeClasses.headingPrimary} mb-2`}>
                        Výsledky
                      </h4>
                      <p className={`${commonThemeClasses.textMuted} leading-relaxed`}>
                        {useCase.results}
                      </p>
                    </div>
                  )}

                  {/* Tools */}
                  {useCase.tools_used && useCase.tools_used.length > 0 && (
                    <div>
                      <h4 className={`font-semibold ${commonThemeClasses.headingPrimary} mb-3`}>
                        Použité nástroje
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {useCase.tools_used.map((tool, index) => (
                          <Badge key={index} variant="outline" className="text-xs bg-gray-50 dark:bg-gray-800">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Optional Details */}
                  {(useCase.challenges || useCase.recommendations) && (
                    <details className="group">
                      <summary className={`cursor-pointer font-medium ${commonThemeClasses.headingPrimary} hover:text-blue-600`}>
                        Více detailů
                      </summary>
                      <div className="mt-4 space-y-4">
                        {useCase.challenges && (
                          <div>
                            <h4 className={`font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                              Výzvy a překážky
                            </h4>
                            <p className={`${commonThemeClasses.textMuted} text-sm leading-relaxed`}>
                              {useCase.challenges}
                            </p>
                          </div>
                        )}
                        {useCase.recommendations && (
                          <div>
                            <h4 className={`font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
                              Doporučení
                            </h4>
                            <p className={`${commonThemeClasses.textMuted} text-sm leading-relaxed`}>
                              {useCase.recommendations}
                            </p>
                          </div>
                        )}
                      </div>
                    </details>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {useCase.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {useCase.likes}
                      </span>
                    </div>

                    {useCase.contact_info && (
                      <div className="text-sm">
                        <span className="text-gray-500">Kontakt: </span>
                        <span className={`${commonThemeClasses.headingPrimary} font-medium`}>
                          {useCase.contact_info}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default UseCaseSection; 