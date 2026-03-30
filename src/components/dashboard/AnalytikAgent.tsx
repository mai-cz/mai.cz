import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { useCredits } from '@/hooks/use-credits';
import { useAuth } from '@/hooks/use-auth';
import { useUserRoles } from '@/hooks/useUserRoles';
import { supabase } from '@/lib/supabase';
import { 
  Globe, Link2, Eye, Loader2, CheckCircle, AlertCircle,
  Clock, Target, Lightbulb, History, Trash2, Sparkles, 
  ChevronDown, Building2, MapPin, Phone, Mail, Users,
  Award, Briefcase, Monitor, Smartphone, Tablet, Download,
  ExternalLink, Copy, ArrowLeft, FileJson, MoreVertical
} from 'lucide-react';
import { 
  AnalytikAgentProps, 
  BusinessAnalysis, 
  Screenshot, 
  AnalysisOutput,
  AnalysisHistoryRecord 
} from '@/types/analytik-agent';

const AnalytikAgent: React.FC<AnalytikAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('input');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  
  // Input state
  const [urls, setUrls] = useState<string[]>(['']);
  const [captureScreenshots, setCaptureScreenshots] = useState(true);
  const [screenshotDevices, setScreenshotDevices] = useState<('desktop' | 'mobile' | 'tablet')[]>(['desktop', 'mobile']);
  const [analysisDepth, setAnalysisDepth] = useState<'basic' | 'detailed' | 'comprehensive'>('detailed');
  
  // Results state
  const [analysisResult, setAnalysisResult] = useState<AnalysisOutput | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<Screenshot | null>(null);
  
  // History state
  const [history, setHistory] = useState<AnalysisHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyPage, setHistoryPage] = useState(0);
  const [historyHasMore, setHistoryHasMore] = useState(true);
  const HISTORY_PAGE_SIZE = 20;
  
  // Collapsible sections
  const [isContactOpen, setIsContactOpen] = useState(true);
  const [isServicesOpen, setIsServicesOpen] = useState(true);
  const [isUspOpen, setIsUspOpen] = useState(true);
  const [isProcessOpen, setIsProcessOpen] = useState(false);
  const [isScreenshotsOpen, setIsScreenshotsOpen] = useState(true);
  const [isSitemapOpen, setIsSitemapOpen] = useState(true);
  const [isRawAiOpen, setIsRawAiOpen] = useState(false);
  const [isRawHtmlOpen, setIsRawHtmlOpen] = useState(false);

  const { toast } = useToast();
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const { isAdmin } = useUserRoles();

  // Load history on mount
  useEffect(() => {
    if (user && activeTab === 'history') {
      setHistoryPage(0);
      loadHistory(0, false);
    }
  }, [user, activeTab]);

  const addUrlField = () => {
    setUrls([...urls, '']);
  };

  const removeUrlField = (index: number) => {
    if (urls.length > 1) {
      setUrls(urls.filter((_, i) => i !== index));
    }
  };

  const updateUrl = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const toggleDevice = (device: 'desktop' | 'mobile' | 'tablet') => {
    if (screenshotDevices.includes(device)) {
      setScreenshotDevices(screenshotDevices.filter(d => d !== device));
    } else {
      setScreenshotDevices([...screenshotDevices, device]);
    }
  };

  const handleAnalyze = async () => {
    if (!user) {
      toast({
        title: "Přihlášení vyžadováno",
        description: "Pro použití AI Analytika se musíte přihlásit",
        variant: "destructive"
      });
      return;
    }

    const validUrls = urls
      .filter(url => url.trim() !== '')
      .map(url => {
        const trimmedUrl = url.trim();
        // Automaticky přidej https:// pokud chybí protokol
        if (!trimmedUrl.startsWith('http://') && !trimmedUrl.startsWith('https://')) {
          return `https://${trimmedUrl}`;
        }
        return trimmedUrl;
      });

    if (validUrls.length === 0) {
      toast({
        title: "Chyba",
        description: "Zadejte alespoň jednu URL",
        variant: "destructive"
      });
      return;
    }

    // Validace URL formátu
    const invalidUrls = validUrls.filter(url => {
      try {
        new URL(url);
        return false;
      } catch {
        return true;
      }
    });

    if (invalidUrls.length > 0) {
      toast({
        title: "Neplatné URL",
        description: `Některé URL nejsou platné: ${invalidUrls.join(', ')}`,
        variant: "destructive"
      });
      return;
    }

    // Výpočet kreditů (admin neplatí)
    const baseCredits = 10;
    const screenshotCredits = captureScreenshots ? screenshotDevices.length * validUrls.length * 2 : 0;
    const depthMultiplier = analysisDepth === 'basic' ? 1 : analysisDepth === 'detailed' ? 1.5 : 2;
    const totalCredits = Math.ceil((baseCredits + screenshotCredits) * depthMultiplier);

    if (!isAdmin && !hasCredits(totalCredits)) {
      toast({
        title: "Nedostatek kreditů",
        description: `Pro tuto analýzu potřebujete ${totalCredits} kreditů`,
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    setCurrentStep('Příprava analýzy...');

    try {
      // Simulace progress
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 5, 90));
      }, 500);

      setCurrentStep('Scraping webových stránek...');
      
      const { data, error } = await supabase.functions.invoke('ai-agent-analytik', {
        body: {
          urls: validUrls,
          user_id: user.id,
          capture_screenshots: captureScreenshots,
          screenshot_devices: screenshotDevices,
          analysis_depth: analysisDepth
        }
      });

      clearInterval(progressInterval);

      if (error) {
        throw new Error(error.message || 'Chyba při analýze');
      }

      if (!data.success) {
        throw new Error(data.error || 'Analýza selhala');
      }

      // Odečtení kreditů (admin neplatí)
      if (!isAdmin) {
        await deductCredits(totalCredits, 'AI Analytik - Business analýza');
      }

      setProgress(100);
      setCurrentStep('Analýza dokončena!');
      
      setAnalysisResult({
        id: data.analysis_id,
        business_analysis: data.business_analysis,
        screenshots: data.screenshots || [],
        source_urls: validUrls,
        analysis_metadata: data.metadata,
        created_at: new Date().toISOString()
      });

      setActiveTab('results');

      toast({
        title: "Analýza dokončena",
        description: `Firma ${data.business_analysis.business_name} byla úspěšně analyzována`,
      });

    } catch (error: any) {
      console.error('Analysis error:', error);
      toast({
        title: "Chyba při analýze",
        description: error.message || 'Něco se pokazilo',
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
      setCurrentStep('');
    }
  };

  const loadHistory = async (page: number = 0, append: boolean = false) => {
    if (!user) return;

    setHistoryLoading(true);
    try {
      const from = page * HISTORY_PAGE_SIZE;
      const to = from + HISTORY_PAGE_SIZE - 1;

      let query = supabase
        .from('business_analyses')
        .select('*')
        .order('created_at', { ascending: false })
        .range(from, to);

      if (!isAdmin) {
        query = query.eq('user_id', user.id);
      }

      const { data, error } = await query;

      if (error) throw error;

      const historyRecords: AnalysisHistoryRecord[] = (data || []).map(record => ({
        id: record.id,
        user_id: record.user_id,
        business_name: record.business_name,
        industry: record.industry,
        source_urls: record.source_urls,
        screenshot_count: record.screenshot_count,
        created_at: record.created_at,
        analysis_data: {
          id: record.id,
          business_analysis: record.analysis_data as BusinessAnalysis,
          screenshots: [],
          source_urls: record.source_urls,
          analysis_metadata: record.analysis_metadata,
          created_at: record.created_at
        }
      }));

      setHistoryHasMore(historyRecords.length === HISTORY_PAGE_SIZE);

      if (append) {
        setHistory(prev => [...prev, ...historyRecords]);
      } else {
        setHistory(historyRecords);
      }
    } catch (error: any) {
      console.error('Error loading history:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst historii",
        variant: "destructive"
      });
    } finally {
      setHistoryLoading(false);
    }
  };

  const loadMoreHistory = () => {
    const nextPage = historyPage + 1;
    setHistoryPage(nextPage);
    loadHistory(nextPage, true);
  };

  const loadAnalysisFromHistory = async (historyRecord: AnalysisHistoryRecord) => {
    try {
      // Load screenshots
      const { data: screenshots, error } = await supabase
        .from('business_screenshots')
        .select('*')
        .eq('analysis_id', historyRecord.id);

      if (error) throw error;

      const screenshotData: Screenshot[] = (screenshots || []).map(ss => ({
        id: ss.id,
        url: ss.url,
        page_type: ss.page_type as any,
        device_type: ss.device_type as any,
        storage_url: ss.storage_url,
        width: ss.width,
        height: ss.height,
        created_at: ss.created_at
      }));

      setAnalysisResult({
        ...historyRecord.analysis_data,
        screenshots: screenshotData
      });

      setActiveTab('results');
    } catch (error: any) {
      console.error('Error loading analysis:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst analýzu",
        variant: "destructive"
      });
    }
  };

  const deleteAnalysis = async (analysisId: string) => {
    try {
      const { error } = await supabase
        .from('business_analyses')
        .delete()
        .eq('id', analysisId);

      if (error) throw error;

      setHistory(history.filter(h => h.id !== analysisId));
      
      toast({
        title: "Smazáno",
        description: "Analýza byla úspěšně smazána",
      });
    } catch (error: any) {
      console.error('Error deleting analysis:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat analýzu",
        variant: "destructive"
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Zkopírováno",
      description: "Text byl zkopírován do schránky",
    });
  };

  const downloadAsJson = () => {
    if (!analysisResult) return;

    // Vytvoř kompletní export se všemi daty
    const completeExport = {
      analysis_id: analysisResult.id,
      created_at: analysisResult.created_at,
      business_analysis: analysisResult.business_analysis,
      source_urls: analysisResult.source_urls,
      screenshots: analysisResult.screenshots.map(ss => ({
        url: ss.url,
        page_type: ss.page_type,
        device_type: ss.device_type,
        storage_url: ss.storage_url,
        width: ss.width,
        height: ss.height
      })),
      sitemap: {
        total_pages_discovered: analysisResult.analysis_metadata.total_pages_discovered,
        total_pages_analyzed: analysisResult.analysis_metadata.total_pages_analyzed,
        discovered_urls: analysisResult.analysis_metadata.discovered_urls || []
      },
      metadata: {
        scraped_content_length: analysisResult.analysis_metadata.scraped_content_length,
        analysis_time_ms: analysisResult.analysis_metadata.analysis_time,
        confidence_score: analysisResult.analysis_metadata.confidence_score,
        last_updated: analysisResult.analysis_metadata.last_updated
      },
      raw_ai_response: analysisResult.analysis_metadata.raw_ai_response,
      raw_html_content: analysisResult.analysis_metadata.raw_html_content
    };

    const dataStr = JSON.stringify(completeExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${analysisResult.business_analysis.business_name.replace(/[^a-z0-9]/gi, '_')}_complete_export.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Export dokončen",
      description: "Kompletní data byla stažena jako JSON",
    });
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Analytik</h1>
            <p className="text-muted-foreground">
              Automatická analýza firem z webových stránek
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge variant="secondary">
            <Sparkles className="w-3 h-3 mr-1" />
            AI-powered
          </Badge>
          <Badge variant="secondary">
            <Globe className="w-3 h-3 mr-1" />
            Web scraping
          </Badge>
          <Badge variant="secondary">
            <Monitor className="w-3 h-3 mr-1" />
            Screenshots
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!analysisResult}>
            <Eye className="w-4 h-4 mr-2" />
            Výsledky
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        {/* INPUT TAB */}
        <TabsContent value="input" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Webové stránky k analýze
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {urls.map((url, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="https://example.com"
                      value={url}
                      onChange={(e) => updateUrl(index, e.target.value)}
                      className="flex-1"
                    />
                    {urls.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeUrlField(index)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={addUrlField}
                className="w-full"
              >
                <Link2 className="w-4 h-4 mr-2" />
                Přidat další URL
              </Button>

              <div className="pt-4 border-t">
                <Label className="text-base font-semibold mb-3 block">
                  Nastavení analýzy
                </Label>

                <div className="space-y-4">
                  {/* Hloubka analýzy */}
                  <div>
                    <Label className="mb-2 block">Hloubka analýzy</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'basic', label: 'Základní', credits: '1x' },
                        { value: 'detailed', label: 'Detailní', credits: '1.5x' },
                        { value: 'comprehensive', label: 'Komplexní', credits: '2x' }
                      ].map(option => (
                        <Button
                          key={option.value}
                          variant={analysisDepth === option.value ? 'default' : 'outline'}
                          onClick={() => setAnalysisDepth(option.value as any)}
                          className="flex flex-col h-auto py-3"
                        >
                          <span className="font-semibold">{option.label}</span>
                          <span className="text-xs opacity-70">{option.credits}</span>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Screenshots */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Vytvořit screenshoty</Label>
                      <Button
                        variant={captureScreenshots ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCaptureScreenshots(!captureScreenshots)}
                      >
                        {captureScreenshots ? 'Ano' : 'Ne'}
                      </Button>
                    </div>

                    {captureScreenshots && (
                      <div>
                        <Label className="text-sm mb-2 block">Zařízení</Label>
                        <div className="flex gap-2">
                          {[
                            { value: 'desktop', icon: Monitor, label: 'Desktop' },
                            { value: 'mobile', icon: Smartphone, label: 'Mobil' },
                            { value: 'tablet', icon: Tablet, label: 'Tablet' }
                          ].map(device => (
                            <Button
                              key={device.value}
                              variant={screenshotDevices.includes(device.value as any) ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => toggleDevice(device.value as any)}
                            >
                              <device.icon className="w-4 h-4 mr-1" />
                              {device.label}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Cost estimate */}
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-base">
                    {Math.ceil((10 + (captureScreenshots ? screenshotDevices.length * urls.filter(u => u.trim()).length * 2 : 0)) * (analysisDepth === 'basic' ? 1 : analysisDepth === 'detailed' ? 1.5 : 2))} kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || urls.filter(u => u.trim()).length === 0}
                className="w-full"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzuji...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Spustit analýzu
                  </>
                )}
              </Button>

              {isAnalyzing && (
                <div className="space-y-2">
                  <Progress value={progress} />
                  <p className="text-sm text-center text-muted-foreground">
                    {currentStep}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Info card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="w-5 h-5" />
                Jak to funguje?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Scraping webových stránek</p>
                  <p className="text-sm text-muted-foreground">
                    Stáhneme obsah všech zadaných URL adres
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">Vytvoření screenshotů</p>
                  <p className="text-sm text-muted-foreground">
                    Zachytíme vzhled stránek pro desktop i mobil
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">AI analýza dat</p>
                  <p className="text-sm text-muted-foreground">
                    Claude AI extrahuje strukturovaná data o firmě
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <div>
                  <p className="font-medium">Zobrazení výsledků</p>
                  <p className="text-sm text-muted-foreground">
                    Přehledné zobrazení všech informací v UI
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* RESULTS TAB */}
        <TabsContent value="results" className="space-y-6">
          {analysisResult && (
            <>
              {/* Header with actions */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">
                        {analysisResult.business_analysis.business_name}
                      </h2>
                      <div className="flex gap-2 flex-wrap">
                        <Badge variant="secondary">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {analysisResult.business_analysis.industry}
                        </Badge>
                        {analysisResult.business_analysis.location && (
                          <Badge variant="secondary">
                            <MapPin className="w-3 h-3 mr-1" />
                            {analysisResult.business_analysis.location}
                          </Badge>
                        )}
                        <Badge variant="secondary">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(analysisResult.created_at).toLocaleDateString('cs-CZ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadAsJson}
                        className="gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Export
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const completeExport = {
                            analysis_id: analysisResult.id,
                            created_at: analysisResult.created_at,
                            business_analysis: analysisResult.business_analysis,
                            source_urls: analysisResult.source_urls,
                            screenshots: analysisResult.screenshots.map(ss => ({
                              url: ss.url,
                              page_type: ss.page_type,
                              device_type: ss.device_type,
                              storage_url: ss.storage_url,
                              width: ss.width,
                              height: ss.height
                            })),
                            sitemap: {
                              total_pages_discovered: analysisResult.analysis_metadata.total_pages_discovered,
                              total_pages_analyzed: analysisResult.analysis_metadata.total_pages_analyzed,
                              discovered_urls: analysisResult.analysis_metadata.discovered_urls || []
                            },
                            metadata: {
                              scraped_content_length: analysisResult.analysis_metadata.scraped_content_length,
                              analysis_time_ms: analysisResult.analysis_metadata.analysis_time,
                              confidence_score: analysisResult.analysis_metadata.confidence_score,
                              last_updated: analysisResult.analysis_metadata.last_updated
                            },
                            raw_ai_response: analysisResult.analysis_metadata.raw_ai_response,
                            raw_html_content: analysisResult.analysis_metadata.raw_html_content
                          };
                          copyToClipboard(JSON.stringify(completeExport, null, 2));
                        }}
                        className="gap-2"
                      >
                        <Copy className="w-4 h-4" />
                        Kopírovat vše
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(JSON.stringify(analysisResult.business_analysis, null, 2))}
                        className="gap-2"
                      >
                        <FileJson className="w-4 h-4" />
                        Kopírovat analýzu
                      </Button>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Nalezeno stránek</p>
                      <p className="text-lg font-bold text-blue-600">
                        {analysisResult.analysis_metadata.total_pages_discovered || analysisResult.analysis_metadata.total_pages_analyzed}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Analyzováno</p>
                      <p className="text-lg font-bold text-green-600">
                        {analysisResult.analysis_metadata.total_pages_analyzed}
                      </p>
                    </div>
                    {analysisResult.analysis_metadata.scraped_content_length && (
                      <div>
                        <p className="text-xs text-muted-foreground">Scraping data</p>
                        <p className="text-lg font-bold text-cyan-600">
                          {(analysisResult.analysis_metadata.scraped_content_length / 1000).toFixed(0)}K
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-muted-foreground">Screenshoty</p>
                      <p className="text-lg font-bold text-purple-600">
                        {analysisResult.screenshots.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Čas analýzy</p>
                      <p className="text-lg font-bold text-orange-600">
                        {Math.round(analysisResult.analysis_metadata.analysis_time / 1000)}s
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Důvěryhodnost</p>
                      <p className="text-lg font-bold text-emerald-600">
                        {analysisResult.analysis_metadata.confidence_score}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Collapsible open={isContactOpen} onOpenChange={setIsContactOpen}>
                <Card>
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Phone className="w-5 h-5" />
                          Kontaktní údaje
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="space-y-3">
                      {analysisResult.business_analysis.contact.phone && (
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span>{analysisResult.business_analysis.contact.phone}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.phone!)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.email && (
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span>{analysisResult.business_analysis.contact.email}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.email!)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.address && (
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{analysisResult.business_analysis.contact.address}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.address!)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.website && (
                        <div className="flex items-center gap-3">
                          <Globe className="w-4 h-4 text-muted-foreground" />
                          <a 
                            href={analysisResult.business_analysis.contact.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {analysisResult.business_analysis.contact.website}
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(analysisResult.business_analysis.contact.website, '_blank')}
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.social_media && 
                       Object.keys(analysisResult.business_analysis.contact.social_media).length > 0 && (
                        <div className="pt-3 border-t">
                          <Label className="text-sm mb-2 block">Sociální sítě</Label>
                          <div className="space-y-2">
                            {Object.entries(analysisResult.business_analysis.contact.social_media).map(([platform, url]) => (
                              <div key={platform} className="flex items-center gap-3">
                                <span className="text-sm capitalize w-24">{platform}:</span>
                                <a 
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-blue-600 hover:underline flex-1"
                                >
                                  {url}
                                </a>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => window.open(url, '_blank')}
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              {/* Services */}
              <Collapsible open={isServicesOpen} onOpenChange={setIsServicesOpen}>
                <Card>
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Briefcase className="w-5 h-5" />
                          Služby a produkty
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {analysisResult.business_analysis.services.map((service, index) => {
                          const serviceName = typeof service === 'string' ? service : service.name;
                          const serviceDesc = typeof service === 'object' && service.description ? service.description : null;
                          
                          return (
                            <div key={index} className="flex items-start gap-2 p-3 bg-muted rounded-lg">
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="text-sm font-medium">{serviceName}</span>
                                {serviceDesc && <p className="text-xs text-muted-foreground mt-1">{serviceDesc}</p>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              {/* USP */}
              <Collapsible open={isUspOpen} onOpenChange={setIsUspOpen}>
                <Card>
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          Konkurenční výhody (USP)
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isUspOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent>
                      <div className="space-y-2">
                        {analysisResult.business_analysis.usp.map((usp, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
                            <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{usp}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              {/* Process */}
              {analysisResult.business_analysis.process && analysisResult.business_analysis.process.length > 0 && (
                <Collapsible open={isProcessOpen} onOpenChange={setIsProcessOpen}>
                  <Card>
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Target className="w-5 h-5" />
                            Proces / Postup práce
                          </span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isProcessOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="space-y-3">
                          {analysisResult.business_analysis.process.map((step, index) => {
                            const stepTitle = typeof step === 'string' ? step : step.title;
                            const stepDesc = typeof step === 'object' && step.description ? step.description : null;
                            
                            return (
                              <div key={index} className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{stepTitle}</p>
                                  {stepDesc && <p className="text-xs text-muted-foreground mt-1">{stepDesc}</p>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )}

              {/* Screenshots */}
              {analysisResult.screenshots.length > 0 && (
                <Collapsible open={isScreenshotsOpen} onOpenChange={setIsScreenshotsOpen}>
                  <Card>
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Monitor className="w-5 h-5" />
                            Screenshoty ({analysisResult.screenshots.length})
                          </span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isScreenshotsOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {analysisResult.screenshots.map((screenshot, index) => (
                            <div 
                              key={index}
                              className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                              onClick={() => setSelectedScreenshot(screenshot)}
                            >
                              <img
                                src={screenshot.storage_url}
                                alt={`Screenshot ${screenshot.device_type}`}
                                className="w-full h-48 object-cover"
                              />
                              <div className="p-3 space-y-2">
                                <div className="flex items-center gap-2">
                                  {screenshot.device_type === 'desktop' && <Monitor className="w-4 h-4" />}
                                  {screenshot.device_type === 'mobile' && <Smartphone className="w-4 h-4" />}
                                  {screenshot.device_type === 'tablet' && <Tablet className="w-4 h-4" />}
                                  <span className="text-sm font-medium capitalize">
                                    {screenshot.device_type}
                                  </span>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {screenshot.page_type}
                                </Badge>
                                <p className="text-xs text-muted-foreground truncate">
                                  {screenshot.url}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )}

              {/* Sitemap / Discovered URLs */}
              {analysisResult.analysis_metadata?.discovered_urls && analysisResult.analysis_metadata.discovered_urls.length > 0 && (
                <Collapsible open={isSitemapOpen} onOpenChange={setIsSitemapOpen}>
                  <Card>
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Globe className="w-5 h-5" />
                            Struktura webu ({analysisResult.analysis_metadata.total_pages_discovered || analysisResult.analysis_metadata.discovered_urls.length} stránek)
                          </span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isSitemapOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground mb-4">
                            Analyzováno {analysisResult.analysis_metadata.total_pages_analyzed} z {analysisResult.analysis_metadata.total_pages_discovered} nalezených stránek
                          </p>
                          <div className="max-h-96 overflow-y-auto space-y-1">
                            {analysisResult.analysis_metadata.discovered_urls.map((url, index) => (
                              <div 
                                key={index} 
                                className="flex items-center gap-2 p-2 hover:bg-muted rounded text-sm group"
                              >
                                <Link2 className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                                <a 
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline flex-1 truncate"
                                  title={url}
                                >
                                  {url}
                                </a>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => window.open(url, '_blank')}
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )}

              {/* Additional Info */}
              {analysisResult.business_analysis.about && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="w-5 h-5" />
                      O firmě
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed">
                      {analysisResult.business_analysis.about}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Team */}
              {analysisResult.business_analysis.team && analysisResult.business_analysis.team.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Tým
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.team.map((member, index) => {
                        const memberName = typeof member === 'string' ? member : member.name;
                        const memberRole = typeof member === 'object' && member.role ? ` - ${member.role}` : '';
                        
                        return (
                          <Badge key={index} variant="secondary">
                            {memberName}{memberRole}
                          </Badge>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Certifications */}
              {analysisResult.business_analysis.certifications && analysisResult.business_analysis.certifications.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Certifikace a ocenění
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.certifications.map((cert, index) => (
                        <Badge key={index} variant="secondary" className="bg-yellow-100 dark:bg-yellow-900">
                          <Award className="w-3 h-3 mr-1" />
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Products */}
              {analysisResult.business_analysis.products && analysisResult.business_analysis.products.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5" />
                      Produkty
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {analysisResult.business_analysis.products.map((product, index) => {
                        const productName = typeof product === 'string' ? product : product.name;
                        const productDesc = typeof product === 'object' && product.description ? product.description : null;
                        
                        return (
                          <div key={index} className="flex items-start gap-2 p-3 bg-muted rounded-lg">
                            <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="text-sm font-medium">{productName}</span>
                              {productDesc && <p className="text-xs text-muted-foreground mt-1">{productDesc}</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Target Audience */}
              {analysisResult.business_analysis.target_audience && analysisResult.business_analysis.target_audience.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Cílová skupina
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.target_audience.map((audience, index) => {
                        const audienceName = typeof audience === 'string' ? audience : audience.segment;
                        
                        return (
                          <Badge key={index} variant="outline">
                            {audienceName}
                          </Badge>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Pricing */}
              {analysisResult.business_analysis.pricing && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Ceník
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysisResult.business_analysis.pricing.model && (
                      <div>
                        <span className="text-sm font-medium">Model: </span>
                        <span className="text-sm">{analysisResult.business_analysis.pricing.model}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.pricing.range && (
                      <div>
                        <span className="text-sm font-medium">Rozpětí: </span>
                        <span className="text-sm">{analysisResult.business_analysis.pricing.range}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Technologies */}
              {analysisResult.business_analysis.technologies && analysisResult.business_analysis.technologies.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Technologie a nástroje
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Partners */}
              {analysisResult.business_analysis.partners && analysisResult.business_analysis.partners.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Partneři
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.partners.map((partner, index) => (
                        <Badge key={index} variant="outline">
                          {partner}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Clients */}
              {analysisResult.business_analysis.clients && analysisResult.business_analysis.clients.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="w-5 h-5" />
                      Klienti a reference
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.clients.map((client, index) => (
                        <Badge key={index} variant="secondary">
                          {client}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Keywords */}
              {analysisResult.business_analysis.keywords && analysisResult.business_analysis.keywords.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Klíčová slova
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.business_analysis.keywords.map((keyword, index) => (
                        <Badge key={index} variant="outline" className="bg-blue-50 dark:bg-blue-950">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Statistics */}
              {analysisResult.business_analysis.stats && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Statistiky a čísla
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {analysisResult.business_analysis.stats.years_in_business && (
                        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg">
                          <div className="text-3xl font-bold text-blue-600">{analysisResult.business_analysis.stats.years_in_business}</div>
                          <div className="text-xs text-muted-foreground mt-1">let na trhu</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.clients_served && (
                        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg">
                          <div className="text-3xl font-bold text-green-600">{analysisResult.business_analysis.stats.clients_served}</div>
                          <div className="text-xs text-muted-foreground mt-1">spokojených klientů</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.projects_completed && (
                        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-lg">
                          <div className="text-3xl font-bold text-purple-600">{analysisResult.business_analysis.stats.projects_completed}</div>
                          <div className="text-xs text-muted-foreground mt-1">dokončených projektů</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.satisfaction_rate && (
                        <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 rounded-lg">
                          <div className="text-3xl font-bold text-orange-600">{analysisResult.business_analysis.stats.satisfaction_rate}</div>
                          <div className="text-xs text-muted-foreground mt-1">spokojenost</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Testimonials */}
              {analysisResult.business_analysis.testimonials && analysisResult.business_analysis.testimonials.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Reference a hodnocení
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {analysisResult.business_analysis.testimonials.map((testimonial, index) => (
                      <div key={index} className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
                        <p className="text-sm italic mb-2">"{testimonial.text}"</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">{testimonial.author}</p>
                            {testimonial.company && <p className="text-xs text-muted-foreground">{testimonial.company}</p>}
                          </div>
                          {testimonial.rating && (
                            <Badge variant="secondary" className="bg-yellow-100 dark:bg-yellow-900">
                              ⭐ {testimonial.rating}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* FAQ */}
              {analysisResult.business_analysis.faq && analysisResult.business_analysis.faq.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Často kladené otázky
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysisResult.business_analysis.faq.map((item, index) => (
                      <div key={index} className="p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium mb-2">❓ {item.question}</p>
                        <p className="text-sm text-muted-foreground">{item.answer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Raw AI Response - Debug Section */}
              {analysisResult.analysis_metadata?.raw_ai_response && (
                <Collapsible open={isRawAiOpen} onOpenChange={setIsRawAiOpen}>
                  <Card className="border-orange-200 bg-orange-50/50">
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-orange-100/50 transition-colors">
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-orange-700">
                            <Sparkles className="w-5 h-5" />
                            Raw AI Output (Debug)
                          </span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isRawAiOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                              Přímý výstup z AI modelu (Gemini 2.0 Flash)
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(analysisResult.analysis_metadata.raw_ai_response || '');
                                toast({ title: 'Zkopírováno do schránky' });
                              }}
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Kopírovat
                            </Button>
                          </div>
                          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
                            <pre className="text-xs font-mono whitespace-pre-wrap break-words">
                              {analysisResult.analysis_metadata.raw_ai_response}
                            </pre>
                          </div>
                          {analysisResult.analysis_metadata.scraped_content_length && (
                            <p className="text-xs text-muted-foreground">
                              Scraping stats: {analysisResult.analysis_metadata.scraped_content_length.toLocaleString()} znaků z {analysisResult.analysis_metadata.total_pages_analyzed} stránek
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )}

              {/* Raw HTML Content (Debug) */}
              {analysisResult.analysis_metadata.raw_html_content && (
                <Collapsible open={isRawHtmlOpen} onOpenChange={setIsRawHtmlOpen}>
                  <Card className="border-blue-200 bg-blue-50/50">
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-blue-100/50 transition-colors">
                        <CardTitle className="flex items-center justify-between text-blue-900">
                          <span className="flex items-center gap-2">
                            <FileJson className="w-5 h-5" />
                            Raw HTML Scrape Output (Debug)
                          </span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isRawHtmlOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                              Vyčištěný HTML obsah odeslaný do AI (bez tagů, scriptů, stylů)
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(analysisResult.analysis_metadata.raw_html_content || '');
                                toast({ title: 'Zkopírováno do schránky' });
                              }}
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Kopírovat
                            </Button>
                          </div>
                          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto max-h-96 overflow-y-auto">
                            <pre className="text-xs font-mono whitespace-pre-wrap break-words">
                              {analysisResult.analysis_metadata.raw_html_content}
                            </pre>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Celková délka: {analysisResult.analysis_metadata.raw_html_content.length.toLocaleString()} znaků
                          </p>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              )}

              {/* Additional Business Info */}
              {(analysisResult.business_analysis.founded_year || 
                analysisResult.business_analysis.company_size || 
                analysisResult.business_analysis.coverage_area ||
                analysisResult.business_analysis.delivery_time ||
                analysisResult.business_analysis.tagline ||
                analysisResult.business_analysis.value_proposition) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="w-5 h-5" />
                      Další informace
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysisResult.business_analysis.tagline && (
                      <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
                        <p className="text-sm font-medium text-center italic">"{analysisResult.business_analysis.tagline}"</p>
                      </div>
                    )}
                    {analysisResult.business_analysis.value_proposition && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm"><strong>Hodnotová nabídka:</strong> {analysisResult.business_analysis.value_proposition}</p>
                      </div>
                    )}
                    {analysisResult.business_analysis.founded_year && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm"><strong>Rok založení:</strong> {analysisResult.business_analysis.founded_year}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.company_size && (
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm"><strong>Velikost:</strong> {analysisResult.business_analysis.company_size}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.coverage_area && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm"><strong>Oblast působnosti:</strong> {analysisResult.business_analysis.coverage_area}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.delivery_time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm"><strong>Doba dodání:</strong> {analysisResult.business_analysis.delivery_time}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.languages && analysisResult.business_analysis.languages.length > 0 && (
                      <div className="flex items-start gap-2">
                        <Globe className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div>
                          <strong className="text-sm">Jazyky:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {analysisResult.business_analysis.languages.map((lang, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    {analysisResult.business_analysis.payment_methods && analysisResult.business_analysis.payment_methods.length > 0 && (
                      <div className="flex items-start gap-2">
                        <Target className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div>
                          <strong className="text-sm">Způsoby platby:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {analysisResult.business_analysis.payment_methods.map((method, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {method}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </TabsContent>

        {/* HISTORY TAB */}
        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Historie analýz
              </CardTitle>
            </CardHeader>
            <CardContent>
              {historyLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Zatím nemáte žádné analýzy
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {history.map((record) => (
                      <div
                        key={record.id}
                        className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">
                              {record.business_name}
                            </h3>
                            <div className="flex gap-2 flex-wrap mb-2">
                              <Badge variant="secondary" className="text-xs">
                                {record.industry}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {record.screenshot_count} screenshotů
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {new Date(record.created_at).toLocaleString('cs-CZ')}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => loadAnalysisFromHistory(record)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteAnalysis(record.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {historyHasMore && (
                    <div className="flex justify-center pt-4">
                      <Button
                        variant="outline"
                        onClick={loadMoreHistory}
                        disabled={historyLoading}
                      >
                        {historyLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Načítání...
                          </>
                        ) : (
                          <>Načíst starší ({history.length} načteno)</>
                        )}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Screenshot Preview Dialog */}
      {selectedScreenshot && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedScreenshot(null)}
        >
          <div className="max-w-6xl w-full bg-background rounded-lg overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                {selectedScreenshot.device_type === 'desktop' && <Monitor className="w-5 h-5" />}
                {selectedScreenshot.device_type === 'mobile' && <Smartphone className="w-5 h-5" />}
                {selectedScreenshot.device_type === 'tablet' && <Tablet className="w-5 h-5" />}
                <div>
                  <p className="font-semibold capitalize">{selectedScreenshot.device_type}</p>
                  <p className="text-xs text-muted-foreground">{selectedScreenshot.url}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedScreenshot(null)}
              >
                Zavřít
              </Button>
            </div>
            <div className="p-4 max-h-[80vh] overflow-auto">
              <img
                src={selectedScreenshot.storage_url}
                alt={`Screenshot ${selectedScreenshot.device_type}`}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalytikAgent;
