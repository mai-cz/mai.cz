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
    <div className="container mx-auto pb-6 px-4 max-w-7xl">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl px-5 py-3.5 mb-6 border border-gray-200 dark:border-gray-800 shadow-sm">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
              <Building2 className="w-5 h-5 text-white dark:text-gray-900" />
            </div>
            <div>
              <h1 className="text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em] leading-tight">AI Analytik</h1>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-tight">
                Automatická analýza firem z webových stránek
              </p>
            </div>
          </div>

          <div className="flex gap-1.5 flex-wrap">
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Sparkles className="w-2.5 h-2.5 mr-1" />
              AI-powered
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Globe className="w-2.5 h-2.5 mr-1" />
              Web scraping
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Monitor className="w-2.5 h-2.5 mr-1" />
              Screenshots
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700">
          <TabsTrigger value="input" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!analysisResult} className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Eye className="w-4 h-4 mr-2" />
            Výsledky
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        {/* INPUT TAB */}
        <TabsContent value="input" className="space-y-4">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10 pb-3">
              <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                </div>
                Webové stránky k analýze
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 relative z-10">
              <div className="space-y-2">
                {urls.map((url, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="https://example.com"
                      value={url}
                      onChange={(e) => updateUrl(index, e.target.value)}
                      className="flex-1 rounded-lg text-[12px] h-9"
                    />
                    {urls.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeUrlField(index)}
                        className="h-9 w-9 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={addUrlField}
                className="w-full rounded-lg text-[12px] font-normal h-9"
              >
                <Link2 className="w-3.5 h-3.5 mr-2" />
                Přidat další URL
              </Button>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <Label className="text-[12px] font-medium mb-2 block text-gray-950 dark:text-white">
                  Nastavení analýzy
                </Label>

                <div className="space-y-3">
                  {/* Hloubka analýzy */}
                  <div>
                    <Label className="mb-1.5 block text-[11px] font-medium text-gray-950 dark:text-white">Hloubka analýzy</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'basic', label: 'Základní', credits: '1x' },
                        { value: 'detailed', label: 'Detailní', credits: '1.5x' },
                        { value: 'comprehensive', label: 'Komplexní', credits: '2x' }
                      ].map(option => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setAnalysisDepth(option.value as any)}
                          className={`relative overflow-hidden px-2.5 py-2 rounded-lg border transition-all text-center ${
                            analysisDepth === option.value 
                              ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 border-transparent shadow-sm' 
                              : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <div className="text-[12px] font-semibold">{option.label}</div>
                          <div className={`text-[10px] ${analysisDepth === option.value ? 'opacity-90' : 'text-gray-600 dark:text-gray-400'}`}>{option.credits}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Screenshots */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-[11px] font-medium text-gray-950 dark:text-white">Vytvořit screenshoty</Label>
                      <button
                        type="button"
                        onClick={() => setCaptureScreenshots(!captureScreenshots)}
                        className={`px-3 py-1 rounded-lg border text-[11px] font-medium transition-all ${
                          captureScreenshots 
                            ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 border-transparent shadow-sm' 
                            : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        {captureScreenshots ? 'Ano' : 'Ne'}
                      </button>
                    </div>

                    {captureScreenshots && (
                      <div>
                        <Label className="text-[11px] mb-1.5 block font-medium text-gray-950 dark:text-white">Zařízení</Label>
                        <div className="flex gap-2">
                          {[
                            { value: 'desktop', icon: Monitor, label: 'Desktop' },
                            { value: 'mobile', icon: Smartphone, label: 'Mobil' },
                            { value: 'tablet', icon: Tablet, label: 'Tablet' }
                          ].map(device => (
                            <button
                              key={device.value}
                              type="button"
                              onClick={() => toggleDevice(device.value as any)}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-all ${
                                screenshotDevices.includes(device.value as any) 
                                  ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 border-transparent shadow-sm' 
                                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                            >
                              <device.icon className="w-3.5 h-3.5" />
                              {device.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Cost estimate */}
              <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-gray-950 dark:text-white">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-[12px] rounded-md font-semibold px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
                    {Math.ceil((10 + (captureScreenshots ? screenshotDevices.length * urls.filter(u => u.trim()).length * 2 : 0)) * (analysisDepth === 'basic' ? 1 : analysisDepth === 'detailed' ? 1.5 : 2))} kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || urls.filter(u => u.trim()).length === 0}
                className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm h-10"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span className="text-[13px] font-medium">Analyzuji...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    <span className="text-[13px] font-medium">Spustit analýzu</span>
                  </>
                )}
              </Button>

              {isAnalyzing && (
                <div className="space-y-1.5">
                  <Progress value={progress} className="h-1.5" />
                  <p className="text-[11px] text-center text-gray-600 dark:text-gray-400 font-normal">
                    {currentStep}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Info card */}
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10 pb-3">
              <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                </div>
                Jak to funguje?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 relative z-10">
              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[11px] font-bold text-white dark:text-gray-900">
                  1
                </div>
                <div>
                  <p className="font-semibold text-[12px] text-gray-950 dark:text-white mb-0.5">Scraping webových stránek</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-relaxed">
                    Stáhneme obsah všech zadaných URL adres
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[11px] font-bold text-white dark:text-gray-900">
                  2
                </div>
                <div>
                  <p className="font-semibold text-[12px] text-gray-950 dark:text-white mb-0.5">Vytvoření screenshotů</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-relaxed">
                    Zachytíme vzhled stránek pro desktop i mobil
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[11px] font-bold text-white dark:text-gray-900">
                  3
                </div>
                <div>
                  <p className="font-semibold text-[12px] text-gray-950 dark:text-white mb-0.5">AI analýza dat</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-relaxed">
                    Claude AI extrahuje strukturovaná data o firmě
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[11px] font-bold text-white dark:text-gray-900">
                  4
                </div>
                <div>
                  <p className="font-semibold text-[12px] text-gray-950 dark:text-white mb-0.5">Zobrazení výsledků</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-relaxed">
                    Přehledné zobrazení všech informací v UI
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* RESULTS TAB */}
        <TabsContent value="results" className="space-y-4">
          {analysisResult && (
            <>
              {/* Header with actions */}
              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-12 -mt-12"></div>
                
                <CardContent className="pt-5 pb-4 relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-[17px] font-semibold mb-2 text-gray-950 dark:text-white tracking-[-0.01em]">
                        {analysisResult.business_analysis.business_name}
                      </h2>
                      <div className="flex gap-1.5 flex-wrap">
                        <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800">
                          <Briefcase className="w-2.5 h-2.5 mr-1" />
                          {analysisResult.business_analysis.industry}
                        </Badge>
                        {analysisResult.business_analysis.location && (
                          <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800">
                            <MapPin className="w-2.5 h-2.5 mr-1" />
                            {analysisResult.business_analysis.location}
                          </Badge>
                        )}
                        <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800">
                          <Clock className="w-2.5 h-2.5 mr-1" />
                          {new Date(analysisResult.created_at).toLocaleDateString('cs-CZ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex gap-1.5 flex-wrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadAsJson}
                        className="gap-1.5 rounded-lg text-[11px] font-normal h-8 px-2.5"
                      >
                        <Download className="w-3.5 h-3.5" />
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
                        className="gap-1.5 rounded-lg text-[11px] font-normal h-8 px-2.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Kopírovat
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(JSON.stringify(analysisResult.business_analysis, null, 2))}
                        className="gap-1.5 rounded-lg text-[11px] font-normal h-8 px-2.5"
                      >
                        <FileJson className="w-3.5 h-3.5" />
                        JSON
                      </Button>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 p-3 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Nalezeno stránek</p>
                      <p className="text-[15px] font-bold text-blue-600 dark:text-blue-500">
                        {analysisResult.analysis_metadata.total_pages_discovered || analysisResult.analysis_metadata.total_pages_analyzed}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Analyzováno</p>
                      <p className="text-[15px] font-bold text-green-600 dark:text-green-500">
                        {analysisResult.analysis_metadata.total_pages_analyzed}
                      </p>
                    </div>
                    {analysisResult.analysis_metadata.scraped_content_length && (
                      <div>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Scraping data</p>
                        <p className="text-[15px] font-bold text-cyan-600 dark:text-cyan-500">
                          {(analysisResult.analysis_metadata.scraped_content_length / 1000).toFixed(0)}K
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Screenshoty</p>
                      <p className="text-[15px] font-bold text-purple-600 dark:text-purple-500">
                        {analysisResult.screenshots.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Čas analýzy</p>
                      <p className="text-[15px] font-bold text-orange-600 dark:text-orange-500">
                        {Math.round(analysisResult.analysis_metadata.analysis_time / 1000)}s
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal mb-0.5">Důvěryhodnost</p>
                      <p className="text-[15px] font-bold text-emerald-600 dark:text-emerald-500">
                        {analysisResult.analysis_metadata.confidence_score}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Collapsible open={isContactOpen} onOpenChange={setIsContactOpen}>
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                      <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                        <span className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                            <Phone className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                          </div>
                          Kontaktní údaje
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="space-y-2.5 relative z-10 pt-0">
                      {analysisResult.business_analysis.contact.phone && (
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <Phone className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                          <span className="text-gray-950 dark:text-white">{analysisResult.business_analysis.contact.phone}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.phone!)}
                            className="h-6 w-6 p-0 rounded-md"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.email && (
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <Mail className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                          <span className="text-gray-950 dark:text-white">{analysisResult.business_analysis.contact.email}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.email!)}
                            className="h-6 w-6 p-0 rounded-md"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.address && (
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <MapPin className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                          <span className="text-gray-950 dark:text-white">{analysisResult.business_analysis.contact.address}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(analysisResult.business_analysis.contact.address!)}
                            className="h-6 w-6 p-0 rounded-md"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.website && (
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <Globe className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                          <a 
                            href={analysisResult.business_analysis.contact.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-500 hover:underline"
                          >
                            {analysisResult.business_analysis.contact.website}
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(analysisResult.business_analysis.contact.website, '_blank')}
                            className="h-6 w-6 p-0 rounded-md"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      )}

                      {analysisResult.business_analysis.contact.social_media && 
                       Object.keys(analysisResult.business_analysis.contact.social_media).length > 0 && (
                        <div className="pt-2.5 border-t border-gray-200 dark:border-gray-700">
                          <Label className="text-[11px] mb-1.5 block font-medium text-gray-950 dark:text-white">Sociální sítě</Label>
                          <div className="space-y-1.5">
                            {Object.entries(analysisResult.business_analysis.contact.social_media).map(([platform, url]) => (
                              <div key={platform} className="flex items-center gap-2.5 text-[12px]">
                                <span className="capitalize w-20 text-gray-600 dark:text-gray-400">{platform}:</span>
                                <a 
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 dark:text-blue-500 hover:underline flex-1 truncate"
                                >
                                  {url}
                                </a>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => window.open(url, '_blank')}
                                  className="h-6 w-6 p-0 rounded-md"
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                      <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                        <span className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                            <Briefcase className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                          </div>
                          Služby a produkty
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="relative z-10 pt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {analysisResult.business_analysis.services.map((service, index) => {
                          const serviceName = typeof service === 'string' ? service : service.name;
                          const serviceDesc = typeof service === 'object' && service.description ? service.description : null;
                          
                          return (
                            <div key={index} className="flex items-start gap-2 p-2.5 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                              <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-500 flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="text-[12px] font-medium text-gray-950 dark:text-white">{serviceName}</span>
                                {serviceDesc && <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">{serviceDesc}</p>}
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CollapsibleTrigger className="w-full">
                    <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                      <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                        <span className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                            <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                          </div>
                          Konkurenční výhody (USP)
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isUspOpen ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="relative z-10 pt-0">
                      <div className="space-y-2">
                        {analysisResult.business_analysis.usp.map((usp, index) => (
                          <div key={index} className="flex items-start gap-2.5 p-2.5 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                            <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-500 flex-shrink-0 mt-0.5" />
                            <span className="text-[12px] text-gray-950 dark:text-white leading-relaxed">{usp}</span>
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
                  <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                    {/* Subtle decorative element */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full -mr-8 -mt-8"></div>
                    
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                        <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                          <span className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                              <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                            </div>
                            Proces / Postup práce
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isProcessOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="relative z-10 pt-0">
                        <div className="space-y-2.5">
                          {analysisResult.business_analysis.process.map((step, index) => {
                            const stepTitle = typeof step === 'string' ? step : step.title;
                            const stepDesc = typeof step === 'object' && step.description ? step.description : null;
                            
                            return (
                              <div key={index} className="flex items-start gap-2.5">
                                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 flex items-center justify-center text-[11px] font-bold">
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <p className="text-[12px] font-medium text-gray-950 dark:text-white">{stepTitle}</p>
                                  {stepDesc && <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">{stepDesc}</p>}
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
                  <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                    {/* Subtle decorative element */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-full -mr-8 -mt-8"></div>
                    
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                        <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                          <span className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                              <Monitor className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                            </div>
                            Screenshoty ({analysisResult.screenshots.length})
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isScreenshotsOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="relative z-10 pt-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {analysisResult.screenshots.map((screenshot, index) => (
                            <div 
                              key={index}
                              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer bg-white dark:bg-gray-900"
                              onClick={() => setSelectedScreenshot(screenshot)}
                            >
                              <img
                                src={screenshot.storage_url}
                                alt={`Screenshot ${screenshot.device_type}`}
                                className="w-full h-40 object-cover"
                              />
                              <div className="p-2.5 space-y-1.5">
                                <div className="flex items-center gap-1.5">
                                  {screenshot.device_type === 'desktop' && <Monitor className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />}
                                  {screenshot.device_type === 'mobile' && <Smartphone className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />}
                                  {screenshot.device_type === 'tablet' && <Tablet className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />}
                                  <span className="text-[12px] font-medium capitalize text-gray-950 dark:text-white">
                                    {screenshot.device_type}
                                  </span>
                                </div>
                                <Badge variant="outline" className="text-[10px] rounded-md font-normal">
                                  {screenshot.page_type}
                                </Badge>
                                <p className="text-[11px] text-gray-600 dark:text-gray-400 truncate">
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
                  <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                    {/* Subtle decorative element */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-cyan-500/10 to-teal-500/10 rounded-full -mr-8 -mt-8"></div>
                    
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors py-3 relative z-10">
                        <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                          <span className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                              <Globe className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                            </div>
                            Struktura webu ({analysisResult.analysis_metadata.total_pages_discovered || analysisResult.analysis_metadata.discovered_urls.length} stránek)
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isSitemapOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="relative z-10 pt-0">
                        <div className="space-y-2">
                          <p className="text-[12px] text-gray-600 dark:text-gray-400 mb-3 font-normal">
                            Analyzováno {analysisResult.analysis_metadata.total_pages_analyzed} z {analysisResult.analysis_metadata.total_pages_discovered} nalezených stránek
                          </p>
                          <div className="max-h-96 overflow-y-auto space-y-1">
                            {analysisResult.analysis_metadata.discovered_urls.map((url, index) => (
                              <div 
                                key={index} 
                                className="flex items-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg text-[12px] group"
                              >
                                <Link2 className="w-3 h-3 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                                <a 
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 dark:text-blue-500 hover:underline flex-1 truncate"
                                  title={url}
                                >
                                  {url}
                                </a>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 rounded-md"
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      O firmě
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-[12px] leading-relaxed text-gray-950 dark:text-white">
                      {analysisResult.business_analysis.about}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Team */}
              {analysisResult.business_analysis.team && analysisResult.business_analysis.team.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Tým
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.team.map((member, index) => {
                        const memberName = typeof member === 'string' ? member : member.name;
                        const memberRole = typeof member === 'object' && member.role ? ` - ${member.role}` : '';
                        
                        return (
                          <Badge key={index} variant="secondary" className="text-[11px] rounded-md font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Award className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Certifikace a ocenění
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.certifications.map((cert, index) => (
                        <Badge key={index} variant="secondary" className="bg-yellow-50 dark:bg-yellow-950/30 text-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800 text-[11px] rounded-md font-normal px-2.5 py-0.5">
                          <Award className="w-2.5 h-2.5 mr-1" />
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Products */}
              {analysisResult.business_analysis.products && analysisResult.business_analysis.products.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Produkty
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {analysisResult.business_analysis.products.map((product, index) => {
                        const productName = typeof product === 'string' ? product : product.name;
                        const productDesc = typeof product === 'object' && product.description ? product.description : null;
                        
                        return (
                          <div key={index} className="flex items-start gap-2 p-2.5 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                            <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-500 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[12px] font-medium text-gray-950 dark:text-white">{productName}</span>
                              {productDesc && <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">{productDesc}</p>}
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Cílová skupina
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.target_audience.map((audience, index) => {
                        const audienceName = typeof audience === 'string' ? audience : audience.segment;
                        
                        return (
                          <Badge key={index} variant="outline" className="text-[11px] rounded-md font-normal px-2.5 py-0.5">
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Ceník
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 relative z-10">
                    {analysisResult.business_analysis.pricing.model && (
                      <div className="text-[12px]">
                        <span className="font-medium text-gray-950 dark:text-white">Model: </span>
                        <span className="text-gray-700 dark:text-gray-300">{analysisResult.business_analysis.pricing.model}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.pricing.range && (
                      <div className="text-[12px]">
                        <span className="font-medium text-gray-950 dark:text-white">Rozpětí: </span>
                        <span className="text-gray-700 dark:text-gray-300">{analysisResult.business_analysis.pricing.range}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Technologies */}
              {analysisResult.business_analysis.technologies && analysisResult.business_analysis.technologies.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Technologie a nástroje
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-[11px] rounded-md font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Partners */}
              {analysisResult.business_analysis.partners && analysisResult.business_analysis.partners.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Partneři
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.partners.map((partner, index) => (
                        <Badge key={index} variant="outline" className="text-[11px] rounded-md font-normal px-2.5 py-0.5">
                          {partner}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Clients */}
              {analysisResult.business_analysis.clients && analysisResult.business_analysis.clients.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Klienti a reference
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.clients.map((client, index) => (
                        <Badge key={index} variant="secondary" className="text-[11px] rounded-md font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
                          {client}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Keywords */}
              {analysisResult.business_analysis.keywords && analysisResult.business_analysis.keywords.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-sky-500/10 to-blue-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Klíčová slova
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.business_analysis.keywords.map((keyword, index) => (
                        <Badge key={index} variant="outline" className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-[11px] rounded-md font-normal px-2.5 py-0.5">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Statistics */}
              {analysisResult.business_analysis.stats && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Statistiky a čísla
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {analysisResult.business_analysis.stats.years_in_business && (
                        <div className="text-center p-3 bg-gradient-to-br from-blue-50/50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                          <div className="text-[20px] font-bold text-blue-600 dark:text-blue-500">{analysisResult.business_analysis.stats.years_in_business}</div>
                          <div className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5 font-normal">let na trhu</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.clients_served && (
                        <div className="text-center p-3 bg-gradient-to-br from-green-50/50 to-green-100/50 dark:from-green-950/30 dark:to-green-900/30 rounded-lg border border-green-100 dark:border-green-900/50">
                          <div className="text-[20px] font-bold text-green-600 dark:text-green-500">{analysisResult.business_analysis.stats.clients_served}</div>
                          <div className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5 font-normal">spokojených klientů</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.projects_completed && (
                        <div className="text-center p-3 bg-gradient-to-br from-purple-50/50 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/30 rounded-lg border border-purple-100 dark:border-purple-900/50">
                          <div className="text-[20px] font-bold text-purple-600 dark:text-purple-500">{analysisResult.business_analysis.stats.projects_completed}</div>
                          <div className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5 font-normal">dokončených projektů</div>
                        </div>
                      )}
                      {analysisResult.business_analysis.stats.satisfaction_rate && (
                        <div className="text-center p-3 bg-gradient-to-br from-orange-50/50 to-orange-100/50 dark:from-orange-950/30 dark:to-orange-900/30 rounded-lg border border-orange-100 dark:border-orange-900/50">
                          <div className="text-[20px] font-bold text-orange-600 dark:text-orange-500">{analysisResult.business_analysis.stats.satisfaction_rate}</div>
                          <div className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5 font-normal">spokojenost</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Testimonials */}
              {analysisResult.business_analysis.testimonials && analysisResult.business_analysis.testimonials.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-amber-500/10 to-yellow-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Award className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Reference a hodnocení
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 relative z-10">
                    {analysisResult.business_analysis.testimonials.map((testimonial, index) => (
                      <div key={index} className="p-3 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                        <p className="text-[12px] italic mb-2 text-gray-950 dark:text-white leading-relaxed">"{testimonial.text}"</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[12px] font-medium text-gray-950 dark:text-white">{testimonial.author}</p>
                            {testimonial.company && <p className="text-[11px] text-gray-600 dark:text-gray-400">{testimonial.company}</p>}
                          </div>
                          {testimonial.rating && (
                            <Badge variant="secondary" className="bg-yellow-50 dark:bg-yellow-950/30 text-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800 text-[11px] rounded-md font-normal px-2 py-0.5">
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Lightbulb className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Často kladené otázky
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2.5 relative z-10">
                    {analysisResult.business_analysis.faq.map((item, index) => (
                      <div key={index} className="p-2.5 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                        <p className="text-[12px] font-medium mb-1.5 text-gray-950 dark:text-white">❓ {item.question}</p>
                        <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">{item.answer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Raw AI Response - Debug Section */}
              {analysisResult.analysis_metadata?.raw_ai_response && (
                <Collapsible open={isRawAiOpen} onOpenChange={setIsRawAiOpen}>
                  <Card className="relative overflow-hidden bg-gradient-to-b from-orange-50/50 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/20 border-orange-200 dark:border-orange-800 shadow-sm rounded-xl">
                    {/* Subtle decorative element */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full -mr-8 -mt-8"></div>
                    
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-orange-100/50 dark:hover:bg-orange-900/20 transition-colors py-3 relative z-10">
                        <CardTitle className="flex items-center justify-between text-[14px] font-semibold tracking-[-0.01em]">
                          <span className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
                            <div className="w-7 h-7 bg-gradient-to-br from-orange-600 to-amber-600 dark:from-orange-500 dark:to-amber-500 rounded-lg flex items-center justify-center">
                              <Sparkles className="w-3.5 h-3.5 text-white" />
                            </div>
                            Raw AI Output (Debug)
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isRawAiOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="relative z-10 pt-0">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                              Přímý výstup z AI modelu (Gemini 2.0 Flash)
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(analysisResult.analysis_metadata.raw_ai_response || '');
                                toast({ title: 'Zkopírováno do schránky' });
                              }}
                              className="rounded-lg text-[11px] font-normal h-7 px-2"
                            >
                              <Copy className="w-3 h-3 mr-1.5" />
                              Kopírovat
                            </Button>
                          </div>
                          <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 dark:text-gray-200 p-3 rounded-lg overflow-x-auto border border-gray-700">
                            <pre className="text-[10px] font-mono whitespace-pre-wrap break-words">
                              {analysisResult.analysis_metadata.raw_ai_response}
                            </pre>
                          </div>
                          {analysisResult.analysis_metadata.scraped_content_length && (
                            <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal">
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
                  <Card className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800 shadow-sm rounded-xl">
                    {/* Subtle decorative element */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full -mr-8 -mt-8"></div>
                    
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="cursor-pointer hover:bg-blue-100/50 dark:hover:bg-blue-900/20 transition-colors py-3 relative z-10">
                        <CardTitle className="flex items-center justify-between text-[14px] font-semibold tracking-[-0.01em]">
                          <span className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                            <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-lg flex items-center justify-center">
                              <FileJson className="w-3.5 h-3.5 text-white" />
                            </div>
                            Raw HTML Scrape Output (Debug)
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isRawHtmlOpen ? 'rotate-180' : ''}`} />
                        </CardTitle>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="relative z-10 pt-0">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                              Vyčištěný HTML obsah odeslaný do AI (bez tagů, scriptů, stylů)
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(analysisResult.analysis_metadata.raw_html_content || '');
                                toast({ title: 'Zkopírováno do schránky' });
                              }}
                              className="rounded-lg text-[11px] font-normal h-7 px-2"
                            >
                              <Copy className="w-3 h-3 mr-1.5" />
                              Kopírovat
                            </Button>
                          </div>
                          <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 dark:text-gray-200 p-3 rounded-lg overflow-x-auto max-h-96 overflow-y-auto border border-gray-700">
                            <pre className="text-[10px] font-mono whitespace-pre-wrap break-words">
                              {analysisResult.analysis_metadata.raw_html_content}
                            </pre>
                          </div>
                          <p className="text-[10px] text-gray-600 dark:text-gray-400 font-normal">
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
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-slate-500/10 to-gray-500/10 rounded-full -mr-8 -mt-8"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Další informace
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2.5 relative z-10">
                    {analysisResult.business_analysis.tagline && (
                      <div className="p-2.5 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                        <p className="text-[12px] font-medium text-center italic text-gray-950 dark:text-white">"{analysisResult.business_analysis.tagline}"</p>
                      </div>
                    )}
                    {analysisResult.business_analysis.value_proposition && (
                      <div className="p-2.5 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                        <p className="text-[12px] text-gray-950 dark:text-white"><strong>Hodnotová nabídka:</strong> {analysisResult.business_analysis.value_proposition}</p>
                      </div>
                    )}
                    {analysisResult.business_analysis.founded_year && (
                      <div className="flex items-center gap-2 text-[12px]">
                        <Clock className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-950 dark:text-white"><strong>Rok založení:</strong> {analysisResult.business_analysis.founded_year}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.company_size && (
                      <div className="flex items-center gap-2 text-[12px]">
                        <Users className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-950 dark:text-white"><strong>Velikost:</strong> {analysisResult.business_analysis.company_size}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.coverage_area && (
                      <div className="flex items-center gap-2 text-[12px]">
                        <MapPin className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-950 dark:text-white"><strong>Oblast působnosti:</strong> {analysisResult.business_analysis.coverage_area}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.delivery_time && (
                      <div className="flex items-center gap-2 text-[12px]">
                        <Clock className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-950 dark:text-white"><strong>Doba dodání:</strong> {analysisResult.business_analysis.delivery_time}</span>
                      </div>
                    )}
                    {analysisResult.business_analysis.languages && analysisResult.business_analysis.languages.length > 0 && (
                      <div className="flex items-start gap-2 text-[12px]">
                        <Globe className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400 mt-0.5" />
                        <div>
                          <strong className="text-gray-950 dark:text-white">Jazyky:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {analysisResult.business_analysis.languages.map((lang, index) => (
                              <Badge key={index} variant="outline" className="text-[10px] rounded-md font-normal px-2 py-0.5">
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    {analysisResult.business_analysis.payment_methods && analysisResult.business_analysis.payment_methods.length > 0 && (
                      <div className="flex items-start gap-2 text-[12px]">
                        <Target className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400 mt-0.5" />
                        <div>
                          <strong className="text-gray-950 dark:text-white">Způsoby platby:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {analysisResult.business_analysis.payment_methods.map((method, index) => (
                              <Badge key={index} variant="outline" className="text-[10px] rounded-md font-normal px-2 py-0.5">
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
        <TabsContent value="history" className="space-y-4">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10 pb-3">
              <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <History className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                </div>
                Historie analýz
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              {historyLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                    Zatím nemáte žádné analýzy
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    {history.map((record) => (
                      <div
                        key={record.id}
                        className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-lg p-3.5 hover:shadow-md transition-all shadow-sm"
                      >
                        {/* Subtle decorative element */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                        
                        <div className="flex items-start justify-between relative z-10">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold mb-1.5 text-[13px] text-gray-950 dark:text-white">
                              {record.business_name}
                            </h3>
                            <div className="flex gap-1.5 flex-wrap mb-1.5">
                              <Badge variant="secondary" className="text-[10px] rounded-md font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800">
                                {record.industry}
                              </Badge>
                              <Badge variant="outline" className="text-[10px] rounded-md font-normal px-2 py-0.5">
                                {record.screenshot_count} screenshotů
                              </Badge>
                            </div>
                            <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                              {new Date(record.created_at).toLocaleString('cs-CZ')}
                            </p>
                          </div>

                          <div className="flex gap-1.5">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => loadAnalysisFromHistory(record)}
                              className="h-8 w-8 p-0 rounded-lg"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteAnalysis(record.id)}
                              className="h-8 w-8 p-0 rounded-lg"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {historyHasMore && (
                    <div className="flex justify-center pt-3">
                      <Button
                        variant="outline"
                        onClick={loadMoreHistory}
                        disabled={historyLoading}
                        className="rounded-lg text-[12px] font-normal h-9"
                      >
                        {historyLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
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
