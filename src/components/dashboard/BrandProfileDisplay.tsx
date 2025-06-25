import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { commonThemeClasses } from "@/lib/theme-colors";
import { supabase } from '@/lib/supabase';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { useToast } from '@/hooks/use-toast';
import { 
  Sparkles, 
  RefreshCw, 
  ChevronRight,
  Brain,
  Heart,
  Target,
  Palette,
  MessageSquare,
  Shield,
  Lightbulb,
  Calendar,
  TrendingUp,
  Eye,
  Zap,
  CheckCircle,
  Camera,
  ImageIcon
} from "lucide-react";

interface BrandProfileDisplayProps {
  profileData: any;
  onRegenerate?: () => void;
}

interface AnalysisSection {
  title: string;
  icon: React.ReactNode;
  content: string;
  priority: 'primary' | 'secondary';
  category: 'core' | 'communication' | 'strategy';
}

// Komponenta pro zobrazení obrázku s signed URL
const ImagePreview = ({ image }: { image: any }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };

    if (image.file_path) {
      getSignedUrl();
    } else {
      setLoading(false);
      setError(true);
    }
  }, [image.file_path]);

  return (
    <div className="group relative aspect-square bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200/40 dark:border-gray-700/40 hover:shadow-md transition-all duration-200">
      {loading ? (
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
        </div>
      ) : error || !imageUrl ? (
        <div className="w-full h-full flex items-center justify-center">
          <ImageIcon className="h-6 w-6 text-gray-400" />
        </div>
      ) : (
        <img 
          src={imageUrl} 
          alt={image.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          onError={() => setError(true)}
        />
      )}
      
      {/* Image info overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end">
        <div className="p-2 text-white w-full">
          <div className="text-xs font-medium truncate">{image.name}</div>
          <div className="text-xs opacity-75">
            {(image.file_size / 1024).toFixed(0)} KB
          </div>
          {image.analyzed && (
            <div className="flex items-center gap-1 mt-1">
              <Eye className="h-3 w-3" />
              <span className="text-xs">Analyzováno</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BrandProfileDisplay: React.FC<BrandProfileDisplayProps> = ({ 
  profileData, 
  onRegenerate 
}) => {
  const { analyzeImage } = useBrandMemory();
  const { toast } = useToast();
  const [analyzingImages, setAnalyzingImages] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'communication' | 'strategy'>('all');

  if (!profileData) {
    return (
      <div className="bg-white dark:bg-gray-950 rounded-xl p-8 text-center border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Brain className="h-6 w-6 text-gray-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">
          Připravte se na odkrytí vaší značky
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
          Nahrajte kontext vaší značky pro vytvoření komplexní AI analýzy
        </p>
      </div>
    );
  }

  // Parse analysis data
  const analysisData = { ...profileData, ...(profileData.analysis_result || profileData.analysis || {}) };
  
  const analysisSections: AnalysisSection[] = [
    // Primary - nejdůležitější
    {
      title: "Esence Značky",
      icon: <Heart className="h-4 w-4" />,
      content: analysisData.brand_essence || analysisData.esence_znacky || "Analýza není k dispozici",
      priority: "primary",
      category: "core"
    },
    {
      title: "Psychologie Značky", 
      icon: <Brain className="h-4 w-4" />,
      content: analysisData.brand_psychology || analysisData.psychologie_znacky || "Analýza není k dispozici",
      priority: "primary",
      category: "core"
    },
    {
      title: "Tón Komunikace",
      icon: <MessageSquare className="h-4 w-4" />,
      content: analysisData.tone_summary || analysisData.ton_komunikace || "Analýza není k dispozici",
      priority: "primary",
      category: "communication"
    },
    {
      title: "Strategické Pozicionování",
      icon: <TrendingUp className="h-4 w-4" />,
      content: analysisData.competitive_positioning || analysisData.strategicke_pozicnovani || "Analýza není k dispozici",
      priority: "primary",
      category: "strategy"
    },
    // Secondary
    {
      title: "Osobnost",
      icon: <Sparkles className="h-4 w-4" />,
      content: analysisData.brand_personality || analysisData.osobnost || "Analýza není k dispozici",
      priority: "secondary",
      category: "core"
    },
    {
      title: "Archetyp",
      icon: <Target className="h-4 w-4" />,
      content: analysisData.brand_archetype || analysisData.archetyp || "Analýza není k dispozici",
      priority: "secondary",
      category: "core"
    },
    {
      title: "Styl Výzev k Akci",
      icon: <Lightbulb className="h-4 w-4" />,
      content: analysisData.cta_style || analysisData.styl_vyzev_k_akci || "Analýza není k dispozici",
      priority: "secondary",
      category: "communication"
    },
    {
      title: "Komunikační DNA",
      icon: <Shield className="h-4 w-4" />,
      content: analysisData.communication_patterns || analysisData.komunikacni_dna || "Analýza není k dispozici",
      priority: "secondary",
      category: "communication"
    },
    {
      title: "Vizuální DNA",
      icon: <Palette className="h-4 w-4" />,
      content: analysisData.visual_identity_analysis || analysisData.vizualni_dna || "Analýza není k dispozici",
      priority: "secondary",
      category: "strategy"
    }
  ];

  const filteredSections = activeCategory === 'all' 
    ? analysisSections 
    : analysisSections.filter(section => section.category === activeCategory);

  const primarySections = filteredSections.filter(section => section.priority === 'primary');
  const secondarySections = filteredSections.filter(section => section.priority === 'secondary');

  // Extract insights
  const warnings = profileData.warnings || [];
  const emotionalTriggers = profileData.emotional_triggers || [];
  
  // Extract image data
  const uploadedImages = profileData.uploaded_images || [];
  const imagesAnalysisResults = profileData.images_analysis_results || '';
  
  // Debug: zkontrolovat dostupnost dat
  console.log('BrandProfileDisplay - Images data:', {
    uploadedImages: uploadedImages.length,
    hasImagesAnalysisResults: !!imagesAnalysisResults,
    imagesAnalysisResultsLength: imagesAnalysisResults.length,
    profileDataKeys: Object.keys(profileData || {}),
    imagesAnalysisResultsPreview: imagesAnalysisResults ? imagesAnalysisResults.slice(0, 100) + '...' : 'empty'
  });

  // Zkontroluj, jestli jsou obrázky analyzované
  const hasAnalyzedImages = uploadedImages.some((img: any) => img.analyzed && img.analysis_text);
  const individualAnalyses = uploadedImages
    .filter((img: any) => img.analyzed && img.analysis_text)
    .map((img: any) => ({ name: img.name, analysis: img.analysis_text }));

  // Funkce pro spuštění analýzy neanalyzovaných obrázků
  const handleAnalyzeImages = async () => {
    const unanalyzedImages = uploadedImages.filter((img: any) => !img.analyzed || !img.analysis_text);
    
    if (unanalyzedImages.length === 0) {
      toast({
        title: "Všechny obrázky analyzovány",
        description: "Všechny nahrané obrázky už jsou analyzovány",
        duration: 3000
      });
      return;
    }

    setAnalyzingImages(true);
    let successCount = 0;
    
    try {
      for (const image of unanalyzedImages) {
        try {
          await analyzeImage(image.file_path, true);
          successCount++;
          console.log(`Obrázek ${image.name} úspěšně analyzován`);
        } catch (error) {
          console.error(`Chyba při analýze obrázku ${image.name}:`, error);
        }
      }

      toast({
        title: "Analýza dokončena",
        description: `${successCount} z ${unanalyzedImages.length} obrázků bylo úspěšně analyzováno`,
        duration: 5000
      });

      // Refresh profile data po analýze
      if (onRegenerate && successCount > 0) {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Krátké zpoždění
        onRegenerate();
      }
    } catch (error: any) {
      toast({
        title: "Chyba při analýze",
        description: error.message || "Nepodařilo se analyzovat obrázky",
        variant: "destructive",
        duration: 5000
      });
    } finally {
      setAnalyzingImages(false);
    }
  };
  
  const lastUpdated = profileData.updated_at 
    ? new Date(profileData.updated_at).toLocaleDateString('cs-CZ', {
        day: 'numeric',
        month: 'numeric', 
        year: 'numeric'
      })
    : null;

  const categories = [
    { id: 'all' as const, label: 'Vše', count: analysisSections.length },
    { id: 'core' as const, label: 'Jádro', count: analysisSections.filter(s => s.category === 'core').length },
    { id: 'communication' as const, label: 'Komunikace', count: analysisSections.filter(s => s.category === 'communication').length },
    { id: 'strategy' as const, label: 'Strategie', count: analysisSections.filter(s => s.category === 'strategy').length }
  ];

  const AnalysisCard = ({ section, isCompact = false }: { section: AnalysisSection, isCompact?: boolean }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const preview = section.content.slice(0, isCompact ? 120 : 160) + (section.content.length > (isCompact ? 120 : 160) ? '...' : '');
    
    return (
      <Card className={`group transition-all duration-200 hover:shadow-lg border border-gray-200/60 dark:border-gray-800/60 bg-white dark:bg-gray-950 ${
        section.priority === 'primary' 
          ? 'shadow-md shadow-blue-100/50 dark:shadow-blue-950/20' 
          : 'shadow-sm'
      }`}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                section.priority === 'primary' 
                  ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}>
                {section.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-50 flex items-center gap-2">
                  {section.title}
                  {section.priority === 'primary' && (
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-0">
                      Klíčové
                    </Badge>
                  )}
                </h3>
                {section.priority === 'primary' && !isExpanded && (
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((i) => (
                        <div 
                          key={i} 
                          className={`w-1.5 h-1.5 rounded-full ${
                            i <= Math.ceil(section.content.length / 100) 
                              ? 'bg-blue-400 dark:bg-blue-500' 
                              : 'bg-gray-200 dark:bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Hloubka analýzy
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                isExpanded 
                  ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400' 
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {section.priority === 'primary' && !isExpanded && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200/40 dark:border-blue-800/40">
              <div className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                {preview}
              </div>
            </div>
          )}
          
          <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {isExpanded ? (
              <div className="whitespace-pre-wrap bg-gray-50 dark:bg-gray-900/60 rounded-lg p-4 border border-gray-200/40 dark:border-gray-700/40">
                {section.content}
              </div>
            ) : section.priority !== 'primary' ? (
              <div>{preview}</div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="w-full max-w-none mx-auto space-y-6" style={{ width: '120%', marginLeft: '-10%' }}>
      {/* Header */}
      <div className="bg-white dark:bg-gray-950 rounded-xl p-6 border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
                Profil Značky
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-0.5">
                AI analýza odhalující DNA vaší značky pro dokonalou komunikaci
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/40 px-3 py-1.5 rounded-lg">
              <CheckCircle className="h-4 w-4" />
              <span className="font-medium">Aktivní</span>
            </div>
            {onRegenerate && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  console.log('Regenerating brand profile...');
                  onRegenerate();
                }}
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Aktualizovat
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar Navigation */}
        <div className="col-span-12 lg:col-span-3">
          <div className="sticky top-6 space-y-4">
            <Card className="bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
              <CardHeader className="pb-3">
                <h2 className="font-semibold text-gray-900 dark:text-gray-50">
                  Kategorie
                </h2>
              </CardHeader>
              <CardContent className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      activeCategory === category.id
                        ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className="font-medium">{category.label}</span>
                    <Badge variant="outline" className={`text-xs ${
                      activeCategory === category.id 
                        ? 'border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300' 
                        : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
                    }`}>
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
              <CardHeader className="pb-3">
                <h3 className="font-semibold text-gray-900 dark:text-gray-50 text-sm">
                  Přehled
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Celkem analýz</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-50">
                    {analysisSections.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Klíčových</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-50">
                    {analysisSections.filter(s => s.priority === 'primary').length}
                  </span>
                </div>
                {emotionalTriggers.length > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Emocionální triggery</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-50">
                      {emotionalTriggers.length}
                    </span>
                  </div>
                )}
                {warnings.length > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Doporučení</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-50">
                      {warnings.length}
                    </span>
                  </div>
                )}
              </CardContent>

              {lastUpdated && (
                <CardContent className="pt-0 border-t border-gray-200/50 dark:border-gray-700/50 mt-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 pt-3">
                    <Calendar className="h-3 w-3" />
                    <span>Aktualizováno {lastUpdated}</span>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-12 lg:col-span-9">
          <div className="space-y-8">
            {/* Primary Sections */}
            {primarySections.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                    Klíčové Analýzy
                  </h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {primarySections.map((section) => (
                    <AnalysisCard key={section.title} section={section} />
                  ))}
                </div>
              </div>
            )}

            {/* Secondary Sections */}
            {secondarySections.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                    Doplňující Analýzy
                  </h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
                  {secondarySections.map((section) => (
                    <AnalysisCard key={section.title} section={section} isCompact />
                  ))}
                </div>
              </div>
            )}

            {/* Visual Analysis Section - Photos */}
            {(uploadedImages.length > 0 || imagesAnalysisResults) && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                    Vizuální Analýza
                  </h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </div>
                
                <div className="space-y-6">
                  {/* Uploaded Images Preview */}
                  {uploadedImages.length > 0 && (
                    <Card className="bg-white dark:bg-gray-950 border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-950/40 rounded-lg flex items-center justify-center">
                            <Camera className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                              Nahrané Fotografie
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {uploadedImages.length} {uploadedImages.length === 1 ? 'fotografie' : uploadedImages.length < 5 ? 'fotografie' : 'fotografií'} pro vizuální analýzu
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                          {uploadedImages.map((image: any, index: number) => (
                            <ImagePreview 
                              key={index}
                              image={image}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {/* Images Analysis Results */}
                  <Card className="bg-white dark:bg-gray-950 border border-purple-200/40 dark:border-purple-800/40 shadow-sm">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-950/40 rounded-lg flex items-center justify-center">
                          <Eye className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                            AI Analýza Vizuální Identity
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {hasAnalyzedImages 
                              ? "Detailní rozbor vizuálních prvků vaší značky"
                              : "Analýza obrázků se připravuje..."
                            }
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Hlavní analýza */}
                      {imagesAnalysisResults ? (
                        <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-4 border border-purple-200/30 dark:border-purple-800/30">
                          <div className="text-sm text-purple-900 dark:text-purple-100 leading-relaxed whitespace-pre-wrap">
                            {imagesAnalysisResults}
                          </div>
                        </div>
                      ) : hasAnalyzedImages ? (
                        <div className="space-y-4">
                          <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            Individuální analýza každého obrázku:
                          </div>
                          {individualAnalyses.map((analysis, index) => (
                            <div key={index} className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-4 border border-purple-200/30 dark:border-purple-800/30">
                              <div className="font-semibold text-purple-800 dark:text-purple-200 mb-2 text-sm">
                                📸 {analysis.name}
                              </div>
                              <div className="text-sm text-purple-900 dark:text-purple-100 leading-relaxed whitespace-pre-wrap">
                                {analysis.analysis}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-gray-50 dark:bg-gray-900/60 rounded-lg p-6 text-center border border-gray-200/40 dark:border-gray-700/40">
                          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/40 rounded-lg flex items-center justify-center mx-auto mb-3">
                            <Eye className="h-6 w-6 text-purple-500" />
                          </div>
                          <div className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                            Obrázky ještě nebyly analyzovány
                          </div>
                          <Button
                            onClick={handleAnalyzeImages}
                            disabled={analyzingImages}
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                          >
                            {analyzingImages ? (
                              <>
                                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current mr-2" />
                                Analyzuji...
                              </>
                            ) : (
                              <>
                                <Eye className="h-3 w-3 mr-2" />
                                Spustit analýzu
                              </>
                            )}
                          </Button>
                          <div className="text-gray-500 dark:text-gray-500 text-xs mt-2">
                            Analýza se spustí automaticky pro nové obrázky
                          </div>
                        </div>
                      )}
                      
                      {/* Visual analysis metrics */}
                      <div className="mt-4 pt-4 border-t border-purple-200/40 dark:border-purple-800/40">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                              {uploadedImages.length}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              Fotografií
                            </div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                              {hasAnalyzedImages ? Math.round((individualAnalyses.length / uploadedImages.length) * 100) : 0}%
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              Analyzováno
                            </div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                              {hasAnalyzedImages ? '✅' : '⏳'}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              {hasAnalyzedImages ? 'Hotovo' : 'Čeká'}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Debug information - only in development */}
                      {process.env.NODE_ENV === 'development' && (
                        <div className="mt-4 pt-4 border-t border-gray-200/40 dark:border-gray-700/40">
                          <details className="text-xs text-gray-500">
                            <summary className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">
                              🔍 Debug Info (development only)
                            </summary>
                            <div className="mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">
                              <div>images_analysis_results length: {imagesAnalysisResults.length}</div>
                              <div>hasAnalyzedImages: {hasAnalyzedImages.toString()}</div>
                              <div>individualAnalyses.length: {individualAnalyses.length}</div>
                              <div>uploadedImages.length: {uploadedImages.length}</div>
                            </div>
                          </details>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Brand DNA & Emotional Profile */}
            {emotionalTriggers.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                    Emocionální DNA Značky
                  </h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </div>
                
                <Card className="bg-white dark:bg-gray-950 border border-pink-200/40 dark:border-pink-800/40 shadow-sm">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 dark:bg-pink-950/40 rounded-lg flex items-center justify-center">
                        <Zap className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                          Emocionální Spouštěče
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {emotionalTriggers.length} klíčových triggerů pro emocionální propojení se zákazníky
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {emotionalTriggers.map((trigger: string, index: number) => {
                        const emotionalColors = [
                          'bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
                          'bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800',
                          'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
                          'bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800',
                          'bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800'
                        ];
                        const colorClass = emotionalColors[index % emotionalColors.length];
                        
                        return (
                          <div 
                            key={index} 
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${colorClass}`}
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60"></div>
                            <span>{trigger}</span>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Emocionální statistika */}
                    <div className="mt-4 pt-4 border-t border-pink-200/40 dark:border-pink-800/40">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Síla emocionálního dopadu</span>
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 bg-pink-200 dark:bg-pink-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-pink-500 rounded-full transition-all duration-1000"
                              style={{ width: `${Math.min(100, (emotionalTriggers.length / 5) * 100)}%` }}
                            />
                          </div>
                          <span className="font-medium text-pink-600 dark:text-pink-400">
                            {emotionalTriggers.length > 4 ? 'Vysoká' : emotionalTriggers.length > 2 ? 'Střední' : 'Nízká'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Insights & Doporučení */}
            {warnings.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                    Doporučení k Optimalizaci
                  </h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </div>
                
                <Card className="bg-white dark:bg-gray-950 border border-orange-200/40 dark:border-orange-800/40 shadow-sm">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 dark:bg-orange-950/40 rounded-lg flex items-center justify-center">
                        <Lightbulb className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                          Strategická Doporučení
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {warnings.length} konkrétních doporučení pro posílení vaší značky
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {warnings.slice(0, 5).map((warning: string, index: number) => (
                        <div 
                          key={index} 
                          className="flex items-start gap-3 text-sm bg-orange-50 dark:bg-orange-950/30 text-orange-800 dark:text-orange-200 px-4 py-3 rounded-lg border border-orange-200/40 dark:border-orange-800/40"
                        >
                          <div className="w-5 h-5 bg-orange-200 dark:bg-orange-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-orange-600 dark:text-orange-300 text-xs font-bold">
                              {index + 1}
                            </span>
                          </div>
                          <div className="leading-relaxed">
                            {warning}
                          </div>
                        </div>
                      ))}
                      {warnings.length > 5 && (
                        <div className="text-xs text-center pt-2 text-gray-500 dark:text-gray-400">
                          +{warnings.length - 5} dalších doporučení
                        </div>
                      )}
                    </div>
                    
                    {/* Priorita doporučení */}
                    <div className="mt-4 pt-4 border-t border-orange-200/40 dark:border-orange-800/40">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Priorita implementace</span>
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 bg-orange-200 dark:bg-orange-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-orange-500 rounded-full transition-all duration-1000"
                              style={{ width: `${Math.min(100, (warnings.length / 3) * 100)}%` }}
                            />
                          </div>
                          <span className="font-medium text-orange-600 dark:text-orange-400">
                            {warnings.length > 3 ? 'Vysoká' : warnings.length > 1 ? 'Střední' : 'Nízká'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};