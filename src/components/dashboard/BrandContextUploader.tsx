import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { useAuthOnboarding } from '@/hooks/useAuthOnboarding';
import { supabase } from '@/lib/supabase';
import { Upload, Link2, FileText, Image, Sparkles, Trash2, Eye, RefreshCw, MessageSquare, Target, Zap, TrendingUp, ChevronDown, ChevronRight, Info, Plus, Settings, Brain, Wand2 } from 'lucide-react';
import { BrandProfileDisplay } from './BrandProfileDisplay';
import type { BrandContextUploaderProps, BrandContextFormData, UploadedImage } from '@/types/brand-memory';
import { TONE_OPTIONS, CTA_STYLES } from '@/types/brand-memory';

// Helper funkce pro parsování jednoduchého markdownu
function parseSimpleMarkdown(text?: string): string {
  if (!text) return '';
  
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');
}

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

// Beautiful Loading Overlay Component
const LoadingOverlay = ({ isVisible, progress, currentStep }: { 
  isVisible: boolean; 
  progress: number; 
  currentStep: string; 
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blur Background */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      
      {/* Loading Content */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700 max-w-md w-full mx-4 animate-in fade-in-0 zoom-in-95 duration-500">
        <div className="text-center space-y-6">
          {/* Animated Icon */}
          <div className="relative mx-auto w-20 h-20">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl animate-pulse" />
            <div className="relative w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Brain className="h-10 w-10 text-white animate-bounce" />
            </div>
            {/* Rotating border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-2xl opacity-75 animate-spin" style={{ animationDuration: '3s' }} />
          </div>

          {/* Title */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Generuji Brand Profil
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              AI analyzuje vaši značku a vytváří strategický profil
            </p>
          </div>

          {/* Progress */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">{currentStep}</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Cute Animation */}
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>

          {/* Tip */}
          <div className="bg-blue-50 dark:bg-blue-950/20 rounded-xl p-4 border border-blue-200/50 dark:border-blue-800/50">
            <div className="flex items-start gap-3">
              <Wand2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                  Tip pro lepší výsledky
                </p>
                <p className="text-blue-700 dark:text-blue-300">
                  Čím více detailů o vaší značce poskytnete, tím přesnější bude analýza
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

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
  
  const { userOnboardingData } = useAuthOnboarding();

  const [formData, setFormData] = useState<BrandContextFormData>({
    // Základní informace - precedence: initialData > brandContext > onboarding > default
    company_name: initialData?.company_name || brandContext?.company_name || '',
    industry: initialData?.industry || brandContext?.industry || userOnboardingData?.company_info?.industry || '',
    description: initialData?.description || brandContext?.description || '',
    target_audience: initialData?.target_audience || brandContext?.target_audience || '',
    values: initialData?.values || brandContext?.values || '',
    competitors: initialData?.competitors || brandContext?.competitors || '',
    additional_info: initialData?.additional_info || brandContext?.additional_info || '',
    analysis_depth: initialData?.analysis_depth || brandContext?.analysis_depth || 'comprehensive',
    // Webové zdroje - precedence: initialData > brandContext > onboarding > default
    xml_feed_url: initialData?.xml_feed_url || brandContext?.xml_feed_url || '',
    website_url: initialData?.website_url || brandContext?.website_url || userOnboardingData?.company_info?.website || '',
    // Soubory
    documents: initialData?.documents || [],
    images: initialData?.images || []
  });

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState('');
  
  // State pro collapsible sekce
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isFilesOpen, setIsFilesOpen] = useState(false);
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);

  // Synchronizace dat při změně brandContext nebo onboarding dat
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      // Aktualizuj jen pokud current hodnota je prázdná a máme novou hodnotu
      company_name: prev.company_name || brandContext?.company_name || '',
      industry: prev.industry || brandContext?.industry || userOnboardingData?.company_info?.industry || '',
      description: prev.description || brandContext?.description || '',
      target_audience: prev.target_audience || brandContext?.target_audience || '',
      values: prev.values || brandContext?.values || '',
      competitors: prev.competitors || brandContext?.competitors || '',
      additional_info: prev.additional_info || brandContext?.additional_info || '',
      analysis_depth: prev.analysis_depth || brandContext?.analysis_depth || 'comprehensive',
      xml_feed_url: prev.xml_feed_url || brandContext?.xml_feed_url || '',
      website_url: prev.website_url || brandContext?.website_url || userOnboardingData?.company_info?.website || '',
    }));
  }, [brandContext, userOnboardingData]);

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
        company_name: formData.company_name || null,
        industry: formData.industry || null,
        description: formData.description || null,
        target_audience: formData.target_audience || null,
        values: formData.values || null,
        competitors: formData.competitors || null,
        additional_info: formData.additional_info || null,
        analysis_depth: formData.analysis_depth || 'comprehensive',
        xml_feed_url: formData.xml_feed_url || null,
        website_url: formData.website_url || null
      });
      
      toast({
        title: "Uloženo",
        description: "Základní informace byly úspěšně uloženy",
        duration: 3000
      });
    } catch (err: any) {
      toast({
        title: "Chyba",
        description: err.message || 'Nepodařilo se uložit informace',
        variant: "destructive"
      });
    }
  };

  // Nahrání souborů a generování profilu
  const handleUploadAndGenerate = async () => {
    // Validace povinných polí
    if (!formData.company_name?.trim() || !formData.industry?.trim()) {
      toast({
        title: "Chybí povinné údaje",
        description: "Název společnosti a odvětví jsou povinné pro vytvoření brand profilu",
        variant: "destructive"
      });
      return;
    }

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
    setCurrentStep('Příprava analýzy...');

    try {
      // Nejdříve ulož základní informace o společnosti
      setCurrentStep('Ukládám základní informace...');
      setUploadProgress(10);
      await saveBrandContext({
        company_name: formData.company_name,
        industry: formData.industry,
        description: formData.description || null,
        target_audience: formData.target_audience || null,
        values: formData.values || null,
        competitors: formData.competitors || null,
        additional_info: formData.additional_info || null,
        analysis_depth: formData.analysis_depth || 'comprehensive',
        xml_feed_url: formData.xml_feed_url || null,
        website_url: formData.website_url || null
      });

      // Nahraj soubory
      const totalFiles = formData.documents.length + formData.images.length;
      let uploadedFiles = 0;

      const uploadedDocuments = [];
      const uploadedImages = [];

      if (totalFiles > 0) {
        setCurrentStep('Nahrávám soubory...');
        setUploadProgress(20);
      }

      // Nahrávání dokumentů
      for (const file of formData.documents) {
        setCurrentStep(`Nahrávám ${file.name}...`);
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
        setUploadProgress(20 + (uploadedFiles / totalFiles) * 30);
      }

      // Nahrávání obrázků (pouze upload, bez automatické analýzy)
      for (const file of formData.images) {
        setCurrentStep(`Nahrávám ${file.name}...`);
        console.log('Nahrávám obrázek:', file.name, 'velikost:', file.size, 'typ:', file.type);
        const result = await uploadFile({ file, user_id: '', type: 'image' });
        console.log('Výsledek uploadu:', result);
        
        if (result.success) {
          const uploadedImage: UploadedImage = {
            id: result.file_id!,
            name: file.name,
            file_path: result.file_path!,
            file_size: file.size,
            file_type: file.type,
            uploaded_at: new Date().toISOString(),
            analyzed: false // Obrázky se analyzují až manuálně
          };
          uploadedImages.push(uploadedImage);
          console.log('Přidán uploadedImage (bez analýzy):', uploadedImage);
        } else {
          console.error('Upload se nezdařil:', result.error);
          toast({
            title: "Chyba při nahrávání",
            description: `${file.name}: ${result.error}`,
            variant: "destructive",
            duration: 5000
          });
        }
        uploadedFiles++;
        setUploadProgress(20 + (uploadedFiles / totalFiles) * 30);
      }

      console.log('Celkem nahráno obrázků:', uploadedImages.length);

      // Ulož nahrané soubory do contextu
      if (uploadedDocuments.length > 0 || uploadedImages.length > 0) {
        setCurrentStep('Ukládám nahrané soubory...');
        setUploadProgress(55);
        const contextUpdate = {
          uploaded_documents: uploadedDocuments,
          uploaded_images: uploadedImages
        };
        console.log('Ukládám context update:', contextUpdate);
        await saveBrandContext(contextUpdate);
      }

      // Info o nahraných obrázcích (bez analýzy)
      if (uploadedImages.length > 0) {
        toast({
          title: "Obrázky nahrány",
          description: `${uploadedImages.length} obrázků bylo úspěšně nahráno. Analýzu můžete spustit manuálně.`,
          duration: 4000
        });
      }

      // Vygeneruj brand profil (pouze z textových dat)
      setCurrentStep('AI vytváří strategický brand profil...');
      setUploadProgress(70);
      await generateBrandProfile(true);
      
      setCurrentStep('Finalizuji analýzu...');
      setUploadProgress(95);
      
      // Krátká pauza pro smooth UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentStep('Hotovo! 🎉');
      setUploadProgress(100);

      toast({
        title: "Úspěch!",
        description: `Brand profil pro ${formData.company_name} byl úspěšně vygenerován`,
        duration: 5000
      });

      onSuccess?.(brandContext!);
      
      // Resetuj form
      setFormData({
        company_name: '',
        industry: '',
        description: '',
        xml_feed_url: '',
        website_url: '',
        documents: [],
        images: []
      });

      // Auto-refresh stránky po 2 sekundách
      setTimeout(() => {
        window.location.reload();
      }, 2000);

    } catch (err: any) {
      const errorMessage = err.message || 'Nepodařilo se vygenerovat brand profil';
      toast({
        title: "Chyba",
        description: errorMessage,
        variant: "destructive"
      });
      onError?.(errorMessage);
    } finally {
      // Neresetuj loading state hned, nech animaci dokončit
      setTimeout(() => {
        setIsGenerating(false);
        setUploadProgress(0);
        setCurrentStep('');
      }, 3000);
    }
  };

  // Regenerování profilu
  const handleRegenerate = async () => {
    try {
      setIsGenerating(true);
      setCurrentStep('Regeneruji brand profil...');
      setUploadProgress(30);
      
      await generateBrandProfile(true);
      
      setCurrentStep('Finalizuji aktualizaci...');
      setUploadProgress(90);
      
      // Krátká pauza pro smooth UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentStep('Hotovo! 🎉');
      setUploadProgress(100);
      
      toast({
        title: "Obnoveno",
        description: "Brand profil byl úspěšně regenerován"
      });

      // Auto-refresh stránky po 2 sekundách
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      
    } catch (err: any) {
      toast({
        title: "Chyba",
        description: err.message || 'Nepodařilo se regenerovat profil',
        variant: "destructive"
      });
    } finally {
      // Neresetuj loading state hned, nech animaci dokončit
      setTimeout(() => {
        setIsGenerating(false);
        setUploadProgress(0);
        setCurrentStep('');
      }, 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Beautiful Loading Overlay */}
      <LoadingOverlay 
        isVisible={isGenerating}
        progress={uploadProgress}
        currentStep={currentStep}
      />
      
      {/* Removed duplicate BrandProfileDisplay - now handled in BrandMemoryPage ProfileView */}

      {hasAnalyzedProfile && false && (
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
            {/* Check if we have new business-oriented analysis result */}
            {brandContext?.analysis_result?.brand_profile ? (
              <div className="space-y-6">
                {/* STRATEGICKÝ BRAND PROFIL - Hlavní highlight */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <Label className="text-xl font-bold text-foreground">
                        Strategický Brand Profil
                      </Label>
                      <p className="text-sm text-muted-foreground">Data-driven business analýza vaší značky</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50/80 to-blue-100/80 dark:from-blue-950/40 dark:to-blue-900/40 rounded-xl p-6 border border-blue-200/50 dark:border-blue-800/50 shadow-sm">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <div className="whitespace-pre-wrap text-base leading-relaxed text-foreground">
                        {brandContext.analysis_result.brand_profile.substring(0, 800)}...
                      </div>
                    </div>
                  </div>
                </div>

                {/* STRATEGICKÁ DOPORUČENÍ */}
                {brandContext?.analysis_result?.strategic_recommendations && (
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Label className="text-xl font-bold text-foreground">
                          Implementační Doporučení
                        </Label>
                        <p className="text-sm text-muted-foreground">Konkrétní kroky pro budování značky</p>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50/80 to-green-100/80 dark:from-green-950/40 dark:to-green-900/40 rounded-xl p-6 border border-green-200/50 dark:border-green-800/50 shadow-sm">
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        <div className="whitespace-pre-wrap text-base leading-relaxed text-foreground">
                          {brandContext.analysis_result.strategic_recommendations.substring(0, 600)}...
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* BUSINESS METADATA */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/60 rounded-lg">
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {brandContext.analysis_result.analysis_depth || 'Comprehensive'}
                    </div>
                    <div className="text-xs text-muted-foreground">Hloubka analýzy</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/60 rounded-lg">
                    <div className="text-lg font-bold text-green-600 dark:text-green-400">
                      {brandContext.company_name || 'N/A'}
                    </div>
                    <div className="text-xs text-muted-foreground">Společnost</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/60 rounded-lg">
                    <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                      {brandContext.industry || 'N/A'}
                    </div>
                    <div className="text-xs text-muted-foreground">Odvětví</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/60 rounded-lg">
                    <div className="text-lg font-bold text-orange-600 dark:text-orange-400">
                      Business
                    </div>
                    <div className="text-xs text-muted-foreground">Typ profilu</div>
                  </div>
                </div>
              </div>
            ) : (
              // Legacy format fallback
              <>
                {/* BRAND FOUNDATION - Hlavní highlight */}
                {brandContext?.brand_essence && (
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Label className="text-xl font-bold text-foreground">
                          Brand Foundation
                        </Label>
                        <p className="text-sm text-muted-foreground">Strategické základy vaší značky</p>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50/80 to-blue-100/80 dark:from-blue-950/40 dark:to-blue-900/40 rounded-xl p-6 border border-blue-200/50 dark:border-blue-800/50 shadow-sm">
                      <p className="text-base leading-relaxed text-foreground font-medium" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.brand_essence) }} />
                    </div>
                  </div>
                )}

            {/* TRŽNÍ ANALÝZA */}
            {brandContext?.brand_psychology && (
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Label className="text-lg font-semibold text-foreground">
                      Psychologie Značky
                    </Label>
                    <p className="text-sm text-muted-foreground">Neuromarketingové insighty a mentální působení</p>
                  </div>
                </div>
                <div className="bg-indigo-50/80 dark:bg-indigo-950/40 rounded-lg p-5 border border-indigo-200/50 dark:border-indigo-800/50">
                  <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.brand_psychology) }} />
                </div>
              </div>
            )}

            {/* Grid pro ostatní hloubkové analýzy */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* OSOBNOST ZNAČKY */}
              {brandContext?.brand_personality && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-600 flex items-center justify-center">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <Label className="text-lg font-semibold text-foreground">
                        Osobnost Značky
                      </Label>
                      <p className="text-sm text-muted-foreground">Charakterové rysy jako reálná osoba</p>
                    </div>
                  </div>
                  <div className="bg-cyan-50/80 dark:bg-cyan-950/40 rounded-lg p-5 border border-cyan-200/50 dark:border-cyan-800/50">
                    <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.brand_personality) }} />
                  </div>
                </div>
              )}

              {/* ARCHETYP ZNAČKY */}
              {brandContext?.brand_archetype && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-600 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <Label className="text-lg font-semibold text-foreground">
                        Brand Archetyp
                      </Label>
                      <p className="text-sm text-muted-foreground">Primordální síla a shadow analýza</p>
                    </div>
                  </div>
                  <div className="bg-amber-50/80 dark:bg-amber-950/40 rounded-lg p-5 border border-amber-200/50 dark:border-amber-800/50">
                    <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.brand_archetype) }} />
                  </div>
                </div>
              )}

              {/* Tón komunikace */}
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
                  <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext?.tone_summary) }} />
                </div>
              </div>
              
              {/* Styl výzev k akci */}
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
                  <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext?.cta_style) }} />
                </div>
              </div>
            </div>

            {/* EMOCIONÁLNÍ SPOUŠTĚČE */}
            {brandContext?.emotional_triggers && brandContext.emotional_triggers.length > 0 && (
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Label className="text-lg font-semibold text-foreground">
                      Emocionální Spouštěče ({brandContext.emotional_triggers.length})
                    </Label>
                    <p className="text-sm text-muted-foreground">Klíčové emoce a pocity značky</p>
                  </div>
                </div>
                
                <div className="bg-red-50/80 dark:bg-red-950/40 rounded-lg p-6 border border-red-200/50 dark:border-red-800/50">
                  <div className="flex flex-wrap gap-2">
                    {brandContext.emotional_triggers.map((trigger, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/50 dark:to-pink-900/50 text-red-800 dark:text-red-200 border border-red-300/50 dark:border-red-700/50"
                      >
                        💥 {trigger}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Grid pro další hloubkové analýzy */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* KOMUNIKAČNÍ VZORCE */}
              {brandContext?.communication_patterns && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <Label className="text-lg font-semibold text-foreground">
                        Komunikační DNA
                      </Label>
                      <p className="text-sm text-muted-foreground">Unikátní jazykové vzorce</p>
                    </div>
                  </div>
                  <div className="bg-teal-50/80 dark:bg-teal-950/40 rounded-lg p-5 border border-teal-200/50 dark:border-teal-800/50">
                    <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.communication_patterns) }} />
                  </div>
                </div>
              )}

              {/* KONKURENČNÍ POZICE */}
              {brandContext?.competitive_positioning && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <Label className="text-lg font-semibold text-foreground">
                        Strategické Pozicionování
                      </Label>
                      <p className="text-sm text-muted-foreground">Mental positioning vůči konkurenci</p>
                    </div>
                  </div>
                  <div className="bg-orange-50/80 dark:bg-orange-950/40 rounded-lg p-5 border border-orange-200/50 dark:border-orange-800/50">
                    <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.competitive_positioning) }} />
                  </div>
                </div>
              )}

              {/* VIZUÁLNÍ IDENTITA */}
              {brandContext?.visual_identity_analysis && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-600 flex items-center justify-center">
                      <Eye className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <Label className="text-lg font-semibold text-foreground">
                        Vizuální DNA
                      </Label>
                      <p className="text-sm text-muted-foreground">Psychologie designu a barev</p>
                    </div>
                  </div>
                  <div className="bg-pink-50/80 dark:bg-pink-950/40 rounded-lg p-5 border border-pink-200/50 dark:border-pink-800/50">
                    <p className="text-sm leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.visual_identity_analysis) }} />
                  </div>
                </div>
              )}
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
                  <p className="text-sm text-muted-foreground">Brand DNA terminologie</p>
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
                    <div className="text-sm leading-relaxed text-foreground whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: parseSimpleMarkdown(brandContext.images_analysis_results) }} />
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
                </>
              )}
          </CardContent>
        </Card>
      )}

      {/* Hlavní formulář - Progressive Disclosure */}
      <Card className="border-2 border-blue-100 dark:border-blue-900/30">
        <CardHeader className="pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl">
                {hasAnalyzedProfile ? 'Aktualizovat Brand Profil' : 'Vytvořit Brand Profil'}
              </CardTitle>
              <CardDescription className="text-base mt-1">
                Začněte se základními údaji - můžete doplnit více informací později
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* ZÁKLADNÍ INFORMACE - vždy viditelné */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">1</span>
              </div>
              <h3 className="font-semibold text-lg">Základní údaje</h3>
              <Badge variant="outline" className="ml-auto">Povinné</Badge>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company_name" className="flex items-center gap-2 font-medium">
                  <Target className="h-4 w-4 text-blue-500" />
                  Název společnosti <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="company_name"
                  placeholder="Vaše společnost s.r.o."
                  value={formData.company_name || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, company_name: e.target.value }))}
                  className="mt-2 border-2 focus:border-blue-400"
                />
              </div>
              <div>
                <Label htmlFor="industry" className="flex items-center gap-2 font-medium">
                  <Zap className="h-4 w-4 text-blue-500" />
                  Odvětví <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="industry"
                  placeholder="technologie, zdraví, finance..."
                  value={formData.industry || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                  className="mt-2 border-2 focus:border-blue-400"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="website" className="flex items-center gap-2 font-medium">
                <Link2 className="h-4 w-4 text-blue-500" />
                Webové stránky
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://vase-stranky.cz"
                value={formData.website_url}
                onChange={(e) => setFormData(prev => ({ ...prev, website_url: e.target.value }))}
                className="mt-2 border-2 focus:border-blue-400"
              />
              <p className="text-xs text-muted-foreground mt-1">
                <Info className="h-3 w-3 inline mr-1" />
                Základní analýzu můžeme vytvořit i jen z těchto údajů
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* DETAILNÍ INFORMACE - collapsible */}
          <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4 h-auto border border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">2</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Detailní informace</div>
                    <div className="text-sm text-muted-foreground">Popis, cílová skupina a další detaily</div>
                  </div>
                  <Badge variant="secondary" className="ml-auto mr-2">Volitelné</Badge>
                </div>
                {isAdvancedOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 mt-4 pl-9">
              <div>
                <Label htmlFor="description" className="font-medium">Popis společnosti</Label>
                <Textarea
                  id="description"
                  placeholder="Čím se zabýváte, jaké produkty nebo služby nabízíte..."
                  value={formData.description || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="mt-2"
                  rows={3}
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="target_audience" className="font-medium">Cílová skupina</Label>
                  <Textarea
                    id="target_audience"
                    placeholder="Komu nabízíte své produkty/služby..."
                    value={formData.target_audience || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, target_audience: e.target.value }))}
                    className="mt-2"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="values" className="font-medium">Hodnoty značky</Label>
                  <Textarea
                    id="values"
                    placeholder="Klíčové hodnoty a principy..."
                    value={formData.values || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, values: e.target.value }))}
                    className="mt-2"
                    rows={2}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="competitors" className="font-medium">Hlavní konkurenti</Label>
                <Input
                  id="competitors"
                  placeholder="Konkurenční firmy..."
                  value={formData.competitors || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, competitors: e.target.value }))}
                  className="mt-2"
                />
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* SOUBORY A DOKUMENTY - collapsible */}
          <Collapsible open={isFilesOpen} onOpenChange={setIsFilesOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4 h-auto border border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">3</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium flex items-center gap-2">
                      Dokumenty a obrázky
                      {(formData.documents.length > 0 || formData.images.length > 0) && (
                        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {formData.documents.length + formData.images.length} souborů
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">Loga, materiály, prezentace</div>
                  </div>
                  <Badge variant="secondary" className="ml-auto mr-2">Volitelné</Badge>
                </div>
                {isFilesOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-6 mt-4 pl-9">
              {/* Upload dokumentů */}
              <div>
                <Label className="flex items-center gap-2 mb-3 font-medium">
                  <FileText className="h-4 w-4" />
                  Dokumenty a materiály
                </Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all">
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
                      PDF, DOC, DOCX, TXT
                    </p>
                  </label>
                </div>
                
                {formData.documents.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {formData.documents.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-500" />
                          <span className="text-sm truncate">{file.name}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index, 'documents')}
                          className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/20"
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
                <Label className="flex items-center gap-2 mb-3 font-medium">
                  <Image className="h-4 w-4" />
                  Vizuály a loga
                </Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all">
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
                      JPG, PNG, GIF, SVG
                    </p>
                  </label>
                </div>
                
                {formData.images.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
                    {formData.images.map((file, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={file.name}
                          className="w-full h-20 object-cover rounded-md border-2 border-blue-200 dark:border-blue-800"
                        />
                        <Button
                          variant="destructive"
                          size="sm"
                          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
                          onClick={() => removeFile(index, 'images')}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* DALŠÍ ZDROJE - collapsible */}
          <Collapsible open={isSourcesOpen} onOpenChange={setIsSourcesOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4 h-auto border border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">4</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Další zdroje</div>
                    <div className="text-sm text-muted-foreground">XML feed a dodatečné informace</div>
                  </div>
                  <Badge variant="secondary" className="ml-auto mr-2">Volitelné</Badge>
                </div>
                {isSourcesOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 mt-4 pl-9">
              <div>
                <Label htmlFor="xmlfeed" className="flex items-center gap-2 font-medium">
                  <FileText className="h-4 w-4" />
                  XML Feed URL
                </Label>
                <Input
                  id="xmlfeed"
                  type="url"
                  placeholder="https://vase-stranky.cz/feed.xml"
                  value={formData.xml_feed_url}
                  onChange={(e) => setFormData(prev => ({ ...prev, xml_feed_url: e.target.value }))}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">Pro automatické načítání obsahu</p>
              </div>
              
              <div>
                <Label htmlFor="additional_info" className="font-medium">Dodatečné informace</Label>
                <Textarea
                  id="additional_info"
                  placeholder="Další důležité informace o vaší značce..."
                  value={formData.additional_info || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, additional_info: e.target.value }))}
                  className="mt-2"
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="analysis_depth" className="flex items-center gap-2 font-medium">
                  <Settings className="h-4 w-4" />
                  Hloubka analýzy
                </Label>
                <Select
                  value={formData.analysis_depth || 'comprehensive'}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, analysis_depth: value as 'basic' | 'standard' | 'comprehensive' }))}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Vyberte hloubku analýzy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Základní - rychlá analýza</SelectItem>
                    <SelectItem value="standard">Standardní - vyvážená analýza</SelectItem>
                    <SelectItem value="comprehensive">Komplexní - detailní analýza</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">Ovlivňuje čas zpracování a detail výsledků</p>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Separator className="my-6" />

          {/* Progress bar */}
          {isGenerating && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin text-blue-500" />
                <Label className="text-sm font-medium">Vytváří se váš brand profil...</Label>
              </div>
              <Progress value={uploadProgress} className="w-full h-2" />
            </div>
          )}

          {/* Akční tlačítka */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              onClick={handleSaveBasicInfo}
              variant="outline"
              disabled={loading || isGenerating}
              className="sm:w-auto"
            >
              Uložit změny
            </Button>
            
            <Button
              onClick={handleUploadAndGenerate}
              disabled={loading || isGenerating || !formData.company_name?.trim() || !formData.industry?.trim()}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 sm:w-auto"
            >
              <Sparkles className="h-4 w-4" />
              {isGenerating ? 'Generuji profil...' : 'Vytvořit Brand Profil'}
            </Button>
          </div>

          {/* Help info */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-medium mb-1">Tip pro lepší výsledky:</p>
                <p>Základní analýzu vytvoříme i jen ze jména a odvětví. Další informace můžete doplnit kdykoliv později pro přesnější výsledky.</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500 flex-shrink-0"></div>
                <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 