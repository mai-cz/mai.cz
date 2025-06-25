import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { commonThemeClasses } from "@/lib/theme-colors";
import { supabase } from '@/lib/supabase';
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
    <div className="group relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200/60 dark:border-gray-700/60 hover:shadow-lg transition-all duration-200">
      {loading ? (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20">
          <div className="animate-spin h-6 w-6 border-2 border-purple-400 border-t-transparent rounded-full"></div>
        </div>
      ) : error || !imageUrl ? (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20">
          <ImageIcon className="h-8 w-8 text-purple-400 dark:text-purple-500" />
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
        <div className="p-3 text-white w-full">
          <div className="text-xs font-medium truncate">{image.name}</div>
          <div className="text-xs opacity-75 mt-1">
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
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'communication' | 'strategy'>('all');

  if (!profileData) {
    return (
      <div className="bg-white dark:bg-gray-950 rounded-2xl p-12 text-center border border-gray-200/60 dark:border-gray-800/60 shadow-lg shadow-gray-900/5 dark:shadow-gray-900/20">
        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <Brain className="h-8 w-8 text-gray-500 dark:text-gray-400" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4 leading-tight">
          Připravte se na odkrytí vaší značky
        </h3>
        <p className="text-base text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
          Nahrajte kontext vaší značky pro vytvoření komplexní AI analýzy
        </p>
      </div>
    );
  }

  // Parse analysis data
  const analysisData = profileData.analysis || profileData;
  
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

  // Emocionální vizuály pro klíčové analýzy
  const getEmotionalVisual = (title: string) => {
    switch(title) {
      case "Esence Značky":
        return "💎"; // Diamant pro vzácnost esence
      case "Psychologie Značky":
        return "🧠"; // Mozek pro psychologii
      case "Tón Komunikace":
        return "🎭"; // Maska pro tón
      case "Strategické Pozicionování":
        return "🎯"; // Terč pro strategii
      case "Osobnost":
        return "✨"; // Jiskry pro osobnost
      case "Archetyp":
        return "👑"; // Koruna pro archetyp
      default:
        return "🔮"; // Křišťálová koule jako fallback
    }
  };

  const AnalysisCard = ({ section, isCompact = false }: { section: AnalysisSection, isCompact?: boolean }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const preview = section.content.slice(0, isCompact ? 140 : 200) + (section.content.length > (isCompact ? 140 : 200) ? '...' : '');
    const emoji = getEmotionalVisual(section.title);
    
    return (
      <Card className={`group transition-all duration-300 hover:shadow-2xl border border-gray-200/70 dark:border-gray-800/70 bg-white dark:bg-gray-950 ${
        section.priority === 'primary' 
          ? 'shadow-xl shadow-blue-100/60 dark:shadow-blue-950/40 hover:shadow-blue-200/80 dark:hover:shadow-blue-900/50' 
          : 'shadow-lg shadow-gray-100/50 dark:shadow-gray-900/30 hover:shadow-xl hover:shadow-gray-200/60 dark:hover:shadow-gray-900/40'
      }`}>
        <CardHeader className="pb-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-lg relative ${
                section.priority === 'primary' 
                  ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-blue-500/30 group-hover:shadow-blue-500/40 group-hover:scale-105' 
                  : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-600 dark:text-gray-300 shadow-gray-200/30 dark:shadow-gray-800/30 group-hover:shadow-gray-300/40 dark:group-hover:shadow-gray-700/40'
              }`}>
                {section.icon}
                {/* Emoji overlay pro primární sekce */}
                {section.priority === 'primary' && (
                  <div className="absolute -top-1 -right-1 text-lg transform transition-transform duration-200 group-hover:scale-110">
                    {emoji}
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 flex items-center gap-3 leading-tight">
                  {section.title}
                  {section.priority === 'primary' && (
                    <Badge variant="secondary" className="text-xs px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200 border-0 font-semibold">
                      Klíčové
                    </Badge>
                  )}
                </h3>
                {/* Emocionální indikátor */}
                {section.priority === 'primary' && !isExpanded && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((i) => (
                        <div 
                          key={i} 
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            i <= Math.ceil(section.content.length / 100) 
                              ? 'bg-blue-400 dark:bg-blue-500' 
                              : 'bg-gray-200 dark:bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      Hloubka analýzy
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                isExpanded 
                  ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {/* Vizuální preview pro primární sekce */}
          {section.priority === 'primary' && !isExpanded && (
            <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-xl border border-blue-200/30 dark:border-blue-800/30">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{emoji}</span>
                <div className="text-sm font-semibold text-blue-800 dark:text-blue-200">
                  Klíčový insights
                </div>
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                {preview}
              </div>
            </div>
          )}
          
          <div className="text-base text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
            {isExpanded ? (
              <div className="whitespace-pre-wrap bg-gray-50 dark:bg-gray-900/60 rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 leading-loose">
                {section.content}
              </div>
            ) : section.priority !== 'primary' ? (
              <div className="leading-relaxed">{preview}</div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-gray-950 rounded-2xl p-10 mb-10 border border-gray-200/60 dark:border-gray-800/60 shadow-xl shadow-gray-900/5 dark:shadow-gray-900/25">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/30">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2 leading-tight">
                Profil Značky
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                AI analýza odhalující DNA vaší značky pro dokonalou komunikaci
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-base text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2.5 rounded-xl">
              <CheckCircle className="h-5 w-5" />
              <span className="font-semibold">Aktivní</span>
            </div>
            {onRegenerate && (
              <Button
                variant="outline"
                size="default"
                onClick={() => {
                  console.log('Regenerating brand profile...');
                  onRegenerate();
                }}
                className="text-base font-medium border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Aktualizovat
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        {/* Sidebar Navigation */}
        <div className="col-span-12 lg:col-span-3">
          <Card className="sticky top-6 bg-white dark:bg-gray-950 border border-gray-200/60 dark:border-gray-800/60 shadow-xl shadow-gray-900/5 dark:shadow-gray-900/25">
            <CardHeader className="pb-6">
              <h2 className="font-bold text-xl text-gray-900 dark:text-gray-50 leading-tight">
                Kategorie
              </h2>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-base transition-all duration-200 font-medium ${
                    activeCategory === category.id
                      ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/30'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
                >
                  <span>{category.label}</span>
                  <Badge variant="outline" className={`text-sm font-bold ${
                    activeCategory === category.id 
                      ? 'border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30' 
                      : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800'
                  }`}>
                    {category.count}
                  </Badge>
                </button>
              ))}
            </CardContent>

            {/* Quick Stats */}
            <CardContent className="pt-8 border-t border-gray-200/70 dark:border-gray-700/70">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-base">
                  <span className="text-gray-600 dark:text-gray-300 font-semibold">Celkem analýz</span>
                  <span className="font-bold text-gray-900 dark:text-gray-50 text-lg">
                    {analysisSections.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base">
                  <span className="text-gray-600 dark:text-gray-300 font-semibold">Klíčových</span>
                  <span className="font-bold text-gray-900 dark:text-gray-50 text-lg">
                    {analysisSections.filter(s => s.priority === 'primary').length}
                  </span>
                </div>
                {emotionalTriggers.length > 0 && (
                  <div className="flex items-center justify-between text-base">
                    <span className="text-gray-600 dark:text-gray-300 font-semibold">Emocionální triggery</span>
                    <span className="font-bold text-gray-900 dark:text-gray-50 text-lg">
                      {emotionalTriggers.length}
                    </span>
                  </div>
                )}
                {warnings.length > 0 && (
                  <div className="flex items-center justify-between text-base">
                    <span className="text-gray-600 dark:text-gray-300 font-semibold">Doporučení</span>
                    <span className="font-bold text-gray-900 dark:text-gray-50 text-lg">
                      {warnings.length}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>

            {lastUpdated && (
              <CardContent className="pt-8 border-t border-gray-200/70 dark:border-gray-700/70">
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-medium">
                  <Calendar className="h-4 w-4" />
                  <span>Aktualizováno {lastUpdated}</span>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Main Content */}
        <div className="col-span-12 lg:col-span-9">
          <div className="space-y-12">
            {/* Primary Sections */}
            {primarySections.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 leading-tight">
                    Klíčové Analýzy
                  </h2>
                  <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {primarySections.map((section) => (
                    <AnalysisCard key={section.title} section={section} />
                  ))}
                </div>
              </div>
            )}

            {/* Secondary Sections */}
            {secondarySections.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 leading-tight">
                    Doplňující Analýzy
                  </h2>
                  <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                  {secondarySections.map((section) => (
                    <AnalysisCard key={section.title} section={section} isCompact />
                  ))}
                </div>
              </div>
            )}

            {/* Visual Analysis Section - Photos */}
            {(uploadedImages.length > 0 || imagesAnalysisResults) && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 leading-tight">
                    Vizuální Analýza
                  </h2>
                  <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                </div>
                
                <div className="space-y-8">
                  {/* Uploaded Images Preview */}
                  {uploadedImages.length > 0 && (
                    <Card className="bg-white dark:bg-gray-950 border border-gray-200/70 dark:border-gray-800/70 shadow-xl shadow-gray-900/5 dark:shadow-gray-900/25">
                      <CardHeader className="pb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/30">
                            <Camera className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-gray-900 dark:text-gray-50 leading-tight">
                              Nahrané Fotografie
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
                              {uploadedImages.length} {uploadedImages.length === 1 ? 'fotografie' : uploadedImages.length < 5 ? 'fotografie' : 'fotografií'} pro vizuální analýzu
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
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
                  {imagesAnalysisResults && (
                    <Card className="bg-white dark:bg-gray-950 border border-purple-200/40 dark:border-purple-800/40 shadow-xl shadow-purple-100/30 dark:shadow-purple-950/20 hover:shadow-2xl hover:shadow-purple-200/40 dark:hover:shadow-purple-900/30 transition-all duration-300">
                      <CardHeader className="pb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/30">
                            <Eye className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-gray-900 dark:text-gray-50 leading-tight">
                              AI Analýza Vizuální Identity
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
                              Detailní rozbor vizuálních prvků vaší značky
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 rounded-xl p-6 border border-purple-200/30 dark:border-purple-800/30">
                          <div className="prose prose-sm max-w-none dark:prose-invert">
                            <div className="text-base text-purple-900 dark:text-purple-100 leading-relaxed whitespace-pre-wrap font-medium">
                              {imagesAnalysisResults}
                            </div>
                          </div>
                        </div>
                        
                        {/* Visual analysis metrics */}
                        <div className="mt-6 pt-6 border-t border-purple-200/40 dark:border-purple-800/40">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                {uploadedImages.length}
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                Analyzovaných fotografií
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                                100%
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                Úspěšnost analýzy
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                ✨
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                AI Vision
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            )}

            {/* Insights */}
            {(emotionalTriggers.length > 0 || warnings.length > 0) && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 leading-tight">
                    Insights & Doporučení
                  </h2>
                  <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                </div>
                <div className="grid grid-cols-1 gap-8">
                  {/* Emotional Triggers */}
                  {emotionalTriggers.length > 0 && (
                    <Card className="bg-white dark:bg-gray-950 border border-pink-200/40 dark:border-pink-800/40 shadow-xl shadow-pink-100/30 dark:shadow-pink-950/20 hover:shadow-2xl hover:shadow-pink-200/40 dark:hover:shadow-pink-900/30 transition-all duration-300">
                      <CardHeader className="pb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-xl shadow-pink-500/30">
                            <Zap className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-gray-900 dark:text-gray-50 leading-tight">
                              Emocionální Spouštěče
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
                              {emotionalTriggers.length} silných triggerů pro emocionální rezonanci
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-3">
                          {emotionalTriggers.map((trigger: string, index: number) => {
                            // Různé emocionální barvy pro každý trigger
                            const emotionalColors = [
                              'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-300/60 dark:border-rose-700/60 hover:bg-rose-200 dark:hover:bg-rose-900/60',
                              'bg-pink-100 dark:bg-pink-950/40 text-pink-800 dark:text-pink-200 border-pink-300/60 dark:border-pink-700/60 hover:bg-pink-200 dark:hover:bg-pink-900/60',
                              'bg-purple-100 dark:bg-purple-950/40 text-purple-800 dark:text-purple-200 border-purple-300/60 dark:border-purple-700/60 hover:bg-purple-200 dark:hover:bg-purple-900/60',
                              'bg-red-100 dark:bg-red-950/40 text-red-800 dark:text-red-200 border-red-300/60 dark:border-red-700/60 hover:bg-red-200 dark:hover:bg-red-900/60',
                              'bg-orange-100 dark:bg-orange-950/40 text-orange-800 dark:text-orange-200 border-orange-300/60 dark:border-orange-700/60 hover:bg-orange-200 dark:hover:bg-orange-900/60'
                            ];
                            const colorClass = emotionalColors[index % emotionalColors.length];
                            
                            return (
                              <div 
                                key={index} 
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all duration-200 hover:scale-105 cursor-default shadow-sm ${colorClass}`}
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-current opacity-70 flex-shrink-0"></div>
                                <span>{trigger}</span>
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* Emocionální statistika */}
                        <div className="mt-8 pt-6 border-t border-pink-200/40 dark:border-pink-800/40">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-300 font-medium">Síla emocionálního dopadu</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gradient-to-r from-pink-200 to-pink-500 dark:from-pink-800 to-pink-600 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${Math.min(100, (emotionalTriggers.length / 5) * 100)}%` }}
                                />
                              </div>
                              <span className="font-bold text-pink-600 dark:text-pink-400">
                                {emotionalTriggers.length > 4 ? 'Vysoká' : emotionalTriggers.length > 2 ? 'Střední' : 'Nízká'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Warnings */}
                  {warnings.length > 0 && (
                    <Card className="bg-white dark:bg-gray-950 border border-gray-200/70 dark:border-gray-800/70 shadow-xl shadow-gray-900/5 dark:shadow-gray-900/25 hover:shadow-2xl transition-shadow duration-300">
                      <CardHeader className="pb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30">
                            <Eye className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-gray-900 dark:text-gray-50 leading-tight">
                              Doporučení k Optimalizaci
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
                              {warnings.length} doporučení pro zlepšení komunikace
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {warnings.slice(0, 3).map((warning: string, index: number) => (
                            <div 
                              key={index} 
                              className="text-base bg-orange-50 dark:bg-orange-950/30 text-orange-900 dark:text-orange-100 px-5 py-3.5 rounded-xl border border-orange-200/60 dark:border-orange-800/60 leading-relaxed font-medium"
                            >
                              {warning}
                            </div>
                          ))}
                          {warnings.length > 3 && (
                            <div className="text-sm text-center pt-3 text-gray-600 dark:text-gray-400 font-medium">
                              +{warnings.length - 3} dalších doporučení
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};