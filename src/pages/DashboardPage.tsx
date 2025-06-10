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
import { DashboardLoading } from "@/components/ui/dashboard-loading";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { Suspense, lazy } from "react";

// Lazy load dashboard components for better performance
const OverviewPage = lazy(() => import("@/components/dashboard/OverviewPage"));
const HistoryPage = lazy(() => import("@/components/dashboard/HistoryPage"));
const CreateAgentPage = lazy(() => import("@/components/dashboard/CreateAgentPage"));
const ConfigureAgentPage = lazy(() => import("@/components/dashboard/ConfigureAgentPage"));
const QuickFunctionsPage = lazy(() => import("@/components/dashboard/QuickFunctionsPage"));
const MyDataPage = lazy(() => import("@/components/dashboard/MyDataPage"));
const GuidesPage = lazy(() => import("@/components/dashboard/GuidesPage"));
const SubscriptionPage = lazy(() => import("@/components/dashboard/SubscriptionPage"));
const CommunityPage = lazy(() => import("@/components/dashboard/CommunityPage"));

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

interface UserOnboardingData {
  use_cases: string[];
  problems_expectations: string;
  company_info: any;
  phone_number: string;
}

const DashboardPage = () => {
  const [user, setUser] = useState<any>(null);
  const [userOnboardingData, setUserOnboardingData] = useState<UserOnboardingData | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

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
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          navigate("/prihlaseni");
          return;
        }
        
        setUser(user);
        
        // Check if user needs onboarding
        await checkOnboardingStatus(user.id);
        
        // Load user onboarding data for personalization
        await loadUserOnboardingData(user.id);
        
        // Only load essential data initially (activities for overview)
        await loadUserActivities(user.id);
        
      } finally {
        setIsInitialLoading(false);
      }
    };
    
    fetchUser();
  }, [navigate]);

  const loadUserOnboardingData = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select('use_cases, problems_expectations, company_info, phone_number')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading user onboarding data:', error);
        return;
      }

      if (data) {
        setUserOnboardingData(data);
      }
    } catch (error) {
      console.error('Error loading user onboarding data:', error);
    }
  };

  const checkOnboardingStatus = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select('completed_at')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error checking onboarding status:', error);
        return;
      }

      // Show onboarding if no completed record found
      setShowOnboarding(!data?.completed_at);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      // If there's an error, don't show onboarding to avoid blocking user
      setShowOnboarding(false);
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    // Reload onboarding data after completion
    if (user) {
      loadUserOnboardingData(user.id);
    }
  };

  // Lazy load data based on current page
  useEffect(() => {
    if (!user) return;
    
    const currentPath = getCurrentPath();
    
    // Debounce data loading to avoid unnecessary requests
    const timeoutId = setTimeout(() => {
      switch (currentPath) {
        case "overview":
          // Load only essential data for overview
          if (userActivities.length === 0 && !isLoadingActivities) {
            loadUserActivities(user.id);
          }
          if (quickFunctionHistory.length === 0 && !isLoadingHistory) {
            loadQuickFunctionHistory(user.id);
          }
          break;
        case "moje-data":
          // Load data management related info only when needed
          if (uploadedFiles.length === 0 && !isLoadingFiles) loadUserFiles(user.id);
          if (userUrls.length === 0 && !isLoadingUrls) loadUserUrls(user.id);
          if (userTexts.length === 0 && !isLoadingTexts) loadUserTexts(user.id);
          break;
        case "history":
          // Load history data only when needed
          if (quickFunctionHistory.length === 0 && !isLoadingHistory) {
            loadQuickFunctionHistory(user.id);
          }
          if (userActivities.length === 0 && !isLoadingActivities) {
            loadUserActivities(user.id);
          }
          break;
        // Other pages don't need additional data loading
      }
    }, 100); // 100ms debounce

    return () => clearTimeout(timeoutId);
  }, [user, location.pathname, uploadedFiles.length, userUrls.length, userTexts.length, quickFunctionHistory.length, userActivities.length]);

  const loadUserFiles = async (userId: string): Promise<void> => {
    setIsLoadingFiles(true);
    try {
      // List files from user's folder in storage with smaller limit
      const { data: files, error } = await supabase.storage
        .from('user-files')
        .list(userId, {
          limit: 50,
          offset: 0,
          sortBy: { column: 'created_at', order: 'desc' }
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

  const loadUserUrls = async (userId: string): Promise<void> => {
    setIsLoadingUrls(true);
    try {
      const { data, error } = await supabase
        .from('user_urls')
        .select('id, url, title, description, status, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(30);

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

  const loadUserTexts = async (userId: string): Promise<void> => {
    setIsLoadingTexts(true);
    try {
      const { data, error } = await supabase
        .from('user_texts')
        .select('id, title, content, status, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(30);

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

  const loadUserActivities = async (userId: string): Promise<void> => {
    setIsLoadingActivities(true);
    try {
      const { data, error } = await supabase
        .from('user_activities')
        .select('id, activity_type, title, description, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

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

  const loadQuickFunctionHistory = async (userId: string): Promise<void> => {
    setIsLoadingHistory(true);
    try {
      const { data, error } = await supabase
        .from('quick_function_history')
        .select('id, function_type, function_title, input_data, generated_content, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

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

  const updateText = async (textId: string, content: string) => {
    if (!user) return;
    
    setIsSavingText(true);
    try {
      // Generate title from first few words
      const title = content.split(' ').slice(0, 5).join(' ') + (content.split(' ').length > 5 ? '...' : '');
      
      const { data, error } = await supabase
        .from('user_texts')
        .update({
          title: title,
          content: content,
          status: 'processed'
        })
        .eq('id', textId)
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Update local state
      setUserTexts(prev => prev.map(text => 
        text.id === textId ? data : text
      ));
      
      // Log activity
      await logActivity(
        'text_edit',
        `Text upraven: ${title}`,
        `Upraven text (${content.length} znaků)`,
        { textId, title, contentLength: content.length }
      );
      
      toast({ 
        title: "Text upraven", 
        description: "Text byl úspěšně upraven" 
      });
      
    } catch (error: any) {
      console.error('Error updating text:', error);
      toast({ 
        title: "Chyba", 
        description: "Nepodařilo se upravit text", 
        variant: "destructive" 
      });
    } finally {
      setIsSavingText(false);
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

  const getCurrentPath = (): string => {
    const path = location.pathname;
    if (path === "/dashboard") return "overview";
    if (path.includes("/historie")) return "history";
    if (path.includes("/vytvorit-agenta")) return "create-agent";
    if (path.includes("/agent/")) return "configure-agent";
    if (path.includes("/rychle-funkce")) return "quick-functions";
    if (path.includes("/moje-data")) return "moje-data";
    if (path.includes("/predplatne")) return "subscription";
    if (path.includes("/navody")) return "guides";
    if (path.includes("/komunita")) return "community";
    return "overview";
  };

  // Loading component for individual pages
  const PageLoading = () => (
    <DashboardLoading variant="page" message="Načítám stránku..." />
  );

  // Preload component when hovering over menu item
  const handleMenuHover = (pageId: string) => {
    switch (pageId) {
      case "overview":
        import("@/components/dashboard/OverviewPage");
        break;
      case "history":
        import("@/components/dashboard/HistoryPage");
        break;
      case "create-agent":
        import("@/components/dashboard/CreateAgentPage");
        break;
      case "quick-functions":
        import("@/components/dashboard/QuickFunctionsPage");
        break;
      case "moje-data":
        import("@/components/dashboard/MyDataPage");
        break;
      case "guides":
        import("@/components/dashboard/GuidesPage");
        break;
      case "subscription":
        import("@/components/dashboard/SubscriptionPage");
        break;
      case "community":
        import("@/components/dashboard/CommunityPage");
        break;
    }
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

  const renderContent = () => {
    switch (getCurrentPath()) {
      case "overview":
        return <OverviewPage 
          user={user}
          uploadedFiles={uploadedFiles}
          userUrls={userUrls}
          userTexts={userTexts}
          userActivities={userActivities}
          quickFunctionHistory={quickFunctionHistory}
          isLoadingActivities={isLoadingActivities}
          isLoadingHistory={isLoadingHistory}
          userOnboardingData={userOnboardingData}
        />;
      case "history":
        return <HistoryPage 
          userActivities={userActivities}
          quickFunctionHistory={quickFunctionHistory}
          isLoadingActivities={isLoadingActivities}
          isLoadingHistory={isLoadingHistory}
          setSelectedHistoryItem={setSelectedHistoryItem}
          setIsDetailModalOpen={setIsDetailModalOpen}
        />;
      case "create-agent":
        return <CreateAgentPage />;
      case "configure-agent":
        return <ConfigureAgentPage />;
      case "quick-functions":
        return <QuickFunctionsPage openSlidePanel={openSlidePanel} userOnboardingData={userOnboardingData} />;
      case "moje-data":
        return <MyDataPage 
          uploadedFiles={uploadedFiles}
          userUrls={userUrls}
          userTexts={userTexts}
          urlInput={urlInput}
          textInput={textInput}
          uploadProgress={uploadProgress}
          isUploading={isUploading}
          isLoadingFiles={isLoadingFiles}
          isLoadingUrls={isLoadingUrls}
          isLoadingTexts={isLoadingTexts}
          isSavingUrl={isSavingUrl}
          isSavingText={isSavingText}
          setUrlInput={setUrlInput}
          setTextInput={setTextInput}
          handleUrlSubmit={handleUrlSubmit}
          handleTextSubmit={handleTextSubmit}
          handleFileUpload={handleFileUpload}
          downloadFile={downloadFile}
          deleteFile={deleteFile}
          deleteUrl={deleteUrl}
          deleteText={deleteText}
          formatFileSize={formatFileSize}
          getFileIcon={getFileIcon}
          updateText={updateText}
        />;
      case "guides":
        return <GuidesPage />;
      case "subscription":
        return <SubscriptionPage />;
      case "community":
        return <CommunityPage />;
      default:
        return null;
    }
  };

  if (isInitialLoading) {
    return <DashboardLoading message="Načítám Vaše AI..." />; // Loading or redirect
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Onboarding Wizard */}
      {showOnboarding && user && (
        <OnboardingWizard 
          user={user} 
          onComplete={handleOnboardingComplete}
        />
      )}
      {/* Custom navbar for dashboard */}
      <nav className="py-4 border-b border-slate-200 bg-white sticky top-0 z-40" role="navigation" aria-label="Dashboard navigace">
        <div className="flex items-center justify-between px-6">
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
      
      {/* Main dashboard container - full width, full height */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left sidebar - fixed width, full height */}
        <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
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
                          onMouseEnter={() => handleMenuHover(item.id)}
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
          <div className="flex-1 px-16 py-10 bg-gradient-to-br from-slate-50/50 via-gray-50/30 to-zinc-50/50 overflow-y-auto">
            <Suspense fallback={<PageLoading />}>
              <Routes>
                <Route index element={<OverviewPage 
                  user={user}
                  uploadedFiles={uploadedFiles}
                  userUrls={userUrls}
                  userTexts={userTexts}
                  userActivities={userActivities}
                  quickFunctionHistory={quickFunctionHistory}
                  isLoadingActivities={isLoadingActivities}
                  isLoadingHistory={isLoadingHistory}
                  userOnboardingData={userOnboardingData}
                />} />
                <Route path="historie" element={<HistoryPage 
                  userActivities={userActivities}
                  quickFunctionHistory={quickFunctionHistory}
                  isLoadingActivities={isLoadingActivities}
                  isLoadingHistory={isLoadingHistory}
                  setSelectedHistoryItem={setSelectedHistoryItem}
                  setIsDetailModalOpen={setIsDetailModalOpen}
                />} />
                <Route path="vytvorit-agenta" element={<CreateAgentPage />} />
                <Route path="agent/:slug" element={<ConfigureAgentPage />} />
                <Route path="rychle-funkce" element={<QuickFunctionsPage openSlidePanel={openSlidePanel} userOnboardingData={userOnboardingData} />} />
                <Route path="moje-data" element={<MyDataPage 
                  uploadedFiles={uploadedFiles}
                  userUrls={userUrls}
                  userTexts={userTexts}
                  urlInput={urlInput}
                  textInput={textInput}
                  uploadProgress={uploadProgress}
                  isUploading={isUploading}
                  isLoadingFiles={isLoadingFiles}
                  isLoadingUrls={isLoadingUrls}
                  isLoadingTexts={isLoadingTexts}
                  isSavingUrl={isSavingUrl}
                  isSavingText={isSavingText}
                  setUrlInput={setUrlInput}
                  setTextInput={setTextInput}
                  handleUrlSubmit={handleUrlSubmit}
                  handleTextSubmit={handleTextSubmit}
                  handleFileUpload={handleFileUpload}
                  downloadFile={downloadFile}
                  deleteFile={deleteFile}
                  deleteUrl={deleteUrl}
                  deleteText={deleteText}
                  formatFileSize={formatFileSize}
                  getFileIcon={getFileIcon}
                  updateText={updateText}
                />} />
                <Route path="navody" element={<GuidesPage />} />
                <Route path="predplatne" element={<SubscriptionPage />} />
                <Route path="komunita" element={<CommunityPage />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Suspense>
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
