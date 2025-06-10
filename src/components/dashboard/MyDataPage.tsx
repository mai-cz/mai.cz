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
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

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
        <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-100 border">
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
            <Image className="h-6 w-6 text-gray-400" />
          </div>
        </div>
      );
    } else {
      // Pro ostatní soubory zobrazíme ikonu v barevném pozadí
      return (
        <div className="w-12 h-12 rounded-md flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
          <div className="text-blue-600">
            {getFileIcon(file.type)}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Moje Data</h2>
        <p className="text-gray-600">Spravujte vaše soubory a data pro AI agenty</p>
      </div>

      {/* Kompaktnější karty s bezpečností a právními garancemi */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-blue-900 mb-2 text-base">Enterprise-grade bezpečnost</h3>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                    <span><strong>AES-256 šifrování</strong> všech dat</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                    <span><strong>Zero-knowledge architektura</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                    <span><strong>ISO 27001 certifikované</strong> servery</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-green-900 mb-2 text-base">Právní garance</h3>
                <ul className="text-xs text-green-800 space-y-1">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                    <span><strong>100% GDPR compliance</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                    <span><strong>Žádné sdílení</strong> s třetími stranami</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                    <span><strong>Vaše vlastnictví dat</strong></span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
                  className="resize-y min-h-[120px] max-h-[400px]"
                />
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">
                    Počet znaků: {textInput.length}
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
                          {isSavingText ? "Ukládám..." : "Uložit změny"}
                        </Button>
                      </>
                    )}
                    {!editingTextId && (
                      <Button onClick={handleTextSubmit} disabled={isSavingText}>
                        <Type className="h-4 w-4 mr-2" />
                        {isSavingText ? "Ukládám..." : "Uložit text"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Uložená data s ikonou štítu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span>Uložená data</span>
            </div>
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
                        {getFileThumbnail(file)}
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
                      className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => !editingTextId && startEditing(text.id, text.content)}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="text-gray-500 mt-1">
                          <Type className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                            {text.title || 'Bez názvu'}
                            {!editingTextId && (
                              <Edit2 className="h-3 w-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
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