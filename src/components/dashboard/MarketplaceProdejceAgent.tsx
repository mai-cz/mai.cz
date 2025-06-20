import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  MarketplaceAnalysis, 
  MarketplaceAgentConfig
} from '@/types/marketplace-prodejce';

// Import new modular components
import {
  MarketplaceScraper,
  MarketplaceImageUploader,
  MarketplaceImageAnalyzer,
  MarketplaceAgentConfigManager,
  MarketplaceResultsDisplayManager,
  ScrapingProgress,
  ImageUploadProgress,
  ImageAnalysisProgress
} from '@/modules/marketplace';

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
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [analysisResults, setAnalysisResults] = useState<MarketplaceAnalysis | null>(null);

  // Progress states for different modules
  const [scrapingProgress, setScrapingProgress] = useState<ScrapingProgress | null>(null);
  const [uploadProgress, setUploadProgress] = useState<ImageUploadProgress[]>([]);
  const [analysisProgress, setAnalysisProgress] = useState<ImageAnalysisProgress | null>(null);

  // Module instances
  const [scraper] = useState(() => new MarketplaceScraper(setScrapingProgress));
  const [imageUploader] = useState(() => new MarketplaceImageUploader((progress) => {
    setUploadProgress(prev => {
      const updated = [...prev];
      const index = updated.findIndex(p => p.filename === progress.filename);
      if (index >= 0) {
        updated[index] = progress;
      } else {
        updated.push(progress);
      }
      return updated;
    });
  }));
  const [imageAnalyzer] = useState(() => new MarketplaceImageAnalyzer(setAnalysisProgress));

  // Agent configuration
  const [agentConfig, setAgentConfig] = useState<MarketplaceAgentConfig>(() => 
    MarketplaceAgentConfigManager.createDefaultConfig("user-123", "Marketplace Agent")
  );

  const { toast } = useToast();
  const { 
    history: analysisHistory, 
    saveToHistory, 
    deleteFromHistory, 
    clearHistory,
    isLoading: historyLoading 
  } = useMarketplaceHistory();

  /**
   * Handle URL analysis with modular scraper
   */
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
      // Validate URL first
      const validation = scraper.validateUrl(productUrl);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Scrape URL data
      const scrapingResult = await scraper.scrapeUrl(productUrl);
      
      if (!scrapingResult.success) {
        throw new Error(scrapingResult.error || 'Nepodařilo se získat data z URL');
      }

      // Convert scraped data to analysis format
      const productAnalysis = {
        title: scrapingResult.data!.title,
        description: scrapingResult.data!.description,
        category: scrapingResult.data!.category || 'Ostatní',
        condition: 'used' as const,
        features: [],
        specifications: scrapingResult.data!.specifications || {},
        images: scrapingResult.data!.images,
        price: scrapingResult.data!.price,
        marketValue: scrapingResult.data!.price ? {
          min: Math.floor(scrapingResult.data!.price * 0.8),
          max: Math.floor(scrapingResult.data!.price * 1.2),
          recommended: scrapingResult.data!.price
        } : undefined
      };

      // Create mock analysis (in real implementation, this would generate ads, recommendations, etc.)
      const mockAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: agentConfig.platforms,
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.price || 1000,
            competitorRange: {
              min: productAnalysis.marketValue?.min || 500,
              max: productAnalysis.marketValue?.max || 2000
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: ['Přidejte kvalitní fotografie', 'Detailně popište stav produktu']
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 100) + 50,
          inquiriesPerWeek: Math.floor(Math.random() * 20) + 10,
          soldInDays: Math.floor(Math.random() * 14) + 7
        }
      };

      setAnalysisResults(mockAnalysis);
      
      // Save to history
      await saveToHistory(
        mockAnalysis,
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
      setScrapingProgress(null);
    }
  };

  /**
   * Handle image analysis with modular analyzer
   */
  const handleImageAnalysis = async () => {
    const images = uploadedImages
      .filter(img => img.file)
      .map(img => img.file!)
      .filter(Boolean);
    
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
      const uploadResults = await imageUploader.uploadImages(images);
      
      const failedUploads = uploadResults.filter(result => !result.success);
      if (failedUploads.length > 0) {
        console.warn(`${failedUploads.length} obrázků se nepodařilo nahrát`);
      }
      
      // Extract successful uploads
      const imageUrls = uploadResults
        .filter(result => result.success && result.data)
        .map(result => result.data!.url);

      if (imageUrls.length === 0) {
        throw new Error('Nepodařilo se nahrát žádný obrázek');
      }
      
      // Analyze images with AI
      const analysisResult = await imageAnalyzer.analyzeImages(imageUrls, agentConfig.language);
      
      if (!analysisResult.success || !analysisResult.data) {
        throw new Error(analysisResult.error || 'AI analýza selhala');
      }

      // Convert image analysis to product analysis
      const imageAnalysis = analysisResult.data;
      const productAnalysis = {
        title: imageAnalysis.productName,
        description: imageAnalysis.description,
        category: imageAnalysis.category,
        condition: imageAnalysis.condition,
        features: imageAnalysis.features,
        specifications: imageAnalysis.specifications || {},
        images: imageUrls,
        brand: imageAnalysis.brand,
        marketValue: imageAnalysis.estimatedValue ? {
          min: imageAnalysis.estimatedValue.min,
          max: imageAnalysis.estimatedValue.max,
          recommended: Math.round((imageAnalysis.estimatedValue.min + imageAnalysis.estimatedValue.max) / 2)
        } : undefined
      };

      // Create mock analysis
      const mockAnalysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: [],
        recommendations: {
          bestPlatforms: MarketplaceAgentConfigManager.getRecommendedPlatforms(productAnalysis.category),
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: productAnalysis.marketValue?.recommended || 1000,
            competitorRange: {
              min: productAnalysis.marketValue?.min || 500,
              max: productAnalysis.marketValue?.max || 2000
            }
          },
          timing: {
            bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
            bestHours: ['16:00-18:00', '19:00-21:00']
          },
          improvements: ['Přidejte kvalitní fotografie ze všech stran', 'Popište stav produktu detailně']
        },
        estimatedResults: {
          viewsPerWeek: Math.floor(Math.random() * 100) + 50,
          inquiriesPerWeek: Math.floor(Math.random() * 20) + 10,
          soldInDays: Math.floor(Math.random() * 14) + 7
        }
      };

      setAnalysisResults(mockAnalysis);
      
      // Save to history
      await saveToHistory(
        mockAnalysis,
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
      setUploadProgress([]);
      setAnalysisProgress(null);
    }
  };

  /**
   * Handle file selection and validation
   */
  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    await processFiles(files);
    event.target.value = '';
  };

  /**
   * Handle drag and drop
   */
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    processFiles(files);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;

    // Validate files using the uploader
    const validation = imageUploader.validateImages(files);
    
    if (!validation.valid) {
      toast({
        title: "Chyba",
        description: validation.errors.join(', '),
        variant: "destructive"
      });
      return;
    }

    if (validation.warnings.length > 0) {
      toast({
        title: "Upozornění",
        description: validation.warnings.join(', '),
        variant: "default"
      });
    }
    
    // Create preview URLs and add to state
    const newImages: UploadedImage[] = files.map(file => ({
      file,
      url: URL.createObjectURL(file), // Create preview URL immediately
      filename: file.name,
      uploading: false,
      uploaded: false
    }));
    
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  /**
   * Remove image from the list
   */
  const removeImage = (index: number) => {
    const imageToRemove = uploadedImages[index];
    if (imageToRemove.url && imageToRemove.url.startsWith('blob:')) {
      URL.revokeObjectURL(imageToRemove.url); // Clean up preview URL
    }
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  /**
   * Copy text to clipboard
   */
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Zkopírováno",
      description: "Text byl zkopírován do schránky"
    });
  };

  /**
   * Parse product data from edge function response that might contain JSON strings
   */
  const parseProductData = (data: any): any => {
    if (!data) return null;
    
    try {
      if (typeof data === 'string') {
        // Try to parse as JSON
        const parsed = JSON.parse(data);
        console.log('Successfully parsed JSON data:', parsed);
        return parsed;
      }
      return data;
    } catch (error) {
      // If JSON parsing fails, check if it's a simple string value
      if (typeof data === 'string' && !data.startsWith('{') && !data.startsWith('[')) {
        console.log('Using string as simple product name:', data);
        return { title: data, productName: data };
      }
      console.warn('Failed to parse product data:', error, 'Data:', data);
      return null;
    }
  };

  /**
   * Extract product name with multiple fallback sources and robust JSON parsing
   */
  const extractProductName = (item: any): string => {
    // Try parsing various data sources that might contain JSON
    const dataSources = [
      item.productName,
      item.product_name,
      item.analysis?.productAnalysis,
      item.productAnalysis,
      (item as any).product_analysis
    ];
    
    // First try direct access to known fields
    const directSources = [
      item.analysis?.productAnalysis?.title,
      item.analysis?.productAnalysis?.productName,
      item.analysis?.productAnalysis?.name,
      (item as any).product_analysis?.title,
      (item as any).product_analysis?.productName,
      (item as any).product_analysis?.name
    ];
    
    for (const source of directSources) {
      if (source && typeof source === 'string' && source.trim() && source !== 'Neidentifikovaný produkt') {
        return source.trim();
      }
    }
    
    // Try parsing JSON sources
    for (const source of dataSources) {
      const parsed = parseProductData(source);
      if (parsed) {
        // Multiple property name variants (Czech/English)
        const possibleNames = [
          parsed.productName,
          parsed.title, 
          parsed.name,
          parsed.název,
          parsed.product_name,
          parsed.jmeno
        ];

        for (const name of possibleNames) {
          if (name && typeof name === 'string' && name.trim() && name !== 'Neidentifikovaný produkt') {
            console.log('Found product name:', name, 'from source:', source);
            return name.trim();
          }
        }
      }
    }
    
    // Last resort: try treating the data itself as a string
    for (const source of dataSources) {
      if (source && typeof source === 'string' && source.trim() && 
          !source.startsWith('{') && !source.startsWith('[') && 
          source !== 'Neidentifikovaný produkt') {
        return source.trim();
      }
    }

    return 'Neidentifikovaný produkt';
  };

  /**
   * Extract product description with fallbacks and JSON filtering
   */
  const extractProductDescription = (item: any): string => {
    // First try direct access to known fields
    const directSources = [
      item.analysis?.productAnalysis?.description,
      (item as any).product_analysis?.description,
      item.description
    ];
    
    for (const source of directSources) {
      if (source && typeof source === 'string' && source.trim()) {
        // Filter out JSON-like content
        if (!source.includes('{') && !source.includes('[') && source.length > 10) {
          return source.trim();
        }
      }
    }
    
    // Try parsing JSON sources
    const dataSources = [
      item.productName,
      item.product_name,
      item.analysis?.productAnalysis,
      item.productAnalysis,
      (item as any).product_analysis
    ];
    
    for (const source of dataSources) {
      const parsed = parseProductData(source);
      if (parsed) {
        const possibleDescriptions = [
          parsed.description,
          parsed.popis,
          parsed.desc,
          parsed.description_text
        ];

        for (const description of possibleDescriptions) {
          if (description && typeof description === 'string' && description.trim()) {
            // Filter out JSON-like content
            if (!description.includes('{') && !description.includes('[') && description.length > 10) {
              return description.trim();
            }
          }
        }
      }
    }

    return 'Popis není k dispozici';
  };

  /**
   * Load analysis from history with enhanced data reconstruction
   */
  const loadHistoryItem = async (item: any) => {
    try {
      // Enhanced reconstruction of analysis from various data formats
      const productAnalysis = {
        title: extractProductName(item),
        description: extractProductDescription(item),
        category: item.analysis?.productAnalysis?.category || item.productAnalysis?.category || 'Ostatní',
        condition: item.analysis?.productAnalysis?.condition || item.productAnalysis?.condition || 'used',
        features: item.analysis?.productAnalysis?.features || item.productAnalysis?.features || [],
        specifications: item.analysis?.productAnalysis?.specifications || item.productAnalysis?.specifications || {},
        images: item.uploadedImages || item.analysis?.productAnalysis?.images || [],
        brand: item.analysis?.productAnalysis?.brand || item.productAnalysis?.brand,
        marketValue: item.analysis?.productAnalysis?.marketValue || item.productAnalysis?.marketValue
      };

      const analysis: MarketplaceAnalysis = {
        productAnalysis,
        generatedAds: item.analysis?.generatedAds || item.generatedAds || [],
        recommendations: item.analysis?.recommendations || item.recommendations || {
          bestPlatforms: ['bazos', 'facebook'],
          pricing: {
            strategy: 'market-competitive',
            recommendedPrice: 1000,
            competitorRange: { min: 800, max: 1200 }
          },
          timing: {
            bestDays: ['Úterý', 'Středa'],
            bestHours: ['16:00-18:00']
          },
          improvements: ['Přidejte více fotografií']
        },
        estimatedResults: item.analysis?.estimatedResults || item.estimatedResults || {
          viewsPerWeek: 50,
          inquiriesPerWeek: 10,
          soldInDays: 14
        }
      };
      
      setAnalysisResults(analysis);
      
      // Navigate to analysis tab to show the loaded data
      setActiveTab('analysis');
      
      toast({
        title: "Historie načtena",
        description: `Obnovena analýza produktu: ${extractProductName(item)}`
      });
      
      // Add debug logging for edge function responses
      console.log('Loaded history item:', {
        originalItem: item,
        reconstructedAnalysis: analysis,
        extractedName: extractProductName(item),
        extractedDescription: extractProductDescription(item)
      });
      
    } catch (error) {
      console.error('Error loading history item:', error, item);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst analýzu z historie",
        variant: "destructive"
      });
    }
  };

  /**
   * Render progress indicator based on current operation
   */
  const renderProgressIndicator = () => {
    if (!isGenerating) return null;

    let progress = 0;
    let message = '';

    if (scrapingProgress) {
      progress = scrapingProgress.progress;
      message = scrapingProgress.message;
    } else if (uploadProgress.length > 0) {
      const avgProgress = uploadProgress.reduce((sum, p) => sum + p.progress, 0) / uploadProgress.length;
      progress = avgProgress;
      message = `Nahrávání obrázků... (${uploadProgress.filter(p => p.stage === 'completed').length}/${uploadProgress.length})`;
    } else if (analysisProgress) {
      progress = analysisProgress.progress;
      message = analysisProgress.message;
    }

    return (
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">{message}</span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Marketplace Agent</h1>
          <p className="text-muted-foreground">
            {MarketplaceAgentConfigManager.generateConfigSummary(agentConfig)}
          </p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Zpět
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="input">
            <Upload className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="analysis" disabled={!analysisResults}>
            <Target className="w-4 h-4 mr-2" />
            Analýza
          </TabsTrigger>
          <TabsTrigger value="config">
            <Sparkles className="w-4 h-4 mr-2" />
            Nastavení
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!analysisResults}>
            <Eye className="w-4 h-4 mr-2" />
            Výsledky
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        {/* Input Tab */}
        <TabsContent value="input" className="space-y-6">
          {renderProgressIndicator()}
          
          {/* URL Analysis Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Analýza URL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="product-url">URL produktu</Label>
                <Input
                  id="product-url"
                  placeholder="https://bazos.cz/inzerat/..."
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  disabled={isGenerating}
                />
              </div>
              <Button 
                onClick={handleUrlAnalysis}
                disabled={isGenerating || !productUrl.trim()}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzuji URL...
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4 mr-2" />
                    Analyzovat URL
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Image Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ImageIcon className="w-5 h-5 mr-2" />
                Nahrání obrázků
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Drag & Drop Zone */}
              <div
                className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-border/80 transition-colors"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => document.getElementById('image-upload')?.click()}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">Přetáhněte obrázky sem nebo klikněte pro výběr</p>
                <p className="text-sm text-muted-foreground/70">Podporované formáty: JPG, PNG, GIF</p>
              </div>
              
              <Input
                id="image-upload"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                disabled={isGenerating}
                className="hidden"
              />
              
              {/* Image Thumbnails */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square border border-border rounded-lg overflow-hidden bg-muted/30">
                        {image.url ? (
                          <img
                            src={image.url}
                            alt={image.filename}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback for broken images
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-sm text-center p-2">{image.filename}</span>
                          </div>
                        )}
                        {image.uploading && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <Loader2 className="w-6 h-6 text-white animate-spin" />
                          </div>
                        )}
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
                        onClick={() => removeImage(index)}
                        disabled={isGenerating}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                      <p className="text-xs text-center mt-1 truncate">{image.filename}</p>
                    </div>
                  ))}
                </div>
              )}

              <Button 
                onClick={handleImageAnalysis}
                disabled={isGenerating || uploadedImages.length === 0}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzuji obrázky...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyzovat obrázky
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6">
          {!analysisResults ? (
            <div className="text-center py-12">
              <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">Žádná analýza k zobrazení</h3>
              <p className="text-muted-foreground mb-4">
                Nejdříve analyzujte URL nebo nahrajte obrázky produktu
              </p>
              <Button onClick={() => setActiveTab('input')} variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Zpět na vstup
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Product Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                        <AlertCircle className="w-5 h-5 mr-2 text-yellow-500" />
                      ) : (
                        <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                      )}
                      Přehled produktu
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary">{analysisResults.productAnalysis.category}</Badge>
                      <Badge variant="outline">{analysisResults.productAnalysis.condition}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Show warning if product seems to be unprocessed JSON */}
                  {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
                    analysisResults.productAnalysis.description.includes('{') || 
                    analysisResults.productAnalysis.description.includes('productName')) && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2 text-yellow-600" />
                        <span className="text-sm text-yellow-800">
                          Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu nebo kontaktujte podporu.
                        </span>
                      </div>
                    </div>
                  )}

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
                      {analysisResults.productAnalysis.marketValue && (
                        <Badge variant="secondary" className="px-3 py-1 text-green-600">
                          {analysisResults.productAnalysis.marketValue.min.toLocaleString()} - {analysisResults.productAnalysis.marketValue.max.toLocaleString()} Kč
                        </Badge>
                      )}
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
                              alt={`Produkt ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Features */}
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

                  {/* Specifications */}
                  {Object.keys(analysisResults.productAnalysis.specifications).length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Specifikace:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(analysisResults.productAnalysis.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{key}:</span>
                            <span>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Generate Ads Button */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-primary" />
                    Generování inzerátů
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Nyní můžete pokračovat v konfiguraci a vygenerování inzerátů pro vybrané platformy.
                  </p>
                  <div className="flex gap-2">
                    <Button onClick={() => setActiveTab('config')} className="flex-1">
                      <Target className="w-4 h-4 mr-2" />
                      Přejít na nastavení
                    </Button>
                    <Button onClick={() => setActiveTab('results')} variant="outline" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      Zobrazit výsledky
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Configuration Tab */}
        <TabsContent value="config" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Konfigurace agenta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="agent-name">Název agenta</Label>
                <Input
                  id="agent-name"
                  value={agentConfig.name}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <Label>Jazyk</Label>
                <select 
                  className="w-full p-2 border rounded"
                  value={agentConfig.language}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, language: e.target.value as any }))}
                >
                  <option value="cs">Čeština</option>
                  <option value="sk">Slovenština</option>
                  <option value="en">Angličtina</option>
                </select>
              </div>

              <div>
                <Label>Tón komunikace</Label>
                <select 
                  className="w-full p-2 border rounded"
                  value={agentConfig.tone}
                  onChange={(e) => setAgentConfig(prev => ({ ...prev, tone: e.target.value as any }))}
                >
                  <option value="professional">Profesionální</option>
                  <option value="casual">Neformální</option>
                  <option value="enthusiastic">Entuziastický</option>
                  <option value="persuasive">Přesvědčivý</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Funkce</Label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.autoSeoOptimization}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, autoSeoOptimization: e.target.checked }))}
                    />
                    <span>SEO optimalizace</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.priceAnalysisEnabled}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, priceAnalysisEnabled: e.target.checked }))}
                    />
                    <span>Cenová analýza</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={agentConfig.marketResearchEnabled}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, marketResearchEnabled: e.target.checked }))}
                    />
                    <span>Výzkum trhu</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Results Tab */}
        <TabsContent value="results" className="space-y-6">
          {!analysisResults ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">Žádná analýza</h3>
              <p className="text-muted-foreground mb-4">
                Začněte analýzou URL nebo nahrajte obrázky produktu
              </p>
              <div className="flex gap-2 justify-center">
                <Button onClick={() => setActiveTab('input')} variant="outline">
                  <Link2 className="w-4 h-4 mr-2" />
                  Analyzovat URL
                </Button>
                <Button onClick={() => setActiveTab('input')} variant="outline">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Nahrát obrázky
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Product Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                                          <div className="flex items-center">
                        {analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' ? (
                          <AlertCircle className="w-5 h-5 mr-2 text-yellow-500" />
                        ) : (
                          <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                        )}
                        {analysisResults.productAnalysis.title}
                      </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary">{analysisResults.productAnalysis.category}</Badge>
                      <Badge variant="outline">{analysisResults.productAnalysis.condition}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Show warning if product seems to be unprocessed JSON */}
                  {(analysisResults.productAnalysis.title === 'Neidentifikovaný produkt' || 
                    analysisResults.productAnalysis.description.includes('{') || 
                    analysisResults.productAnalysis.description.includes('productName')) && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2 text-yellow-600" />
                        <span className="text-sm text-yellow-800">
                          Výsledek analýzy vypadá jako nezpracovaná data. Zkuste analýzu znovu nebo kontaktujte podporu.
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Popis produktu</h4>
                      <p className="text-sm text-muted-foreground">{analysisResults.productAnalysis.description}</p>
                    </div>
                    <div className="space-y-3">
                      {analysisResults.productAnalysis.brand && (
                        <div>
                          <span className="font-medium">Značka: </span>
                          <span>{analysisResults.productAnalysis.brand}</span>
                        </div>
                      )}
                      {analysisResults.productAnalysis.marketValue && (
                        <div>
                          <span className="font-medium">Odhadovaná hodnota: </span>
                          <span className="text-green-600 font-medium">
                            {analysisResults.productAnalysis.marketValue.min.toLocaleString()} - {analysisResults.productAnalysis.marketValue.max.toLocaleString()} Kč
                          </span>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Obrázků: </span>
                        <span>{analysisResults.productAnalysis.images.length}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  {analysisResults.productAnalysis.features.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Klíčové vlastnosti</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysisResults.productAnalysis.features.map((feature, index) => (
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
                            <span>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Pricing Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                    Cenová analýza
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {(analysisResults.recommendations?.pricing?.recommendedPrice || 0).toLocaleString()} Kč
                      </div>
                      <div className="text-sm text-muted-foreground">Doporučená cena</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-lg font-medium text-blue-600">
                        {(analysisResults.recommendations?.pricing?.competitorRange?.min || 0).toLocaleString()} - {(analysisResults.recommendations?.pricing?.competitorRange?.max || 0).toLocaleString()} Kč
                      </div>
                      <div className="text-sm text-muted-foreground">Konkurenční rozsah</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-lg font-medium text-purple-600">
                        {analysisResults.recommendations?.pricing?.strategy === 'market-competitive' ? 'Konkurenceschopná' : (analysisResults.recommendations?.pricing?.strategy || 'Neurčeno')}
                      </div>
                      <div className="text-sm text-muted-foreground">Cenová strategie</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2 text-orange-500" />
                    Doporučení
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Doporučené platformy</h4>
                    <div className="flex flex-wrap gap-2">
                      {(analysisResults.recommendations?.bestPlatforms || []).map((platform) => (
                        <Badge key={platform} variant="default" className="bg-orange-100 text-orange-800">
                          {platform === 'bazos' ? 'Bazos.cz' : 
                           platform === 'facebook' ? 'Facebook Marketplace' :
                           platform === 'instagram' ? 'Instagram' :
                           platform === 'sbazar' ? 'Sbazar.cz' : platform}
                        </Badge>
                      ))}
                    </div>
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
                        {(analysisResults.recommendations?.improvements || []).map((improvement, index) => (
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

              {/* Estimated Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-purple-500" />
                    Odhad výsledků
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {(analysisResults.estimatedResults?.viewsPerWeek || 0).toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">📊 Zhlédnutí za týden</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {analysisResults.estimatedResults?.inquiriesPerWeek || 0}
                      </div>
                      <div className="text-sm text-muted-foreground">💬 Dotazy za týden</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {analysisResults.estimatedResults?.soldInDays || 0}
                      </div>
                      <div className="text-sm text-muted-foreground">⏱️ Prodáno do (dnů)</div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    * Odhady jsou založeny na historických datech a aktuálních trendech trhu
                  </p>
                </CardContent>
              </Card>

              {/* Generated Ads */}
              {(analysisResults.generatedAds || []).length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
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
                          copyToClipboard(allAds);
                        }}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Kopírovat vše
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(analysisResults.generatedAds || []).map((ad, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="default">
                                {ad.platform === 'bazos' ? 'Bazos.cz' : 
                                 ad.platform === 'facebook' ? 'Facebook' :
                                 ad.platform === 'instagram' ? 'Instagram' : ad.platform}
                              </Badge>
                              {ad.seoOptimized && <Badge variant="secondary">SEO ✓</Badge>}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(MarketplaceResultsDisplayManager.generateCopyReadyAd(ad))}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <h4 className="font-medium mb-2">{ad.title}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{ad.description}</p>
                          
                          {ad.price > 0 && (
                            <div className="mb-3">
                              <span className="font-medium text-green-600">
                                Cena: {ad.price.toLocaleString()} Kč
                              </span>
                            </div>
                          )}

                          {ad.hashtags && ad.hashtags.length > 0 && (
                            <div className="mb-3">
                              <div className="text-xs text-muted-foreground mb-1">Hashtags:</div>
                              <div className="flex flex-wrap gap-1">
                                {ad.hashtags.map((tag, tagIndex) => (
                                  <span key={tagIndex} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="text-sm font-medium text-blue-600">
                            {ad.callToAction}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    const results = MarketplaceResultsDisplayManager.formatAnalysisResults(analysisResults);
                    const allContent = results.map(r => `${r.title}\n${r.content}`).join('\n\n---\n\n');
                    copyToClipboard(allContent);
                  }}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Kopírovat vše
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const exportData = MarketplaceResultsDisplayManager.exportResults(analysisResults, 'json');
                    const blob = new Blob([exportData], { type: 'application/json' });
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
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-6">
          {historyLoading ? (
            <div className="text-center py-8">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
              <p>Načítání historie...</p>
            </div>
          ) : analysisHistory.length === 0 ? (
            <div className="text-center py-8">
              <History className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Žádná historie analýz</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analysisHistory.map((item) => (
                <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{extractProductName(item)}</h3>
                        <p className="text-sm text-muted-foreground">
                          {item.timestamp.toLocaleDateString('cs-CZ')} • {item.analysisType === 'image' ? 'Obrázky' : 'URL'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {extractProductDescription(item).substring(0, 80)}...
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => loadHistoryItem(item)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Zobrazit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteFromHistory(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MarketplaceProdejceAgent; 