import React, { useState } from "react";
import {
  Upload,
  LinkIcon,
  Type,
  File,
  Image,
  FileSpreadsheet,
  Download,
  Trash2,
  ExternalLink,
  Shield,
  Edit2,
  Save,
  X,
  Brain,
  Target,
  Sparkles,
  Users,
  ArrowRight,
  Heart,
  Info,
  CheckCircle,
  Settings2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { PersonalizationSection } from "./PersonalizationSection";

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

interface MyDataPageProps {
  uploadedFiles: UploadedFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  urlInput: string;
  textInput: string;
  uploadProgress: number;
  isUploading: boolean;
  isLoadingFiles: boolean;
  isLoadingUrls: boolean;
  isLoadingTexts: boolean;
  isSavingUrl: boolean;
  isSavingText: boolean;
  setUrlInput: (value: string) => void;
  setTextInput: (value: string) => void;
  handleUrlSubmit: () => void;
  handleTextSubmit: () => void;
  handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  downloadFile: (filePath: string, fileName: string) => void;
  deleteFile: (filePath: string, fileName: string) => void;
  deleteUrl: (urlId: string) => void;
  deleteText: (textId: string) => void;
  formatFileSize: (bytes: number) => string;
  getFileIcon: (fileType: string) => React.ReactNode;
  updateText?: (textId: string, content: string) => void;
}

const MyDataPage = ({
  uploadedFiles,
  userUrls,
  userTexts,
  urlInput,
  textInput,
  uploadProgress,
  isUploading,
  isLoadingFiles,
  isLoadingUrls,
  isLoadingTexts,
  isSavingUrl,
  isSavingText,
  setUrlInput,
  setTextInput,
  handleUrlSubmit,
  handleTextSubmit,
  handleFileUpload,
  downloadFile,
  deleteFile,
  deleteUrl,
  deleteText,
  formatFileSize,
  getFileIcon,
  updateText
}: MyDataPageProps) => {
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState<string>("");
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isPersonalizationConfigured, setIsPersonalizationConfigured] = useState(false);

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
    if (editingTextId && updateText) {
      await updateText(editingTextId, textInput);
      setEditingTextId(null);
      setEditingContent("");
      setTextInput("");
    }
  };

  const getFileThumbnail = (file: UploadedFile) => {
    if (file.type.startsWith('image/')) {
      return (
        <div className={`w-12 h-12 rounded-md overflow-hidden ${commonThemeClasses.emptyState} border`}>
          <img 
            src={`/api/file-thumbnail/${file.path}`} 
            alt={file.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden w-full h-full flex items-center justify-center">
            <Image className={`h-6 w-6 ${commonThemeClasses.textMuted}`} />
          </div>
        </div>
      );
    } else {
      return (
        <div className={`w-12 h-12 rounded-md flex items-center justify-center ${themeColors.variants.highlights.blue} border ${themeColors.variants.highlightBorders.blue}`}>
          <div className="text-blue-600 dark:text-blue-400">
            {getFileIcon(file.type)}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Hero - AI Studio Style */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center shadow-sm">
            <Brain className="h-4 w-4" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            MOJE PAMĚŤ
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
          Personalizujte AI agenty
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-normal max-w-2xl">
          Nahrajte svá data a AI agenti se naučí váš styl komunikace
        </p>
        
        {/* Info button */}
        <Dialog open={isInfoModalOpen} onOpenChange={setIsInfoModalOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-xs mt-2">
              <Info className="h-3 w-3 mr-1" />
              Více informací
            </Button>
          </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-600" />
                  Jak funguje personalizace AI agentů
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 text-sm">
                <div>
                  <h3 className="font-semibold mb-3">Co získáte personalizací:</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Výstupy na míru</h4>
                        <p className="text-sm text-muted-foreground">AI agenti se naučí váš specifický styl komunikace a budou generovat texty, které budou znít jako byste je napsali vy sami.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                        <Heart className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Autentická komunikace</h4>
                        <p className="text-sm text-muted-foreground">Výstupy budou znít přirozeně a odrážet vaši jedinečnou identitu a způsob vyjadřování.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                        <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Lepší spolupráce</h4>
                        <p className="text-sm text-muted-foreground">Agenti budou rozumět vašemu kontextu a budou schopni lépe spolupracovat na vašich projektech.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Jak vaše data pomáhají AI agentům:</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Analýza stylu komunikace</p>
                        <p className="text-xs text-muted-foreground">Agenti se naučí váš způsob vyjadřování</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Rozpoznání preferencí</p>
                        <p className="text-xs text-muted-foreground">Pochopí, co preferujete a co se vám líbí</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Kontextové porozumění</p>
                        <p className="text-xs text-muted-foreground">Získají kontext o vaší práci a zájmech</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Adaptivní učení</p>
                        <p className="text-xs text-muted-foreground">Průběžně se přizpůsobují na základě zpětné vazby</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-indigo-950/20 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Doporučení pro začátek
                  </h3>
                  <div className="text-sm space-y-2">
                    <p><strong>Soubory:</strong> CV, pracovní dokumenty, prezentace, blog posty</p>
                    <p><strong>URL:</strong> LinkedIn profil, osobní web, blog, portfolio</p>
                    <p><strong>Text:</strong> Popis vašeho stylu, zkušeností, oblíbených frází</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Bezpečnost a ochrana dat:</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Shield className="h-4 w-4 text-blue-600" />
                        Technická bezpečnost
                      </h4>
                      <ul className="text-xs space-y-1 text-muted-foreground">
                        <li>• AES-256 šifrování všech dat</li>
                        <li>• Zero-knowledge architektura</li>
                        <li>• ISO 27001 certifikované servery</li>
                        <li>• End-to-end šifrování</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Právní garance
                      </h4>
                      <ul className="text-xs space-y-1 text-muted-foreground">
                        <li>• 100% GDPR compliance</li>
                        <li>• Žádné sdílení s třetími stranami</li>
                        <li>• Vaše vlastnictví dat</li>
                        <li>• Právo na smazání kdykoliv</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
      </div>

      {/* Grid layout pro lepší UX - nyní jedna kolumna s kompaktní personalizací - 3/4 šířky */}
      <div className="w-3/4 mx-auto space-y-6">
        
        {/* Hlavní sekce - Nahrávání dat */}
        <div className="space-y-4">
          <div className="text-center lg:text-left">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2 justify-center lg:justify-start">
              📁 Nahrajte svá data
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Začněte nahráním dokumentů, URL nebo textů pro personalizaci AI
            </p>
          </div>
          
      {/* Upload Tabs - Simple Style */}
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-md mb-6">
          <TabsTrigger value="upload" className="relative flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
            <Upload className="h-4 w-4" />
            Soubory
          </TabsTrigger>
          <TabsTrigger value="url" className="relative flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
            <LinkIcon className="h-4 w-4" />
            URL
          </TabsTrigger>
          <TabsTrigger value="text" className="relative flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
            <Type className="h-4 w-4" />
            Text
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card className="border-gray-200 dark:border-gray-800 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm">
            <CardContent className="p-6">
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    <File className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                    <Image className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                    <FileSpreadsheet className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Přetáhněte soubory</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          CV, dokumenty, prezentace (PDF, DOC, XLS, obrázky)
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
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="url" className="space-y-4">
              <Card className="border-gray-200 dark:border-gray-800 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="https://linkedin.com/in/vase-jmeno"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleUrlSubmit} disabled={isSavingUrl}>
                        <LinkIcon className="h-4 w-4 mr-2" />
                        {isSavingUrl ? "Načítám..." : "Přidat"}
                      </Button>
                    </div>
                    <p className={`text-xs ${commonThemeClasses.textMuted} mt-2`}>
                      Portfolio, blog, LinkedIn profil
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="text" className="space-y-4">
              <Card className="border-gray-200 dark:border-gray-800 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <Textarea
                      placeholder="Napište o sobě, svém stylu komunikace, zkušenostech..."
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      rows={6}
                      className="resize-y min-h-[120px]"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className={`text-xs ${commonThemeClasses.textMuted}`}>
                        {textInput.length} znaků
                      </p>
                      <div className="flex gap-2">
                        {editingTextId && (
                          <>
                            <Button variant="outline" size="sm" onClick={cancelEditing}>
                              <X className="h-4 w-4 mr-2" />
                              Zrušit
                            </Button>
                            <Button size="sm" onClick={saveEdit} disabled={isSavingText}>
                              <Save className="h-4 w-4 mr-2" />
                              {isSavingText ? "Ukládám..." : "Uložit"}
                            </Button>
                          </>
                        )}
                        {!editingTextId && (
                          <Button onClick={handleTextSubmit} disabled={isSavingText}>
                            <Type className="h-4 w-4 mr-2" />
                            {isSavingText ? "Ukládám..." : "Přidat"}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Reálná uložená data */}
          <Card className="border-gray-200 dark:border-gray-800 transition-all duration-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-lg font-bold">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gray-900 dark:text-white" />
                  <span>Vaše uložená data</span>
                </div>
                <span className="text-sm font-normal text-gray-600 dark:text-gray-400">
                  {uploadedFiles.length + userUrls.length + userTexts.length} celkem
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="files" className="w-full">
                <TabsList className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-md mb-4 w-full">
                  <TabsTrigger value="files" className="relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium flex-1 transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
                    <File className="h-4 w-4" />
                    Soubory ({uploadedFiles.length})
                  </TabsTrigger>
                  <TabsTrigger value="urls" className="relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium flex-1 transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
                    <LinkIcon className="h-4 w-4" />
                    URL ({userUrls.length})
                  </TabsTrigger>
                  <TabsTrigger value="texts" className="relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium flex-1 transition-all data-[state=active]:bg-white data-[state=active]:dark:bg-gray-900 data-[state=active]:text-gray-900 data-[state=active]:dark:text-white data-[state=inactive]:text-gray-600 dark:data-[state=inactive]:text-gray-400">
                    <Type className="h-4 w-4" />
                    Texty ({userTexts.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="files" className="mt-4">
                  {isLoadingFiles ? (
                    <div className="text-center py-6">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-3"></div>
                      <p className={`text-sm ${commonThemeClasses.textMuted}`}>Načítám soubory...</p>
                    </div>
                  ) : uploadedFiles.length === 0 ? (
                    <div className="text-center py-6">
                      <File className={`h-8 w-8 ${commonThemeClasses.textMuted} mx-auto mb-3`} />
                      <p className={`${commonThemeClasses.textMuted} mb-1 text-sm`}>Zatím nemáte nahrané žádné soubory</p>
                      <p className={`text-xs ${commonThemeClasses.textMuted}`}>
                        Soubory nahrané výše se zde zobrazí
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {uploadedFiles.slice(0, 3).map((file) => (
                        <div
                          key={file.id}
                          className={`flex items-center justify-between p-2 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors`}
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            {getFileThumbnail(file)}
                            <div className="flex-1 min-w-0">
                              <div className={`font-medium text-sm ${commonThemeClasses.headingPrimary} truncate`}>
                                {file.name.split('_').slice(1).join('_') || file.name}
                              </div>
                              <div className={`text-xs ${commonThemeClasses.textMuted}`}>
                                {formatFileSize(file.size)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => downloadFile(file.path, file.name.split('_').slice(1).join('_') || file.name)}
                              className="h-7 px-2"
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteFile(file.path, file.name.split('_').slice(1).join('_') || file.name)}
                              className="h-7 px-2"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {uploadedFiles.length > 3 && (
                        <p className={`text-xs text-center ${commonThemeClasses.textMuted} pt-2`}>
                          ... a dalších {uploadedFiles.length - 3} souborů
                        </p>
                      )}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="urls" className="mt-4">
                  {isLoadingUrls ? (
                    <div className="text-center py-6">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-3"></div>
                      <p className={`text-sm ${commonThemeClasses.textMuted}`}>Načítám URL...</p>
                    </div>
                  ) : userUrls.length === 0 ? (
                    <div className="text-center py-6">
                      <LinkIcon className={`h-8 w-8 ${commonThemeClasses.textMuted} mx-auto mb-3`} />
                      <p className={`${commonThemeClasses.textMuted} mb-1 text-sm`}>Zatím nemáte uložené žádné URL</p>
                      <p className={`text-xs ${commonThemeClasses.textMuted}`}>
                        URL adresy přidané výše se zde zobrazí
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {userUrls.slice(0, 3).map((url) => (
                        <div
                          key={url.id}
                          className={`flex items-center justify-between p-2 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors`}
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <div className={`${commonThemeClasses.textMuted} flex-shrink-0`}>
                              <LinkIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className={`font-medium text-sm ${commonThemeClasses.headingPrimary} truncate`}>
                                {url.title || url.url}
                              </div>
                              <div className={`text-xs ${commonThemeClasses.textMuted} truncate`}>
                                {url.url}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => window.open(url.url, '_blank')}
                              className="h-7 px-2"
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteUrl(url.id)}
                              className="h-7 px-2"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {userUrls.length > 3 && (
                        <p className={`text-xs text-center ${commonThemeClasses.textMuted} pt-2`}>
                          ... a dalších {userUrls.length - 3} URL
                        </p>
                      )}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="texts" className="mt-4">
                  {isLoadingTexts ? (
                    <div className="text-center py-6">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-3"></div>
                      <p className={`text-sm ${commonThemeClasses.textMuted}`}>Načítám texty...</p>
                    </div>
                  ) : userTexts.length === 0 ? (
                    <div className="text-center py-6">
                      <Type className={`h-8 w-8 ${commonThemeClasses.textMuted} mx-auto mb-3`} />
                      <p className={`${commonThemeClasses.textMuted} mb-1 text-sm`}>Zatím nemáte uložené žádné texty</p>
                      <p className={`text-xs ${commonThemeClasses.textMuted}`}>
                        Texty přidané výše se zde zobrazí
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {userTexts.slice(0, 3).map((text) => (
                        <div
                          key={text.id}
                          className={`flex items-start justify-between p-2 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors cursor-pointer`}
                          onClick={() => !editingTextId && startEditing(text.id, text.content)}
                        >
                          <div className="flex items-start gap-2 flex-1 min-w-0">
                            <div className={`${commonThemeClasses.textMuted} mt-1 flex-shrink-0`}>
                              <Type className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className={`font-medium text-sm ${commonThemeClasses.headingPrimary} mb-1`}>
                                {text.title || 'Bez názvu'}
                              </div>
                              <div className={`text-xs ${commonThemeClasses.textMuted} line-clamp-2`}>
                                {text.content}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                startEditing(text.id, text.content);
                              }}
                              className="h-7 px-2"
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteText(text.id);
                              }}
                              className="h-7 px-2"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {userTexts.length > 3 && (
                        <p className={`text-xs text-center ${commonThemeClasses.textMuted} pt-2`}>
                          ... a dalších {userTexts.length - 3} textů
                        </p>
                      )}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Statistiky a personalizace v jedné kartě */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">📊 Statistiky a nastavení</CardTitle>
                <PersonalizationSection 
                  onStatusChange={setIsPersonalizationConfigured}
                  triggerButton={
                    <Button variant="outline" size="sm" className="h-8 relative">
                      <Settings2 className="h-3 w-3 mr-1" />
                      Personalizace AI
                      {isPersonalizationConfigured && (
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                      )}
                    </Button>
                  }
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {uploadedFiles.length + userUrls.length + userTexts.length}
                  </div>
                  <div className="text-xs text-muted-foreground">Celkem položek</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {uploadedFiles.reduce((acc, file) => acc + file.size, 0) > 0 
                      ? formatFileSize(uploadedFiles.reduce((acc, file) => acc + file.size, 0))
                      : '0 B'}
                  </div>
                  <div className="text-xs text-muted-foreground">Velikost dat</div>
                </div>
              </div>
              
              {/* Kompaktní bezpečnost */}
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mt-4 pt-3 border-t">
                <div className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                  <span>AES-256</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-600 dark:bg-green-400 rounded flex items-center justify-center">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span>GDPR</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
      </div> {/* Konec layout */}
    </div>
  );
};

export default MyDataPage; 