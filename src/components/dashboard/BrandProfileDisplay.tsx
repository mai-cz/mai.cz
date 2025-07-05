import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { supabase } from '@/lib/supabase';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { useToast } from '@/hooks/use-toast';
import { 
  Sparkles, 
  RefreshCw,
  Brain,
  Target,
  TrendingUp,
  Eye,
  CheckCircle,
  Users,
  Lightbulb,
  BarChart3,
  Compass,
  Shield,
  Building2,
  ArrowUpRight,
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Zap,
  AlertTriangle,
  Plus,
  Minus
} from "lucide-react";

interface BrandProfileDisplayProps {
  profileData: any;
  onRegenerate?: () => void;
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

// Helper function to format markdown text
function formatMarkdownText(text: string): string {
  if (!text) return '';
  
  return text
    // Handle bold text correctly - avoid converting to bullet points
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // Handle italic text
    .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>')
    // Handle bullet points (must start line with * followed by space)
    .replace(/^\* (.+)$/gm, '<li>$1</li>')
    // Wrap consecutive list items in ul tags
    .replace(/(<li>.*<\/li>)/gs, (match) => {
      return '<ul>' + match + '</ul>';
    })
    // Handle line breaks
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br />')
    // Wrap in paragraphs if not already wrapped
    .replace(/^(?!<[pu])/gm, '<p>')
    .replace(/(?<!>)$/gm, '</p>')
    // Clean up empty paragraphs
    .replace(/<p><\/p>/g, '')
    .replace(/<p><br \/><\/p>/g, '<br />')
    .trim();
}

// Helper function to parse SWOT analysis from text
function parseSWOTFromText(text: string) {
  const swot = {
    strengths: [] as string[],
    weaknesses: [] as string[],
    opportunities: [] as string[],
    threats: [] as string[]
  };

  // Try different SWOT patterns
  const patterns = [
    /Strengths?:?\s*(.*?)(?=Weaknesses?:|$)/is,
    /Weaknesses?:?\s*(.*?)(?=Opportunities?:|$)/is,
    /Opportunities?:?\s*(.*?)(?=Threats?:|$)/is,
    /Threats?:?\s*(.*?)$/is
  ];

  const strengthsMatch = text.match(patterns[0]);
  const weaknessesMatch = text.match(patterns[1]);
  const opportunitiesMatch = text.match(patterns[2]);
  const threatsMatch = text.match(patterns[3]);

  if (strengthsMatch) {
    swot.strengths = strengthsMatch[1].split(/[•\-\*\n]/).filter(s => s.trim().length > 5).map(s => s.trim()).slice(0, 4);
  }
  if (weaknessesMatch) {
    swot.weaknesses = weaknessesMatch[1].split(/[•\-\*\n]/).filter(s => s.trim().length > 5).map(s => s.trim()).slice(0, 4);
  }
  if (opportunitiesMatch) {
    swot.opportunities = opportunitiesMatch[1].split(/[•\-\*\n]/).filter(s => s.trim().length > 5).map(s => s.trim()).slice(0, 4);
  }
  if (threatsMatch) {
    swot.threats = threatsMatch[1].split(/[•\-\*\n]/).filter(s => s.trim().length > 5).map(s => s.trim()).slice(0, 4);
  }

  return (swot.strengths.length > 0 || swot.weaknesses.length > 0 || swot.opportunities.length > 0 || swot.threats.length > 0) ? swot : null;
}

// Helper function to parse competitors from text
function parseCompetitorsFromText(text: string) {
  const competitors = {
    direct: [] as string[],
    indirect: [] as string[]
  };

  const directMatch = text.match(/Direct Competitors?:?\s*(.*?)(?=Indirect|$)/is);
  const indirectMatch = text.match(/Indirect Competitors?:?\s*(.*?)(?=\n\n|$)/is);

  if (directMatch) {
    competitors.direct = directMatch[1].split(/[•\-\*\n]/).filter(c => c.trim().length > 3).map(c => c.trim()).slice(0, 6);
  }
  if (indirectMatch) {
    competitors.indirect = indirectMatch[1].split(/[•\-\*\n]/).filter(c => c.trim().length > 3).map(c => c.trim()).slice(0, 6);
  }

  return (competitors.direct.length > 0 || competitors.indirect.length > 0) ? competitors : null;
}

// SWOT Analysis Spotify-like Component
const SWOTAnalysisSpotify = ({ content }: { content: string }) => {
  const swotData = parseSWOTFromText(content);
  
  if (!swotData) return null;

  const swotSections = [
    {
      title: 'Silné stránky',
      items: swotData.strengths,
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800'
    },
    {
      title: 'Slabé stránky',
      items: swotData.weaknesses,
      icon: <AlertTriangle className="h-5 w-5" />,
      color: 'bg-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Příležitosti',
      items: swotData.opportunities,
      icon: <Target className="h-5 w-5" />,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Hrozby',
      items: swotData.threats,
      icon: <Zap className="h-5 w-5" />,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {swotSections.map((section, index) => (
        <div
          key={index}
          className={`${section.bgColor} rounded-xl p-6 border ${section.borderColor} hover:shadow-lg transition-all duration-300 group`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 ${section.color} rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
              {section.icon}
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              {section.title}
            </h4>
          </div>
          <div className="space-y-2">
            {section.items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Competitors Analysis Spotify-like Component
const CompetitorsAnalysisSpotify = ({ content }: { content: string }) => {
  const competitorData = parseCompetitorsFromText(content);
  
  if (!competitorData) return null;

  return (
    <div className="space-y-6">
      {/* Direct Competitors */}
      {competitorData.direct.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <Target className="h-5 w-5 text-white" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              Přímí konkurenti
            </h4>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {competitorData.direct.map((competitor, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {competitor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Indirect Competitors */}
      {competitorData.indirect.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Eye className="h-5 w-5 text-white" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              Nepřímí konkurenti
            </h4>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {competitorData.indirect.map((competitor, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    {competitor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Quick Stat Tile Component
const QuickStatTile = ({ icon, title, value, color }: { 
  icon: React.ReactNode; 
  title: string; 
  value: string; 
  color: string; 
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300 group cursor-pointer hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" />
      </div>
      <div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
          {title}
        </p>
        <p className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          {value}
        </p>
      </div>
    </div>
  );
};

// Strategic Tile Component (for overview)
const StrategicTile = ({ title, icon, content, color }: {
  title: string;
  icon: React.ReactNode;
  content: string;
  color: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const preview = content.substring(0, 120);
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300 group">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          {title}
        </h3>
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {isExpanded ? (
          <div>
            <div dangerouslySetInnerHTML={{ __html: formatMarkdownText(content) }} />
            <Button 
              variant="ghost" 
              size="sm" 
              className="mt-3 p-0 h-auto text-blue-600 hover:text-blue-700"
              onClick={() => setIsExpanded(false)}
            >
              Zobrazit méně
            </Button>
          </div>
        ) : (
          <div>
            <p>{preview}...</p>
            <Button 
              variant="ghost" 
              size="sm" 
              className="mt-3 p-0 h-auto text-blue-600 hover:text-blue-700"
              onClick={() => setIsExpanded(true)}
            >
              Zobrazit více
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// Strategic Detail Tile Component (for individual tabs)
const StrategicDetailTile = ({ title, icon, content, color }: {
  title: string;
  icon: React.ReactNode;
  content: string;
  color: string;
}) => {
  // Check if content contains SWOT or competitor analysis
  const hasSWOT = parseSWOTFromText(content);
  const hasCompetitors = parseCompetitorsFromText(content);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white`}>
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Strategická analýza a doporučení
            </p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* SWOT Analysis with Spotify feel */}
        {hasSWOT && (
          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              SWOT Analýza
            </h4>
            <SWOTAnalysisSpotify content={content} />
          </div>
        )}

        {/* Competitors Analysis with Spotify feel */}
        {hasCompetitors && (
          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Konkurenční analýza
            </h4>
            <CompetitorsAnalysisSpotify content={content} />
          </div>
        )}

        {/* Regular content */}
        <div 
          className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed prose prose-sm max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: formatMarkdownText(content) }}
        />
      </div>
    </div>
  );
};

// Collapsible Recommendations Component
const CollapsibleRecommendations = ({ recommendations }: { recommendations: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <div className="p-6 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Implementační Doporučení
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Konkrétní kroky pro budování značky a dosažení cílů
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {isOpen ? 'Skrýt' : 'Zobrazit'}
                </Badge>
                {isOpen ? (
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform duration-200" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-slate-400 transition-transform duration-200" />
                )}
              </div>
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-6 pb-6">
            <div className="bg-emerald-50 dark:bg-emerald-950/20 rounded-xl p-6 border border-emerald-200/40 dark:border-emerald-800/40">
              <div 
                className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed prose prose-sm max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: formatMarkdownText(recommendations) }}
              />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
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
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center border border-slate-200 dark:border-slate-700">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Brain className="h-8 w-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Připravte se na odkrytí vaší značky
        </h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
          Nahrajte kontext vaší značky pro vytvoření komplexní AI analýzy
        </p>
      </div>
    );
  }

  // Parse analysis data - prioritize new analysis_result format
  const analysisData = { ...profileData, ...(profileData.analysis_result || profileData.analysis || {}) };
  const hasNewBrandProfile = analysisData.type === 'business_strategic_profile' || analysisData.brand_profile;
  
  // Only show new strategic brand profile - remove legacy fallback
  if (!hasNewBrandProfile || !analysisData.brand_profile) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center border border-slate-200 dark:border-slate-700">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Sparkles className="h-8 w-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Strategický profil se připravuje
        </h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
          Váš brand profil bude brzy k dispozici pro kompletní strategickou analýzu
        </p>
      </div>
    );
  }

  const parsedSections = parseStrategicContent(analysisData.brand_profile);
  
  const strategicSections = [
    {
      id: 'foundation',
      title: 'Základ Značky',
      icon: <Building2 className="h-5 w-5" />,
      content: parsedSections.foundation,
      color: 'bg-blue-500',
      category: 'foundation'
    },
    {
      id: 'market',
      title: 'Analýza Cílového Trhu',
      icon: <Users className="h-5 w-5" />,
      content: parsedSections.market,
      color: 'bg-emerald-500',
      category: 'market'
    },
    {
      id: 'competitive',
      title: 'Konkurenční Prostředí',
      icon: <Shield className="h-5 w-5" />,
      content: parsedSections.competitive,
      color: 'bg-red-500',
      category: 'strategy'
    },
    {
      id: 'opportunities',
      title: 'Tržní Příležitosti',
      icon: <TrendingUp className="h-5 w-5" />,
      content: parsedSections.opportunities,
      color: 'bg-purple-500',
      category: 'growth'
    },
    {
      id: 'positioning',
      title: 'Strategické Pozicionování',
      icon: <Compass className="h-5 w-5" />,
      content: parsedSections.positioning,
      color: 'bg-orange-500',
      category: 'strategy'
    },
    {
      id: 'growth',
      title: 'Růstová Strategie',
      icon: <ArrowUpRight className="h-5 w-5" />,
      content: parsedSections.growth,
      color: 'bg-teal-500',
      category: 'growth'
    }
  ].filter(section => section.content && section.content.trim().length > 50);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 rounded-2xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Strategický Brand Profil
                </h1>
                <p className="text-blue-100 text-lg">
                  {analysisData.company_name || 'Vaše značka'} • {analysisData.industry || 'Business Strategy'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <CheckCircle className="h-4 w-4 mr-2" />
                Aktivní
              </Badge>
              {onRegenerate && (
                <Button
                  variant="outline"
                  onClick={onRegenerate}
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Aktualizovat
                </Button>
              )}
            </div>
          </div>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-xl" />
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickStatTile
          icon={<Building2 className="h-6 w-6" />}
          title="Společnost"
          value={analysisData.company_name || "Není nastaveno"}
          color="bg-blue-500"
        />
        <QuickStatTile
          icon={<Users className="h-6 w-6" />}
          title="Odvětví"
          value={analysisData.industry || "Není nastaveno"}
          color="bg-emerald-500"
        />
        <QuickStatTile
          icon={<Target className="h-6 w-6" />}
          title="Profil"
          value="Strategický"
          color="bg-purple-500"
        />
        <QuickStatTile
          icon={<BarChart3 className="h-6 w-6" />}
          title="Analýza"
          value="Kompletní"
          color="bg-orange-500"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-2 border border-slate-200 dark:border-slate-700 mb-8">
          <TabsList className="grid w-full grid-cols-4 bg-transparent p-0 h-auto">
            <TabsTrigger 
              value="overview" 
              className="flex items-center gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-slate-100 dark:data-[state=active]:bg-slate-700 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100"
            >
              <Eye className="h-4 w-4" />
              <span className="hidden sm:inline">Přehled</span>
            </TabsTrigger>
            <TabsTrigger 
              value="foundation" 
              className="flex items-center gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-slate-100 dark:data-[state=active]:bg-slate-700 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100"
            >
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Základ</span>
            </TabsTrigger>
            <TabsTrigger 
              value="market" 
              className="flex items-center gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-slate-100 dark:data-[state=active]:bg-slate-700 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100"
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Trh</span>
            </TabsTrigger>
            <TabsTrigger 
              value="strategy" 
              className="flex items-center gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-slate-100 dark:data-[state=active]:bg-slate-700 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100"
            >
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Strategie</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strategicSections.map((section) => (
              <StrategicTile
                key={section.id}
                title={section.title}
                icon={section.icon}
                content={section.content}
                color={section.color}
              />
            ))}
          </div>
          
          {/* Strategic Recommendations - Collapsible */}
          {analysisData.strategic_recommendations && (
            <CollapsibleRecommendations recommendations={analysisData.strategic_recommendations} />
          )}
        </TabsContent>

        {/* Foundation Tab */}
        <TabsContent value="foundation" className="space-y-6">
          <div className="grid gap-6">
            {strategicSections
              .filter(s => s.category === 'foundation')
              .map((section) => (
                <StrategicDetailTile
                  key={section.id}
                  title={section.title}
                  icon={section.icon}
                  content={section.content}
                  color={section.color}
                />
              ))}
          </div>
        </TabsContent>

        {/* Market Tab */}
        <TabsContent value="market" className="space-y-6">
          <div className="grid gap-6">
            {strategicSections
              .filter(s => s.category === 'market')
              .map((section) => (
                <StrategicDetailTile
                  key={section.id}
                  title={section.title}
                  icon={section.icon}
                  content={section.content}
                  color={section.color}
                />
              ))}
          </div>
        </TabsContent>

        {/* Strategy Tab */}
        <TabsContent value="strategy" className="space-y-6">
          <div className="grid gap-6">
            {strategicSections
              .filter(s => s.category === 'strategy' || s.category === 'growth')
              .map((section) => (
                <StrategicDetailTile
                  key={section.id}
                  title={section.title}
                  icon={section.icon}
                  content={section.content}
                  color={section.color}
                />
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Progress Footer */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">Kompletnost analýzy</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Strategický profil je kompletní a připravený k použití</p>
          </div>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Activity className="h-4 w-4 mr-2" />
            100% Hotovo
          </Badge>
        </div>
        <Progress value={100} className="h-2" />
      </div>
    </div>
  );
};