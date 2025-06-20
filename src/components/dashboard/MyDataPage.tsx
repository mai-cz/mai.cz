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
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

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
      // Pro obrázky zobrazíme skutečný náhled
      return (
        <div className={`w-12 h-12 rounded-md overflow-hidden ${commonThemeClasses.emptyState} border`}>
          <img 
            src={`/api/file-thumbnail/${file.path}`} 
            alt={file.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback na ikonu pokud se náhled nepodaří načíst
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
      // Pro ostatní soubory zobrazíme ikonu v barevném pozadí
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
    <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
      {/* Minimalistická hero sekce */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <Brain className="h-6 w-6 text-white" />
          </div>
        </div>
        
        <div>
          <h1 className={`text-2xl md:text-3xl font-bold ${commonThemeClasses.headingPrimary} mb-2`}>
            Personalizujte AI agenty pro sebe
          </h1>
          <p className={`${commonThemeClasses.textMuted} max-w-xl mx-auto mb-3`}>
            Nahrajte svá data a AI agenti se naučí váš styl komunikace a budou vytvářet autentické výstupy.
          </p>
          
          {/* Tlačítko více informací */}
          <Dialog open={isInfoModalOpen} onOpenChange={setIsInfoModalOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                <Info className="h-4 w-4 mr-2" />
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
              
              <div className="space-y-6">
                {/* Detailní vysvětlení hodnot */}
                <div>
                  <h3 className="font-semibold mb-3">Co získáte nahrávním dat:</h3>
                  <div className="grid gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Personalizované výstupy</h4>
                        <p className="text-sm text-muted-foreground">AI agenti budou vytvářet obsah v vašem stylu, s vaší terminologií a podle vašich preferencí. Každý výstup bude znít jako by ho napsal právě vy.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                        <Heart className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Autentická komunikace</h4>
                        <p className="text-sm text-muted-foreground">Výstupy budou znít přirozeně a odrážet vaši jedinečnou identitu a způsob vyjadřování. Už žádné robotické texty.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                        <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Lepší spolupráce</h4>
                        <p className="text-sm text-muted-foreground">Agenti budou rozumět vašemu kontextu a budou schopni lépe spolupracovat na vašich projektech s porozuměním pro vaše potřeby.</p>
                      </div>
                    </div>
                  </div>
                </div>

                                 {/* Jak to funguje */}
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

                {/* Doporučení */}
                <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-indigo-950/20 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    Doporučení pro začátek
                  </h3>
                  <div className="text-sm space-y-2">
                    <p><strong>Soubory:</strong> CV, pracovní dokumenty, prezentace, blog posty, výzkumné práce</p>
                    <p><strong>URL:</strong> LinkedIn profil, osobní web, blog, portfolio</p>
                    <p><strong>Text:</strong> Popis vašeho stylu, zkušeností, oblíbených frází a komunikačních preferencí</p>
                  </div>
                </div>

                {/* Bezpečnost */}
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

        {/* Kompaktní hodnoty */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-6">
          <div className="text-center">
            <div className="w-10 h-10 mx-auto rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-2">
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-xs font-medium">Váš styl</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-2">
              <Heart className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-xs font-medium">Autentické</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-2">
              <Sparkles className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xs font-medium">Přizpůsobené</p>
          </div>
        </div>
      </div>

      {/* Hlavní nahrávání - posunuto nahoru */}
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className={`grid w-full grid-cols-3 ${commonThemeClasses.card}`}>
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Soubory
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4" />
            URL
          </TabsTrigger>
          <TabsTrigger value="text" className="flex items-center gap-2">
            <Type className="h-4 w-4" />
            Text
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    <File className="h-8 w-8 text-muted-foreground/60" />
                    <Image className="h-8 w-8 text-muted-foreground/60" />
                    <FileSpreadsheet className="h-8 w-8 text-muted-foreground/60" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-foreground">Přetáhněte soubory</p>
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
          <Card>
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
          <Card>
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

      {/* Kompaktní bezpečnost */}
      <div className="flex items-center justify-center gap-8 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>AES-256 šifrování</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-600 dark:bg-green-400 rounded flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
          <span>GDPR compliance</span>
        </div>
      </div>

      {/* Uložená data s ikonou štítu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span>Uložená data</span>
            </div>
            <span className={`text-sm font-normal ${commonThemeClasses.textMuted}`}>
              {uploadedFiles.length + userUrls.length + userTexts.length} celkem
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="files" className="w-full">
            <TabsList className={`grid w-full grid-cols-3 ${commonThemeClasses.card}`}>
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
                  <p className={commonThemeClasses.textMuted}>Načítám soubory...</p>
                </div>
              ) : uploadedFiles.length === 0 ? (
                <div className="text-center py-8">
                  <File className={`h-12 w-12 ${commonThemeClasses.textMuted} mx-auto mb-4`} />
                  <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte nahrané žádné soubory</p>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                    Soubory nahrané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {uploadedFiles.map((file) => (
                    <div
                      key={file.id}
                      className={`flex items-center justify-between p-3 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors`}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {getFileThumbnail(file)}
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium ${commonThemeClasses.headingPrimary} truncate`}>
                            {file.name.split('_').slice(1).join('_') || file.name}
                          </div>
                          <div className={`text-sm ${commonThemeClasses.textMuted} flex items-center gap-4`}>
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
                  <p className={commonThemeClasses.textMuted}>Načítám URL...</p>
                </div>
              ) : userUrls.length === 0 ? (
                <div className="text-center py-8">
                  <LinkIcon className={`h-12 w-12 ${commonThemeClasses.textMuted} mx-auto mb-4`} />
                  <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte uložené žádné URL</p>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                    URL adresy přidané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userUrls.map((url) => (
                    <div
                      key={url.id}
                      className={`flex items-center justify-between p-3 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors`}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className={commonThemeClasses.textMuted}>
                          <LinkIcon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium ${commonThemeClasses.headingPrimary} truncate`}>
                            {url.title || url.url}
                          </div>
                          <div className={`text-sm ${commonThemeClasses.textMuted} truncate`}>
                            {url.url}
                          </div>
                          <div className={`text-xs ${commonThemeClasses.textMuted}`}>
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
                  <p className={commonThemeClasses.textMuted}>Načítám texty...</p>
                </div>
              ) : userTexts.length === 0 ? (
                <div className="text-center py-8">
                  <Type className={`h-12 w-12 ${commonThemeClasses.textMuted} mx-auto mb-4`} />
                  <p className={`${commonThemeClasses.textMuted} mb-2`}>Zatím nemáte uložené žádné texty</p>
                  <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                    Texty přidané výše se zde zobrazí
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userTexts.map((text) => (
                    <div
                      key={text.id}
                      className={`flex items-start justify-between p-3 ${commonThemeClasses.card} rounded-lg ${commonThemeClasses.cardHover} transition-colors cursor-pointer`}
                      onClick={() => !editingTextId && startEditing(text.id, text.content)}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`${commonThemeClasses.textMuted} mt-1`}>
                          <Type className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium ${commonThemeClasses.headingPrimary} mb-1 flex items-center gap-2`}>
                            {text.title || 'Bez názvu'}
                            {!editingTextId && (
                              <Edit2 className={`h-3 w-3 ${commonThemeClasses.textMuted} opacity-0 group-hover:opacity-100 transition-opacity`} />
                            )}
                          </div>
                          <div className={`text-sm ${commonThemeClasses.textMuted} line-clamp-2 mb-2`}>
                            {text.content}
                          </div>
                          <div className={`text-xs ${commonThemeClasses.textMuted}`}>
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
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            startEditing(text.id, text.content);
                          }}
                          className="flex items-center gap-1"
                        >
                          <Edit2 className="h-3 w-3" />
                          Editovat
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteText(text.id);
                          }}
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
};

export default MyDataPage; 