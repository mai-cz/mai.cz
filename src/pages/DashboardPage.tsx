import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { 
  Brain, 
  Database, 
  BookOpen, 
  CreditCard, 
  Users, 
  Plus,
  Settings,
  BarChart3,
  FileText,
  Home,
  Upload,
  Type,
  LinkIcon,
  File,
  Image,
  FileSpreadsheet,
  Zap,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ShoppingBag,
  Megaphone,
  Download,
  Trash2,
  ExternalLink,
  Shield,
  Clock,
  History,
  Bell,
  Sparkles,
  Copy,
  Mail,
  Linkedin,
  MessageSquare,
  Newspaper,
  Heart,
  Share2,
  TrendingUp,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { supabase } from "../lib/supabase";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import UserMenu from "@/components/navigation/UserMenu";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { QuickFunctionModal } from '../components/QuickFunctionModal';
import { QuickFunctionSlidePanel } from '../components/QuickFunctionSlidePanel';
import { QuickFunctionDetailModal } from '../components/QuickFunctionDetailModal';
import SubscriptionPlans from "@/components/subscription/SubscriptionPlans";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityChat from "@/components/community/CommunityChat";
import CommunitySidebar from "@/components/community/CommunitySidebar";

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

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  description: string;
  path: string;
}

const DashboardPage = () => {
  const [user, setUser] = useState<any>(null);
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [userUrls, setUserUrls] = useState<UserUrl[]>([]);
  const [userTexts, setUserTexts] = useState<UserText[]>([]);
  const [userActivities, setUserActivities] = useState<UserActivity[]>([]);
  const [quickFunctionHistory, setQuickFunctionHistory] = useState<QuickFunctionHistory[]>([]);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<QuickFunctionHistory | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [activeHistoryTab, setActiveHistoryTab] = useState("activities");
  const [slidePanel, setSlidePanel] = useState<{
    isOpen: boolean;
    type: string;
    title: string;
    description: string;
    icon: React.ReactNode;
  }>({
    isOpen: false,
    type: '',
    title: '',
    description: '',
    icon: null
  });
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isLoadingUrls, setIsLoadingUrls] = useState(false);
  const [isLoadingTexts, setIsLoadingTexts] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);
  const [isSavingUrl, setIsSavingUrl] = useState(false);
  const [isSavingText, setIsSavingText] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/prihlaseni");
        return;
      }
      setUser(user);
      // Load all user's data when user is set
      loadUserFiles(user.id);
      loadUserUrls(user.id);
      loadUserTexts(user.id);
      loadUserActivities(user.id);
      loadQuickFunctionHistory(user.id);
    };
    fetchUser();
  }, [navigate]);

  const loadUserFiles = async (userId: string) => {
    setIsLoadingFiles(true);
    try {
      // List files from user's folder in storage
      const { data: files, error } = await supabase.storage
        .from('user-files')
        .list(userId, {
          limit: 100,
          offset: 0,
        });

      if (error) {
        console.error('Error loading files:', error);
        return;
      }

      // Convert to our UploadedFile format
      const formattedFiles: UploadedFile[] = files?.map(file => ({
        id: file.id || '',
        name: file.name,
        path: `${userId}/${file.name}`,
        size: file.metadata?.size || 0,
        type: file.metadata?.mimetype || '',
        created_at: file.created_at || '',
      })) || [];

      setUploadedFiles(formattedFiles);
    } catch (error) {
      console.error('Error loading user files:', error);
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const loadUserUrls = async (userId: string) => {
    setIsLoadingUrls(true);
    try {
      const { data, error } = await supabase
        .from('user_urls')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading user URLs:', error);
        return;
      }

      setUserUrls(data || []);
    } catch (error) {
      console.error('Error loading user URLs:', error);
    } finally {
      setIsLoadingUrls(false);
    }
  };

  const loadUserTexts = async (userId: string) => {
    setIsLoadingTexts(true);
    try {
      const { data, error } = await supabase
        .from('user_texts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading user texts:', error);
        return;
      }

      setUserTexts(data || []);
    } catch (error) {
      console.error('Error loading user texts:', error);
    } finally {
      setIsLoadingTexts(false);
    }
  };

  const loadUserActivities = async (userId: string) => {
    setIsLoadingActivities(true);
    try {
      const { data, error } = await supabase
        .from('user_activities')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error loading user activities:', error);
        return;
      }

      setUserActivities(data || []);
    } catch (error) {
      console.error('Error loading user activities:', error);
    } finally {
      setIsLoadingActivities(false);
    }
  };

  const logActivity = async (activityType: string, title: string, description?: string, metadata?: any) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: activityType,
          title: title,
          description: description,
          metadata: metadata
        });

      if (error) {
        console.error('Error logging activity:', error);
      } else {
        // Refresh activities list
        loadUserActivities(session.user.id);
      }
    } catch (error) {
      console.error('Error logging activity:', error);
    }
  };

  const loadQuickFunctionHistory = async (userId: string) => {
    setIsLoadingHistory(true);
    try {
      const { data, error } = await supabase
        .from('quick_function_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error loading quick function history:', error);
        return;
      }

      setQuickFunctionHistory(data || []);
    } catch (error) {
      console.error('Error loading quick function history:', error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const openSlidePanel = (type: string, title: string, description: string, icon: React.ReactNode) => {
    setSlidePanel({
      isOpen: true,
      type,
      title,
      description,
      icon
    });
  };

  const closeSlidePanel = () => {
    setSlidePanel(prev => ({ ...prev, isOpen: false }));
  };

  const saveUrl = async (url: string) => {
    if (!user) return;
    
    setIsSavingUrl(true);
    try {
      // Extract domain for title
      const urlObj = new URL(url);
      const title = urlObj.hostname;
      
      const { data, error } = await supabase
        .from('user_urls')
        .insert({
          user_id: user.id,
          url: url,
          title: title,
          status: 'pending'
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Add to local state
      setUserUrls(prev => [data, ...prev]);
      
      // Log activity
      await logActivity(
        'url_add',
        `URL přidána: ${title}`,
        `Přidána URL adresa ${url}`,
        { url, domain: title }
      );
      
      toast({ 
        title: "URL přidána", 
        description: `URL ${url} byla úspěšně přidána do vašich dat` 
      });
      
    } catch (error: any) {
      console.error('Error saving URL:', error);
      toast({ 
        title: "Chyba", 
        description: "Nepodařilo se uložit URL", 
        variant: "destructive" 
      });
    } finally {
      setIsSavingUrl(false);
    }
  };

  const saveText = async (content: string) => {
    if (!user) return;
    
    setIsSavingText(true);
    try {
      // Generate title from first few words
      const title = content.split(' ').slice(0, 5).join(' ') + (content.split(' ').length > 5 ? '...' : '');
      
      const { data, error } = await supabase
        .from('user_texts')
        .insert({
          user_id: user.id,
          title: title,
          content: content,
          status: 'processed'
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Add to local state
      setUserTexts(prev => [data, ...prev]);
      
      // Log activity
      await logActivity(
        'text_add',
        `Text uložen: ${title}`,
        `Přidán nový text (${content.length} znaků)`,
        { title, contentLength: content.length }
      );
      
      toast({ 
        title: "Text uložen", 
        description: "Text byl úspěšně uložen do vašich dat" 
      });
      
    } catch (error: any) {
      console.error('Error saving text:', error);
      toast({ 
        title: "Chyba", 
        description: "Nepodařilo se uložit text", 
        variant: "destructive" 
      });
    } finally {
      setIsSavingText(false);
    }
  };

  const downloadFile = async (filePath: string, fileName: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('user-files')
        .download(filePath);

      if (error) {
        throw error;
      }

      // Create download link
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Soubor stažen",
        description: `${fileName} byl úspěšně stažen`
      });
    } catch (error: any) {
      console.error('Download error:', error);
      toast({
        title: "Chyba při stahování",
        description: error.message || "Nepodařilo se stáhnout soubor",
        variant: "destructive"
      });
    }
  };

  const deleteFile = async (filePath: string, fileName: string) => {
    try {
      const { error } = await supabase.storage
        .from('user-files')
        .remove([filePath]);

      if (error) {
        throw error;
      }

      // Reload files list
      if (user) {
        loadUserFiles(user.id);
      }

      // Log activity
      await logActivity(
        'file_delete',
        `Soubor smazán: ${fileName}`,
        `Smazán soubor ${fileName}`,
        { fileName, filePath }
      );

      toast({
        title: "Soubor smazán",
        description: `${fileName} byl úspěšně smazán`
      });
    } catch (error: any) {
      console.error('Delete error:', error);
      toast({
        title: "Chyba při mazání",
        description: error.message || "Nepodařilo se smazat soubor",
        variant: "destructive"
      });
    }
  };

  const deleteUrl = async (urlId: string) => {
    try {
      const urlToDelete = userUrls.find(u => u.id === urlId);
      
      const { error } = await supabase
        .from('user_urls')
        .delete()
        .eq('id', urlId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserUrls(prev => prev.filter(url => url.id !== urlId));
      
      // Log activity
      await logActivity(
        'data_delete',
        `URL smazána: ${urlToDelete?.title || 'Neznámá'}`,
        `Smazána URL adresa ${urlToDelete?.url || ''}`,
        { urlId, title: urlToDelete?.title, url: urlToDelete?.url }
      );
      
      toast({
        title: "URL smazána",
        description: "URL byla úspěšně smazána"
      });
    } catch (error: any) {
      console.error('Delete URL error:', error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat URL",
        variant: "destructive"
      });
    }
  };

  const deleteText = async (textId: string) => {
    try {
      const textToDelete = userTexts.find(t => t.id === textId);
      
      const { error } = await supabase
        .from('user_texts')
        .delete()
        .eq('id', textId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserTexts(prev => prev.filter(text => text.id !== textId));
      
      // Log activity
      await logActivity(
        'data_delete',
        `Text smazán: ${textToDelete?.title || 'Bez názvu'}`,
        `Smazán text (${textToDelete?.content?.length || 0} znaků)`,
        { textId, title: textToDelete?.title, contentLength: textToDelete?.content?.length }
      );
      
      toast({
        title: "Text smazán",
        description: "Text byl úspěšně smazán"
      });
    } catch (error: any) {
      console.error('Delete text error:', error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat text",
        variant: "destructive"
      });
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="h-4 w-4" />;
    if (fileType.includes('pdf')) return <FileText className="h-4 w-4" />;
    if (fileType.includes('sheet') || fileType.includes('excel')) return <FileSpreadsheet className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  const menuSections: MenuSection[] = [
    {
      title: "Hlavní panel",
      items: [
        {
          id: "overview",
          label: "Přehled",
          icon: Home,
          description: "Celkový přehled aktivit",
          path: "/dashboard"
        },
        {
          id: "history",
          label: "Historie",
          icon: History,
          description: "Vaše rozpracované aktivity",
          path: "/dashboard/historie"
        }
      ]
    },
    {
      title: "Tvorba",
      items: [
        {
          id: "create-agent",
          label: "Vytvořit Agenta",
          icon: Plus,
          description: "Vytvoř vlastního AI agenta",
          path: "/dashboard/vytvorit-agenta"
        },
        {
          id: "quick-functions",
          label: "Rychlé funkce",
          icon: Zap,
          description: "AI šablony pro obsah",
          path: "/dashboard/rychle-funkce"
        }
      ]
    },
    {
      title: "Správa dat",
      items: [
        {
          id: "my-data",
          label: "Moje Data",
          icon: Database,
          description: "Správa souborů a dat",
          path: "/dashboard/moje-data"
        }
      ]
    },
    {
      title: "Účet",
      items: [
        {
          id: "subscription",
          label: "Předplatné",
          icon: CreditCard,
          description: "Správa předplatného",
          path: "/dashboard/predplatne"
        },
        {
          id: "guides",
          label: "Návody",
          icon: BookOpen,
          description: "Postupy a tutoriály",
          path: "/dashboard/navody"
        },
        {
          id: "community",
          label: "Komunita",
          icon: Users,
          description: "Připoj se k AI komunitě",
          path: "/dashboard/komunita"
        }
      ]
    }
  ];

  const getCurrentPath = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "overview";
    if (path.includes("/historie")) return "history";
    if (path.includes("/vytvorit-agenta")) return "create-agent";
    if (path.includes("/rychle-funkce")) return "quick-functions";
    if (path.includes("/moje-data")) return "my-data";
    if (path.includes("/predplatne")) return "subscription";
    if (path.includes("/navody")) return "guides";
    if (path.includes("/komunita")) return "community";
    return "overview";
  };

  const handleUrlSubmit = async () => {
    if (!urlInput.trim()) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte URL adresu",
        variant: "destructive"
      });
      return;
    }

    await saveUrl(urlInput);
    setUrlInput(""); // Clear input after successful save
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim()) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte text",
        variant: "destructive"
      });
      return;
    }

    await saveText(textInput);
    setTextInput(""); // Clear input after successful save
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Check if user is authenticated
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) {
        throw new Error("Uživatel není přihlášen");
      }

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
          throw new Error(`Soubor ${file.name} je příliš velký. Maximum je 10MB.`);
        }

        // Create filename with user folder structure for security
        const timestamp = Date.now();
        const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const fileName = `${timestamp}_${cleanFileName}`;
        const filePath = `${currentUser.id}/${fileName}`;

        console.log('Uploading file:', filePath, 'Size:', file.size, 'Type:', file.type);

        // Upload to Supabase Storage with user folder
        const { data, error } = await supabase.storage
          .from('user-files')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
          });

        if (error) {
          console.error('Supabase upload error:', error);
          throw new Error(`Chyba při nahrávání ${file.name}: ${error.message}`);
        }

        console.log('Upload successful:', data);

        // Update progress
        setUploadProgress(((i + 1) / files.length) * 100);
      }

      toast({ 
        title: "Soubory nahrány", 
        description: `${files.length} soubor(ů) bylo úspěšně nahráno do vašeho úložiště` 
      });

      // Reload files list to show new uploads
      loadUserFiles(currentUser.id);

      // Log activity for file uploads
      await logActivity(
        'file_upload',
        `${files.length} soubor(ů) nahráno`,
        `Úspěšně nahráno ${files.length} soubor(ů)`,
        { fileCount: files.length, fileNames: Array.from(files).map(f => f.name) }
      );

    } catch (error: any) {
      console.error('Upload error details:', error);
      toast({ 
        title: "Chyba při nahrávání", 
        description: error.message || "Nepodařilo se nahrát soubory. Zkuste to prosím později.", 
        variant: "destructive" 
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Reset file input
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  // Component for Overview section
  const OverviewComponent = () => {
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

  // Component for History section
  const HistoryComponent = () => {
    const getActivityIcon = (activityType: string) => {
      switch (activityType) {
        case 'file_upload': return <Upload className="h-5 w-5" />;
        case 'file_delete': return <Trash2 className="h-5 w-5" />;
        case 'url_add': return <LinkIcon className="h-5 w-5" />;
        case 'text_add': return <Type className="h-5 w-5" />;
        case 'quick_function': return <Zap className="h-5 w-5" />;
        case 'data_delete': return <Trash2 className="h-5 w-5" />;
        case 'subscription_change': return <CreditCard className="h-5 w-5" />;
        default: return <FileText className="h-5 w-5" />;
      }
    };

    const getFunctionIcon = (functionType: string) => {
      switch (functionType) {
        case 'facebook': return <Facebook className="h-4 w-4 text-blue-600" />;
        case 'instagram': return <Instagram className="h-4 w-4 text-pink-500" />;
        case 'twitter': return <Twitter className="h-4 w-4 text-blue-400" />;
        case 'youtube': return <Youtube className="h-4 w-4 text-red-500" />;
        case 'tiktok': return <div className="w-4 h-4 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>;
        case 'blog': return <FileText className="h-4 w-4 text-gray-600" />;
        case 'product': return <ShoppingBag className="h-4 w-4 text-green-600" />;
        case 'ads': return <Megaphone className="h-4 w-4 text-orange-500" />;
        case 'content-ideas': return <Brain className="h-4 w-4 text-purple-500" />;
        default: return <Zap className="h-4 w-4" />;
      }
    };

    const viewQuickFunctionResult = (item: QuickFunctionHistory) => {
      setSelectedHistoryItem(item);
      setIsDetailModalOpen(true);
    };

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Historie aktivit</h2>
          <p className="text-gray-600">Přehled vašich rozpracovaných a dokončených aktivit</p>
        </div>

        <Tabs value={activeHistoryTab} onValueChange={setActiveHistoryTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="activities" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Aktivity uživatele ({userActivities.length})
            </TabsTrigger>
            <TabsTrigger value="quick-functions" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Rychlé funkce ({quickFunctionHistory.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="activities" className="mt-6">
            {isLoadingActivities ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-500">Načítám aktivity...</p>
              </div>
            ) : userActivities.length === 0 ? (
              <div className="text-center py-8">
                <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">Zatím nemáte žádné aktivity</p>
                <p className="text-sm text-gray-400">
                  Aktivity se zde zobrazí po nahrání souborů, vytvoření agentů a dalších akcích
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {userActivities.map((activity) => (
                  <Card key={activity.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="flex-shrink-0 p-2 bg-gray-100 rounded-lg">
                            {getActivityIcon(activity.activity_type)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-green-600 bg-green-100">
                                Dokončeno
                              </span>
                            </div>
                            
                            {activity.description && (
                              <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                            )}
                            
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>
                                  {new Date(activity.created_at).toLocaleDateString('cs-CZ', {
                                    day: 'numeric',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                              <span className="text-gray-400">•</span>
                              <span className="capitalize">{activity.activity_type.replace('_', ' ')}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          {activity.metadata && (
                            <Button size="sm" variant="ghost">
                              Detail
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="quick-functions" className="mt-6">
            {isLoadingHistory ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-500">Načítám historii...</p>
              </div>
            ) : quickFunctionHistory.length === 0 ? (
              <div className="text-center py-8">
                <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">Zatím nemáte historii rychlých funkcí</p>
                <p className="text-sm text-gray-400">
                  Vygenerované obsahy se zde zobrazí po použití rychlých funkcí
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {quickFunctionHistory.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg">
                            {getFunctionIcon(item.function_type)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900">{item.function_title}</h3>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-green-600 bg-green-100">
                                Dokončeno
                              </span>
                            </div>
                            
                            <div className="text-sm text-gray-600 mb-3">
                              <p className="mb-1">
                                <strong>Vstupní data:</strong> {
                                  Object.entries(item.input_data || {})
                                    .filter(([key, value]) => value && key !== 'include_hashtags' && key !== 'include_seo')
                                    .map(([key, value]) => `${key}: ${value}`)
                                    .join(', ') || 'Není dostupné'
                                }
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                <strong>Náhled:</strong> {item.generated_content?.substring(0, 100)}...
                              </p>
                            </div>
                            
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>
                                  {new Date(item.created_at).toLocaleDateString('cs-CZ', {
                                    day: 'numeric',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => viewQuickFunctionResult(item)}
                          >
                            Zobrazit
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              navigator.clipboard.writeText(item.generated_content);
                              toast({
                                title: "Zkopírováno!",
                                description: "Obsah byl zkopírován do schránky"
                              });
                            }}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  const CreateAgentComponent = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Vytvořit AI Agenta</h2>
        <p className="text-gray-600">Sestavte si vlastního AI agenta na míru vašim potřebám</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                💼
              </div>
              E-commerce Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Automatizuje správu produktů, objednávek a zákaznického servisu
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                📱
              </div>
              Marketing Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytváří obsah, spravuje kampaně a analyzuje výkonnost
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                📰
              </div>
              AI Novinář
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytváří novinky, články a reportáže na základě vašich zdrojů
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                🔧
              </div>
              Custom Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytvořte agenta přesně podle vašich specifických požadavků
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const QuickFunctionsComponent = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Rychlé AI Funkce</h2>
        <p className="text-gray-600">AI šablony pro rychlé vytváření obsahu • Seřazeno podle užitečnosti</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Top ROI Functions - Email & Communication */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('email', 'Email odpověď', 'Profesionální odpověď na email za 10 sekund', <Mail className="h-5 w-5 text-blue-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-500" />
              Email odpověď
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">⚡ Nejrychlejší</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Ušetřete 15 minut denně • Použito již 50k+ krát
            </p>
            <Button className="w-full" variant="outline">Vytvořit odpověď</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('linkedin-post', 'LinkedIn příspěvek', 'Profesionální příspěvek pro networking a byznys', <Linkedin className="h-5 w-5 text-blue-700" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-blue-700" />
              LinkedIn příspěvek
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">💼 Profesionální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Zvyšuje engagement o 300% • Důvěryhodné pro podnikatele
            </p>
            <Button className="w-full" variant="outline">Vytvořit příspěvek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('sms-message', 'SMS zpráva', 'Rychlá mobilní komunikace', <MessageSquare className="h-5 w-5 text-green-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-500" />
              SMS zpráva
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">📱 Mobilní</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Perfektní délka • 98% čtecích úspěšnost
            </p>
            <Button className="w-full" variant="outline">Napsat zprávu</Button>
          </CardContent>
        </Card>

        {/* High ROI Functions */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('instagram', 'Instagram obsah', 'Trendy Instagram obsah s populárními hashtags', <Instagram className="h-5 w-5 text-pink-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-pink-500" />
              Instagram obsah
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">📸 Virální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              2x více lajků • Trendy hashtags zahrnuty
            </p>
            <Button className="w-full" variant="outline">Vytvořit obsah</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('product', 'Popis produktu', 'Přesvědčivý popis produktu pro e-shop', <ShoppingBag className="h-5 w-5 text-green-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-green-600" />
              Popis produktu
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">💰 Prodejní</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Zvyšuje konverze o 45% • Testováno na tisících produktů
            </p>
            <Button className="w-full" variant="outline">Napsat popis</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('newsletter', 'Newsletter', 'Poutavý newsletter pro odběratele', <Newspaper className="h-5 w-5 text-purple-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-purple-500" />
              Newsletter
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">📧 Retention</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              65% míra otevření • Profesionální formátování
            </p>
            <Button className="w-full" variant="outline">Sestavit newsletter</Button>
          </CardContent>
        </Card>

        {/* Medium ROI Functions */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('facebook', 'Facebook příspěvek', 'Poutavý Facebook obsah pro širší publikum', <Facebook className="h-5 w-5 text-blue-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Facebook className="h-5 w-5 text-blue-600" />
              Facebook příspěvek
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">👥 Komunita</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Dosah všech věkových skupin • Optimalizováno pro sdílení
            </p>
            <Button className="w-full" variant="outline">Vytvořit příspěvek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('twitter', 'X (Twitter) příspěvek', 'Výstižný příspěvek pro sociální sítě', <Twitter className="h-5 w-5 text-gray-800" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Twitter className="h-5 w-5 text-gray-800" />
              X (Twitter) příspěvek
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">🔥 Trendy</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Maximální dopad ve 280 znacích • Hashtag optimalizace
            </p>
            <Button className="w-full" variant="outline">Napsat tweet</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('ads', 'Reklamní text', 'Efektivní reklamní text pro Google Ads nebo Facebook', <Megaphone className="h-5 w-5 text-orange-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-orange-500" />
              Reklamní text
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">🎯 Cílení</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              3x vyšší CTR • Testováno na milionových kampaních
            </p>
            <Button className="w-full" variant="outline">Vytvořit reklamu</Button>
          </CardContent>
        </Card>

        {/* Long-form Content */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('blog', 'Blogový článek', 'SEO optimalizovaný článek s klíčovými slovy', <FileText className="h-5 w-5 text-gray-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-600" />
              Blogový článek
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">📝 SEO</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Google-ready obsah • Struktura pro vysoké hodnocení
            </p>
            <Button className="w-full" variant="outline">Napsat článek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('youtube', 'YouTube scénář', 'Kompletní scénář pro YouTube video včetně hooků', <Youtube className="h-5 w-5 text-red-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-red-500" />
              YouTube scénář
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">🎬 Video</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vysoká retention rate • Poutavé hooky a výzvy k akci
            </p>
            <Button className="w-full" variant="outline">Vytvořit scénář</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('tiktok', 'TikTok nápad', 'Virální nápady na TikTok videa s trendy tématy', <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>
              TikTok nápad
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">🎵 Virální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Miliony zhlédnutí • Aktuální trendy zahrnuty
            </p>
            <Button className="w-full" variant="outline">Vymyslet nápad</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('content-ideas', 'Nápady na obsah', 'Kreativní nápady na obsah pro váš brand', <Brain className="h-5 w-5 text-purple-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Nápady na obsah
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">💡 Kreativa</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              30 dní plného obsahu • Žádné tvůrčí bloky
            </p>
            <Button className="w-full" variant="outline">Najít nápady</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const MyDataComponent = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Moje Data</h2>
        <p className="text-gray-600">Spravujte vaše soubory a data pro AI agenty</p>
      </div>

      {/* Security Notice */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-green-900 mb-2">Bezpečnost vašich dat</h3>
              <p className="text-sm text-green-800 leading-relaxed">
                Všechna vaše data jsou v naprostém bezpečí. Máte k nim přístup pouze vy, 
                vše je šifrované a ukládáno v souladu s GDPR a dalšími zákony na ochranu osobních údajů. 
                Vaše data nikdy nesdílíme s třetími stranami bez vašeho výslovného souhlasu.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Nahrát soubory
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4" />
            URL adresa
          </TabsTrigger>
          <TabsTrigger value="text" className="flex items-center gap-2">
            <Type className="h-4 w-4" />
            Vložit text
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Nahrání souborů
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    <File className="h-8 w-8 text-gray-400" />
                    <Image className="h-8 w-8 text-gray-400" />
                    <FileSpreadsheet className="h-8 w-8 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-700">Přetáhněte soubory nebo klikněte pro výběr</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Podporované formáty: PDF, DOC, DOCX, TXT, CSV, XLS, XLSX, JPG, PNG, GIF
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Maximální velikost: 10 MB na soubor
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.txt,.csv,.xls,.xlsx,.jpg,.jpeg,.png,.gif"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    disabled={isUploading}
                  />
                  <Button asChild disabled={isUploading}>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Upload className="h-4 w-4 mr-2" />
                      {isUploading ? "Nahrávám..." : "Vybrat soubory"}
                    </label>
                  </Button>
                  {isUploading && (
                    <div className="w-full max-w-xs">
                      <Progress value={uploadProgress} className="w-full" />
                      <p className="text-xs text-gray-500 mt-1 text-center">
                        {Math.round(uploadProgress)}% dokončeno
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="url" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkIcon className="h-5 w-5" />
                Načíst data z URL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  URL adresa webové stránky
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="https://example.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleUrlSubmit} disabled={isSavingUrl}>
                    <LinkIcon className="h-4 w-4 mr-2" />
                    {isSavingUrl ? "Ukládám..." : "Načíst"}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  AI agent automaticky načte a zpracuje obsah z této stránky
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="text" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="h-5 w-5" />
                Vložit text přímo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Váš text
                </label>
                <Textarea
                  placeholder="Vložte zde váš text, který chcete zpracovat AI agentem..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">
                    Počet znaků: {textInput.length}
                  </p>
                  <Button onClick={handleTextSubmit} disabled={isSavingText}>
                    <Type className="h-4 w-4 mr-2" />
                    {isSavingText ? "Ukládám..." : "Uložit text"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Existing data display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Uložená data</span>
            <span className="text-sm font-normal text-gray-500">
              {uploadedFiles.length + userUrls.length + userTexts.length} celkem
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="files" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="files" className="flex items-center gap-2">
                <File className="h-4 w-4" />
                Soubory ({uploadedFiles.length})
              </TabsTrigger>
              <TabsTrigger value="urls" className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4" />
                URL ({userUrls.length})
              </TabsTrigger>
              <TabsTrigger value="texts" className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Texty ({userTexts.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="files" className="mt-4">
              {isLoadingFiles ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-500">Načítám soubory...</p>
                </div>
              ) : uploadedFiles.length === 0 ? (
                <div className="text-center py-8">
                  <File className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">Zatím nemáte nahrané žádné soubory</p>
                  <p className="text-sm text-gray-400">
                    Soubory nahrané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {uploadedFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="text-gray-500">
                          {getFileIcon(file.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {file.name.split('_').slice(1).join('_') || file.name}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-4">
                            <span>{formatFileSize(file.size)}</span>
                            <span>
                              {new Date(file.created_at).toLocaleDateString('cs-CZ', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(file.path, file.name.split('_').slice(1).join('_') || file.name)}
                          className="flex items-center gap-1"
                        >
                          <Download className="h-3 w-3" />
                          Stáhnout
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteFile(file.path, file.name.split('_').slice(1).join('_') || file.name)}
                          className="flex items-center gap-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          Smazat
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="urls" className="mt-4">
              {isLoadingUrls ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-500">Načítám URL...</p>
                </div>
              ) : userUrls.length === 0 ? (
                <div className="text-center py-8">
                  <LinkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">Zatím nemáte uložené žádné URL</p>
                  <p className="text-sm text-gray-400">
                    URL adresy přidané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userUrls.map((url) => (
                    <div
                      key={url.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="text-gray-500">
                          <LinkIcon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {url.title || url.url}
                          </div>
                          <div className="text-sm text-gray-500 truncate">
                            {url.url}
                          </div>
                          <div className="text-xs text-gray-400">
                            {new Date(url.created_at).toLocaleDateString('cs-CZ', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                            • {url.status === 'pending' ? 'Čeká na zpracování' : 'Zpracováno'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(url.url, '_blank')}
                          className="flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Otevřít
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteUrl(url.id)}
                          className="flex items-center gap-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          Smazat
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="texts" className="mt-4">
              {isLoadingTexts ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-500">Načítám texty...</p>
                </div>
              ) : userTexts.length === 0 ? (
                <div className="text-center py-8">
                  <Type className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">Zatím nemáte uložené žádné texty</p>
                  <p className="text-sm text-gray-400">
                    Texty přidané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userTexts.map((text) => (
                    <div
                      key={text.id}
                      className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="text-gray-500 mt-1">
                          <Type className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 mb-1">
                            {text.title || 'Bez názvu'}
                          </div>
                          <div className="text-sm text-gray-600 line-clamp-2 mb-2">
                            {text.content}
                          </div>
                          <div className="text-xs text-gray-400">
                            {new Date(text.created_at).toLocaleDateString('cs-CZ', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                            • {text.content.length} znaků
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteText(text.id)}
                          className="flex items-center gap-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          Smazat
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );

  const GuidesComponent = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Návody a Tutoriály</h2>
        <p className="text-gray-600">Naučte se využívat maximum z AI agentů</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🚀 Začínáme</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li><Link to="/navody/prvni-agent" className="text-blue-600 hover:underline">Jak vytvořit prvního agenta</Link></li>
              <li><Link to="/navody/data-upload" className="text-blue-600 hover:underline">Nahrání a správa dat</Link></li>
              <li><Link to="/navody/automation" className="text-blue-600 hover:underline">Základy automatizace</Link></li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🔧 Pokročilé</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li><Link to="/navody/custom-agents" className="text-blue-600 hover:underline">Vlastní agenti</Link></li>
              <li><Link to="/navody/integrace" className="text-blue-600 hover:underline">Integrace s nástroji</Link></li>
              <li><Link to="/navody/analytics" className="text-blue-600 hover:underline">Analýzy a metriky</Link></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const SubscriptionComponent = () => (
    <div className="space-y-6">
      <SubscriptionPlans />
    </div>
  );

  const CommunityComponent = () => {
    const [activeTab, setActiveTab] = useState("diskuze");

    return (
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">AI Komunita</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Propojujeme firmy, experty a inovátory. Získejte odpovědi, know-how i kontakty.
          </p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="diskuze" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Diskuze
            </TabsTrigger>
            <TabsTrigger value="use-casy" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Use-casy
            </TabsTrigger>
            <TabsTrigger value="problemy" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Problémy
            </TabsTrigger>
            <TabsTrigger value="live-chat" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Live Chat
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="diskuze" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    Diskuze & příspěvky
                  </CardTitle>
                  <Button 
                    onClick={() => navigate('/community/new')} 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Nový příspěvek
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <CommunityFeed />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="use-casy" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-green-600" />
                  Firemní Use-casy & Inspirace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Praktické ukázky, reálné B2B zkušenosti a inspirace z firemní praxe
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">AI v e-commerce</h3>
                            <p className="text-sm text-gray-500">15+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Automatizace zákaznického servisu, personalizace a predikce chování zákazníků
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Megaphone className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Marketing & Content</h3>
                            <p className="text-sm text-gray-500">23+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Automatizace kampaní, tvorba obsahu a analýza výkonnosti s ROI 300%+
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-purple-200 bg-purple-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <BarChart3 className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Data & Analytics</h3>
                            <p className="text-sm text-gray-500">12+ případů</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Prediktivní modely, business intelligence a automatizace reportingu
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Prohlédnout případy
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3">💡 Sdílejte svůj use-case</h3>
                      <p className="text-gray-600 mb-4">
                        Máte zajímavé řešení nebo úspěšnou implementaci AI? Sdílejte s komunitou!
                      </p>
                      <Button className="bg-green-600 hover:bg-green-700 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Přidat use-case
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="problemy" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  Problémy & Řešení
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Narazili jste na problém s AI implementací? Najděte řešení nebo požádejte o pomoc.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-red-200 bg-red-50">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-3">🚨 Častые problémy</h3>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Pomalé API response</p>
                              <p className="text-xs text-gray-500">Optimalizace výkonu</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Vysoké náklady na tokeny</p>
                              <p className="text-xs text-gray-500">Cost management strategie</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Integrace s legacy systémy</p>
                              <p className="text-xs text-gray-500">Architektura a best practices</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-3">✅ Rychlá řešení</h3>
                        <div className="space-y-3">
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <FileText className="h-4 w-4 mr-2" />
                            Knowledge Base
                          </Button>
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <Users className="h-4 w-4 mr-2" />
                            Komunita expertů
                          </Button>
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            1:1 Konzultace
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3">🆘 Potřebujete pomoc?</h3>
                      <p className="text-gray-600 mb-4">
                        Popište svůj problém a komunita vám pomůže najít řešení.
                      </p>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Nahlásit problém
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="live-chat" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Live Chat */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-green-600" />
                      Live Chat
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Rychlé rady a diskuze v reálném čase s ostatními členy komunity
                    </p>
                    <CommunityChat />
                  </CardContent>
                </Card>
              </div>

              {/* Community Stats */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                      Statistiky komunity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CommunitySidebar />
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  const renderContent = () => {
    switch (getCurrentPath()) {
      case "overview":
        return <OverviewComponent />;
      case "history":
        return <HistoryComponent />;
      case "create-agent":
        return <CreateAgentComponent />;
      case "quick-functions":
        return <QuickFunctionsComponent />;
      case "my-data":
        return <MyDataComponent />;
      case "guides":
        return <GuidesComponent />;
      case "subscription":
        return <SubscriptionComponent />;
      case "community":
        return <CommunityComponent />;
      default:
        return null;
    }
  };

  if (!user) {
    return null; // Loading or redirect
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Custom navbar for dashboard */}
      <nav className="py-4 border-b border-gray-100 bg-white sticky top-0 z-40" role="navigation" aria-label="Dashboard navigace">
        <div className="flex items-center justify-between" style={{ width: "90%", margin: "0 auto" }}>
          {/* Logo vlevo - zarovnané s levým menu */}
          <div className="flex items-center gap-2" style={{ paddingLeft: "1.5rem" }}>
            <Logo size="md" showBeta={true} />
          </div>
          
          {/* Pravá část: Postavit Agenty tlačítko, notifikace, UserMenu */}
          <div className="flex items-center gap-3">
            <Button 
              className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-medium px-6 py-2 shadow-md hover:shadow-lg transition-all duration-200"
              onClick={() => navigate("/dashboard/vytvorit-agenta")}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Postavit Agenty
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-10 w-10 p-0 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full relative"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            
            <UserMenu />
          </div>
        </div>
      </nav>
      
      {/* Main dashboard container - 90% width, full height */}
      <div className="flex-1 flex overflow-hidden" style={{ width: "90%", margin: "0 auto" }}>
        {/* Left sidebar - fixed width, full height */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="flex-shrink-0 p-6">
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500">AI Agenti a nástroje</p>
          </div>

          <nav className="flex-1 px-6 pb-6 overflow-y-auto">
            <div className="space-y-6">
              {menuSections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                    {section.title}
                  </h2>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const isActive = getCurrentPath() === item.id;
                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors group",
                            isActive
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "text-gray-700 hover:bg-gray-50"
                          )}
                        >
                          <item.icon className="h-5 w-5" />
                          <div className="flex-1">
                            <div className="font-medium text-sm">{item.label}</div>
                            <div className="text-xs text-gray-500">{item.description}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* Main content area - full height, scrollable */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
            <Routes>
              <Route index element={<OverviewComponent />} />
              <Route path="historie" element={<HistoryComponent />} />
              <Route path="vytvorit-agenta" element={<CreateAgentComponent />} />
              <Route path="rychle-funkce" element={<QuickFunctionsComponent />} />
              <Route path="moje-data" element={<MyDataComponent />} />
              <Route path="navody" element={<GuidesComponent />} />
              <Route path="predplatne" element={<SubscriptionComponent />} />
              <Route path="komunita" element={<CommunityComponent />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </div>
      </div>
      
      {/* Chat Widget */}
      <ChatWidget />
      
      {/* Quick Function Detail Modal */}
      <QuickFunctionDetailModal
        isOpen={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        item={selectedHistoryItem}
      />

      {/* Quick Function Slide Panel */}
      <QuickFunctionSlidePanel
        type={slidePanel.type as any}
        title={slidePanel.title}
        description={slidePanel.description}
        icon={slidePanel.icon}
        isOpen={slidePanel.isOpen}
        onClose={closeSlidePanel}
        onContentGenerated={() => user && loadQuickFunctionHistory(user.id)}
      />
    </div>
  );
};

export default DashboardPage;
