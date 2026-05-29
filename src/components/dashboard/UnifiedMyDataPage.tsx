import React, { useState, useEffect } from "react";
import {
  Upload,
  LinkIcon,
  Type,
  File,
  Image as ImageIcon,
  FileSpreadsheet,
  Trash2,
  ExternalLink,
  Edit2,
  Save,
  X,
  Brain,
  Sparkles,
  MessageCircle,
  Database,
  CheckCircle,
  Loader2,
  Info,
  Wand2,
  ShoppingBag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { PersonalizationSection } from "./PersonalizationSection";
import { TestChatDialog } from "./TestChatDialog";
import { ShopifyConnectionTab } from "./ShopifyConnectionTab";
import { useBrandMemory } from "@/hooks/useBrandMemory";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";

interface UploadedFile {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
}

interface UserUrl {
  id: string;
  url: string;
  title?: string;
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

const UnifiedMyDataPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { brandContext, generateBrandProfile, hasAnalyzedProfile, loading: brandLoading } = useBrandMemory();
  
  // Data state
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [userUrls, setUserUrls] = useState<UserUrl[]>([]);
  const [userTexts, setUserTexts] = useState<UserText[]>([]);
  
  // Input state
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  const [textTitle, setTextTitle] = useState("");
  
  // Loading state
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isLoadingUrls, setIsLoadingUrls] = useState(false);
  const [isLoadingTexts, setIsLoadingTexts] = useState(false);
  const [isSavingUrl, setIsSavingUrl] = useState(false);
  const [isSavingText, setIsSavingText] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // UI state
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState<string>("");
  const [isTestChatOpen, setIsTestChatOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Load data when component mounts
  useEffect(() => {
    if (user?.id) {
      loadAllData();
    }
  }, [user?.id]);

  const loadAllData = async () => {
    if (!user?.id) return;
    
    await Promise.all([
      loadFiles(),
      loadUrls(),
      loadTexts()
    ]);
  };

  const loadFiles = async () => {
    if (!user?.id) return;
    
    setIsLoadingFiles(true);
    try {
      const { data: files, error } = await supabase.storage
        .from('user-files')
        .list(user.id, {
          limit: 50,
          sortBy: { column: 'created_at', order: 'desc' }
        });

      if (error) throw error;

      const formattedFiles: UploadedFile[] = files?.map(file => ({
        id: file.id || crypto.randomUUID(),
        name: file.name,
        path: `${user.id}/${file.name}`,
        size: file.metadata?.size || 0,
        type: file.metadata?.mimetype || '',
        created_at: file.created_at || new Date().toISOString(),
      })) || [];

      setUploadedFiles(formattedFiles);
    } catch (error: any) {
      console.error('Error loading files:', error);
      toast({
        title: "Chyba při načítání souborů",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const loadUrls = async () => {
    if (!user?.id) return;
    
    setIsLoadingUrls(true);
    try {
      const { data, error } = await supabase
        .from('user_urls')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setUserUrls(data || []);
    } catch (error: any) {
      console.error('Error loading URLs:', error);
      toast({
        title: "Chyba při načítání URL",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoadingUrls(false);
    }
  };

  const loadTexts = async () => {
    if (!user?.id) return;
    
    setIsLoadingTexts(true);
    try {
      const { data, error } = await supabase
        .from('user_texts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      
      console.log('Loaded texts:', data);
      setUserTexts(data || []);
    } catch (error: any) {
      console.error('Error loading texts:', error);
      toast({
        title: "Chyba při načítání textů",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoadingTexts(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0 || !user?.id) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const filePath = `${user.id}/${Date.now()}-${file.name}`;

        const { error } = await supabase.storage
          .from('user-files')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
          });

        if (error) throw error;
        setUploadProgress(((i + 1) / files.length) * 100);
      }

      toast({
        title: "Soubory nahrány",
        description: `${files.length} soubor(ů) bylo úspěšně nahráno`
      });

      await loadFiles();
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: "Chyba při nahrávání",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (event.target) event.target.value = '';
    }
  };

  const handleUrlSubmit = async () => {
    if (!urlInput.trim() || !user?.id) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte URL adresu",
        variant: "destructive"
      });
      return;
    }

    setIsSavingUrl(true);
    try {
      const { data, error } = await supabase
        .from('user_urls')
        .insert({
          user_id: user.id,
          url: urlInput,
          title: new URL(urlInput).hostname,
          status: 'processed'
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "URL přidána",
        description: "URL byla úspěšně přidána"
      });

      setUrlInput("");
      await loadUrls();
    } catch (error: any) {
      console.error('Error saving URL:', error);
      toast({
        title: "Chyba při ukládání URL",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSavingUrl(false);
    }
  };

  const handleTextSubmit = async () => {
    if (!textInput.trim() || !user?.id) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte text",
        variant: "destructive"
      });
      return;
    }

    setIsSavingText(true);
    try {
      const title = textTitle.trim() || textInput.split(' ').slice(0, 5).join(' ') + '...';
      
      const { data, error } = await supabase
        .from('user_texts')
        .insert({
          user_id: user.id,
          title: title,
          content: textInput,
          status: 'processed'
        })
        .select()
        .single();

      if (error) throw error;

      console.log('Text saved:', data);

      toast({
        title: "Text uložen",
        description: "Text byl úspěšně uložen"
      });

      setTextInput("");
      setTextTitle("");
      await loadTexts();
    } catch (error: any) {
      console.error('Error saving text:', error);
      toast({
        title: "Chyba při ukládání textu",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSavingText(false);
    }
  };

  const deleteFile = async (filePath: string) => {
    try {
      const { error } = await supabase.storage
        .from('user-files')
        .remove([filePath]);

      if (error) throw error;

      toast({
        title: "Soubor smazán",
        description: "Soubor byl úspěšně smazán"
      });

      await loadFiles();
    } catch (error: any) {
      console.error('Delete error:', error);
      toast({
        title: "Chyba při mazání",
        description: error.message,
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

      if (error) throw error;

      toast({
        title: "URL smazána",
        description: "URL byla úspěšně smazána"
      });

      await loadUrls();
    } catch (error: any) {
      console.error('Delete error:', error);
      toast({
        title: "Chyba při mazání",
        description: error.message,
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

      if (error) throw error;

      toast({
        title: "Text smazán",
        description: "Text byl úspěšně smazán"
      });

      await loadTexts();
    } catch (error: any) {
      console.error('Delete error:', error);
      toast({
        title: "Chyba při mazání",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const updateText = async (textId: string, content: string) => {
    if (!user?.id) return;
    
    setIsSavingText(true);
    try {
      const title = content.split(' ').slice(0, 5).join(' ') + '...';
      
      const { error } = await supabase
        .from('user_texts')
        .update({
          title: title,
          content: content
        })
        .eq('id', textId);

      if (error) throw error;

      toast({
        title: "Text upraven",
        description: "Text byl úspěšně upraven"
      });

      await loadTexts();
    } catch (error: any) {
      console.error('Error updating text:', error);
      toast({
        title: "Chyba při úpravě textu",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSavingText(false);
    }
  };

  const startEditing = (textId: string, content: string) => {
    setEditingTextId(textId);
    setEditingContent(content);
    setTextInput(content);
  };

  const cancelEditing = () => {
    setEditingTextId(null);
    setEditingContent("");
    setTextInput("");
  };

  const saveEdit = async () => {
    if (editingTextId) {
      await updateText(editingTextId, textInput);
      setEditingTextId(null);
      setEditingContent("");
      setTextInput("");
    }
  };

  const handleGenerateProfile = async () => {
    setIsGenerating(true);
    try {
      await generateBrandProfile(true);
      toast({
        title: "AI Profil vygenerován!",
        description: "Váš personalizovaný AI profil byl úspěšně vytvořen",
        duration: 4000
      });
      setShowProfile(true);
    } catch (err: any) {
      toast({
        title: "Chyba",
        description: err.message || "Nepodařilo se vygenerovat profil",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('image')) return <ImageIcon className="h-4 w-4" />;
    if (fileType.includes('spreadsheet') || fileType.includes('excel')) return <FileSpreadsheet className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  const hasData = uploadedFiles.length > 0 || userUrls.length > 0 || userTexts.length > 0;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Header - AI Studio style */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm">
            <Database className="h-4 w-4" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Moje Data
          </span>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
              Nahrajte vaše data
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-normal max-w-2xl">
              Dokumenty, URL a texty - automaticky propojená s AI agenty pro personalizovanou zkušenost
            </p>
          </div>
          {hasData && (
            <Button
              onClick={() => setIsTestChatOpen(true)}
              size="lg"
              className="gap-2 bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm"
            >
              <MessageCircle className="h-5 w-5" />
              Otestovat AI
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
          <TabsTrigger 
            value="upload" 
            className="gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
          >
            <Upload className="h-4 w-4" />
            Nahrát data
          </TabsTrigger>
          <TabsTrigger 
            value="profile" 
            className="gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
          >
            <Brain className="h-4 w-4" />
            Můj AI Profil
          </TabsTrigger>
          <TabsTrigger 
            value="connections" 
            className="gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
          >
            <ShoppingBag className="h-4 w-4" />
            Napojení
          </TabsTrigger>
        </TabsList>

        {/* Tab: Nahrát data */}
        <TabsContent value="upload" className="space-y-6 mt-6">
          {/* Upload Cards - AI Studio style */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Soubory */}
            <Card className="relative overflow-hidden h-full transition-all duration-200 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full -mr-14 -mt-14"></div>
              
              <CardContent className="relative z-10 p-7 flex flex-col h-full min-h-[280px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm mb-5">
                  <File className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1.5">
                  Soubory
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                  Nahrát soubory (PDF, DOC, TXT)
                </p>

                <div className="mt-auto space-y-3">
                  <Input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 dark:file:bg-gray-800 file:text-gray-700 dark:file:text-gray-300 hover:file:bg-gray-200 dark:hover:file:bg-gray-700"
                  />
                  {isUploading && (
                    <Progress value={uploadProgress} className="w-full h-2" />
                  )}
                </div>
              </CardContent>
            </Card>

            {/* URL */}
            <Card className="relative overflow-hidden h-full transition-all duration-200 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-purple-500/8 to-pink-500/8 rounded-full -mr-14 -mt-14"></div>
              
              <CardContent className="relative z-10 p-7 flex flex-col h-full min-h-[280px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm mb-5">
                  <LinkIcon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1.5">
                  URL Adresa
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                  Vložte URL odkaz
                </p>

                <div className="mt-auto space-y-3">
                  <Input
                    id="url-input"
                    type="url"
                    placeholder="https://example.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUrlSubmit()}
                    className="border-gray-200 dark:border-gray-800"
                  />
                  <Button
                    onClick={handleUrlSubmit}
                    disabled={isSavingUrl || !urlInput.trim()}
                    className="w-full bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm"
                  >
                    {isSavingUrl ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Ukládám...
                      </>
                    ) : (
                      'Přidat URL'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Text */}
            <Card className="relative overflow-hidden h-full transition-all duration-200 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-green-500/8 to-emerald-500/8 rounded-full -mr-14 -mt-14"></div>
              
              <CardContent className="relative z-10 p-7 flex flex-col h-full min-h-[280px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm mb-5">
                  <Type className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1.5">
                  Text
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                  Název (nepovinný)
                </p>

                <div className="mt-auto space-y-3">
                  <Input
                    id="text-title"
                    placeholder="Název textu..."
                    value={textTitle}
                    onChange={(e) => setTextTitle(e.target.value)}
                    className="border-gray-200 dark:border-gray-800"
                  />
                  <Label htmlFor="text-input" className="text-sm text-gray-600 dark:text-gray-400">
                    Vložte text
                  </Label>
                  <Textarea
                    id="text-input"
                    placeholder="Sem vložte svůj text..."
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    rows={3}
                    className="border-gray-200 dark:border-gray-800 resize-none"
                  />
                  <Button
                    onClick={handleTextSubmit}
                    disabled={isSavingText || !textInput.trim()}
                    className="w-full bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm"
                  >
                    {isSavingText ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Ukládám...
                      </>
                    ) : (
                      'Uložit text'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Vaše uložená data */}
          <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-gray-900 mt-8 rounded-2xl">
            <CardHeader className="border-b border-gray-200 dark:border-gray-800 px-7 py-6">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center shadow-sm">
                  <Database className="h-5 w-5 text-white dark:text-gray-900" />
                </div>
                <span className="text-gray-950 dark:text-white font-bold">Vaše uložená data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 px-7">
              <Tabs defaultValue="texts" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6">
                  <TabsTrigger 
                    value="texts"
                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
                  >
                    <Type className="h-4 w-4 mr-2" />
                    Texty ({userTexts.length})
                  </TabsTrigger>
                  <TabsTrigger 
                    value="urls"
                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
                  >
                    <LinkIcon className="h-4 w-4 mr-2" />
                    URL ({userUrls.length})
                  </TabsTrigger>
                  <TabsTrigger 
                    value="files"
                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:text-gray-950 dark:data-[state=active]:text-white text-gray-600 dark:text-gray-400 data-[state=active]:shadow-md rounded-lg transition-all font-medium"
                  >
                    <File className="h-4 w-4 mr-2" />
                    Soubory ({uploadedFiles.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="texts" className="space-y-3">
                  {isLoadingTexts ? (
                    <div className="text-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-gray-900 dark:text-white" />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">Načítám texty...</p>
                    </div>
                  ) : userTexts.length === 0 ? (
                    <div className="text-center py-12 px-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                      <Type className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-600 dark:text-gray-400 font-medium">Zatím nemáte žádné uložené texty</p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Přidejte svůj první text výše</p>
                    </div>
                  ) : (
                    userTexts.map((text) => (
                      <Card key={text.id} className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-xl hover:-translate-y-0.5">
                        <CardContent className="p-5">
                          {editingTextId === text.id ? (
                            <div className="space-y-3">
                              <Textarea
                                value={textInput}
                                onChange={(e) => setTextInput(e.target.value)}
                                rows={4}
                                className="border-gray-300 dark:border-gray-700 focus:border-gray-900 dark:focus:border-white"
                              />
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  onClick={saveEdit}
                                  className="bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100"
                                >
                                  <Save className="h-4 w-4 mr-1" />
                                  Uložit
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={cancelEditing}
                                  className="border-gray-300 dark:border-gray-600"
                                >
                                  <X className="h-4 w-4 mr-1" />
                                  Zrušit
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                {text.title && (
                                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{text.title}</h4>
                                )}
                                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                                  {text.content}
                                </p>
                                <div className="flex items-center gap-2 mt-3">
                                  <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                    {new Date(text.created_at).toLocaleDateString('cs-CZ')}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => startEditing(text.id, text.content)}
                                  className="hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => deleteText(text.id)}
                                  className="hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>

                <TabsContent value="urls" className="space-y-3">
                  {isLoadingUrls ? (
                    <div className="text-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-gray-900 dark:text-white" />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">Načítám URL...</p>
                    </div>
                  ) : userUrls.length === 0 ? (
                    <div className="text-center py-12 px-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                      <LinkIcon className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-600 dark:text-gray-400 font-medium">Zatím nemáte žádné uložené URL</p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Přidejte svůj první odkaz výše</p>
                    </div>
                  ) : (
                    userUrls.map((url) => (
                      <Card key={url.id} className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-xl hover:-translate-y-0.5">
                        <CardContent className="p-5">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 truncate">{url.title || url.url}</h4>
                              <a
                                href={url.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white hover:underline flex items-center gap-1.5 truncate group"
                              >
                                <span className="truncate">{url.url}</span>
                                <ExternalLink className="h-3.5 w-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                              </a>
                              <div className="flex items-center gap-2 mt-3">
                                <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                  {new Date(url.created_at).toLocaleDateString('cs-CZ')}
                                </Badge>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteUrl(url.id)}
                              className="hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>

                <TabsContent value="files" className="space-y-3">
                  {isLoadingFiles ? (
                    <div className="text-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-gray-900 dark:text-white" />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">Načítám soubory...</p>
                    </div>
                  ) : uploadedFiles.length === 0 ? (
                    <div className="text-center py-12 px-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                      <File className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-600 dark:text-gray-400 font-medium">Zatím nemáte žádné nahrané soubory</p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Nahrajte svůj první soubor výše</p>
                    </div>
                  ) : (
                    uploadedFiles.map((file) => (
                      <Card key={file.id} className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-xl hover:-translate-y-0.5">
                        <CardContent className="p-5">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                {getFileIcon(file.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{file.name}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {formatFileSize(file.size)}
                                  </span>
                                  <span className="text-gray-400">•</span>
                                  <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                    {new Date(file.created_at).toLocaleDateString('cs-CZ')}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteFile(file.path)}
                              className="hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: AI Profil */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Profil
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!hasData ? (
                <div className="text-center py-8">
                  <Info className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium mb-2">Nahrajte data</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Nejprve nahrajte soubory, URL nebo texty pro vytvoření AI profilu
                  </p>
                </div>
              ) : !hasAnalyzedProfile ? (
                <div className="text-center py-8">
                  <Button
                    onClick={handleGenerateProfile}
                    disabled={isGenerating}
                    size="lg"
                    className="gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Generuji profil...
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-5 w-5" />
                        Vygenerovat AI Profil
                      </>
                    )}
                  </Button>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                    AI analyzuje vaše data a vytvoří personalizovaný profil
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">AI Profil vytvořen</span>
                  </div>
                  
                  {brandContext && (
                    <div className="space-y-3 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                      {brandContext.company_name && (
                        <div>
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Název:
                          </span>
                          <p className="text-base">{brandContext.company_name}</p>
                        </div>
                      )}
                      {brandContext.description && (
                        <div>
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Popis:
                          </span>
                          <p className="text-base">{brandContext.description}</p>
                        </div>
                      )}
                      {brandContext.tone_summary && (
                        <div>
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Tón komunikace:
                          </span>
                          <p className="text-base">{brandContext.tone_summary}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <Button
                    onClick={handleGenerateProfile}
                    disabled={isGenerating}
                    variant="outline"
                    className="gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Přegenerovat profil
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <PersonalizationSection />
        </TabsContent>

        {/* Tab: Napojení */}
        <TabsContent value="connections" className="mt-6">
          <ShopifyConnectionTab />
        </TabsContent>
      </Tabs>

      {/* Test Chat Dialog */}
      <TestChatDialog
        open={isTestChatOpen}
        onOpenChange={setIsTestChatOpen}
      />
    </div>
  );
};

export default UnifiedMyDataPage;
