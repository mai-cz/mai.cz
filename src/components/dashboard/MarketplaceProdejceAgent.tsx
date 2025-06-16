import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  Link2, 
  Loader2, 
  ShoppingCart, 
  TrendingUp, 
  Target, 
  Eye,
  MessageSquare,
  Calendar,
  Download,
  Copy,
  ExternalLink,
  ImageIcon,
  Globe,
  BarChart3,
  Settings,
  Play
} from 'lucide-react';
// import { useDropzone } from 'react-dropzone'; // Dočasně zakázáno
import type { MarketplaceAnalysis, ProductAnalysis, ImageAnalysis, MarketplaceAgentConfig } from '@/types/marketplace-prodejce';

interface MarketplaceProdejceAgentProps {
  agentSlug: string;
  onBack: () => void;
}

const MarketplaceProdejceAgent: React.FC<MarketplaceProdejceAgentProps> = ({ agentSlug, onBack }) => {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [analysisResults, setAnalysisResults] = useState<MarketplaceAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState('input');
  const [progress, setProgress] = useState(0);
  const [agentConfig, setAgentConfig] = useState<MarketplaceAgentConfig>({
    name: 'Můj Marketplace Prodejce',
    userId: '',
    platforms: ['bazos', 'facebook', 'instagram'],
    autoSeoOptimization: true,
    priceAnalysisEnabled: true,
    marketResearchEnabled: true,
    language: 'cs',
    tone: 'professional',
    customTone: ''
  });

  // Simulace analýzy URL
  const analyzeProductUrl = async (url: string): Promise<ProductAnalysis> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      title: "iPhone 14 Pro 128GB Space Black",
      description: "Nový iPhone 14 Pro v prostorově černé barvě s 128GB úložištěm. Obsahuje všechno příslušenství, nepoužívaný.",
      category: "Mobilní telefony",
      price: 28990,
      brand: "Apple",
      condition: 'new',
      images: [
        "https://images.unsplash.com/photo-1592286327283-f6296372b32c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
      ],
      features: [
        "A16 Bionic chip",
        "Pro kamerový systém",
        "Dynamic Island",
        "Always-On displej"
      ],
      specifications: {
        "Úložiště": "128GB",
        "Barva": "Space Black",
        "Stav": "Nový",
        "Záruka": "24 měsíců"
      },
      marketValue: {
        min: 26000,
        max: 32000,
        recommended: 28990
      }
    };
  };

  // Simulace analýzy obrázku
  const analyzeImages = async (files: File[]): Promise<ImageAnalysis> => {
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    return {
      productName: "Vintage Leather Jacket",
      category: "Oblečení",
      condition: 'used',
      features: [
        "Pravá kůže",
        "Vintage styl",
        "Hnědá barva",
        "Velikost M"
      ],
      estimatedValue: {
        min: 1500,
        max: 3500
      },
      description: "Stylová vintage kožená bunda v hnědé barvě. Kvalitní pravá kůže s patinovaným vzhledem.",
      tags: ["vintage", "kůže", "bunda", "retro", "móda"]
    };
  };

  const generateAds = async (analysis: ProductAnalysis | ImageAnalysis): Promise<MarketplaceAnalysis> => {
    const productTitle = 'productName' in analysis ? analysis.productName : analysis.title;
    const productPrice = 'price' in analysis ? analysis.price : ('estimatedValue' in analysis ? analysis.estimatedValue?.max : 0) || 0;
    const productImages = 'images' in analysis ? analysis.images : [];
    
    const generatedAds = [
      {
        platform: 'bazos' as const,
        title: `${productTitle} - TOP STAV`,
        description: `${analysis.description}\n\nKontakt pouze telefonicky, SMS neodpovídám.\nMožnost osobního odběru Praha nebo zaslání zásilkovnou.`,
        price: productPrice,
        category: analysis.category,
        images: productImages,
        seoOptimized: true,
        callToAction: "Volejte pouze vážní zájemci!",
        engagement: {
          hooks: ["TOP STAV", "RYCHLÝ PRODEJ"],
          urgency: "Pouze pro rychlé jednání",
          benefits: ["Osobní odběr možný", "Zásilkovna"]
        }
      },
      {
        platform: 'facebook' as const,
        title: `🔥 ${productTitle}`,
        description: `${analysis.description}\n\n✅ Ověřený prodejce\n📦 Rychlé odeslání\n💬 Odpovídám během hodiny`,
        price: productPrice,
        hashtags: ['#prodej', '#bazár', '#kvalita'],
        category: analysis.category,
        images: productImages,
        seoOptimized: true,
        callToAction: "Pošlete zprávu pro více info!",
        engagement: {
          hooks: ["🔥 AKČNÍ CENA", "✅ OVĚŘENO"],
          urgency: "Rychle se rozhodněte!",
          benefits: ["Rychlé odeslání", "Spolehlivý prodejce"]
        }
      }
    ];

    return {
      productAnalysis: 'title' in analysis ? analysis : {
        title: analysis.productName,
        description: analysis.description,
        category: analysis.category,
        condition: analysis.condition,
        images: [],
        features: analysis.features,
        specifications: {}
      },
      generatedAds,
      recommendations: {
        bestPlatforms: ['facebook', 'bazos', 'sbazar'],
        pricing: {
          strategy: "Konkurenceschopná cena s prostorem pro vyjednávání",
          recommendedPrice: productPrice,
          competitorRange: { 
            min: productPrice * 0.9, 
            max: productPrice * 1.1 
          }
        },
        timing: {
          bestDays: ['Úterý', 'Středa', 'Čtvrtek'],
          bestHours: ['18:00-20:00', '8:00-10:00']
        },
        improvements: [
          'Přidat více kvalitních fotografií',
          'Zvýraznit jedinečné vlastnosti',
          'Přidat záruční podmínky'
        ]
      },
      estimatedResults: {
        viewsPerWeek: 150,
        inquiriesPerWeek: 12,
        soldInDays: 7
      }
    };
  };

  const handleUrlAnalysis = async () => {
    if (!productUrl.trim()) {
      toast({
        title: "Chyba",
        description: "Zadejte URL produktu",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    
    try {
      setProgress(25);
      const productAnalysis = await analyzeProductUrl(productUrl);
      
      setProgress(75);
      const fullAnalysis = await generateAds(productAnalysis);
      
      setProgress(100);
      setAnalysisResults(fullAnalysis);
      setActiveTab('config');
      toast({
        title: "Úspěch",
        description: "Analýza dokončena!"
      });
    } catch (error) {
      toast({
        title: "Chyba",
        description: "Chyba při analýze produktu",
        variant: "destructive"
      });
      console.error(error);
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  const handleImageAnalysis = async () => {
    if (uploadedImages.length === 0) {
      toast({
        title: "Chyba",
        description: "Nahrajte alespoň jednu fotografii",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    
    try {
      setProgress(30);
      const imageAnalysis = await analyzeImages(uploadedImages);
      
      setProgress(70);
      const fullAnalysis = await generateAds(imageAnalysis);
      
      setProgress(100);
      setAnalysisResults(fullAnalysis);
      setActiveTab('config');
      toast({
        title: "Úspěch",
        description: "Analýza dokončena!"
      });
    } catch (error) {
      toast({
        title: "Chyba",
        description: "Chyba při analýze obrázků",
        variant: "destructive"
      });
      console.error(error);
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedImages(prev => [...prev, ...files]);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            ← Zpět
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketplace Prodejce</h1>
            <p className="text-gray-600">Vytvořte perfektní inzeráty pro všechny platformy</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            Aktivní
          </Badge>
        </div>
      </div>

      {/* Main Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <Card>
          <CardHeader>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="input">Vstup</TabsTrigger>
              <TabsTrigger value="config">Konfigurace</TabsTrigger>
              <TabsTrigger value="results">Výsledky</TabsTrigger>
              <TabsTrigger value="history">Historie</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
          <TabsContent value="input" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* URL Input */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Link2 className="h-5 w-5" />
                    URL produktu
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="product-url">URL z e-shopu</Label>
                    <Input
                      id="product-url"
                      placeholder="https://example.com/produkt"
                      value={productUrl}
                      onChange={(e) => setProductUrl(e.target.value)}
                    />
                  </div>
                  <Button 
                    onClick={handleUrlAnalysis} 
                    disabled={isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Analyzuji...
                      </>
                    ) : (
                      <>
                        <Globe className="h-4 w-4 mr-2" />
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
                    Fotografie produktu
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed rounded-lg p-6 text-center border-gray-300 hover:border-gray-400 transition-colors">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <div>
                      <p className="text-gray-600 mb-1">
                        Vyberte obrázky produktu
                      </p>
                      <p className="text-sm text-gray-400 mb-4">
                        JPG, PNG, WebP (max. 5 souborů)
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                    </div>
                  </div>
                  
                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      {uploadedImages.map((file, index) => (
                        <div key={index} className="relative">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Upload ${index + 1}`}
                            className="w-full h-20 object-cover rounded"
                          />
                          <Button
                            size="sm"
                            variant="destructive"
                            className="absolute top-1 right-1 h-6 w-6 p-0"
                            onClick={() => removeImage(index)}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {uploadedImages.length > 0 && (
                    <Button 
                      onClick={handleImageAnalysis} 
                      disabled={isAnalyzing}
                      className="w-full"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Analyzuji...
                        </>
                      ) : (
                        <>
                          <ImageIcon className="h-4 w-4 mr-2" />
                          Analyzovat obrázky
                        </>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {isAnalyzing && (
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Průběh analýzy</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
          </TabsContent>

          <TabsContent value="config" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Základní nastavení</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Jazyk</Label>
                    <select
                      className="w-full p-2 border rounded"
                      value={agentConfig.language}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, language: e.target.value as 'cs' | 'sk' | 'en' }))}
                    >
                      <option value="cs">Čeština</option>
                      <option value="sk">Slovenština</option>
                      <option value="en">Angličtina</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Styl komunikace</Label>
                    <select
                      className="w-full p-2 border rounded"
                      value={agentConfig.tone}
                      onChange={(e) => setAgentConfig(prev => ({ ...prev, tone: e.target.value as 'professional' | 'casual' | 'enthusiastic' | 'persuasive' | 'custom' }))}
                    >
                      <option value="professional">Profesionální</option>
                      <option value="casual">Neformální</option>
                      <option value="enthusiastic">Nadšený</option>
                      <option value="persuasive">Přesvědčivý</option>
                      <option value="custom">Vlastní</option>
                    </select>
                  </div>
                  {agentConfig.tone === 'custom' && (
                    <div className="space-y-2">
                      <Label>Vlastní styl komunikace</Label>
                      <Textarea
                        placeholder="Popište, jakým stylem má agent komunikovat (např. 'Pište krátce a jasně, používejte emoji')"
                        value={agentConfig.customTone || ''}
                        onChange={(e) => setAgentConfig(prev => ({ ...prev, customTone: e.target.value }))}
                        rows={3}
                      />
                    </div>
                  )}
                  
                  {/* Pokročilé funkce info */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 mt-6">
                    <h4 className="font-medium text-blue-900 mb-2">Automatické funkce</h4>
                    <div className="space-y-2 text-sm text-blue-800">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>SEO optimalizace titulků a popisů</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Cenová analýza a doporučení</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Průzkum trhu a konkurence</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kanály</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Bazoš</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('bazos')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'bazos'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'bazos') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Sbazar</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('sbazar')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'sbazar'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'sbazar') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Facebook Marketplace</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('facebook')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'facebook'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'facebook') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Google Ads</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('google')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'google'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'google') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>LinkedIn</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('linkedin')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'linkedin'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'linkedin') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Instagram</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('instagram')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'instagram'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'instagram') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Pinterest</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('pinterest')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'pinterest'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'pinterest') }));
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>TikTok</Label>
                      <input
                        type="checkbox"
                        checked={agentConfig.platforms.includes('tiktok')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setAgentConfig(prev => ({ ...prev, platforms: [...prev.platforms, 'tiktok'] }));
                          } else {
                            setAgentConfig(prev => ({ ...prev, platforms: prev.platforms.filter(p => p !== 'tiktok') }));
                          }
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-500 mt-4">
                    Vyberte kanály, pro které chcete generovat inzeráty. Každý kanál má své specifické optimalizace.
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => {
                if (agentConfig.platforms.length === 0) {
                  toast({
                    title: "Chyba",
                    description: "Vyberte alespoň jeden kanál pro generování inzerátů",
                    variant: "destructive"
                  });
                  return;
                }
                setActiveTab('results');
                toast({
                  title: "Úspěch",
                  description: "Konfigurace uložena a inzeráty vygenerovány!"
                });
              }}
            >
              <Play className="h-4 w-4 mr-2" />
              Vygenerovat
            </Button>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {analysisResults ? (
              <div className="space-y-6">
                {/* Přehled produktu */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-600" />
                      Analýza produktu
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-4">{analysisResults.productAnalysis.title}</h3>
                        <p className="text-gray-600 mb-4">{analysisResults.productAnalysis.description}</p>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Kategorie:</span>
                            <Badge variant="secondary">{analysisResults.productAnalysis.category}</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Stav:</span>
                            <Badge variant="outline">{analysisResults.productAnalysis.condition}</Badge>
                          </div>
                          {analysisResults.productAnalysis.price && (
                            <div className="flex justify-between">
                              <span className="text-gray-500">Cena:</span>
                              <span className="font-semibold">{analysisResults.productAnalysis.price.toLocaleString()} Kč</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3">Odhad výsledků:</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <span className="text-green-700">Zobrazení/týden</span>
                            <span className="font-semibold text-green-800">{analysisResults.estimatedResults.viewsPerWeek}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                            <span className="text-blue-700">Dotazy/týden</span>
                            <span className="font-semibold text-blue-800">{analysisResults.estimatedResults.inquiriesPerWeek}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                            <span className="text-purple-700">Prodáno během</span>
                            <span className="font-semibold text-purple-800">{analysisResults.estimatedResults.soldInDays} dnů</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Generované inzeráty */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                      Generované inzeráty
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysisResults.generatedAds.map((ad, index) => (
                        <div key={index} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-semibold text-xs">{ad.platform.slice(0, 2).toUpperCase()}</span>
                              </div>
                              <div>
                                <h4 className="font-semibold capitalize">{ad.platform}</h4>
                                <p className="text-sm text-gray-500">{ad.category}</p>
                              </div>
                            </div>
                            
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => copyToClipboard(`${ad.title}\n\n${ad.description}\n\nCena: ${ad.price} Kč`)}
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Kopírovat
                            </Button>
                          </div>
                          
                          <div className="space-y-2">
                            <div>
                              <Label className="text-sm font-medium text-gray-700">Titulek:</Label>
                              <p className="font-semibold">{ad.title}</p>
                            </div>
                            
                            <div>
                              <Label className="text-sm font-medium text-gray-700">Popis:</Label>
                              <p className="text-gray-600 whitespace-pre-line">{ad.description}</p>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <Label className="text-sm font-medium text-gray-700">Cena:</Label>
                                <span className="ml-2 font-semibold text-green-600">{ad.price.toLocaleString()} Kč</span>
                              </div>
                              
                              {ad.hashtags && ad.hashtags.length > 0 && (
                                <div className="flex gap-1 flex-wrap">
                                  {ad.hashtags.map((hashtag, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">
                                      {hashtag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Akční tlačítka */}
                <div className="flex gap-4">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <Download className="h-4 w-4 mr-2" />
                    Exportovat inzeráty
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setAnalysisResults(null);
                    setUploadedImages([]);
                    setProductUrl('');
                    setActiveTab('input');
                  }}>
                    Nová analýza
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Žádné výsledky</h3>
                <p className="text-gray-600">
                  Nejprve analyzujte produkt pomocí URL nebo fotografií.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Historie analýz</h3>
              <p className="text-gray-600">
                Zde se zobrazí vaše předchozí analýzy produktů.
              </p>
            </div>
          </TabsContent>
        </CardContent>
      </Card>
      </Tabs>
    </div>
  );
};

export default MarketplaceProdejceAgent; 