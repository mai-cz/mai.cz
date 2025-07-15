import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Calendar, 
  ArrowLeft,
  Star,
  TrendingUp,
  Clock,
  Target,
  Tag,
  ImageIcon,
  ExternalLink,
  CheckCircle,
  Eye,
  Share2,
  Copy
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { extractProductName, extractProductDescription, extractProductImage, extractProductPrice } from '@/utils/marketplaceDataUtils';
import { markdownToHtml } from '@/utils/markdown';
import PlatformPreview from '@/components/dashboard/marketplace/PlatformPreview';

interface AnalysisData {
  id: string;
  product_name: string;
  product_analysis: any;
  generated_ads: any;
  agent_config: any;
  generated_platforms: any;
  estimated_results: any;
  recommendations: any;
  uploaded_images: any;
  analysis_type: 'image' | 'url';
  created_at: string;
  user_id: string;
}

const MarketplaceAnalysisDetail: React.FC = () => {
  const { analysisId } = useParams<{ analysisId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalysis = async () => {
      if (!analysisId) {
        setError('ID analýzy není specifikováno');
        setLoading(false);
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          setError('Musíte být přihlášeni pro zobrazení analýzy');
          setLoading(false);
          return;
        }

        // Load analysis from database
        const { data, error: dbError } = await supabase
          .from('marketplace_analysis_history')
          .select('*')
          .eq('id', analysisId)
          .eq('user_id', session.user.id) // Only user's own analyses
          .single();

        if (dbError || !data) {
          setError('Analýza nebyla nalezena nebo k ní nemáte přístup');
          setLoading(false);
          return;
        }

        setAnalysisData(data as AnalysisData);
        setLoading(false);
      } catch (err) {
        console.error('Error loading analysis:', err);
        setError('Nastala chyba při načítání analýzy');
        setLoading(false);
      }
    };

    loadAnalysis();
  }, [analysisId]);

  const copyAnalysisUrl = () => {
    const url = `${window.location.origin}/marketplace/analysis/${analysisId}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "URL zkopírováno",
      description: "URL analýzy bylo zkopírováno do schránky"
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Načítá se analýza...</p>
        </div>
      </div>
    );
  }

  if (error || !analysisData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold mb-2">Analýza nenalezena</h1>
          <p className="text-muted-foreground mb-6">{error || 'Neplatný odkaz'}</p>
          <Button onClick={() => navigate('/dashboard')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Zpět na hlavní stránku
          </Button>
        </div>
      </div>
    );
  }

  const productName = extractProductName(analysisData.product_analysis);
  const productDescription = extractProductDescription(analysisData.product_analysis);
  const productImage = extractProductImage(analysisData.product_analysis);
  const productPrice = extractProductPrice(analysisData.product_analysis);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/dashboard/monstera')}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Zpět na Monstera agent
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div>
                <h1 className="text-lg font-semibold">Detail analýzy</h1>
                <p className="text-sm text-muted-foreground">
                  Vytvořeno {new Date(analysisData.created_at).toLocaleDateString('cs-CZ')}
                </p>
              </div>
            </div>
            
            <Button variant="outline" size="sm" onClick={copyAnalysisUrl} className="gap-2">
              <Share2 className="h-4 w-4" />
              Kopírovat URL
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Analýza produktu
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  {productImage && (
                    <div className="flex-shrink-0">
                      <img 
                        src={productImage} 
                        alt={productName}
                        className="w-20 h-20 object-cover rounded-lg border"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold mb-2">{productName}</h3>
                    {productDescription && (
                      <div 
                        className="text-muted-foreground text-sm leading-relaxed prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: markdownToHtml(productDescription) }}
                      />
                    )}
                    {productPrice && (
                      <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">
                              Odhadovaná cena
                            </p>
                            <div className="text-2xl font-bold text-green-800 dark:text-green-200">
                              {productPrice}
                            </div>
                          </div>
                          <div className="w-12 h-12 bg-green-500/10 dark:bg-green-400/20 rounded-full flex items-center justify-center">
                            <Tag className="w-6 h-6 text-green-600 dark:text-green-400" />
                          </div>
                        </div>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                          Cena byla automaticky odhadnuta na základě analýzy
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Generated Ads */}
            {analysisData.generated_ads && analysisData.generated_ads.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExternalLink className="h-5 w-5" />
                    Vygenerované inzeráty
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {analysisData.generated_ads.map((ad: any, index: number) => (
                      <div key={index} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{ad.platform || `Inzerát ${index + 1}`}</Badge>
                          <div className="flex items-center gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm" className="text-sm">
                                  <Eye className="h-4 w-4 mr-1" />
                                  Náhled
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-primary rounded text-white flex items-center justify-center font-bold text-xs">
                                      {ad.platform ? ad.platform.charAt(0).toUpperCase() : 'A'}
                                    </div>
                                    Náhled inzerátu - {ad.platform || 'Platforma'}
                                  </DialogTitle>
                                </DialogHeader>
                                <div className="mt-4">
                                  <div className="flex justify-center">
                                    <PlatformPreview 
                                      ad={ad}
                                      onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                                      onShare={() => {}}
                                    />
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => {
                                navigator.clipboard.writeText(ad.description || ad.title);
                                toast({
                                  title: "Zkopírováno!",
                                  description: "Text inzerátu byl zkopírován do schránky"
                                });
                              }}
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Kopírovat
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-medium">{ad.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(ad.description) }}></p>
                          {ad.price && (
                            <p className="text-sm font-medium text-green-600">{ad.price}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Analysis Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informace o analýze</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Datum vytvoření</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(analysisData.created_at).toLocaleDateString('cs-CZ', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Typ analýzy</p>
                    <p className="text-sm text-muted-foreground">
                      {analysisData.analysis_type === 'image' ? 'Analýza obrázku' : 'Analýza URL'}
                    </p>
                  </div>
                </div>

                {analysisData.generated_platforms && (
                  <div className="flex items-start gap-3">
                    <Target className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium mb-2">Platformy</p>
                      <div className="flex flex-wrap gap-1">
                        {analysisData.generated_platforms.map((platform: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {platform}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Estimated Results */}
            {analysisData.estimated_results && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Odhadované výsledky
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(analysisData.estimated_results).map(([key, value]: [string, any]) => {
                    // Translate English keys to Czech
                    const translateKey = (key: string): string => {
                      const translations: Record<string, string> = {
                        'viewsPerWeek': 'Zhlédnutí za týden',
                        'inquiriesPerWeek': 'Dotazy za týden', 
                        'soldInDays': 'Prodáno do (dnů)',
                        'averageViews': 'Průměrná zhlédnutí',
                        'estimatedSales': 'Odhadované prodeje',
                        'timeToSell': 'Doba k prodeji',
                        'interest_rate': 'Míra zájmu',
                        'conversion_rate': 'Míra konverze',
                        'competition_level': 'Úroveň konkurence'
                      };
                      
                      return translations[key] || key.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim();
                    };

                    return (
                      <div key={key} className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">
                          {translateKey(key)}
                        </span>
                        <span className="text-sm font-medium">
                          {typeof value === 'number' ? value.toLocaleString('cs-CZ') : value}
                        </span>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            )}

            {/* Back to Agent */}
            <Card>
              <CardContent className="pt-6">
                <Button 
                  className="w-full gap-2" 
                  onClick={() => navigate(`/dashboard/monstera?loadAnalysis=${analysisId}`)}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Otevřít v Monstera Agent
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceAnalysisDetail; 