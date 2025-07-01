import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { commonThemeClasses } from "@/lib/theme-colors";
import { supabase } from '@/lib/supabase';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { useToast } from '@/hooks/use-toast';
import { 
  Sparkles, 
  RefreshCw, 
  ChevronRight,
  ChevronDown,
  Brain,
  Heart,
  Target,
  TrendingUp,
  Eye,
  CheckCircle,
  Users,
  Lightbulb,
  BarChart3,
  Compass,
  Zap,
  Shield,
  Calendar,
  Building2,
  Globe,
  Award,
  ArrowUpRight,
  PieChart,
  Activity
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
  category: 'foundation' | 'market' | 'strategy' | 'growth';
  color: string;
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
          <Eye className="h-6 w-6 text-gray-400" />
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

// Helper function to parse structured content from AI response
function parseStrategicContent(brandProfile: string) {
  const sections = {
    foundation: '',
    market: '',
    competitive: '',
    opportunities: '',
    positioning: '',
    growth: '',
    implementation: '',
    metrics: ''
  };

  // Parse major sections from the brand profile text
  const foundationMatch = brandProfile.match(/\*\*🏢 BRAND FOUNDATION\*\*(.*?)(?=\*\*🎯|$)/s);
  if (foundationMatch) sections.foundation = foundationMatch[1].trim();

  const marketMatch = brandProfile.match(/\*\*🎯 TARGET MARKET ANALYSIS\*\*(.*?)(?=\*\*⚔️|$)/s);
  if (marketMatch) sections.market = marketMatch[1].trim();

  const competitiveMatch = brandProfile.match(/\*\*⚔️ COMPETITIVE LANDSCAPE\*\*(.*?)(?=\*\*📈|$)/s);
  if (competitiveMatch) sections.competitive = competitiveMatch[1].trim();

  const opportunitiesMatch = brandProfile.match(/\*\*📈 MARKET OPPORTUNITIES\*\*(.*?)(?=\*\*🎨|$)/s);
  if (opportunitiesMatch) sections.opportunities = opportunitiesMatch[1].trim();

  const positioningMatch = brandProfile.match(/\*\*🎨 STRATEGIC POSITIONING\*\*(.*?)(?=\*\*🚀|$)/s);
  if (positioningMatch) sections.positioning = positioningMatch[1].trim();

  const growthMatch = brandProfile.match(/\*\*🚀 GROWTH STRATEGY\*\*(.*?)(?=\*\*🛣️|$)/s);
  if (growthMatch) sections.growth = growthMatch[1].trim();

  const implementationMatch = brandProfile.match(/\*\*🛣️ IMPLEMENTATION ROADMAP\*\*(.*?)(?=\*\*📊|$)/s);
  if (implementationMatch) sections.implementation = implementationMatch[1].trim();

  const metricsMatch = brandProfile.match(/\*\*📊 ADVANCED ANALYTICS\*\*(.*?)$/s);
  if (metricsMatch) sections.metrics = metricsMatch[1].trim();

  return sections;
}

// Helper function to convert markdown-like text to HTML
function formatMarkdownText(text: string): string {
  if (!text) return '';
  
  return text
    // Bold text **text** -> <strong>text</strong>
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>')
    // Convert bullet points to list items
    .replace(/^\s*[\*\-]\s+(.+)$/gm, '<li class="mb-1">$1</li>')
    // Wrap consecutive list items in <ul>
    .replace(/(<li[^>]*>.*?<\/li>\s*)+/gs, '<ul class="list-disc pl-6 space-y-1 my-3">$&</ul>')
    // Convert line breaks to paragraphs for better spacing
    .replace(/\n\s*\n/g, '</p><p class="mb-3">')
    // Wrap content in paragraph if it doesn't start with a tag
    .replace(/^(?!<)/, '<p class="mb-3">')
    .replace(/(?!>)$/, '</p>')
    // Clean up empty paragraphs
    .replace(/<p[^>]*><\/p>/g, '')
    // Clean up extra spaces
    .replace(/\s+/g, ' ')
    .trim();
}



// Component for expandable section cards
const StrategicSectionCard = ({ 
  title, 
  icon, 
  content, 
  color, 
  defaultOpen = false 
}: { 
  title: string; 
  icon: React.ReactNode; 
  content: string; 
  color: string; 
  defaultOpen?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  // Parse content for preview
  const parseContentPreview = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim());
    const bullets = lines.filter(line => line.trim().startsWith('*') || line.trim().startsWith('-') || line.trim().startsWith('•'));
    const firstSentence = lines.find(line => 
      !line.trim().startsWith('*') && 
      !line.trim().startsWith('-') && 
      !line.trim().startsWith('•') && 
      line.length > 20
    );
    
    return { 
      bullets, 
      preview: firstSentence ? firstSentence.substring(0, 120) + '...' : `${bullets.length} klíčových bodů`
    };
  };

  const { bullets, preview } = parseContentPreview(content);

  return (
    <Card className="overflow-hidden border border-gray-200/60 dark:border-gray-800/60 hover:shadow-lg transition-all duration-300">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                  {icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-50 text-lg">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {preview}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs px-2 py-1 hidden sm:flex">
                  {bullets.length} bodů
                </Badge>
                {isOpen ? (
                  <ChevronDown className="h-5 w-5 text-gray-400 transition-transform duration-200" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-400 transition-transform duration-200" />
                )}
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0 pb-6">
            <div 
              className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sm max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: formatMarkdownText(content) }}
            />
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

// Quick stats component
const QuickStatsGrid = ({ data }: { data: any }) => {
  const stats = [
    {
      label: 'Hloubka analýzy',
      value: data.analysis_depth === 'comprehensive' ? 'Komplexní' : data.analysis_depth === 'standard' ? 'Standardní' : data.analysis_depth === 'basic' ? 'Základní' : 'Komplexní',
      icon: <BarChart3 className="h-5 w-5" />,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-950/40'
    },
    {
      label: 'Společnost',
      value: data.company_name || data.industry || 'N/A',
      icon: <Building2 className="h-5 w-5" />,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-100 dark:bg-green-950/40'
    },
    {
      label: 'Typ profilu',
      value: 'Strategický Business',
      icon: <Award className="h-5 w-5" />,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-950/40'
    },
    {
      label: 'Datum analýzy',
      value: data.generated_at ? new Date(data.generated_at).toLocaleDateString('cs-CZ') : 'Dnes',
      icon: <Calendar className="h-5 w-5" />,
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-100 dark:bg-orange-950/40'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="text-center hover:shadow-md transition-shadow">
          <CardContent className="pt-6 pb-4">
            <div className={`w-12 h-12 mx-auto rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <div className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export const BrandProfileDisplay: React.FC<BrandProfileDisplayProps> = ({ 
  profileData, 
  onRegenerate 
}) => {
  const { analyzeImage } = useBrandMemory();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');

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

  // Parse analysis data - prioritize new analysis_result format
  const analysisData = { ...profileData, ...(profileData.analysis_result || profileData.analysis || {}) };
  const hasNewBrandProfile = analysisData.type === 'business_strategic_profile' || analysisData.brand_profile;
  
  // Check if we have the new comprehensive brand profile
  if (hasNewBrandProfile && analysisData.brand_profile) {
    const parsedSections = parseStrategicContent(analysisData.brand_profile);
    
    const strategicSections = [
      {
        id: 'foundation',
        title: 'Základ Značky',
        icon: <Building2 className="h-6 w-6 text-white" />,
        content: parsedSections.foundation,
        color: 'bg-gradient-to-br from-blue-600 to-blue-700',
        category: 'foundation'
      },
      {
        id: 'market',
        title: 'Analýza Cílového Trhu',
        icon: <Users className="h-6 w-6 text-white" />,
        content: parsedSections.market,
        color: 'bg-gradient-to-br from-green-600 to-green-700',
        category: 'market'
      },
      {
        id: 'competitive',
        title: 'Konkurenční Prostředí',
        icon: <Shield className="h-6 w-6 text-white" />,
        content: parsedSections.competitive,
        color: 'bg-gradient-to-br from-red-600 to-red-700',
        category: 'strategy'
      },
      {
        id: 'opportunities',
        title: 'Tržní Příležitosti',
        icon: <TrendingUp className="h-6 w-6 text-white" />,
        content: parsedSections.opportunities,
        color: 'bg-gradient-to-br from-purple-600 to-purple-700',
        category: 'growth'
      },
      {
        id: 'positioning',
        title: 'Strategické Pozicionování',
        icon: <Compass className="h-6 w-6 text-white" />,
        content: parsedSections.positioning,
        color: 'bg-gradient-to-br from-orange-600 to-orange-700',
        category: 'strategy'
      },
      {
        id: 'growth',
        title: 'Růstová Strategie',
        icon: <ArrowUpRight className="h-6 w-6 text-white" />,
        content: parsedSections.growth,
        color: 'bg-gradient-to-br from-teal-600 to-teal-700',
        category: 'growth'
      }
    ].filter(section => section.content && section.content.trim().length > 50);

    return (
      <div className="w-full max-w-7xl mx-auto space-y-8 p-6">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-50 dark:to-gray-400 bg-clip-text text-transparent mb-4">
              Strategický Brand Profil
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Data-driven analýza pro {analysisData.company_name || 'vaši značku'} • {analysisData.industry || 'Business Strategy'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 px-4 py-2">
              <CheckCircle className="h-4 w-4 mr-2" />
              Business Profil Aktivní
            </Badge>
            {onRegenerate && (
              <Button
                variant="outline"
                onClick={() => {
                  console.log('Regenerating brand profile...');
                  onRegenerate();
                }}
                className="hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Aktualizovat
              </Button>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <QuickStatsGrid data={analysisData} />

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit lg:grid-cols-4 mx-auto">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span className="hidden sm:inline">Přehled</span>
            </TabsTrigger>
            <TabsTrigger value="foundation" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Základ</span>
            </TabsTrigger>
            <TabsTrigger value="market" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Trh</span>
            </TabsTrigger>
            <TabsTrigger value="strategy" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Strategie</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-8">
            <div className="grid lg:grid-cols-2 gap-6">
              {strategicSections.slice(0, 4).map((section) => (
                <StrategicSectionCard
                  key={section.id}
                  title={section.title}
                  icon={section.icon}
                  content={section.content}
                  color={section.color}
                  defaultOpen={false}
                />
              ))}
            </div>
            
            {/* Strategic Recommendations */}
            {analysisData.strategic_recommendations && (
              <Card className="border border-green-200/60 dark:border-green-800/60 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center">
                      <Lightbulb className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
                        Implementační Doporučení
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Konkrétní kroky pro budování značky a dosažení cílů
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-6 border border-green-200/40 dark:border-green-800/40">
                    <div 
                      className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sm max-w-none dark:prose-invert"
                      dangerouslySetInnerHTML={{ __html: formatMarkdownText(analysisData.strategic_recommendations) }}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Foundation Tab */}
          <TabsContent value="foundation" className="space-y-6 mt-8">
            <div className="space-y-6">
              {strategicSections
                .filter(s => s.category === 'foundation')
                .map((section) => (
                  <StrategicSectionCard
                    key={section.id}
                    title={section.title}
                    icon={section.icon}
                    content={section.content}
                    color={section.color}
                    defaultOpen={true}
                  />
                ))}
            </div>
          </TabsContent>

          {/* Market Tab */}
          <TabsContent value="market" className="space-y-6 mt-8">
            <div className="space-y-6">
              {strategicSections
                .filter(s => s.category === 'market')
                .map((section) => (
                  <StrategicSectionCard
                    key={section.id}
                    title={section.title}
                    icon={section.icon}
                    content={section.content}
                    color={section.color}
                    defaultOpen={true}
                  />
                ))}
            </div>
          </TabsContent>

          {/* Strategy Tab */}
          <TabsContent value="strategy" className="space-y-6 mt-8">
            <div className="space-y-6">
              {strategicSections
                .filter(s => s.category === 'strategy' || s.category === 'growth')
                .map((section) => (
                  <StrategicSectionCard
                    key={section.id}
                    title={section.title}
                    icon={section.icon}
                    content={section.content}
                    color={section.color}
                    defaultOpen={true}
                  />
                ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer Progress */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-50">Kompletnost analýzy</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Strategický profil je kompletní a připravený k použití</p>
              </div>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Activity className="h-3 w-3 mr-1" />
                100% Hotovo
              </Badge>
            </div>
            <Progress value={100} className="h-2" />
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // Fallback to legacy format if new format is not available
  const analysisSections: AnalysisSection[] = [
    // Primary - nejdůležitější
    {
      title: "Brand Foundation",
      icon: <Heart className="h-4 w-4" />,
      content: analysisData.brand_essence || "Business profil značky",
      priority: "primary",
      category: "foundation",
      color: "bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400"
    },
    {
      title: "Tržní Analýza", 
      icon: <Brain className="h-4 w-4" />,
      content: analysisData.brand_psychology || "Strategická analýza trhu",
      priority: "primary",
      category: "market",
      color: "bg-green-100 dark:bg-green-950/40 text-green-600 dark:text-green-400"
    },
    {
      title: "Komunikační Strategie",
      icon: <Target className="h-4 w-4" />,
      content: analysisData.communication_patterns || analysisData.tone_summary || "Profesionální komunikace",
      priority: "primary",
      category: "strategy",
      color: "bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400"
    },
    {
      title: "Konkurenční Pozicionování",
      icon: <TrendingUp className="h-4 w-4" />,
      content: analysisData.competitive_positioning || "Strategické positioning",
      priority: "primary",
      category: "strategy",
      color: "bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400"
    }
  ];

  // Legacy display with modern styling
  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-6">
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-50 dark:to-gray-400 bg-clip-text text-transparent mb-4">
            Brand Profil
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Strategická analýza vaší značky
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {analysisSections.map((section, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${section.color}`}>
                  {section.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-50 text-lg">
                  {section.title}
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {section.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};