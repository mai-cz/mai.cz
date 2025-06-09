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
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import UserMenu from "@/components/navigation/UserMenu";
import { ChatWidget } from "@/components/chat/ChatWidget";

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
  type: 'agent' | 'function' | 'upload';
  title: string;
  status: 'in_progress' | 'completed' | 'paused';
  progress?: number;
  last_updated: string;
  description?: string;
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
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isLoadingUrls, setIsLoadingUrls] = useState(false);
  const [isLoadingTexts, setIsLoadingTexts] = useState(false);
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
      loadUserActivities();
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

  const loadUserActivities = () => {
    // Mock data for user activities
    const mockActivities: UserActivity[] = [
      {
        id: "1",
        type: "agent",
        title: "E-commerce Agent",
        status: "in_progress",
        progress: 65,
        last_updated: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        description: "Automatizace správy produktů a objednávek"
      },
      {
        id: "2",
        type: "function",
        title: "Instagram post generátor",
        status: "paused",
        progress: 30,
        last_updated: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        description: "Vytváření obsahu pro Instagram"
      },
      {
        id: "3",
        type: "upload",
        title: "Nahrávání databáze produktů",
        status: "completed",
        progress: 100,
        last_updated: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        description: "Zpracování CSV souboru s 500 produkty"
      },
      {
        id: "4",
        type: "agent",
        title: "Support chatbot",
        status: "in_progress",
        progress: 85,
        last_updated: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        description: "AI agent pro zákaznickou podporu"
      }
    ];
    setUserActivities(mockActivities);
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
      const { error } = await supabase
        .from('user_urls')
        .delete()
        .eq('id', urlId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserUrls(prev => prev.filter(url => url.id !== urlId));
      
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
      const { error } = await supabase
        .from('user_texts')
        .delete()
        .eq('id', textId);

      if (error) {
        throw error;
      }

      // Remove from local state
      setUserTexts(prev => prev.filter(text => text.id !== textId));
      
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
  const OverviewComponent = () => (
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
              Aktivní Agenti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-900 mb-1">3</div>
            <p className="text-blue-700 text-sm">+2 tento týden</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-green-900">
              <BarChart3 className="h-5 w-5" />
              Úspory času
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-900 mb-1">24h</div>
            <p className="text-green-700 text-sm">tento měsíc</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <FileText className="h-5 w-5" />
              Dokončené úkoly
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-900 mb-1">156</div>
            <p className="text-purple-700 text-sm">+23 dnes</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Nedávné aktivity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium">E-commerce agent dokončen</p>
                  <p className="text-sm text-gray-500">před 2 hodinami</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="font-medium">Nový kurz zahájen</p>
                  <p className="text-sm text-gray-500">dnes ráno</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="font-medium">Data synchronizována</p>
                  <p className="text-sm text-gray-500">včera</p>
                </div>
              </div>
            </div>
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

  // Component for History section
  const HistoryComponent = () => {
    const getStatusColor = (status: string) => {
      switch (status) {
        case 'completed': return 'text-green-600 bg-green-100';
        case 'in_progress': return 'text-blue-600 bg-blue-100';
        case 'paused': return 'text-yellow-600 bg-yellow-100';
        default: return 'text-gray-600 bg-gray-100';
      }
    };

    const getStatusText = (status: string) => {
      switch (status) {
        case 'completed': return 'Dokončeno';
        case 'in_progress': return 'Probíhá';
        case 'paused': return 'Pozastaveno';
        default: return 'Neznámý';
      }
    };

    const getTypeIcon = (type: string) => {
      switch (type) {
        case 'agent': return <Brain className="h-5 w-5" />;
        case 'function': return <Zap className="h-5 w-5" />;
        case 'upload': return <Upload className="h-5 w-5" />;
        default: return <FileText className="h-5 w-5" />;
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Historie aktivit</h2>
          <p className="text-gray-600">Přehled vašich rozpracovaných a dokončených aktivit</p>
        </div>

        <div className="space-y-4">
          {userActivities.map((activity) => (
            <Card key={activity.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 p-2 bg-gray-100 rounded-lg">
                      {getTypeIcon(activity.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                        <span className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                          getStatusColor(activity.status)
                        )}>
                          {getStatusText(activity.status)}
                        </span>
                      </div>
                      
                      {activity.description && (
                        <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                      )}
                      
                      {activity.progress !== undefined && activity.status === 'in_progress' && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">Pokrok</span>
                            <span className="font-medium">{activity.progress}%</span>
                          </div>
                          <Progress value={activity.progress} className="h-2" />
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>
                            Naposledy: {new Date(activity.last_updated).toLocaleDateString('cs-CZ', {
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
                    {activity.status === 'paused' && (
                      <Button size="sm" variant="outline">
                        Pokračovat
                      </Button>
                    )}
                    {activity.status === 'in_progress' && (
                      <Button size="sm" variant="outline">
                        Pozastavit
                      </Button>
                    )}
                    <Button size="sm" variant="ghost">
                      Detail
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
        <p className="text-gray-600">AI šablony pro rychlé vytváření obsahu</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Social Media Templates */}
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Facebook className="h-5 w-5 text-blue-600" />
              Facebook příspěvek
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytvoř poutavý příspěvek pro Facebook s hashtags
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-pink-500" />
              Instagram post
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Trendy Instagram obsah s populárními hashtags
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Twitter className="h-5 w-5 text-blue-400" />
              Twitter/X příspěvek
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Stručný a výstižný tweet s maximálním dopadem
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        {/* Video Content */}
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-red-500" />
              YouTube scénář
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Kompletní scénář pro YouTube video včetně hooků
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>
              TikTok nápad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Virální nápady na TikTok videa s trendy tématy
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        {/* Business Content */}
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-600" />
              Blogový článek
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              SEO optimalizovaný článek s klíčovými slovy
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-green-600" />
              Popis produktu
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Přesvědčivý popis produktu pro e-shop
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-orange-500" />
              Reklama/Inzerát
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Efektivní reklamní text pro Google Ads nebo Facebook
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Nápady na obsah
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Kreativní nápady na obsah pro váš brand
            </p>
            <Button className="w-full" variant="outline">Vytvořit</Button>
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
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Předplatné</h2>
        <p className="text-gray-600">Správa vašeho předplatného a fakturace</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Aktuální plán</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Free Plan</span>
              <span className="text-green-600 font-medium">Aktivní</span>
            </div>
            <div className="text-sm text-gray-600">
              <p>• 3 aktivní agenti</p>
              <p>• 100 MB úložiště</p>
              <p>• Základní podpora</p>
            </div>
            <Button className="w-full">Upgradovat na Pro</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const CommunityComponent = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Komunita</h2>
        <p className="text-gray-600">Připojte se k AI komunitě a sdílejte zkušenosti</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>💬 Diskuze</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Zapojte se do diskuzí s ostatními uživateli AI
            </p>
            <Button asChild className="w-full">
              <Link to="/komunita">Přejít na komunitu</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>📚 Akademie</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vzdělávejte se v kurzech a workshopech
            </p>
            <Button asChild className="w-full">
              <Link to="/akademie">Prohlédnout kurzy</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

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
    </div>
  );
};

export default DashboardPage;
