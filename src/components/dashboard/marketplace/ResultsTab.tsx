import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  CheckCircle, AlertCircle, ImageIcon, Link2, Sparkles, ChevronDown,
  TrendingUp, Target, Lightbulb, MessageSquare, Copy, Download, Grid, Eye
} from 'lucide-react';
import { MarketplaceAnalysis, MarketplaceAgentConfig } from '@/types/marketplace-prodejce';
import { 
  getPlatformDisplayName, 
  getPlatformIcon, 
  getPlatformType 
} from '@/utils/marketplacePlatforms';
import { MarketplaceResultsDisplayManager } from '@/modules/marketplace';
import { OUTPUT_FORMATS } from '@/modules/marketplace/agent-config';
import { markdownToHtml } from '@/utils/markdown';
import PlatformPreview from './PlatformPreview';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

interface ResultsTabProps {
  analysisResults: MarketplaceAnalysis | null;
  uploadedImages: UploadedImage[];
  selectedImage: string | null;
  isProductOverviewOpen: boolean;
  isPricingAnalysisOpen: boolean;
  isRecommendationsOpen: boolean;
  isEstimatedResultsOpen: boolean;
  agentConfig: MarketplaceAgentConfig;
  isGeneratingContent?: boolean;
  onSetActiveTab: (tab: string) => void;
  onSetSelectedImage: (image: string | null) => void;
  onSetIsProductOverviewOpen: (open: boolean) => void;
  onSetIsPricingAnalysisOpen: (open: boolean) => void;
  onSetIsRecommendationsOpen: (open: boolean) => void;
  onSetIsEstimatedResultsOpen: (open: boolean) => void;
  onCopyToClipboard: (text: string) => void;
  onGenerateContent: () => void;
  onShare?: (platform: string, content: string) => void;
}

// Platform Preview Grid Component
const PlatformPreviewGrid: React.FC<{ ads: any[] }> = ({ ads }) => {
  // Get unique platforms from generated ads
  const uniquePlatforms = Array.from(new Set(ads.map(ad => ad.platform)));
  
  const getPlatformInfo = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'bazos':
        return { name: 'Bazoš.cz', icon: '@', color: 'bg-orange-600', hoverColor: 'hover:bg-orange-100', description: 'Detail inzerátu' };
      case 'sbazar':
        return { name: 'Sbazar.cz', icon: 'S', color: 'bg-red-600', hoverColor: 'hover:bg-red-100', description: 'Karavan inzerát' };
      case 'facebook':
        return { name: 'Facebook', icon: 'f', color: 'bg-blue-600', hoverColor: 'hover:bg-blue-100', description: 'Post na stránce' };
      case 'instagram':
        return { name: 'Instagram', icon: 'I', color: 'bg-pink-600', hoverColor: 'hover:bg-pink-100', description: 'Příspěvek s fotkou' };
      case 'pinterest':
        return { name: 'Pinterest', icon: 'P', color: 'bg-red-600', hoverColor: 'hover:bg-red-100', description: 'Pin s obrázkem' };
      case 'linkedin':
        return { name: 'LinkedIn', icon: 'in', color: 'bg-blue-700', hoverColor: 'hover:bg-blue-100', description: 'Profesionální post' };
      case 'twitter':
        return { name: 'X (Twitter)', icon: 'X', color: 'bg-black', hoverColor: 'hover:bg-gray-100', description: 'Tweet s médii' };
      case 'google':
        return { name: 'Google Ads', icon: 'G', color: 'bg-green-600', hoverColor: 'hover:bg-green-100', description: 'Textová reklama' };
      default:
        return { name: platform, icon: platform.charAt(0).toUpperCase(), color: 'bg-gray-600', hoverColor: 'hover:bg-gray-100', description: 'Náhled' };
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {uniquePlatforms.map((platform) => {
        const platformInfo = getPlatformInfo(platform);
        const platformAd = ads.find(ad => ad.platform === platform);
        
        return (
          <Dialog key={platform}>
            <DialogTrigger asChild>
              <Card className={`cursor-pointer hover:shadow-md transition-all group ${platformInfo.hoverColor}`}>
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 ${platformInfo.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <div className="text-white font-bold text-sm">
                      {platformInfo.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{platformInfo.name}</h3>
                  <p className="text-xs text-muted-foreground">{platformInfo.description}</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className={platform === 'bazos' ? "max-w-[70vw] w-full max-h-[70vh] overflow-y-auto p-0" : "max-w-4xl max-h-[90vh] overflow-y-auto"}>
              <DialogHeader className={platform === 'bazos' ? "px-6 py-4 border-b" : ""}>
                <DialogTitle className="flex items-center gap-2">
                  <div className={`w-6 h-6 ${platformInfo.color} rounded text-white flex items-center justify-center font-bold text-xs`}>
                    {platformInfo.icon}
                  </div>
                  Náhled na {platformInfo.name}
                </DialogTitle>
              </DialogHeader>
              <div className={platform === 'bazos' ? "p-6" : "mt-4"}>
                <div className="flex justify-center">
                  <PlatformPreview 
                    ad={{...platformAd, platform: platform === 'bazos' ? 'bazos-detail' : platformAd.platform}}
                    onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                    onShare={(platform, content) => {}}
                  />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        );
      })}
    </div>
  );
};

const ResultsTab: React.FC<ResultsTabProps> = ({
  analysisResults,
  uploadedImages,
  selectedImage,
  isProductOverviewOpen,
  isPricingAnalysisOpen,
  isRecommendationsOpen,
  isEstimatedResultsOpen,
  agentConfig,
  isGeneratingContent = false,
  onSetActiveTab,
  onSetSelectedImage,
  onSetIsProductOverviewOpen,
  onSetIsPricingAnalysisOpen,
  onSetIsRecommendationsOpen,
  onSetIsEstimatedResultsOpen,
  onCopyToClipboard,
  onGenerateContent,
  onShare
}) => {
  if (!analysisResults) {
    return (
      <div className="text-center py-16">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
          </div>
          <CheckCircle className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">
          Žádná analýza
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Začněte analýzou URL nebo nahrajte obrázky produktu
        </p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => onSetActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
            <Link2 className="w-4 h-4 mr-2" />
            Analyzovat URL
          </Button>
          <Button onClick={() => onSetActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
            <ImageIcon className="w-4 h-4 mr-2" />
            Nahrát obrázky
          </Button>
        </div>
      </div>
    );
  }

  const selectedOutputFormats = agentConfig.outputFormats || [];
  const formatNames = selectedOutputFormats
    .map(formatId => OUTPUT_FORMATS.find(f => f.id === formatId)?.name)
    .filter(Boolean)
    .join(', ');

  return (
    <div className="space-y-4">
      {/* Platform Previews Section - Moved to top */}
      {(analysisResults.generatedAds || []).length > 0 && (
        <Card className="bg-gradient-to-r from-primary/5 to-blue-500/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Náhled na platformách</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Podívejte se, jak budou vaše inzeráty vypadat přímo na jednotlivých platformách
            </p>
            
            <PlatformPreviewGrid ads={analysisResults.generatedAds || []} />
          </CardContent>
        </Card>
      )}

      {/* Clean Product Summary */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                <AlertCircle className="w-4 h-4 text-yellow-500" />
              ) : (
                <CheckCircle className="w-4 h-4 text-green-500" />
              )}
              <h3 className="font-semibold text-foreground">
                {analysisResults.productAnalysis.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {analysisResults.productAnalysis.category}
              </Badge>
              {analysisResults.productAnalysis.marketValue && (
                <Badge variant="outline" className="text-xs text-green-600">
                  {analysisResults.productAnalysis.marketValue.recommended?.toLocaleString('cs-CZ') || 
                   Math.round((analysisResults.productAnalysis.marketValue.min + analysisResults.productAnalysis.marketValue.max) / 2).toLocaleString('cs-CZ')} Kč
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <Collapsible open={isProductOverviewOpen} onOpenChange={onSetIsProductOverviewOpen}>
          <CollapsibleTrigger asChild>
            <button className="w-full px-4 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors border-t border-border flex items-center justify-between">
              <span>Detaily produktu</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isProductOverviewOpen ? 'rotate-180' : ''}`} />
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent className="border-t border-border">
            <div className="p-4 space-y-4">
              {/* Warning for unprocessed JSON */}
              {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
                analysisResults.productAnalysis.description.includes('{') || 
                analysisResults.productAnalysis.description.includes('productName')) && (
                <div className="p-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-md">
                  <div className="flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2 text-yellow-600" />
                    <span className="text-sm text-yellow-800 dark:text-yellow-200">
                      Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu.
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2 text-sm">Popis</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {analysisResults.productAnalysis.description}
                  </p>
                </div>
                <div className="space-y-2">
                  {analysisResults.productAnalysis.brand && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Značka:</span>
                      <span className="font-medium">{analysisResults.productAnalysis.brand}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stav:</span>
                    <span className="font-medium">
                      {(() => {
                        const condition = String(analysisResults.productAnalysis.condition || '');
                        if (!condition) return 'neurčený';
                        if (condition.includes('new') || condition.includes('nový')) return 'nový';
                        if (condition.includes('used') || condition.includes('použit')) return 'použitý';
                        if (condition.includes('refurbished')) return 'repasovaný';
                        return condition;
                      })()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Obrázků:</span>
                    <span className="font-medium">{analysisResults.productAnalysis.images.length}</span>
                  </div>
                </div>
              </div>

              {/* Compact image preview */}
              {(analysisResults.productAnalysis.images.length > 0 || uploadedImages.length > 0) && (
                <div>
                  <h5 className="font-medium mb-2 text-sm">Náhled obrázků</h5>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {(analysisResults.productAnalysis.images.length > 0 ? 
                      analysisResults.productAnalysis.images : 
                      uploadedImages.map(img => img.url).filter(Boolean)
                    ).slice(0, 5).map((imageUrl, index) => (
                      <div key={index} className="w-16 h-16 rounded-md overflow-hidden bg-muted/20 flex-shrink-0">
                        <img
                          src={imageUrl}
                          alt={`${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                          onClick={() => onSetSelectedImage(imageUrl)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Features and specifications in compact form */}
              {analysisResults.productAnalysis.features.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2 text-sm">Vlastnosti</h4>
                  <div className="flex flex-wrap gap-1">
                    {analysisResults.productAnalysis.features.slice(0, 6).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs py-0.5">
                        {feature}
                      </Badge>
                    ))}
                    {analysisResults.productAnalysis.features.length > 6 && (
                      <Badge variant="secondary" className="text-xs py-0.5">
                        +{analysisResults.productAnalysis.features.length - 6} dalších
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Generated Ads Section - Dynamic content */}
      {(analysisResults.generatedAds || []).length > 0 ? (
        <Card className="border-2 border-green-200 dark:border-green-800 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-green-500" />
                Vygenerované inzeráty ({(analysisResults.generatedAds || []).length})
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const allAds = (analysisResults.generatedAds || [])
                    .map(ad => MarketplaceResultsDisplayManager.generateCopyReadyAd(ad))
                    .join('\n\n---\n\n');
                  onCopyToClipboard(allAds);
                }}
              >
                <Copy className="w-4 h-4 mr-2" />
                Kopírovat vše
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {(analysisResults.generatedAds || []).map((ad, index) => (
                <div key={index} className="space-y-4">
                  {/* Header with copy button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">
                        {ad.platform === 'sbazar' ? 'Bazos.cz' : 
                         ad.platform === 'facebook' ? 'Facebook' :
                         ad.platform === 'instagram' ? 'Instagram' : 
                         ad.platform === 'pinterest' ? 'Pinterest' :
                         ad.platform === 'tiktok' ? 'TikTok' :
                         ad.platform === 'linkedin' ? 'LinkedIn' :
                         ad.platform === 'google' ? 'Google Ads' : ad.platform}
                      </Badge>
                      {ad.seoOptimized && <Badge variant="secondary">SEO ✓</Badge>}
                      <span className="text-sm text-muted-foreground">Náhled</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onCopyToClipboard(MarketplaceResultsDisplayManager.generateCopyReadyAd(ad))}
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      Kopírovat text
                    </Button>
                  </div>
                  
                  {/* Platform-specific preview */}
                  <div className="flex justify-center">
                    <PlatformPreview 
                      ad={ad} 
                      onImageClick={onSetSelectedImage}
                      onShare={onShare}
                    />
                  </div>
                  
                  {/* Additional details collapsed by default */}
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
                      Zobrazit detaily inzerátu
                    </summary>
                    <div className="mt-3 p-3 bg-muted/30 rounded-lg space-y-2">
                      <div>
                        <span className="text-xs font-medium text-muted-foreground">Celý text:</span>
                        <div 
                          className="text-sm mt-1 prose prose-sm max-w-none" 
                          dangerouslySetInnerHTML={{ __html: markdownToHtml(ad.description) }}
                        />
                      </div>
                      
                      {ad.hashtags && ad.hashtags.length > 0 && (
                        <div>
                          <span className="text-xs font-medium text-muted-foreground">Hashtags:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {ad.hashtags.map((tag, tagIndex) => (
                              <span key={tagIndex} className="text-xs bg-background px-2 py-1 rounded border">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div>
                        <span className="text-xs font-medium text-muted-foreground">Call to Action:</span>
                        <p className="text-sm mt-1 font-medium text-blue-600">{ad.callToAction}</p>
                      </div>
                    </div>
                  </details>
                </div>
              ))}

            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center text-lg">
              <Sparkles className="w-5 h-5 mr-2 text-primary" />
              Vygenerované inzeráty
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-950/30 dark:to-purple-950/30 rounded-full flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-semibold text-xl mb-3 text-foreground">Inzeráty budou zde</h3>
              <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
                Zde se zobrazí vygenerované inzeráty optimalizované pro různé platformy. 
                Pokračujte do konfigurace pro dokončení procesu.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analytics - Collapsible sections */}
      <div className="space-y-2">
        {/* Pricing Analysis */}
        <div className="border border-border rounded-lg overflow-hidden">
          <Collapsible open={isPricingAnalysisOpen} onOpenChange={onSetIsPricingAnalysisOpen}>
            <CollapsibleTrigger asChild>
              <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
                  <span>Cenová analýza</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${isPricingAnalysisOpen ? 'rotate-180' : ''}`} />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="border-t border-border">
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {(analysisResults.recommendations?.pricing?.recommendedPrice || 0).toLocaleString('cs-CZ')} Kč
                    </div>
                    <div className="text-sm text-muted-foreground">Doporučená cena</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                    <div className="text-lg font-medium text-blue-600">
                      {(analysisResults.recommendations?.pricing?.competitorRange?.min || 0).toLocaleString('cs-CZ')} - {(analysisResults.recommendations?.pricing?.competitorRange?.max || 0).toLocaleString('cs-CZ')} Kč
                    </div>
                    <div className="text-sm text-muted-foreground">Konkurenční rozsah</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                    <div className="text-lg font-medium text-purple-600">
                      {analysisResults.recommendations?.pricing?.strategy === 'market-competitive' ? 'Konkurenceschopná' : (analysisResults.recommendations?.pricing?.strategy || 'Neurčeno')}
                    </div>
                    <div className="text-sm text-muted-foreground">Cenová strategie</div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Recommendations */}
        <div className="border border-border rounded-lg overflow-hidden">
          <Collapsible open={isRecommendationsOpen} onOpenChange={onSetIsRecommendationsOpen}>
            <CollapsibleTrigger asChild>
              <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                <div className="flex items-center">
                  <Target className="w-4 h-4 mr-2 text-orange-500" />
                  <span>Doporučení</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${isRecommendationsOpen ? 'rotate-180' : ''}`} />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="border-t border-border">
              <div className="p-4 space-y-4">
                <div>
                  <h4 className="font-semibold mb-3 text-sm">🎯 Doporučené platformy</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(analysisResults.recommendations?.bestPlatforms || []).map((platform) => (
                      <div 
                        key={platform} 
                        className="group bg-gradient-to-r from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/20 border border-orange-200/50 dark:border-orange-800/30 rounded-lg p-2.5 hover:shadow-md hover:scale-[1.01] transition-all duration-150"
                      >
                        <div className="flex items-center space-x-2">
                          <div className="w-7 h-7 bg-orange-500/10 dark:bg-orange-400/20 rounded-md flex items-center justify-center flex-shrink-0">
                            <div className="scale-75">
                              {getPlatformIcon(platform)}
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-orange-900 dark:text-orange-100 text-xs truncate">
                              {getPlatformDisplayName(platform)}
                            </div>
                            <div className="text-xs text-orange-700 dark:text-orange-300 opacity-75">
                              {getPlatformType(platform)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {analysisResults.recommendations?.platformReasoning && (
                    <div className="mt-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/30 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <div className="w-5 h-5 bg-blue-500/10 dark:bg-blue-400/20 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100 text-xs mb-0.5">Proč tyto platformy?</p>
                          <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed">
                            {analysisResults.recommendations.platformReasoning}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2 text-sm">Optimální načasování</h4>
                    <div className="space-y-1 text-sm">
                      <div>
                        <span className="text-muted-foreground">Dny: </span>
                        <span>{(analysisResults.recommendations?.timing?.bestDays || []).join(', ')}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Hodiny: </span>
                        <span>{(analysisResults.recommendations?.timing?.bestHours || []).join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2 text-sm">Doporučení pro zlepšení</h4>
                    <ul className="space-y-1 text-sm">
                      {(analysisResults.recommendations?.improvements || []).map((improvement, index) => (
                        <li key={index} className="flex items-start">
                          <Lightbulb className="w-3 h-3 mr-2 mt-0.5 text-yellow-500 flex-shrink-0" />
                          <span>{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Estimated Results */}
        <div className="border border-border rounded-lg overflow-hidden">
          <Collapsible open={isEstimatedResultsOpen} onOpenChange={onSetIsEstimatedResultsOpen}>
            <CollapsibleTrigger asChild>
              <button className="w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between">
                <div className="flex items-center">
                  <Target className="w-4 h-4 mr-2 text-blue-600" />
                  <span>Odhady výsledků</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${isEstimatedResultsOpen ? 'rotate-180' : ''}`} />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="border-t border-border">
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {(analysisResults.estimatedResults?.viewsPerWeek || 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">📊 Zhlédnutí za týden</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {analysisResults.estimatedResults?.soldInDays || 0}
                    </div>
                    <div className="text-sm text-muted-foreground">⏱️ Prodáno do (dnů)</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  * Odhady jsou založeny na historických datech a aktuálních trendech trhu
                </p>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>



      {/* Action Buttons */}
      <div className="flex gap-2 justify-center">
        <Button
          variant="outline"
          onClick={() => {
            const results = MarketplaceResultsDisplayManager.formatAnalysisResults(analysisResults);
            const allContent = results.map(r => `${r.title}\n${r.content}`).join('\n\n---\n\n');
            onCopyToClipboard(allContent);
          }}
        >
          <Copy className="w-4 h-4 mr-2" />
          Kopírovat vše
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            const exportData = MarketplaceResultsDisplayManager.exportResults(analysisResults, 'json');
            const blob = new Blob([exportData], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `marketplace-analysis-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
          }}
        >
          <Download className="w-4 h-4 mr-2" />
          Exportovat JSON
        </Button>
      </div>
    </div>
  );
};

export default ResultsTab; 