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
  Calendar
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
}

export const BrandProfileDisplay: React.FC<BrandProfileDisplayProps> = ({ 
  profileData, 
  onRegenerate 
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [showAll, setShowAll] = useState(false);

  if (!profileData) {
    return (
      <div className={`${commonThemeClasses.card} rounded-xl p-8 text-center`}>
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Brain className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className={`text-lg font-semibold ${commonThemeClasses.headingPrimary} mb-2`}>
          Žádný profil nalezen
        </h3>
        <p className={commonThemeClasses.textMuted}>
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

  const toggleShowAll = () => {
    if (showAll) {
      setExpandedSections(new Set());
    } else {
      setExpandedSections(new Set(analysisSections.map(s => s.title)));
    }
    setShowAll(!showAll);
  };

  // Parse analysis data - support both new and legacy format
  const analysisData = profileData.analysis || profileData;
  
  const analysisSections: AnalysisSection[] = [
    {
      title: "Esence Značky",
      icon: <Heart className="h-4 w-4" />,
      content: analysisData.brand_essence || analysisData.esence_znacky || "Analýza esence značky není k dispozici",
      color: "blue"
    },
    {
      title: "Psychologie Značky", 
      icon: <Brain className="h-4 w-4" />,
      content: analysisData.brand_psychology || analysisData.psychologie_znacky || "Analýza psychologie značky není k dispozici",
      color: "purple"
    },
    {
      title: "Osobnost",
      icon: <Sparkles className="h-4 w-4" />,
      content: analysisData.brand_personality || analysisData.osobnost || "Analýza osobnosti není k dispozici",
      color: "green"
    },
    {
      title: "Archetyp",
      icon: <Target className="h-4 w-4" />,
      content: analysisData.brand_archetype || analysisData.archetyp || "Analýza archetypu není k dispozici",
      color: "orange"
    },
    {
      title: "Tón komunikace",
      icon: <MessageSquare className="h-4 w-4" />,
      content: analysisData.tone_summary || analysisData.ton_komunikace || "Analýza tónu komunikace není k dispozici",
      color: "blue"
    },
    {
      title: "Styl výzev k akci",
      icon: <Lightbulb className="h-4 w-4" />,
      content: analysisData.cta_style || analysisData.styl_vyzev_k_akci || "Analýza stylu výzev k akci není k dispozici", 
      color: "yellow"
    },
    {
      title: "Komunikační DNA",
      icon: <Shield className="h-4 w-4" />,
      content: analysisData.communication_patterns || analysisData.komunikacni_dna || "Analýza komunikační DNA není k dispozici",
      color: "purple"
    },
    {
      title: "Strategické Pozicionování",
      icon: <Target className="h-4 w-4" />,
      content: analysisData.competitive_positioning || analysisData.strategicke_pozicnovani || "Analýza strategického pozicionování není k dispozici",
      color: "green"
    },
    {
      title: "Vizuální DNA",
      icon: <Palette className="h-4 w-4" />,
      content: analysisData.visual_identity_analysis || analysisData.vizualni_dna || "Analýza vizuální DNA není k dispozici",
      color: "orange"
    }
  ];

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`${commonThemeClasses.card} rounded-xl p-6 border`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-semibold ${commonThemeClasses.headingPrimary}`}>
                Profil Vaší Značky
              </h1>
              <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                Hloubková AI analýza odhalující psychologii, esenci a DNA vaší značky
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleShowAll}
              className="text-sm"
            >
              {showAll ? 'Sbalit vše' : 'Rozbalit vše'}
            </Button>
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

      {/* Analysis Sections */}
      <div className="space-y-3">
        {analysisSections.map((section) => {
          const isExpanded = expandedSections.has(section.title);
          const preview = section.content.slice(0, 120) + (section.content.length > 120 ? '...' : '');
          
          return (
            <Card key={section.title} className="border-0 shadow-sm">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full text-left p-4 hover:bg-accent/50 transition-colors rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 ${themeColors.variants.highlights[section.color]} ${themeColors.variants.highlightBorders[section.color]} border rounded-lg flex items-center justify-center`}>
                        <span className={themeColors.variants.highlightTexts[section.color]}>
                          {section.icon}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className={`font-medium ${commonThemeClasses.headingPrimary} mb-1`}>
                          {section.title}
                        </h3>
                        <p className={`text-sm ${commonThemeClasses.textMuted} line-clamp-1`}>
                          {isExpanded ? section.content.split('\n')[0] : preview}
                        </p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </button>
                
                {isExpanded && (
                  <div className="px-4 pb-4">
                    <Separator className="mb-4" />
                    <div className={`text-sm ${commonThemeClasses.headingPrimary} leading-relaxed whitespace-pre-wrap`}>
                      {section.content}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Emotional Triggers */}
      {emotionalTriggers.length > 0 && (
        <Card className="border-pink-200 dark:border-pink-800 bg-pink-50 dark:bg-pink-950/30">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-pink-100 dark:bg-pink-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">💥</span>
              </div>
              <div>
                <h4 className="font-medium text-pink-900 dark:text-pink-100 mb-2">
                  Emocionální spouštěče ({emotionalTriggers.length})
                </h4>
                <div className="space-y-1">
                  {emotionalTriggers.map((trigger: string, index: number) => (
                    <Badge 
                      key={index} 
                      variant="outline"
                      className="mr-2 mb-1 text-xs bg-pink-100 dark:bg-pink-900/50 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800"
                    >
                      💥 {trigger}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/30">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">⚠️</span>
              </div>
              <div>
                <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">
                  Doporučení k optimalizaci
                </h4>
                <div className="space-y-1">
                  {warnings.map((warning: string, index: number) => (
                    <Badge 
                      key={index} 
                      variant="outline"
                      className="mr-2 mb-1 text-xs bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800"
                    >
                      {warning}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Profil je aktivní</span>
        </div>
        {lastUpdated && (
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            <span>Poslední aktualizace: {lastUpdated}</span>
          </div>
        )}
      </div>
    </div>
  );
};