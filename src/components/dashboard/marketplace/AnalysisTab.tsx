import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, Upload, ImageIcon, AlertCircle, CheckCircle, TrendingUp, 
  Lightbulb, Sparkles
} from 'lucide-react';
import { getPlatformDisplayName, getPlatformIcon, getPlatformType } from '@/utils/marketplacePlatforms';

interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

interface AnalysisTabProps {
  analysisResults: any;
  uploadedImages: UploadedImage[];
  selectedImage: string | null;
  onSetSelectedImage: (imageUrl: string | null) => void;
  onSetActiveTab: (tab: string) => void;
}

const AnalysisTab: React.FC<AnalysisTabProps> = ({
  analysisResults,
  uploadedImages,
  selectedImage,
  onSetSelectedImage,
  onSetActiveTab
}) => {
  if (!analysisResults) {
    return (
      <div className="text-center py-16">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-muted/30 rounded-full blur-lg"></div>
          </div>
          <Target className="w-16 h-16 mx-auto relative z-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">
          Žádná analýza k zobrazení
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Nejdříve analyzujte URL nebo nahrajte obrázky produktu
        </p>
        <Button onClick={() => onSetActiveTab('input')} variant="outline" className="bg-background border-border hover:bg-accent">
          <Upload className="w-4 h-4 mr-2" />
          Zpět na vstup
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Product Overview */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center">
            <div className="flex items-center">
              {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                <AlertCircle className="w-5 h-5 mr-3 text-yellow-600" />
              ) : (
                <CheckCircle className="w-5 h-5 mr-3 text-green-600" />
              )}
              <span className="text-lg font-semibold text-foreground">
                Přehled produktu
              </span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Warning for unprocessed JSON */}
          {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
            analysisResults.productAnalysis.description.includes('{') || 
            analysisResults.productAnalysis.description.includes('productName')) && (
            <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex items-center">
                <AlertCircle className="w-4 h-4 mr-3 text-yellow-600" />
                <span className="text-sm text-yellow-800 dark:text-yellow-200">
                  Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu nebo kontaktujte podporu.
                </span>
              </div>
            </div>
          )}

          {/* Product Hero Section - Complete */}
          <div className="space-y-8">
            {/* Hero sekce produktu */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Hlavní informace */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {analysisResults.productAnalysis.title || 'Produkt bez názvu'}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <Badge variant="default" className="bg-primary text-primary-foreground px-3 py-1">
                      {analysisResults.productAnalysis.category || 'Neurčená kategorie'}
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1">
                      {(() => {
                        const condition = String(analysisResults.productAnalysis.condition || '');
                        if (!condition) return 'neurčený stav';
                        if (condition.includes('new') || condition.includes('nový')) return 'nový';
                        if (condition.includes('used') || condition.includes('použit')) return 'použitý';
                        if (condition.includes('refurbished') || condition.includes('repas')) return 'repasovaný';
                        if (condition === 'for_parts') return 'na náhradní díly';
                        return condition;
                      })()}
                    </Badge>
                    
                    {/* Price Display */}
                    {analysisResults.productAnalysis.marketValue && (
                      <Badge variant="secondary" className="px-3 py-1 text-green-600 bg-green-50 dark:bg-green-950/30">
                        {analysisResults.productAnalysis.marketValue.min.toLocaleString()} - {analysisResults.productAnalysis.marketValue.max.toLocaleString()} Kč
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {analysisResults.productAnalysis.description || 'Popis není k dispozici'}
                  </p>
                </div>
              </div>

              {/* Preview obrázků */}
              <div className="lg:col-span-1">
                <h4 className="font-medium mb-4 text-foreground">Obrázky produktu</h4>
                {(() => {
                  // Prioritize analysis images, fallback to uploaded images
                  let imagesToShow: string[] = [];
                  
                  // First, try to use images from analysis results
                  if (analysisResults.productAnalysis.images && Array.isArray(analysisResults.productAnalysis.images) && analysisResults.productAnalysis.images.length > 0) {
                    imagesToShow = analysisResults.productAnalysis.images
                      .filter((imageUrl: string) => imageUrl && typeof imageUrl === 'string' && imageUrl.trim())
                      .slice(0, 4); // Limit to 4 images
                  } 
                  // Fallback to uploaded images only if no analysis images
                  else if (uploadedImages.length > 0) {
                    imagesToShow = uploadedImages
                      .map(image => image.url)
                      .filter(Boolean) // Remove null/undefined
                      .slice(0, 4); // Limit to 4 images
                  }
                  
                  if (imagesToShow.length > 0) {
                    return (
                      <div className="grid grid-cols-2 gap-3">
                        {imagesToShow.map((imageUrl: string, index: number) => (
                          <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted/20 shadow-sm">
                            <img
                              src={imageUrl}
                              alt={`Produkt ${index + 1}`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                              onClick={() => onSetSelectedImage(imageUrl)}
                              onError={(e) => {
                                console.warn('Chyba při načítání obrázku:', imageUrl);
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    );
                  }
                  
                  // Show loading state for uploading images if no URLs yet
                  if (uploadedImages.some(img => img.uploading)) {
                    return (
                      <div className="grid grid-cols-2 gap-3">
                        {uploadedImages.slice(0, 4).map((image, index) => (
                          <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted/20 shadow-sm">
                            <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground p-2 text-center">
                              {image.uploading ? 'Nahrávání...' : image.filename}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  
                  // Žádné obrázky
                  return (
                    <div className="aspect-video bg-muted/10 rounded-lg flex flex-col items-center justify-center text-center p-6">
                      <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Žádné obrázky k zobrazení</p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Vlastnosti a specifikace */}
          <div className="space-y-6">
            {/* Features */}
            {analysisResults.productAnalysis.features.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Klíčové vlastnosti</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResults.productAnalysis.features.map((feature: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications */}
            {Object.keys(analysisResults.productAnalysis.specifications).length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Specifikace</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {Object.entries(analysisResults.productAnalysis.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{key}:</span>
                      <span>{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cenová analýza */}
          {analysisResults.recommendations && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                  Cenová analýza
                </CardTitle>
              </CardHeader>
              <CardContent>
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
                      {analysisResults.recommendations?.pricing?.strategy === 'market-competitive' ? 'Konkurenceschopná' : 
                       analysisResults.recommendations?.pricing?.strategy === 'premium' ? 'Prémiová' :
                       analysisResults.recommendations?.pricing?.strategy === 'budget' ? 'Rozpočtová' :
                       (analysisResults.recommendations?.pricing?.strategy || 'Neurčeno')}
                    </div>
                    <div className="text-sm text-muted-foreground">Cenová strategie</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Doporučení */}
          {analysisResults.recommendations && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2 text-orange-500" />
                  Doporučení
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-4 text-lg">🎯 Doporučené platformy</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(analysisResults.recommendations?.bestPlatforms || []).map((platform: string) => (
                      <div 
                        key={platform} 
                        className="group relative overflow-hidden bg-gradient-to-r from-orange-50 via-orange-100 to-orange-50 dark:from-orange-950/20 dark:via-orange-900/30 dark:to-orange-950/20 border border-orange-200 dark:border-orange-800/50 rounded-xl p-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-orange-500/10 dark:bg-orange-400/20 rounded-lg flex items-center justify-center">
                              {getPlatformIcon(platform)}
                            </div>
                            <div>
                              <div className="font-semibold text-orange-900 dark:text-orange-100 text-sm">
                                {getPlatformDisplayName(platform)}
                              </div>
                              <div className="text-xs text-orange-700 dark:text-orange-300 opacity-80">
                                {getPlatformType(platform)}
                              </div>
                            </div>
                          </div>
                          <div className="text-orange-500 opacity-60 group-hover:opacity-100 transition-opacity">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                        
                        {/* Gradient overlay for premium feel */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none rounded-xl"></div>
                      </div>
                    ))}
                  </div>
                  {analysisResults.recommendations?.platformReasoning && (
                    <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-blue-950/30 border border-blue-200 dark:border-blue-800/50 rounded-xl">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-500/10 dark:bg-blue-400/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Proč tyto platformy?</p>
                          <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                            {analysisResults.recommendations.platformReasoning}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Optimální načasování</h4>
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
                    <h4 className="font-medium mb-2">Doporučení pro zlepšení</h4>
                    <ul className="space-y-1 text-sm">
                      {(analysisResults.recommendations?.improvements || []).map((improvement: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <Lightbulb className="w-3 h-3 mr-2 mt-0.5 text-yellow-500 flex-shrink-0" />
                          <span>{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Odhad výsledků */}
          {analysisResults.estimatedResults && (
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 dark:from-blue-950/20 dark:to-orange-950/20 rounded-lg p-6">
              <h4 className="font-semibold text-lg mb-6 text-foreground flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Odhad výsledků
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {(analysisResults.estimatedResults.viewsPerWeek || 0).toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">📊 Zhlédnutí za týden</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {analysisResults.estimatedResults.soldInDays || 0}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">⏱️ Prodáno do (dnů)</div>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mt-6 text-center italic">
                * Odhady jsou založeny na historických datech a aktuálních trendech trhu
              </p>
            </div>
          )}
        </CardContent>
      </Card>



      {/* Generate Ads Button */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center">
            <Sparkles className="w-5 h-5 mr-3 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              Generování inzerátů
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <p className="text-muted-foreground">
              Nyní můžete pokračovat v konfiguraci a vygenerování inzerátů pro vybrané platformy.
            </p>
          </div>
          <div className="flex justify-center">
            <Button 
              onClick={() => onSetActiveTab('config')} 
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <Target className="w-4 h-4 mr-2" />
              Pokračovat
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalysisTab; 