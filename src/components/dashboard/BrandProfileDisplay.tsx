import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";
import { 
  Sparkles, 
  RefreshCw, 
  ChevronDown, 
  ChevronUp,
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
  Zap
} from "lucide-react";

interface BrandProfileDisplayProps {
  profileData: any;
  onRegenerate?: () => void;
}

interface AnalysisSection {
  title: string;
  icon: React.ReactNode;
  content: string;
  color: keyof typeof themeColors.variants.highlights;
  priority: 'primary' | 'secondary' | 'tertiary';
  category: 'core' | 'communication' | 'strategy';
}

export const BrandProfileDisplay: React.FC<BrandProfileDisplayProps> = ({ 
  profileData, 
  onRegenerate 
}) => {
  const [activeTab, setActiveTab] = useState<'core' | 'communication' | 'strategy'>('core');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['Esence Značky']));

  if (!profileData) {
    return (
      <div className={`${commonThemeClasses.card} rounded-lg p-8 text-center border`}>
        <div className="w-12 h-12 bg-muted/50 rounded-lg flex items-center justify-center mx-auto mb-4">
          <Brain className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className={`text-lg font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
          Žádný profil nalezen
        </h3>
        <p className={`text-sm ${commonThemeClasses.textMuted}`}>
          Nejdříve nahrajte kontext vaší značky pro vytvoření analýzy
        </p>
      </div>
    );
  }

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  // Parse analysis data - support both new and legacy format
  const analysisData = profileData.analysis || profileData;
  
  const analysisSections: AnalysisSection[] = [
    {
      title: "Esence Značky",
      icon: <Heart className="h-4 w-4" />,
      content: analysisData.brand_essence || analysisData.esence_znacky || "Analýza esence značky není k dispozici",
      color: "blue",
      priority: "primary",
      category: "core"
    },
    {
      title: "Psychologie Značky", 
      icon: <Brain className="h-4 w-4" />,
      content: analysisData.brand_psychology || analysisData.psychologie_znacky || "Analýza psychologie značky není k dispozici",
      color: "purple",
      priority: "primary",
      category: "core"
    },
    {
      title: "Osobnost",
      icon: <Sparkles className="h-4 w-4" />,
      content: analysisData.brand_personality || analysisData.osobnost || "Analýza osobnosti není k dispozici",
      color: "green",
      priority: "secondary",
      category: "core"
    },
    {
      title: "Archetyp",
      icon: <Target className="h-4 w-4" />,
      content: analysisData.brand_archetype || analysisData.archetyp || "Analýza archetypu není k dispozici",
      color: "orange",
      priority: "secondary",
      category: "core"
    },
    {
      title: "Tón komunikace",
      icon: <MessageSquare className="h-4 w-4" />,
      content: analysisData.tone_summary || analysisData.ton_komunikace || "Analýza tónu komunikace není k dispozici",
      color: "blue",
      priority: "primary",
      category: "communication"
    },
    {
      title: "Styl výzev k akci",
      icon: <Lightbulb className="h-4 w-4" />,
      content: analysisData.cta_style || analysisData.styl_vyzev_k_akci || "Analýza stylu výzev k akci není k dispozici", 
      color: "yellow",
      priority: "secondary",
      category: "communication"
    },
    {
      title: "Komunikační DNA",
      icon: <Shield className="h-4 w-4" />,
      content: analysisData.communication_patterns || analysisData.komunikacni_dna || "Analýza komunikační DNA není k dispozici",
      color: "purple",
      priority: "tertiary",
      category: "communication"
    },
    {
      title: "Strategické Pozicionování",
      icon: <TrendingUp className="h-4 w-4" />,
      content: analysisData.competitive_positioning || analysisData.strategicke_pozicnovani || "Analýza strategického pozicionování není k dispozici",
      color: "green",
      priority: "primary",
      category: "strategy"
    },
    {
      title: "Vizuální DNA",
      icon: <Palette className="h-4 w-4" />,
      content: analysisData.visual_identity_analysis || analysisData.vizualni_dna || "Analýza vizuální DNA není k dispozici",
      color: "orange",
      priority: "secondary",
      category: "strategy"
    }
  ];

  const filteredSections = analysisSections.filter(section => section.category === activeTab);
  const primarySections = filteredSections.filter(section => section.priority === 'primary');
  const secondarySections = filteredSections.filter(section => section.priority === 'secondary');
  const tertiarySections = filteredSections.filter(section => section.priority === 'tertiary');

  // Extract warnings and emotional triggers
  const warnings = profileData.warnings || [];
  const emotionalTriggers = profileData.emotional_triggers || [];
  
  // Format last updated
  const lastUpdated = profileData.updated_at 
    ? new Date(profileData.updated_at).toLocaleDateString('cs-CZ', {
        day: 'numeric',
        month: 'numeric', 
        year: 'numeric'
      })
    : null;

  const categories = [
    { 
      id: 'core' as const, 
      label: 'Jádro Značky', 
      icon: <Heart className="h-4 w-4" />,
      description: 'Základní charakteristiky'
    },
    { 
      id: 'communication' as const, 
      label: 'Komunikace', 
      icon: <MessageSquare className="h-4 w-4" />,
      description: 'Styl a tón'
    },
    { 
      id: 'strategy' as const, 
      label: 'Strategie', 
      icon: <TrendingUp className="h-4 w-4" />,
      description: 'Pozicionování'
    }
  ];

  const renderAnalysisCard = (section: AnalysisSection, isLarge: boolean = false) => {
    const isExpanded = expandedSections.has(section.title);
    const preview = section.content.slice(0, isLarge ? 180 : 90) + (section.content.length > (isLarge ? 180 : 90) ? '...' : '');
    
    return (
      <Card 
        key={section.title} 
        className={`group hover:shadow-md transition-all duration-200 border overflow-hidden ${
          isLarge ? 'lg:col-span-2' : ''
        } ${isExpanded ? 'ring-1 ring-blue-100 dark:ring-blue-900/50' : ''}`}
      >
        <CardContent className="p-0">
          <button
            onClick={() => toggleSection(section.title)}
            className="w-full text-left p-5 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${themeColors.variants.highlights[section.color]} border rounded-lg flex items-center justify-center`}>
                  <span className={themeColors.variants.highlightTexts[section.color]}>
                    {section.icon}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-medium ${commonThemeClasses.headingPrimary} ${isLarge ? 'text-base' : 'text-sm'}`}>
                      {section.title}
                    </h3>
                    {section.priority === 'primary' && (
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                  {!isExpanded && (
                    <p className={`text-xs ${commonThemeClasses.textMuted} leading-relaxed line-clamp-2`}>
                      {preview}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex-shrink-0 ml-3">
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </div>
          </button>
          
          {isExpanded && (
            <div className="px-5 pb-5">
              <div className="h-px bg-border mb-4"></div>
              <div className={`text-sm ${commonThemeClasses.headingPrimary} leading-relaxed whitespace-pre-wrap`}>
                {section.content}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`${commonThemeClasses.card} rounded-lg p-6 border`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-semibold ${commonThemeClasses.headingPrimary}`}>
                Profil Vaší Značky
              </h1>
              <p className={`text-sm ${commonThemeClasses.textMuted} mt-0.5`}>
                Hloubková AI analýza odhalující psychologii, esenci a DNA vaší značky
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {onRegenerate && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRegenerate}
                className="text-sm"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Regenerovat
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="border rounded-lg p-1 bg-muted/20">
        <div className="grid grid-cols-3 gap-1">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-all duration-150 ${
                activeTab === category.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <span className={activeTab === category.id ? 'text-blue-600' : ''}>
                {category.icon}
              </span>
              <div className="text-left">
                <div className="font-medium leading-none">{category.label}</div>
                <div className="text-xs opacity-60 mt-0.5">{category.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Analysis Content */}
      <div className="space-y-8">
        {/* Primary sections */}
        {primarySections.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
              <h2 className={`text-base font-medium ${commonThemeClasses.headingPrimary}`}>
                Klíčové analýzy
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {primarySections.map((section) => renderAnalysisCard(section, true))}
            </div>
          </div>
        )}

        {/* Secondary sections */}
        {secondarySections.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
              <h2 className={`text-base font-medium ${commonThemeClasses.headingPrimary}`}>
                Doplňující analýzy
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {secondarySections.map((section) => renderAnalysisCard(section, false))}
            </div>
          </div>
        )}

        {/* Tertiary sections */}
        {tertiarySections.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
              <h2 className={`text-base font-medium ${commonThemeClasses.headingPrimary}`}>
                Pokročilé analýzy
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {tertiarySections.map((section) => renderAnalysisCard(section, false))}
            </div>
          </div>
        )}
      </div>

      {/* Insights */}
      {(emotionalTriggers.length > 0 || warnings.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Emotional Triggers */}
          {emotionalTriggers.length > 0 && (
            <Card className="border">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 bg-pink-50 dark:bg-pink-950/50 rounded-lg flex items-center justify-center">
                    <Zap className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-pink-900 dark:text-pink-100 text-sm">
                      Emocionální spouštěče
                    </h4>
                    <p className="text-xs text-pink-700 dark:text-pink-300">
                      {emotionalTriggers.length} identifikovaných triggerů
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {emotionalTriggers.slice(0, 5).map((trigger: string, index: number) => (
                    <div 
                      key={index} 
                      className="text-xs bg-pink-50 dark:bg-pink-950/30 text-pink-800 dark:text-pink-200 px-2.5 py-1.5 rounded border border-pink-200 dark:border-pink-800"
                    >
                      {trigger}
                    </div>
                  ))}
                  {emotionalTriggers.length > 5 && (
                    <div className="text-xs text-muted-foreground pt-1">
                      +{emotionalTriggers.length - 5} dalších triggerů
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Warnings */}
          {warnings.length > 0 && (
            <Card className="border">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 bg-orange-50 dark:bg-orange-950/50 rounded-lg flex items-center justify-center">
                    <Eye className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-orange-900 dark:text-orange-100 text-sm">
                      Doporučení k optimalizaci
                    </h4>
                    <p className="text-xs text-orange-700 dark:text-orange-300">
                      {warnings.length} doporučení pro zlepšení
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {warnings.slice(0, 4).map((warning: string, index: number) => (
                    <div 
                      key={index} 
                      className="text-xs bg-orange-50 dark:bg-orange-950/30 text-orange-800 dark:text-orange-200 px-2.5 py-1.5 rounded border border-orange-200 dark:border-orange-800"
                    >
                      {warning}
                    </div>
                  ))}
                  {warnings.length > 4 && (
                    <div className="text-xs text-muted-foreground pt-1">
                      +{warnings.length - 4} dalších doporučení
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-5 border-t">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
          <span>Profil je aktivní</span>
        </div>
        {lastUpdated && (
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            <span>Aktualizováno {lastUpdated}</span>
          </div>
        )}
      </div>
    </div>
  );
};