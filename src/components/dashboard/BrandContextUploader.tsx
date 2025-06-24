import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { supabase } from '@/lib/supabase';
import { Upload, Link2, FileText, Image, Sparkles, Trash2, Eye, RefreshCw, MessageSquare, Target, Zap } from 'lucide-react';
import type { BrandContextUploaderProps, BrandContextFormData } from '@/types/brand-memory';
import { TONE_OPTIONS, CTA_STYLES } from '@/types/brand-memory';

// Utility pro převod jednoduchého markdownu na React elementy
const parseSimpleMarkdown = (text: string) => {
  if (!text) return text;
  
  // Robustnější regex pro markdown značky
  const markdownRegex = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;
  const parts = text.split(markdownRegex);
  
  return parts.map((part, index) => {
    // Tučný text **text**
    if (part.startsWith('**') && part.endsWith('**')) {
      const boldText = part.slice(2, -2).trim();
      return <strong key={index} className="font-semibold text-foreground">{boldText}</strong>;
    }
    // Kurzíva *text* (ale ne **text**)
    else if (part.startsWith('*') && part.endsWith('*') && !part.includes('**') && part.length > 2) {
      const italicText = part.slice(1, -1).trim();
      return <em key={index} className="italic">{italicText}</em>;
    }
    // Inline kód `text`
    else if (part.startsWith('`') && part.endsWith('`')) {
      const codeText = part.slice(1, -1).trim();
      return <code key={index} className="px-1 py-0.5 bg-muted text-muted-foreground rounded text-xs font-mono">{codeText}</code>;
    }
    // Obyčejný text
    return part;
  });
};

// Komponenta pro preview obrázků s signed URLs a analýzou
function ImagePreview({ image, onAnalyze }: { image: any; onAnalyze?: (imageId: string) => void }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const getSignedUrl = async () => {
      try {
        const { data, error } = await supabase.storage
          .from('brand-images')
          .createSignedUrl(image.file_path, 3600); // 1 hodina expiry

        if (error) throw error;
        setImageUrl(data.signedUrl);
      } catch (err) {
        console.error('Chyba při získávání signed URL:', err);
        setError(true);
      }
    };

    getSignedUrl();
  }, [image.file_path]);

  const handleAnalyze = async () => {
    if (!onAnalyze) return;
    setAnalyzing(true);
    try {
      await onAnalyze(image.file_path);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="group relative">
      <div className="aspect-square rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800">
        {!error && imageUrl ? (
          <img
            src={imageUrl}
            alt={image.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            onError={() => setError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Image className="h-8 w-8 text-gray-400" />
          </div>
        )}
        
        {/* Overlay s tlačítkem pro analýzu */}
        {onAnalyze && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <Button
              size="sm"
              variant="secondary"
              onClick={handleAnalyze}
              disabled={analyzing}
              className="text-xs"
            >
              {analyzing ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current mr-1" />
                  Analyzuji...
                </>
              ) : (
                <>
                  <Eye className="h-3 w-3 mr-1" />
                  {image.analysis_text ? 'Znovu' : 'Analyzovat'}
                </>
              )}
            </Button>
          </div>
        )}
      </div>
      <div className="mt-2">
        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{image.name}</p>
        {image.analysis_text && (
          <div className="flex items-center gap-1 mt-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-green-600 dark:text-green-400">Analyzováno</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function BrandContextUploader({ onSuccess, onError, initialData }: BrandContextUploaderProps) {
  const { toast } = useToast();
  const { 
    brandContext, 
    loading, 
    error, 
    saveBrandContext, 
    uploadFile, 
    generateBrandProfile,
    analyzeImage,
    hasAnalyzedProfile 
  } = useBrandMemory();

  const [formData, setFormData] = useState<BrandContextFormData>({
    xml_feed_url: initialData?.xml_feed_url || brandContext?.xml_feed_url || '',
    website_url: initialData?.website_url || brandContext?.website_url || '',
    documents: initialData?.documents || [],
    images: initialData?.images || []
  });

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  // Handlers pro nahrávání souborů
  const handleFileUpload = useCallback((files: File[], type: 'documents' | 'images') => {
    const validFiles = Array.from(files).filter(file => {
      if (type === 'documents') {
        return file.type.includes('pdf') || file.type.includes('text') || file.type.includes('word');
      } else {
        return file.type.includes('image');
      }
    });

    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], ...validFiles]
    }));

    if (validFiles.length !== files.length) {
      toast({
        title: "Některé soubory byly přeskočeny",
        description: "Podporovány jsou pouze PDF, text dokumenty a obrázky",
        variant: "destructive"
      });
    }
  }, [toast]);

  // Odstranění souboru
  const removeFile = useCallback((index: number, type: 'documents' | 'images') => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  }, []);

  // Handler pro analýzu jednotlivých obrázků
  const handleImageAnalysis = useCallback(async (imageId: string) => {
    try {
      const analysisText = await analyzeImage(imageId, true);
      toast({
        title: "Analýza dokončena",
        description: "Obrázek byl úspěšně analyzován",
        duration: 3000
      });
      return analysisText;
    } catch (err: any) {
      toast({
        title: "Chyba při analýze",
        description: err.message,
        variant: "destructive",
        duration: 5000
      });
      throw err;
    }
  }, [analyzeImage, toast]);

  // Uložení základních informací
  const handleSaveBasicInfo = async () => {
    try {
      await saveBrandContext({
        xml_feed_url: formData.xml_feed_url || null,
        website_url: formData.website_url || null
      });

      toast({
        title: "Uloženo",
        description: "Základní informace byly úspěšně uloženy"
      });

      onSuccess?.(brandContext!);
    } catch (err: any) {
      const errorMessage = err.message || 'Nepodařilo se uložit informace';
      toast({
        title: "Chyba",
        description: errorMessage,
        variant: "destructive"
      });
      onError?.(errorMessage);
    }
  };

  // Nahrání souborů a generování profilu
  const handleUploadAndGenerate = async () => {
    if (!formData.documents.length && !formData.images.length && !formData.xml_feed_url && !formData.website_url) {
      toast({
        title: "Chybí data",
        description: "Přidejte alespoň jeden zdroj dat pro analýzu",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setUploadProgress(0);

    try {
      // Nejdříve ulož základní informace
      await saveBrandContext({
        xml_feed_url: formData.xml_feed_url || null,
        website_url: formData.website_url || null
      });

      // Nahraj soubory
      const totalFiles = formData.documents.length + formData.images.length;
      let uploadedFiles = 0;

      const uploadedDocuments = [];
      const uploadedImages = [];

      // Nahrávání dokumentů
      for (const file of formData.documents) {
        const result = await uploadFile({ file, user_id: '', type: 'document' });
        if (result.success) {
          uploadedDocuments.push({
            id: result.file_id!,
            name: file.name,
            file_path: result.file_path!,
            file_size: file.size,
            file_type: file.type,
            uploaded_at: new Date().toISOString(),
            analyzed: false
          });
        }
        uploadedFiles++;
        setUploadProgress((uploadedFiles / totalFiles) * 50);
      }

      // Nahrávání obrázků
      for (const file of formData.images) {
        const result = await uploadFile({ file, user_id: '', type: 'image' });
        if (result.success) {
          uploadedImages.push({
            id: result.file_id!,
            name: file.name,
            file_path: result.file_path!,
            file_size: file.size,
            file_type: file.type,
            uploaded_at: new Date().toISOString(),
            analyzed: false
          });
        }
        uploadedFiles++;
        setUploadProgress((uploadedFiles / totalFiles) * 50);
      }

      // Ulož nahrané soubory do contextu
      await saveBrandContext({
        uploaded_documents: uploadedDocuments,
        uploaded_images: uploadedImages
      });

      setUploadProgress(60);

      // Vygeneruj brand profil
      await generateBrandProfile(true);
      setUploadProgress(100);

      toast({
        title: "Úspěch!",
        description: "Brand profil byl úspěšně vygenerován",
        duration: 5000
      });

      onSuccess?.(brandContext!);
      
      // Resetuj form
      setFormData({
        xml_feed_url: '',
        website_url: '',
        documents: [],
        images: []
      });

    } catch (err: any) {
      const errorMessage = err.message || 'Nepodařilo se vygenerovat brand profil';
      toast({
        title: "Chyba",
        description: errorMessage,
        variant: "destructive"
      });
      onError?.(errorMessage);
    } finally {
      setIsGenerating(false);
      setUploadProgress(0);
    }
  };

  // Regenerování profilu
  const handleRegenerate = async () => {
    try {
      setIsGenerating(true);
      await generateBrandProfile(true);
      
      toast({
        title: "Obnoveno",
        description: "Brand profil byl úspěšně regenerován"
      });
    } catch (err: any) {
      toast({
        title: "Chyba",
        description: err.message || 'Nepodařilo se regenerovat profil',
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Aktuální brand profil - Clean Professional */}
      {hasAnalyzedProfile && (
        <Card className="shadow-sm border border-gray-200/60 dark:border-gray-700/60 bg-white dark:bg-gray-900">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3 text-xl font-bold text-foreground">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  Váš Profil Značky
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground mt-2">
                  Analyzované charakteristiky vaší značky
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRegenerate}
                disabled={isGenerating}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                Regenerovat
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-8 p-6">
            {/* Clean professional grid layout */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Tón komunikace - Clean */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Label className="text-lg font-semibold text-foreground">
                      Tón komunikace
                    </Label>
                    <p className="text-sm text-muted-foreground">Způsob vašeho vyjadřování</p>
                  </div>
                </div>
                <div className="bg-blue-50/80 dark:bg-blue-950/40 rounded-lg p-5 border border-blue-200/50 dark:border-blue-800/50">
                  <p className="text-sm leading-relaxed text-foreground">
                    {parseSimpleMarkdown(brandContext?.tone_summary)}
                  </p>
                </div>
              </div>
              
              {/* Styl výzev k akci - Clean */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Label className="text-lg font-semibold text-foreground">
                      Styl výzev k akci
                    </Label>
                    <p className="text-sm text-muted-foreground">Jak motivujete k jednání</p>
                  </div>
                </div>
                <div className="bg-emerald-50/80 dark:bg-emerald-950/40 rounded-lg p-5 border border-emerald-200/50 dark:border-emerald-800/50">
                  <p className="text-sm leading-relaxed text-foreground">
                    {parseSimpleMarkdown(brandContext?.cta_style)}
                  </p>
                </div>
              </div>
            </div>

            {/* Klíčová slova - Clean Professional */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-violet-600 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <Label className="text-lg font-semibold text-foreground">
                    Klíčová slova ({brandContext?.keywords?.length || 0})
                  </Label>
                  <p className="text-sm text-muted-foreground">Charakteristické pojmy vaší značky</p>
                </div>
              </div>
              
              <div className="bg-violet-50/80 dark:bg-violet-950/40 rounded-lg p-6 border border-violet-200/50 dark:border-violet-800/50">
                <div className="flex flex-wrap gap-2">
                  {brandContext?.keywords?.map((keyword, index) => (
                    <span 
                      key={index} 
                      className="inline-flex items-center px-3 py-2 rounded-md text-sm font-medium bg-white dark:bg-gray-800 text-foreground border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      {keyword}
                    </span>
                  ))}
                  {(!brandContext?.keywords || brandContext.keywords.length === 0) && (
                    <span className="text-sm text-muted-foreground italic">Žádná klíčová slova nenalezena</span>
                  )}
                </div>
              </div>
            </div>

            {/* Nahrané obrázky a jejich analýza */}
            {brandContext?.uploaded_images && brandContext.uploaded_images.length > 0 && (
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                  <Image className="h-4 w-4" />
                  Nahrané obrázky ({brandContext.uploaded_images.length})
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {brandContext.uploaded_images.map((image, index) => (
                    <ImagePreview 
                      key={index} 
                      image={image} 
                      onAnalyze={handleImageAnalysis}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Analýzy obrázků - textové výsledky */}
            {brandContext?.images_analysis_results && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Label className="text-lg font-semibold text-foreground">
                      Analýza vizuální identity
                    </Label>
                    <p className="text-sm text-muted-foreground">AI analýza nahraných obrázků</p>
                  </div>
                </div>
                
                <div className="bg-orange-50/80 dark:bg-orange-950/40 rounded-lg p-5 border border-orange-200/50 dark:border-orange-800/50">
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    <div className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                      {parseSimpleMarkdown(brandContext.images_analysis_results)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Clean footer */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    Profil je aktivní a připravený k použití
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleRegenerate}
                    variant="outline"
                    size="sm"
                    disabled={loading || isGenerating}
                    className="text-xs"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Obnovit
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {new Date(brandContext?.updated_at || '').toLocaleDateString('cs-CZ')}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Formulář pro nahrání dat */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            {hasAnalyzedProfile ? 'Aktualizovat Profil Značky' : 'Vytvořit Profil Značky'}
          </CardTitle>
          <CardDescription>
            Nahrajte svoje firemní materiály pro analýzu vaší značky
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* URLs */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="website" className="flex items-center gap-2">
                <Link2 className="h-4 w-4" />
                URL vašich webových stránek
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://vase-stranky.cz"
                value={formData.website_url}
                onChange={(e) => setFormData(prev => ({ ...prev, website_url: e.target.value }))}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="xmlfeed" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                XML Feed URL (volitelné)
              </Label>
              <Input
                id="xmlfeed"
                type="url"
                placeholder="https://vase-stranky.cz/feed.xml"
                value={formData.xml_feed_url}
                onChange={(e) => setFormData(prev => ({ ...prev, xml_feed_url: e.target.value }))}
                className="mt-2"
              />
            </div>
          </div>

          <Separator />

          {/* Upload dokumentů */}
          <div>
            <Label className="flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4" />
              Firemní dokumenty, propozice a nabídky
            </Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.txt"
                onChange={(e) => e.target.files && handleFileUpload(Array.from(e.target.files), 'documents')}
                className="hidden"
                id="document-upload"
              />
              <label htmlFor="document-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  Přetáhněte soubory nebo klikněte pro výběr
                </p>
                <p className="text-xs text-muted-foreground">
                  Podporované formáty: PDF, DOC, DOCX, TXT
                </p>
              </label>
            </div>
            
            {formData.documents.length > 0 && (
              <div className="mt-3 space-y-2">
                {formData.documents.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                    <span className="text-sm truncate">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index, 'documents')}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upload obrázků */}
          <div>
            <Label className="flex items-center gap-2 mb-3">
              <Image className="h-4 w-4" />
              Firemní obrázky, loga, vizuály, identita
            </Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => e.target.files && handleFileUpload(Array.from(e.target.files), 'images')}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Image className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  Přetáhněte obrázky nebo klikněte pro výběr
                </p>
                <p className="text-xs text-muted-foreground">
                  Podporované formáty: JPG, PNG, GIF, SVG
                </p>
              </label>
            </div>
            
            {formData.images.length > 0 && (
              <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2">
                {formData.images.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="w-full h-20 object-cover rounded-md"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeFile(index, 'images')}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Progress bar */}
          {isGenerating && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Zpracování...</Label>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}

          {/* Akční tlačítka */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSaveBasicInfo}
              variant="outline"
              disabled={loading || isGenerating}
            >
              Uložit informace
            </Button>
            
            <Button
              onClick={handleUploadAndGenerate}
              disabled={loading || isGenerating}
              className="flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {isGenerating ? 'Generuji...' : 'Vygenerovat Brand Profil'}
            </Button>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 