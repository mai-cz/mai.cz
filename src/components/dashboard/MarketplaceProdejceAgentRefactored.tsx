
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
  Clock, TrendingUp, Target, Lightbulb, History, Trash2
} from 'lucide-react';
import { 
  ProductAnalysis, ImageAnalysis, MarketplaceAnalysis, 
  MarketplaceAgentConfig, PlatformSettings
} from '@/types/marketplace-prodejce';
import { MarketplaceOrchestrator, GenerationProgress } from '@/modules/marketplace';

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
    platforms: ['bazos', 'facebook', 'instagram'],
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
      const result = await orchestrator.executeWorkflow(images, agentConfig, true);
      
      if (result.success && result.analysis) {
        setAnalysisResults(result.analysis);
        
        // Save to database history
        await saveToHistory(
          result.analysis,
          agentConfig,
          agentConfig.platforms,
          'image',
          images.map(img => URL.createObjectURL(img))
        );
        
        setActiveTab('results');
        
        toast({
          title: "Úspěch",
          description: "Analýza obrázků dokončena úspěšně!"
        });
      } else {
        throw new Error(result.error || 'Generování selhalo');
      }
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
      // Create mock product data from URL
      const productData = {
        title: "Produkt z URL",
        description: `Produkt načtený z ${productUrl}`,
        category: "Ostatní",
        price: 1000,
        url: productUrl
      };
      
      const result = await orchestrator.executeProductWorkflow(productData, agentConfig, true);
      
      if (result.success && result.analysis) {
        setAnalysisResults(result.analysis);
        
        // Save to database history
        await saveToHistory(
          result.analysis,
          agentConfig,
          agentConfig.platforms,
          'url',
          [],
          { url: productUrl }
        );
        
        setActiveTab('results');
        
        toast({
          title: "Úspěch",
          description: "Analýza URL dokončena úspěšně!"
        });
      } else {
        throw new Error(result.error || 'Generování selhalo');
      }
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
      uploading: false,
      uploaded: false
    }));
    
    setUploadedImages(prev => [...prev, ...newImages]);
    event.target.value = '';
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

  const loadHistoryItem = async (item: any) => {
    setAnalysisResults(item.analysis);
    setAgentConfig(prev => ({ ...prev, platforms: item.generatedPlatforms }));
    setActiveTab('results');
    
    toast({
      title: "Historie načtena",
      description: `Obnovena analýza produktu: ${item.productName}`
    });
  };

  const renderProgressIndicator = () => {
    if (!generationProgress || !isGenerating) return null;

    return (
      <Card className="mb-6 dark:bg-slate-800/50 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-slate-100">
            <Loader2 className="h-5 w-5 animate-spin" />
            Generuji inzeráty
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="dark:text-slate-300">Celkový pokrok</span>
              <span className="dark:text-slate-300">{generationProgress.overallProgress}%</span>
            </div>
            <Progress value={generationProgress.overallProgress} className="h-2" />
          </div>
          
          <div className="space-y-3">
            {generationProgress.steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-3">
                {step.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500" />}
                {step.status === 'running' && <Loader2 className="h-4 w-4 animate-spin text-blue-500" />}
                {step.status === 'error' && <AlertCircle className="h-4 w-4 text-red-500" />}
                {step.status === 'pending' && <Clock className="h-4 w-4 text-gray-400" />}
                
                <div className="flex-1">
                  <div className="text-sm font-medium dark:text-slate-200">{step.title}</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">{step.description}</div>
                  {step.error && (
                    <div className="text-xs text-red-500 mt-1">{step.error}</div>
                  )}
                </div>
              </div>
            ))}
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
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Marketplace Prodejce</h1>
            <p className="text-gray-600 dark:text-gray-400">Vytvořte perfektní inzeráty pro všechny platformy</p>
          </div>
        </div>
      </div>

      {renderProgressIndicator()}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 dark:bg-slate-800/50">
          <TabsTrigger value="input" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="config" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Nastavení
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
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
            <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 dark:text-slate-100">
                  <Link2 className="h-5 w-5" />
                  Analýza URL
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="url" className="dark:text-slate-200">URL produktu</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://bazos.cz/..."
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    className="dark:bg-slate-700/50 dark:border-slate-600/50 dark:text-slate-200"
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
            <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 dark:text-slate-100">
                  <ImageIcon className="h-5 w-5" />
                  Nahrání obrázků
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="images" className="dark:text-slate-200">Vyberte obrázky produktu</Label>
                  <Input
                    id="images"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="dark:bg-slate-700/50 dark:border-slate-600/50"
                  />
                </div>
                
                {uploadedImages.length > 0 && (
                  <div className="space-y-2">
                    <Label className="dark:text-slate-200">Nahrané obrázky:</Label>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {uploadedImages.map((img, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-slate-700/50 rounded">
                          <span className="text-sm flex-1 truncate dark:text-slate-200">{img.filename}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeImage(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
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
                      Analyzovat obrázky
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="config" className="space-y-6">
          <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
            <CardHeader>
              <CardTitle className="dark:text-slate-100">Nastavení agenta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="dark:text-slate-200">Jazyk</Label>
                  <select 
                    value={agentConfig.language} 
                    onChange={(e) => setAgentConfig(prev => ({ ...prev, language: e.target.value as any }))}
                    className="w-full p-2 border rounded dark:bg-slate-700/50 dark:border-slate-600/50 dark:text-slate-200"
                  >
                    <option value="cs">Čeština</option>
                    <option value="sk">Slovenčina</option>
                    <option value="en">Angličtina</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label className="dark:text-slate-200">Tón komunikace</Label>
                  <select 
                    value={agentConfig.tone} 
                    onChange={(e) => setAgentConfig(prev => ({ ...prev, tone: e.target.value as any }))}
                    className="w-full p-2 border rounded dark:bg-slate-700/50 dark:border-slate-600/50 dark:text-slate-200"
                  >
                    <option value="professional">Profesionální</option>
                    <option value="casual">Neformální</option>
                    <option value="enthusiastic">Nadšený</option>
                    <option value="persuasive">Přesvědčivý</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="dark:text-slate-200">Platformy</Label>
                <div className="grid grid-cols-2 gap-2">
                  {(['bazos', 'facebook', 'instagram', 'tiktok', 'linkedin', 'sbazar'] as (keyof PlatformSettings)[]).map(platform => (
                    <label key={platform} className="flex items-center gap-2">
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
                      />
                      <span className="capitalize dark:text-slate-200">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {analysisResults ? (
            <div className="grid gap-6">
              {/* Product Analysis */}
              <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
                <CardHeader>
                  <CardTitle className="dark:text-slate-100">Analýza produktu</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold dark:text-slate-100">{analysisResults.productAnalysis.title}</h3>
                      <p className="text-gray-600 dark:text-slate-300">{analysisResults.productAnalysis.description}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge className="dark:bg-slate-700 dark:text-slate-200">{analysisResults.productAnalysis.category}</Badge>
                        <Badge variant="outline" className="dark:border-slate-600 dark:text-slate-300">{analysisResults.productAnalysis.condition}</Badge>
                        <span className="font-semibold dark:text-slate-200">{analysisResults.productAnalysis.price} Kč</span>
                      </div>
                    </div>
                    
                    {analysisResults.productAnalysis.features.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2 dark:text-slate-200">Vlastnosti:</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResults.productAnalysis.features.map((feature, index) => (
                            <Badge key={index} variant="secondary" className="dark:bg-slate-700 dark:text-slate-200">{feature}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Generated Ads */}
              <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
                <CardHeader>
                  <CardTitle className="dark:text-slate-100">Vygenerované inzeráty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisResults.generatedAds.map((ad: any, index: number) => (
                      <div key={index} className="border rounded p-4 dark:border-slate-600/50 dark:bg-slate-700/20">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium dark:text-slate-200">{ad.platform}</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(ad.content || ad.description)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-slate-300">{ad.content || ad.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 dark:text-slate-100">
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
                            <h4 className="font-medium mb-2 dark:text-slate-200">Cenová strategie:</h4>
                            <p className="text-sm text-gray-600 dark:text-slate-300">
                              Doporučená cena: {analysisResults.recommendations.pricing.recommendedPrice} Kč
                            </p>
                          </div>
                        )}
                        
                        {analysisResults.recommendations.timing && (
                          <div>
                            <h4 className="font-medium mb-2 dark:text-slate-200">Načasování:</h4>
                            <p className="text-sm text-gray-600 dark:text-slate-300">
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
            <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
              <CardContent className="text-center py-8">
                <p className="text-gray-500 dark:text-slate-400">Zatím žádné výsledky. Spusťte analýzu na kartě "Vstup".</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className="dark:bg-slate-800/50 dark:border-slate-700/50">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2 dark:text-slate-100">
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
                  <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                  <p className="text-sm text-gray-500 dark:text-slate-400 mt-2">Načítám historii...</p>
                </div>
              ) : analysisHistory.length > 0 ? (
                <div className="space-y-4">
                  {analysisHistory.map((item) => (
                    <div key={item.id} className="border rounded p-4 dark:border-slate-600/50 dark:bg-slate-700/20">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium dark:text-slate-200">{item.productName}</h4>
                          <p className="text-sm text-gray-500 dark:text-slate-400">
                            {item.timestamp.toLocaleDateString()} | {item.generatedPlatforms.length} platforem
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => loadHistoryItem(item)}
                          >
                            Použít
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
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <History className="h-12 w-12 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-slate-400">Zatím žádná historie analýz.</p>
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
