import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useMarketplaceHistory } from '@/hooks/useMarketplaceHistory';
import { 
  Globe, Upload, ImageIcon, Link2, Eye, MessageSquare, 
  Play, Download, Copy, Calendar, Loader2, CheckCircle, AlertCircle,
  Clock, TrendingUp, Target, Lightbulb, History, Trash2, Sparkles
} from 'lucide-react';
import { 
  ProductAnalysis, ImageAnalysis, MarketplaceAnalysis, 
  MarketplaceAgentConfig, PlatformSettings
} from '@/types/marketplace-prodejce';
import { MarketplaceOrchestrator, GenerationProgress } from '@/modules/marketplace';
import { MarketplaceAgentService } from '@/services/marketplaceAgent';

interface MarketplaceProdejceAgentProps {
  agentSlug: string;
  onBack: () => void;
}

interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

const MarketplaceProdejceAgent: React.FC<MarketplaceProdejceAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState<GenerationProgress | null>(null);
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [analysisResults, setAnalysisResults] = useState<MarketplaceAnalysis | null>(null);
  const [orchestrator] = useState(() => new MarketplaceOrchestrator());
  const [agentConfig, setAgentConfig] = useState<MarketplaceAgentConfig>({
    name: "Marketplace Agent",
    userId: "user-123",
    language: 'cs',
    tone: 'professional',
    platforms: ['bazos', 'facebook', 'instagram'] as (keyof PlatformSettings)[],
    autoSeoOptimization: true,
    priceAnalysisEnabled: true,
    marketResearchEnabled: false
  });

  const { toast } = useToast();
  const { 
    history: analysisHistory, 
    saveToHistory, 
    deleteFromHistory, 
    clearHistory,
    isLoading: historyLoading 
  } = useMarketplaceHistory();

  // Set up progress callback for orchestrator
  useEffect(() => {
    orchestrator.setProgressCallback((progress: GenerationProgress) => {
      setGenerationProgress(progress);
    });
  }, [orchestrator]);

  // Helper function to prepare images for analysis
  const prepareImagesForAnalysis = (): File[] => {
    return uploadedImages
      .filter(img => img.file)
      .map(img => img.file!)
      .filter(Boolean);
  };

  const handleImageAnalysis = async () => {
    const images = prepareImagesForAnalysis();
    
    if (images.length === 0) {
      toast({
        title: "Chyba",
        description: "Nahrajte prosím alespoň jeden obrázek",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Upload images first
      const uploadResults = await MarketplaceAgentService.uploadImages(images);
      const failedUploads = uploadResults.filter(result => !result.success);
      
      if (failedUploads.length > 0) {
        throw new Error(`Nahrání ${failedUploads.length} obrázků selhalo`);
      }
      
      // Extract uploaded URLs
      const imageUrls = uploadResults
        .filter(result => result.success && result.data)
        .map(result => result.data!.url);
      
      // Analyze images with AI
      const analysisResult = await MarketplaceAgentService.analyzeImages(imageUrls, agentConfig.language);
      
      console.log('Raw analysis result from edge function:', analysisResult);
      
      if (!analysisResult.success || !analysisResult.data) {
        throw new Error(analysisResult.error || 'Analýza selhala');
      }
      
      // Handle case where data might be a JSON string
      let analysisData = analysisResult.data;
      if (typeof analysisData === 'string') {
        try {
          analysisData = JSON.parse(analysisData);
        } catch (error) {
          console.error('Failed to parse analysis data as JSON:', error);
        }
      }
      
      console.log('Processed analysis data:', analysisData);
      
      // Convert to proper format with better data extraction
      const analysisDataAny = analysisData as any;
      const productAnalysis = {
        title: analysisData.productName || 
                analysisDataAny.title || 
                analysisDataAny.name ||
                'Neidentifikovaný produkt',
        description: analysisData.description || 
                     analysisDataAny.desc ||
                     'Popis produktu není k dispozici',
        category: analysisData.category || 
                  analysisDataAny.kategorie ||
                  'Ostatní',
        condition: analysisData.condition || 
                   analysisDataAny.stav ||
                   'used',
        images: imageUrls,
        features: analysisData.features || 
                  analysisDataAny.vlastnosti ||
                  [],
        specifications: analysisData.specifications || 
                       analysisDataAny.specifikace ||
                       {},
        brand: analysisData.brand || 
               analysisDataAny.značka ||
               analysisDataAny.vyrobce,
        marketValue: analysisData.estimatedValue ? {
          min: analysisData.estimatedValue.min,
          max: analysisData.estimatedValue.max,
          recommended: Math.round((analysisData.estimatedValue.min + analysisData.estimatedValue.max) / 2)
        } : analysisDataAny.price ? {
          min: Math.floor(analysisDataAny.price * 0.8),
          max: Math.floor(analysisDataAny.price * 1.2),
          recommended: analysisDataAny.price
        } : {
          min: 500,
          max: 2000,
          recommended: 1000
        }
      };
      
      const marketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: agentConfig.platforms,
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.marketValue?.recommended || 0,
            competitorRange: {
              min: productAnalysis.marketValue?.min || 0,
              max: productAnalysis.marketValue?.max || 0
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: [
            'Přidejte kvalitní fotografie ze všech stran',
            'Popište stav produktu detailně',
            'Zvážte přidání záruky nebo možnosti vrácení'
          ]
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 100) + 50,
          inquiriesPerWeek: Math.floor(Math.random() * 20) + 10,
          soldInDays: Math.floor(Math.random() * 14) + 7
        }
      };
      
      setAnalysisResults(marketplaceAnalysis);
      
      // Save to database history
      await saveToHistory(
        marketplaceAnalysis,
        agentConfig,
        agentConfig.platforms,
        'image',
        imageUrls
      );
      
      setActiveTab('analysis');
      
      toast({
        title: "Úspěch",
        description: "Analýza obrázků dokončena úspěšně!"
      });
      
    } catch (error) {
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Chyba při analýze obrázků",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
      setGenerationProgress(null);
    }
  };

  const handleUrlAnalysis = async () => {
    if (!productUrl.trim()) {
      toast({
        title: "Chyba",
        description: "Zadejte prosím URL produktu",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Analyze URL with real edge function
      const analysisResult = await MarketplaceAgentService.analyzeURL(productUrl);
      
      if (!analysisResult.success) {
        throw new Error(analysisResult.error || 'Analýza URL selhala');
      }
      
      // For URL analysis, we might get basic product info
      // This would need to be enhanced based on what the edge function returns
      const productAnalysis = {
        title: "Produkt z URL",
        description: `Produkt načtený z ${productUrl}`,
        category: "Ostatní",
        condition: 'used' as const,
        images: [],
        features: [],
        specifications: {},
        marketValue: {
          min: 500,
          max: 2000,
          recommended: 1000
        }
      };
      
      const marketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: agentConfig.platforms,
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.marketValue.recommended,
            competitorRange: {
              min: productAnalysis.marketValue.min,
              max: productAnalysis.marketValue.max
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: [
            'Přidejte kvalitní fotografie produktu',
            'Rozšiřte popis o technické specifikace',
            'Ověřte aktuální cenu na trhu'
          ]
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 80) + 30,
          inquiriesPerWeek: Math.floor(Math.random() * 15) + 5,
          soldInDays: Math.floor(Math.random() * 21) + 7
        }
      };
      
      setAnalysisResults(marketplaceAnalysis);
      
      // Save to database history
      await saveToHistory(
        marketplaceAnalysis,
        agentConfig,
        agentConfig.platforms,
        'url',
        [],
        { url: productUrl }
      );
      
      setActiveTab('analysis');
      
      toast({
        title: "Úspěch",
        description: "Analýza URL dokončena úspěšně!"
      });
      
    } catch (error) {
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Chyba při analýze URL",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
      setGenerationProgress(null);
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    if (files.length === 0) return;
    
    const newImages: UploadedImage[] = files.map(file => ({
      file,
      filename: file.name,
      url: URL.createObjectURL(file),
      uploading: false,
      uploaded: true
    }));
    
    setUploadedImages(prev => [...prev, ...newImages]);
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
      toast({
        title: "Chyba",
        description: "Lze nahrát pouze obrázky",
        variant: "destructive"
      });
      return;
    }

    const newImages: UploadedImage[] = imageFiles.map(file => ({
      file,
      filename: file.name,
      url: URL.createObjectURL(file),
      uploading: false,
      uploaded: true
    }));
    
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Úspěch",
      description: "Zkopírováno do schránky!"
    });
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  // Helper function to safely parse and extract product data
  const parseProductData = (data: any): any => {
    if (typeof data === 'string') {
      try {
        return JSON.parse(data);
      } catch {
        return null;
      }
    }
    return data;
  };

  // Helper function to extract product name from various data formats
  const extractProductName = (item: any): string => {
    // Try direct productName first
    if (item.productName && typeof item.productName === 'string' && !item.productName.startsWith('{')) {
      return item.productName;
    }
    
    // Try from analysis
    if (item.analysis?.productAnalysis?.title) {
      return item.analysis.productAnalysis.title;
    }
    
    // Try parsing productName as JSON
    const parsedProductName = parseProductData(item.productName);
    if (parsedProductName?.productName) {
      return parsedProductName.productName;
    }
    
    // Try from product_analysis directly
    if ((item as any).product_analysis?.title) {
      return (item as any).product_analysis.title;
    }
    
    return 'Neznámý produkt';
  };

  // Helper function to extract and format product description
  const extractProductDescription = (item: any): string => {
    // Try from analysis first
    if (item.analysis?.productAnalysis?.description) {
      return item.analysis.productAnalysis.description;
    }
    
    // Try parsing productName as JSON for description
    const parsedProductName = parseProductData(item.productName);
    if (parsedProductName?.description) {
      return parsedProductName.description;
    }
    
    // Try from product_analysis directly
    if ((item as any).product_analysis?.description) {
      return (item as any).product_analysis.description;
    }
    
    return 'Popis není k dispozici';
  };

  const loadHistoryItem = async (item: any) => {
    // Transform the history item to ensure proper analysis structure
    let analysisToLoad = item.analysis;
    
    // If analysis is incomplete, reconstruct it
    if (!analysisToLoad || !analysisToLoad.productAnalysis?.title) {
      const productName = extractProductName(item);
      const productDescription = extractProductDescription(item);
      
      analysisToLoad = {
        productAnalysis: {
          title: productName,
          description: productDescription,
                     category: item.analysis?.productAnalysis?.category || (item as any).product_analysis?.category || 'Ostatní',
           condition: item.analysis?.productAnalysis?.condition || (item as any).product_analysis?.condition || 'used',
          images: item.analysis?.productAnalysis?.images || item.uploadedImages || [],
          features: item.analysis?.productAnalysis?.features || [],
          specifications: item.analysis?.productAnalysis?.specifications || {},
          marketValue: item.analysis?.productAnalysis?.marketValue || {
            min: 500,
            max: 2000, 
            recommended: 1000
          }
        },
        generatedAds: item.analysis?.generatedAds || [],
        recommendations: item.analysis?.recommendations || {
          bestPlatforms: item.generatedPlatforms || [],
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: 1000,
            competitorRange: { min: 500, max: 2000 }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: [
            'Přidejte kvalitní fotografie ze všech stran',
            'Popište stav produktu detailně'
          ]
        },
        estimatedResults: item.analysis?.estimatedResults || {
          viewsPerWeek: 50,
          inquiriesPerWeek: 15,
          soldInDays: 10
        }
      };
    }
    
    setAnalysisResults(analysisToLoad);
    setAgentConfig(prev => ({ ...prev, platforms: item.generatedPlatforms || [] }));
    
    // Navigate to results if ads exist, otherwise to analysis
    if (analysisToLoad.generatedAds?.length > 0) {
      setActiveTab('results');
    } else {
      setActiveTab('analysis');
    }
    
    toast({
      title: "Historie načtena",
      description: `Obnovena analýza produktu: ${extractProductName(item)}`
    });
  };

  const renderProgressIndicator = () => {
    if (!generationProgress || !isGenerating) return null;

    return (
      <Card className="mb-6 border-l-4 border-l-primary shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3">
            <div className="relative">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <div className="absolute inset-0 h-6 w-6 border-2 border-primary/30 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-lg font-semibold text-foreground">Generuji inzeráty</span>
              <p className="text-sm text-muted-foreground mt-1">AI vytváří personalizované inzeráty pro vaše platformy</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Progress */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">Celkový pokrok</span>
              <span className="text-sm font-bold text-primary">{generationProgress.overallProgress}%</span>
            </div>
            <div className="relative">
              <Progress value={generationProgress.overallProgress} className="h-3" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-full animate-pulse" />
            </div>
          </div>
          
          {/* Detailed Steps */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Průběh generování:</h4>
            {generationProgress.steps.map((step, index) => (
              <div key={step.id} className="relative">
                <div className="flex items-start gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors">
                  <div className="relative mt-0.5">
                    {step.status === 'completed' && (
                      <div className="relative">
                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                        <div className="absolute inset-0 h-5 w-5 bg-green-500/20 rounded-full animate-ping opacity-25" />
                      </div>
                    )}
                    {step.status === 'running' && (
                      <div className="relative">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        <div className="absolute inset-0 h-5 w-5 bg-primary/20 rounded-full animate-pulse opacity-50" />
                      </div>
                    )}
                    {step.status === 'error' && <AlertCircle className="h-5 w-5 text-destructive" />}
                    {step.status === 'pending' && <Clock className="h-5 w-5 text-muted-foreground" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{step.title}</span>
                      {step.status === 'running' && (
                        <div className="flex space-x-1">
                          <div className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="h-1 w-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                    {step.error && (
                      <p className="text-xs text-destructive mt-1 font-medium">⚠️ {step.error}</p>
                    )}
                  </div>
                  
                  {step.status === 'completed' && (
                    <div className="text-xs text-green-600 dark:text-green-400 font-medium">✓ Hotovo</div>
                  )}
                </div>
                
                {/* Connection line to next step */}
                {index < generationProgress.steps.length - 1 && (
                  <div className="ml-6 h-3 w-0.5 bg-border relative">
                    {step.status === 'completed' && (
                      <div className="absolute inset-0 w-0.5 bg-green-500/60 animate-pulse" />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Fun fact */}
          <div className="mt-6 p-3 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-xs text-primary/80">
                <strong>Tip:</strong> AI analyzuje váš produkt a vytváří jedinečné inzeráty optimalizované pro každou platformu.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            ← Zpět
          </Button>
          <div>
                    <h1 className="text-2xl font-bold text-foreground">Marketplace Prodejce</h1>
        <p className="text-muted-foreground">Vytvořte perfektní inzeráty pro všechny platformy</p>
          </div>
        </div>
      </div>

      {renderProgressIndicator()}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="input" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="analysis" className="flex items-center gap-2" disabled={!analysisResults}>
            <Target className="h-4 w-4" />
            Analýza
          </TabsTrigger>
          <TabsTrigger value="config" className="flex items-center gap-2" disabled={!analysisResults}>
            <TrendingUp className="h-4 w-4" />
            Nastavení
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2" disabled={!analysisResults?.generatedAds?.length}>
            <Sparkles className="h-4 w-4" />
            Výsledky
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            Historie
          </TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* URL Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link2 className="h-5 w-5" />
                  Analýza URL
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="url">URL produktu</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://bazos.cz/..."
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleUrlAnalysis} 
                  disabled={isGenerating}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzuji...
                    </>
                  ) : (
                    <>
                      <Globe className="mr-2 h-4 w-4" />
                      Analyzovat URL
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Image Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Nahrání obrázků
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Drag & Drop Zone */}
                <div
                  className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-border/80 transition-colors"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => document.getElementById('images')?.click()}
                >
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">Přetáhněte obrázky sem nebo klikněte pro výběr</p>
                  <p className="text-sm text-muted-foreground/70">Podporované formáty: JPG, PNG, GIF</p>
                </div>
                
                <Input
                  id="images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                {/* Image Thumbnails */}
                {uploadedImages.length > 0 && (
                  <div className="space-y-3">
                    <Label>Nahrané obrázky ({uploadedImages.length})</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {uploadedImages.map((img, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                            {img.url && (
                              <img
                                src={img.url}
                                alt={img.filename}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="absolute top-2 right-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeImage(index)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 truncate">{img.filename}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <Button 
                  onClick={handleImageAnalysis} 
                  disabled={isGenerating || uploadedImages.length === 0}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzuji...
                    </>
                  ) : (
                    <>
                      <ImageIcon className="mr-2 h-4 w-4" />
                      Analyzovat obrázky ({uploadedImages.length})
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          {analysisResults ? (
            <div className="grid gap-6">
              {/* Product Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    Analýza produktu
                  </CardTitle>
                  <CardDescription>
                    AI úspěšně identifikovala a analyzovala váš produkt
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Main Product Info */}
                    <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-4 rounded-lg border border-primary/20">
                      <h3 className="font-bold text-xl mb-2 text-foreground">
                        {analysisResults.productAnalysis.title || 'Produkt bez názvu'}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {analysisResults.productAnalysis.description || 'Popis není k dispozici'}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="default" className="px-3 py-1">
                          {analysisResults.productAnalysis.category || 'Neurčená kategorie'}
                        </Badge>
                        <Badge variant="outline" className="px-3 py-1 capitalize">
                          {analysisResults.productAnalysis.condition === 'new' ? 'Nový' :
                           analysisResults.productAnalysis.condition === 'used' ? 'Použitý' :
                           analysisResults.productAnalysis.condition === 'refurbished' ? 'Repasovaný' :
                           'Neurčený stav'}
                        </Badge>
                        
                        {/* Price Display */}
                        {(analysisResults.productAnalysis.price || analysisResults.productAnalysis.marketValue) && (
                          <div className="flex items-center gap-2">
                            {analysisResults.productAnalysis.price && (
                              <span className="font-bold text-xl text-green-600 dark:text-green-400">
                                {analysisResults.productAnalysis.price} Kč
                              </span>
                            )}
                            {analysisResults.productAnalysis.marketValue && (
                              <span className="text-sm text-muted-foreground">
                                (odhad: {analysisResults.productAnalysis.marketValue.min} - {analysisResults.productAnalysis.marketValue.max} Kč)
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Brand and additional info */}
                      {(analysisResults.productAnalysis.brand || 
                        (analysisResults.productAnalysis as any).color || 
                        (analysisResults.productAnalysis as any).material) && (
                        <div className="mt-4 flex flex-wrap gap-4 text-sm">
                          {analysisResults.productAnalysis.brand && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Značka:</span>
                              <span>{analysisResults.productAnalysis.brand}</span>
                            </div>
                          )}
                          {(analysisResults.productAnalysis as any).color && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Barva:</span>
                              <span>{(analysisResults.productAnalysis as any).color}</span>
                            </div>
                          )}
                          {(analysisResults.productAnalysis as any).material && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Materiál:</span>
                              <span>{(analysisResults.productAnalysis as any).material}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {/* Product Images */}
                    {analysisResults.productAnalysis.images.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-3">Obrázky produktu:</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {analysisResults.productAnalysis.images.map((imageUrl, index) => (
                            <div key={index} className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                              <img
                                src={imageUrl}
                                alt={`Produkt ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {analysisResults.productAnalysis.features.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Vlastnosti:</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResults.productAnalysis.features.map((feature, index) => (
                            <Badge key={index} variant="secondary">{feature}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(analysisResults.productAnalysis.specifications).length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Specifikace:</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {Object.entries(analysisResults.productAnalysis.specifications).map(([key, value], index) => (
                            <div key={index} className="flex justify-between p-2 bg-muted/50 rounded">
                              <span className="font-medium text-sm text-foreground">{key}:</span>
                              <span className="text-sm text-muted-foreground">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Continue Button */}
              <Card>
                <CardContent className="pt-6">
                  <Button
                    onClick={() => setActiveTab('config')}
                    className="w-full"
                    size="lg"
                  >
                    Pokračovat k nastavení generování
                    <TrendingUp className="ml-2 h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">Nejprve spusťte analýzu na kartě "Vstup".</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="config" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Nastavení generování inzerátů</CardTitle>
              <CardDescription>
                Nakonfigurujte, jak chcete generovat inzeráty pro váš produkt
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Jazyk inzerátů</Label>
                  <select 
                    value={agentConfig.language} 
                    onChange={(e) => setAgentConfig(prev => ({ ...prev, language: e.target.value as any }))}
                    className="w-full p-3 border border-border bg-background dark:bg-card text-foreground rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="cs">Čeština</option>
                    <option value="sk">Slovenčina</option>
                    <option value="en">Angličtina</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label>Styl komunikace</Label>
                  <select 
                    value={agentConfig.tone} 
                    onChange={(e) => setAgentConfig(prev => ({ ...prev, tone: e.target.value as any }))}
                    className="w-full p-3 border border-border bg-background dark:bg-card text-foreground rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="professional">Profesionální</option>
                    <option value="casual">Neformální</option>
                    <option value="enthusiastic">Nadšený</option>
                    <option value="persuasive">Přesvědčivý</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-3">
                <Label>Platformy pro generování</Label>
                <p className="text-sm text-muted-foreground">Vyberte platformy, pro které chcete vygenerovat inzeráty</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {(['bazos', 'facebook', 'instagram', 'tiktok', 'linkedin', 'sbazar'] as (keyof PlatformSettings)[]).map(platform => (
                    <label key={platform} className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes(platform)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, platform] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== platform) }));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className="capitalize font-medium">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Pokročilé možnosti</Label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={agentConfig.autoSeoOptimization}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, autoSeoOptimization: e.target.checked }))}
                      className="w-4 h-4"
                    />
                    <div>
                      <span className="font-medium text-foreground">SEO optimalizace</span>
                      <p className="text-sm text-muted-foreground">Automaticky optimalizovat pro vyhledávače</p>
                    </div>
                  </label>
                  
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={agentConfig.priceAnalysisEnabled}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, priceAnalysisEnabled: e.target.checked }))}
                      className="w-4 h-4"
                    />
                    <div>
                      <span className="font-medium text-foreground">Cenová analýza</span>
                      <p className="text-sm text-muted-foreground">Zahrnout doporučení pro ceny</p>
                    </div>
                  </label>
                </div>
              </div>

              <Button
                onClick={async () => {
                  if (agentConfig.platforms.length === 0) {
                    toast({
                      title: "Chyba",
                      description: "Vyberte alespoň jednu platformu",
                      variant: "destructive"
                    });
                    return;
                  }
                  
                  if (!analysisResults) {
                    toast({
                      title: "Chyba", 
                      description: "Nejprve proveďte analýzu produktu",
                      variant: "destructive"
                    });
                    return;
                  }

                  setIsGenerating(true);
                  
                  try {
                    // Generate ads using real edge function
                    console.log('Generating ads for platforms:', agentConfig.platforms);
                    const adGenerationResult = await MarketplaceAgentService.generateAds(
                      analysisResults.productAnalysis,
                      agentConfig
                    );
                    
                    console.log('Ad generation result:', adGenerationResult);
                    
                    if (!adGenerationResult.success) {
                      // For now, use mock ads if real generation fails
                      console.warn('Real ad generation failed, using mock ads');
                      const mockAds = agentConfig.platforms.map(platform => ({
                        platform,
                        title: `${analysisResults.productAnalysis.title} - ${platform}`,
                        description: `Prodám ${analysisResults.productAnalysis.title.toLowerCase()}. ${analysisResults.productAnalysis.description}`,
                        price: analysisResults.productAnalysis.marketValue?.recommended || analysisResults.productAnalysis.price || 0,
                        category: analysisResults.productAnalysis.category,
                        images: analysisResults.productAnalysis.images,
                        seoOptimized: agentConfig.autoSeoOptimization,
                        callToAction: 'Kontaktujte mě pro více informací',
                        hashtags: ['prodej', 'bazos', analysisResults.productAnalysis.category?.toLowerCase()],
                        engagement: {
                          hooks: ['Kvalitní produkt za skvělou cenu!'],
                          urgency: 'Omezená nabídka',
                          benefits: ['Vynikající stav', 'Rychlé jednání', 'Možnost osobního převzetí']
                        }
                      }));
                      
                      adGenerationResult.data = mockAds;
                      adGenerationResult.success = true;
                    }
                    
                    // Update analysis results with generated content
                    const updatedAnalysis = {
                      ...analysisResults,
                      generatedAds: adGenerationResult.data,
                      recommendations: {
                        bestPlatforms: agentConfig.platforms,
                        pricing: {
                          strategy: 'market-competitive',
                          recommendedPrice: analysisResults.productAnalysis.marketValue?.recommended || analysisResults.productAnalysis.price || 0,
                          competitorRange: {
                            min: analysisResults.productAnalysis.marketValue?.min || 0,
                            max: analysisResults.productAnalysis.marketValue?.max || 0
                          }
                        },
                        timing: {
                          bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
                          bestHours: ['16:00-18:00', '19:00-21:00']
                        },
                        improvements: [
                          'Přidejte kvalitní fotografie ze všech stran',
                          'Popište stav produktu detailně',
                          'Zvážte přidání záruky nebo možnosti vrácení'
                        ]
                      }
                    };
                    
                    const result = { success: true, analysis: updatedAnalysis };
                    
                    setAnalysisResults(result.analysis);
                    setActiveTab('results');
                    
                    toast({
                      title: "Úspěch",
                      description: `Vygenerované inzeráty pro ${agentConfig.platforms.length} platforem!`
                    });
                    
                  } catch (error) {
                    toast({
                      title: "Chyba",
                      description: error instanceof Error ? error.message : "Chyba při generování inzerátů",
                      variant: "destructive"
                    });
                  } finally {
                    setIsGenerating(false);
                    setGenerationProgress(null);
                  }
                }}
                disabled={isGenerating || !analysisResults}
                className="w-full"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generuji inzeráty...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Vygenerovat inzeráty ({agentConfig.platforms.length} platforem)
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {analysisResults ? (
            <div className="grid gap-6">
              {/* Product Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Analýza produktu</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{analysisResults.productAnalysis.title}</h3>
                      <p className="text-muted-foreground mt-2">{analysisResults.productAnalysis.description}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <Badge variant="default">{analysisResults.productAnalysis.category}</Badge>
                        <Badge variant="outline">{analysisResults.productAnalysis.condition}</Badge>
                        <span className="font-semibold text-lg text-green-600 dark:text-green-400">{analysisResults.productAnalysis.price} Kč</span>
                      </div>
                    </div>
                    
                    {/* Product Images */}
                    {analysisResults.productAnalysis.images.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-3">Obrázky produktu:</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {analysisResults.productAnalysis.images.map((imageUrl, index) => (
                            <div key={index} className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                              <img
                                src={imageUrl}
                                alt={`${analysisResults.productAnalysis.title} ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {analysisResults.productAnalysis.features.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Vlastnosti:</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResults.productAnalysis.features.map((feature, index) => (
                            <Badge key={index} variant="secondary">{feature}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(analysisResults.productAnalysis.specifications).length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Specifikace:</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {Object.entries(analysisResults.productAnalysis.specifications).map(([key, value], index) => (
                            <div key={index} className="flex justify-between p-2 bg-muted/50 rounded">
                              <span className="font-medium text-sm text-foreground">{key}:</span>
                              <span className="text-sm text-muted-foreground">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Generated Ads */}
              <Card>
                <CardHeader>
                  <CardTitle>Vygenerované inzeráty</CardTitle>
                  <CardDescription>
                    {analysisResults.generatedAds?.length > 0 
                      ? `${analysisResults.generatedAds.length} inzerátů vygenerováno`
                      : 'Zatím žádné inzeráty nevygenerované'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {analysisResults.generatedAds?.length > 0 ? (
                    <div className="space-y-4">
                      {analysisResults.generatedAds.map((ad: any, index: number) => (
                        <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="capitalize">
                                {ad.platform}
                              </Badge>
                              {ad.seoOptimized && (
                                <Badge variant="secondary" className="text-xs">
                                  SEO optimalizováno
                                </Badge>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(ad.description || ad.content || '')}
                              className="shrink-0"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          {ad.title && (
                            <h4 className="font-semibold mb-2">{ad.title}</h4>
                          )}
                          
                          <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                            {ad.description || ad.content || 'Popis inzerátu'}
                          </p>
                          
                          {ad.price && (
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-semibold text-green-600 dark:text-green-400">{ad.price} Kč</span>
                              <span className="text-sm text-muted-foreground">• {ad.category}</span>
                            </div>
                          )}
                          
                          {ad.hashtags && ad.hashtags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {ad.hashtags.slice(0, 5).map((tag: string, tagIndex: number) => (
                                <span key={tagIndex} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          {ad.callToAction && (
                            <div className="mt-3 p-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30 rounded text-sm">
                              <strong>Výzva k akci:</strong> {ad.callToAction}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="mb-2">Žádné inzeráty zatím nevygenerované</p>
                      <p className="text-sm">Přejděte na kartu "Nastavení" a vygenerujte inzeráty</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    Doporučení
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisResults.recommendations && (
                      <div className="grid md:grid-cols-2 gap-4">
                                                 {analysisResults.recommendations.pricing && (
                           <div>
                             <h4 className="font-medium mb-2">Cenová strategie:</h4>
                             <p className="text-sm text-muted-foreground">
                               Doporučená cena: {analysisResults.recommendations.pricing.recommendedPrice} Kč
                             </p>
                           </div>
                         )}
                        
                        {analysisResults.recommendations.timing && (
                          <div>
                            <h4 className="font-medium mb-2">Načasování:</h4>
                            <p className="text-sm text-muted-foreground">
                              Nejlepší dny: {analysisResults.recommendations.timing.bestDays?.join(', ')}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">Zatím žádné výsledky. Spusťte analýzu na kartě "Vstup".</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Historie analýz
                </span>
                {analysisHistory.length > 0 && (
                  <Button variant="outline" size="sm" onClick={clearHistory}>
                    Vymazat vše
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {historyLoading ? (
                <div className="text-center py-4">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                  <p className="text-sm text-muted-foreground mt-2">Načítám historii...</p>
                </div>
              ) : analysisHistory.length > 0 ? (
                <div className="space-y-4">
                  {analysisHistory.map((item) => (
                    <div key={item.id} className="border rounded p-4">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h4 className="font-medium">{extractProductName(item)}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{extractProductDescription(item)}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <Badge variant="outline">
                              {item.analysis?.productAnalysis?.category || 
                               (item as any).product_analysis?.category || 
                               'Ostatní'}
                            </Badge>
                            {(item.analysis?.productAnalysis?.price || 
                              item.analysis?.productAnalysis?.marketValue?.recommended) && (
                              <Badge variant="secondary">
                                {item.analysis?.productAnalysis?.price || 
                                 item.analysis?.productAnalysis?.marketValue?.recommended} Kč
                              </Badge>
                            )}
                            <span className="text-sm text-muted-foreground">
                              {item.timestamp ? item.timestamp.toLocaleDateString('cs-CZ') : 'Neznámé datum'}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {item.generatedPlatforms?.length || 0} platforem
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => loadHistoryItem(item)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Zobrazit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteFromHistory(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {/* Product Images in History */}
                      {(item.uploadedImages?.length > 0 || item.analysis?.productAnalysis?.images?.length > 0) && (
                        <div>
                          <h5 className="font-medium text-sm mb-2">Obrázky produktu:</h5>
                          <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                            {/* Show uploaded images first */}
                            {item.uploadedImages?.map((imageUrl, imgIndex) => (
                              <div key={`uploaded-${imgIndex}`} className="aspect-square border border-border rounded overflow-hidden bg-muted/30">
                                <img
                                  src={imageUrl}
                                  alt={`${extractProductName(item)} ${imgIndex + 1}`}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    // Fallback for broken images
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                            ))}
                            {/* Show analysis images if no uploaded images */}
                            {(!item.uploadedImages || item.uploadedImages.length === 0) && 
                             item.analysis?.productAnalysis?.images?.map((imageUrl, imgIndex) => (
                              <div key={`analysis-${imgIndex}`} className="aspect-square border border-border rounded overflow-hidden bg-muted/30">
                                <img
                                  src={imageUrl}
                                  alt={`${extractProductName(item)} ${imgIndex + 1}`}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Zatím žádná historie analýz.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MarketplaceProdejceAgent; 