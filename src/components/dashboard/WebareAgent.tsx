import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useCredits } from '@/hooks/use-credits';
import { useAuth } from '@/hooks/use-auth';
import { useUserRoles } from '@/hooks/useUserRoles';
import { supabase } from '@/lib/supabase';
import { 
  Globe, Loader2, Sparkles, 
  History, Trash2, ArrowLeft, Copy,
  ExternalLink, Image as ImageIcon, X, Upload,
  Lightbulb, Zap, Target, Server, Plus, Check,
  Monitor, Tablet, Smartphone
} from 'lucide-react';
import { 
  WebareAgentProps, 
  WebareGenerationOutput,
  WebareHistoryRecord,
  WebType,
  DNSRecord
} from '@/types/webare-agent';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const WebareAgent: React.FC<WebareAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  
  const [textInput, setTextInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [webType, setWebType] = useState<WebType>('business_identity');
  
  const [result, setResult] = useState<WebareGenerationOutput | null>(null);
  const [history, setHistory] = useState<WebareHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyPage, setHistoryPage] = useState(0);
  const [historyHasMore, setHistoryHasMore] = useState(true);
  const HISTORY_PAGE_SIZE = 20;

  const [dnsRecords, setDnsRecords] = useState<DNSRecord[]>([]);
  const [dnsLoading, setDnsLoading] = useState(false);
  const [newSubdomain, setNewSubdomain] = useState('');
  const [newRecordType, setNewRecordType] = useState('A');
  const [newRecordData, setNewRecordData] = useState('');
  const [newTTL, setNewTTL] = useState(3600);
  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [dnsPassword, setDnsPassword] = useState('');
  const [isDnsUnlocked, setIsDnsUnlocked] = useState(false);

  const [isGeneratingWeb, setIsGeneratingWeb] = useState(false);
  const [generatedWebHtml, setGeneratedWebHtml] = useState<string | null>(null);
  const [generatedWebUrl, setGeneratedWebUrl] = useState<string | null>(null);
  const [generatedWebPath, setGeneratedWebPath] = useState<string | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false);
  const [generatedWebVersions, setGeneratedWebVersions] = useState<any[]>([]);
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);
  const [userEmails, setUserEmails] = useState<Record<string, string>>({});
  const [allGeneratedWebs, setAllGeneratedWebs] = useState<any[]>([]);
  const [allWebsLoading, setAllWebsLoading] = useState(false);

  const { toast } = useToast();
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const { isAdmin } = useUserRoles();

  const extractKeyInfo = (text: string) => {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const data = JSON.parse(jsonMatch[0]);
        
        const businessAnalysis = data.business_analysis || data;
        const basicInfo = businessAnalysis.basic_info || businessAnalysis;
        
        const businessName = basicInfo.business_name || 
                            basicInfo.company_name || 
                            basicInfo.name || 
                            data.business_name ||
                            data.company_name ||
                            data.name ||
                            null;
        
        const industry = basicInfo.industry || 
                        basicInfo.obor || 
                        data.industry || 
                        data.obor ||
                        null;
        
        const location = basicInfo.location || 
                        basicInfo.city || 
                        basicInfo.lokace || 
                        basicInfo.mesto ||
                        data.location ||
                        data.city ||
                        null;
        
        const description = basicInfo.description || 
                           basicInfo.popis ||
                           businessAnalysis.value_proposition ||
                           data.description ||
                           null;
        
        return {
          businessName,
          industry,
          services: null,
          location,
          description: description ? String(description).substring(0, 150) : null
        };
      }
    } catch (e) {
      console.log('Failed to parse JSON from text');
    }
    
    const lines = text.split('\n').filter(l => l.trim());
    return {
      businessName: lines[0]?.substring(0, 100) || 'Web generace',
      industry: null,
      services: null,
      location: null,
      description: lines.slice(1, 3).join(' ').substring(0, 150) || null
    };
  };

  useEffect(() => {
    if (user && activeTab === 'history') {
      setHistoryPage(0);
      loadHistory(0, false);
    }
    if (user && activeTab === 'domain') {
      loadDNSRecords();
    }
    if (user && activeTab === 'all-webs' && isAdmin) {
      loadAllGeneratedWebs();
    }
  }, [user, activeTab, isAdmin]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenModalOpen) {
        setIsFullscreenModalOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isFullscreenModalOpen]);

  const addImageUrl = () => {
    if (currentImageUrl.trim() && imageUrls.length < 10) {
      try {
        new URL(currentImageUrl.trim());
        setImageUrls([...imageUrls, currentImageUrl.trim()]);
        setCurrentImageUrl('');
      } catch {
        toast({
          title: "Neplatná URL",
          description: "Zadejte platnou URL obrázku",
          variant: "destructive"
        });
      }
    }
  };

  const removeImageUrl = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  const handleGenerate = async () => {
    if (!user) {
      toast({
        title: "Přihlášení vyžadováno",
        description: "Pro použití Webaře se musíte přihlásit",
        variant: "destructive"
      });
      return;
    }

    if (!textInput.trim()) {
      toast({
        title: "Chybí vstupní text",
        description: "Zadejte text s informacemi o webu",
        variant: "destructive"
      });
      return;
    }

    const baseCredits = 15;
    const imageCredits = imageUrls.length * 2;
    const totalCredits = baseCredits + imageCredits;

    if (!isAdmin && !hasCredits(totalCredits)) {
      toast({
        title: "Nedostatek kreditů",
        description: `Pro tuto generaci potřebujete ${totalCredits} kreditů`,
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setCurrentStep('Příprava dat...');

    try {
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 5, 90));
      }, 500);

      setCurrentStep('Generování optimalizovaného promptu...');
      
      // Volání správné edge funkce podle typu webu
      let functionName = 'ai-agent-webare';
      if (webType === 'design_focused') {
        functionName = 'ai-agent-webare-design';
      } else if (webType === 'ecommerce') {
        functionName = 'ai-agent-webare-ecommerce';
      } // business_identity a ostatní (zatím)
      
      console.log('Calling edge function:', functionName, {
        text_input_length: textInput.trim().length,
        image_urls_count: imageUrls.length,
        web_type: webType,
        user_id: user.id
      });

      const { data, error } = await supabase.functions.invoke(functionName, {
        body: {
          text_input: textInput.trim(),
          image_urls: imageUrls,
          web_type: webType,
          user_id: user.id
        }
      });

      clearInterval(progressInterval);

      console.log('Edge function response:', { data, error });

      if (error) {
        console.error('Edge function error details:', error);
        throw new Error(error.message || 'Chyba při generování');
      }

      if (!data.success) {
        throw new Error(data.error || 'Generování selhalo');
      }

      if (!isAdmin) {
        await deductCredits(totalCredits, 'ai-agent-webare', 'AI Webař - Web generátor');
      }

      setProgress(100);
      setCurrentStep('Hotovo!');
      
      setResult({
        id: data.generation_id,
        optimized_prompt: data.optimized_prompt,
        lovable_link: data.lovable_link,
        image_urls: imageUrls,
        web_type: webType,
        created_at: new Date().toISOString(),
        metadata: {
          ...data.metadata,
          original_input: textInput.trim()
        }
      });

      setActiveTab('results');

      toast({
        title: "Prompt vygenerován",
        description: "Můžete nyní vygenerovat web",
      });

    } catch (error: any) {
      console.error('Generation error:', error);
      toast({
        title: "Chyba při generování",
        description: error.message || 'Něco se pokazilo',
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
      setProgress(0);
      setCurrentStep('');
    }
  };

  const loadHistory = async (page: number = 0, append: boolean = false) => {
    if (!user) return;

    setHistoryLoading(true);
    try {
      let query = supabase
        .from('webare_generations')
        .select('*')
        .order('created_at', { ascending: false })
        .range(page * HISTORY_PAGE_SIZE, (page + 1) * HISTORY_PAGE_SIZE - 1);

      if (!isAdmin) {
        query = query.eq('user_id', user.id);
      }

      const { data, error } = await query;

      if (error) throw error;

      const historyRecords: WebareHistoryRecord[] = (data || []).map(record => ({
        id: record.id,
        user_id: record.user_id,
        text_input: record.text_input,
        optimized_prompt: record.optimized_prompt,
        lovable_link: record.lovable_link,
        web_type: record.web_type || 'business_identity',
        image_count: record.image_count,
        created_at: record.created_at
      }));

      // Pro admin načíst emaily uživatelů
      if (isAdmin && historyRecords.length > 0) {
        const userIds = [...new Set(historyRecords.map(r => r.user_id))];
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, email')
          .in('id', userIds);
        
        if (profiles) {
          const emailMap: Record<string, string> = {};
          profiles.forEach(p => {
            emailMap[p.id] = p.email;
          });
          setUserEmails(prev => ({ ...prev, ...emailMap }));
        }
      }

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

  const loadDNSRecords = async () => {
    setDnsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('cloudflare-dns', {
        body: {
          action: 'list'
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Chyba při načítání DNS záznamů');
      }

      const allRecords = data.records || [];
      console.log('=== DNS Records Debug ===');
      console.log('Total records from API:', allRecords.length);
      
      setDnsRecords(allRecords);
    } catch (error: any) {
      console.error('Error loading DNS records:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se načíst DNS záznamy",
        variant: "destructive"
      });
    } finally {
      setDnsLoading(false);
    }
  };

  const addDNSRecord = async () => {
    if (!newSubdomain.trim() || !newRecordData.trim()) {
      toast({
        title: "Chybí údaje",
        description: "Vyplňte subdoménu a data záznamu",
        variant: "destructive"
      });
      return;
    }

    setIsAddingRecord(true);
    try {
      const { data, error } = await supabase.functions.invoke('cloudflare-dns', {
        body: {
          action: 'add',
          subdomain: newSubdomain.trim(),
          ttl: newTTL,
          type: newRecordType,
          rdata: newRecordData.trim(),
          auth_comment: `Přidáno přes AI Webař - ${new Date().toLocaleString('cs-CZ')}`
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Chyba při přidávání DNS záznamu');
      }

      // Cloudflare doesn't need commit - changes are immediate

      toast({
        title: "DNS záznam přidán",
        description: `Subdoména ${newSubdomain}.mai.cz byla úspěšně vytvořena`,
      });

      setNewSubdomain('');
      setNewRecordData('');
      setNewRecordType('A');
      setNewTTL(3600);

      await loadDNSRecords();

    } catch (error: any) {
      console.error('Error adding DNS record:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se přidat DNS záznam",
        variant: "destructive"
      });
    } finally {
      setIsAddingRecord(false);
    }
  };

  const deleteDNSRecord = async (rowId: string, recordName: string) => {
    if (!confirm(`Opravdu chcete smazat DNS záznam ${recordName}.mai.cz?`)) {
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('cloudflare-dns', {
        body: {
          action: 'delete',
          row_id: rowId
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Chyba při mazání DNS záznamu');
      }

      // Cloudflare doesn't need commit - changes are immediate

      toast({
        title: "DNS záznam smazán",
        description: `Subdoména ${recordName}.mai.cz byla úspěšně odstraněna`,
      });

      await loadDNSRecords();

    } catch (error: any) {
      console.error('Error deleting DNS record:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se smazat DNS záznam",
        variant: "destructive"
      });
    }
  };

  const deleteGeneration = async (generationId: string) => {
    try {
      const { error } = await supabase
        .from('webare_generations')
        .delete()
        .eq('id', generationId);

      if (error) throw error;

      setHistory(history.filter(h => h.id !== generationId));
      
      toast({
        title: "Smazáno",
        description: "Generace byla úspěšně smazána",
      });
    } catch (error: any) {
      console.error('Error deleting generation:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat generaci",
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

  const generateWebWithGemini = async () => {
    if (!result?.optimized_prompt || !user) return;

    setIsGeneratingWeb(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-agent-webare-generate', {
        body: {
          prompt: result.optimized_prompt,
          generation_id: result.id,
          user_id: user.id,
          image_urls: result.image_urls || []
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        throw new Error(error.message || 'Chyba při generování webu');
      }

      if (!data.success) {
        throw new Error(data.error || 'Generování webu selhalo');
      }

      const cleanHtml = data.html;
      setGeneratedWebHtml(cleanHtml);
      setGeneratedWebUrl(data.public_url || null);
      setGeneratedWebPath(data.storage_path || null);

      // Načíst všechny verze pro tuto generaci
      await loadGeneratedWebVersions(result.id);

      // Přepnout na tab náhled
      setActiveTab('preview');

      toast({
        title: "Web vygenerován a uložen",
        description: "Náhled je připraven k zobrazení",
      });

    } catch (error: any) {
      console.error('Error generating web with Gemini:', error);
      toast({
        title: "Chyba při generování webu",
        description: error.message || 'Něco se pokazilo',
        variant: "destructive"
      });
    } finally {
      setIsGeneratingWeb(false);
    }
  };

  // Načíst všechny verze vygenerovaných webů pro danou generaci
  const loadGeneratedWebVersions = async (generationId: string) => {
    try {
      let query = supabase
        .from('webare_generated_webs')
        .select('*')
        .eq('generation_id', generationId)
        .order('created_at', { ascending: false });

      const { data, error } = await query;

      if (error) throw error;

      setGeneratedWebVersions(data || []);
      
      // Automaticky vybrat nejnovější verzi
      if (data && data.length > 0) {
        setSelectedVersionId(data[0].id);
      }
    } catch (error) {
      console.error('Error loading web versions:', error);
    }
  };

  // Načíst všechny vygenerované weby (admin only)
  const loadAllGeneratedWebs = async () => {
    if (!isAdmin) return;

    setAllWebsLoading(true);
    try {
      const { data, error } = await supabase
        .from('webare_generated_webs')
        .select(`
          *,
          webare_generations (
            text_input,
            web_type
          )
        `)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      setAllGeneratedWebs(data || []);

      // Načíst emaily uživatelů
      if (data && data.length > 0) {
        const userIds = [...new Set(data.map(w => w.user_id))];
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, email')
          .in('id', userIds);
        
        if (profiles) {
          const emailMap: Record<string, string> = {};
          profiles.forEach(p => {
            emailMap[p.id] = p.email;
          });
          setUserEmails(prev => ({ ...prev, ...emailMap }));
        }
      }
    } catch (error) {
      console.error('Error loading all generated webs:', error);
    } finally {
      setAllWebsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-800 shadow-sm">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-12 -mt-12"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -ml-10 -mb-10"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
              <Globe className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">AI Webař</h1>
              <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                Automatické vytváření webů pomocí AI
              </p>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary" className="rounded-md text-[11px] font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-powered
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[11px] font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Globe className="w-3 h-3 mr-1" />
              Web generátor
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[11px] font-normal px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Zap className="w-3 h-3 mr-1" />
              Instant web
            </Badge>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className={`grid w-full ${isAdmin ? 'grid-cols-6' : 'grid-cols-5'} bg-gray-100 dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700`}>
          <TabsTrigger value="input" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!result} className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Sparkles className="w-4 h-4 mr-2" />
            Výsledek
          </TabsTrigger>
          <TabsTrigger value="preview" disabled={!generatedWebHtml} className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Globe className="w-4 h-4 mr-2" />
            Náhled
          </TabsTrigger>
          <TabsTrigger value="domain" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Server className="w-4 h-4 mr-2" />
            Doména
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="all-webs" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
              <Globe className="w-4 h-4 mr-2" />
              Všechny weby
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-white dark:text-gray-900" />
                </div>
                Vstupní informace
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
              <div className="space-y-3">
                <Label className="text-[14px] font-semibold text-gray-950 dark:text-white">
                  Typ webu
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button
                    variant={webType === 'business_identity' ? 'default' : 'outline'}
                    onClick={() => setWebType('business_identity')}
                    className={`h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start rounded-lg ${
                      webType === 'business_identity' 
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 shadow-sm' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <span className="font-semibold text-left w-full text-[13px]">Business Identity</span>
                    <span className="text-[11px] opacity-80 text-left w-full leading-relaxed font-normal">
                      Maximální personalizace, USP, hodnoty, důvěryhodnost
                    </span>
                  </Button>
                  
                  <Button
                    variant={webType === 'design_focused' ? 'default' : 'outline'}
                    onClick={() => setWebType('design_focused')}
                    className={`h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start rounded-lg ${
                      webType === 'design_focused' 
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 shadow-sm' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <span className="font-semibold text-left w-full text-[13px]">Design-focused</span>
                    <span className="text-[11px] opacity-80 text-left w-full leading-relaxed font-normal">
                      Vizuálně působivý, kreativní, portfolio
                    </span>
                  </Button>
                  
                  <Button
                    variant={webType === 'conversion_focused' ? 'default' : 'outline'}
                    onClick={() => setWebType('conversion_focused')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    disabled
                  >
                    <span className="font-semibold text-left w-full text-[13px]">Conversion-focused</span>
                    <span className="text-[11px] opacity-80 text-left w-full leading-relaxed font-normal">
                      Optimalizovaný pro prodej, lead generation
                    </span>
                    <Badge variant="secondary" className="text-[11px] mt-1 rounded-md font-normal">Připravujeme</Badge>
                  </Button>
                  
                  <Button
                    variant={webType === 'portfolio' ? 'default' : 'outline'}
                    onClick={() => setWebType('portfolio')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    disabled
                  >
                    <span className="font-semibold text-left w-full text-[13px]">Portfolio</span>
                    <span className="text-[11px] opacity-80 text-left w-full leading-relaxed font-normal">
                      Prezentace prací, projektů, case studies
                    </span>
                    <Badge variant="secondary" className="text-[11px] mt-1 rounded-md font-normal">Připravujeme</Badge>
                  </Button>
                  
                  <Button
                    variant={webType === 'ecommerce' ? 'default' : 'outline'}
                    onClick={() => setWebType('ecommerce')}
                    className={`h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start rounded-lg ${
                      webType === 'ecommerce' 
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 shadow-sm' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <span className="font-semibold text-left w-full text-[13px]">E-commerce</span>
                    <span className="text-[11px] opacity-80 text-left w-full leading-relaxed font-normal">
                      Max konverze, prodej, dopamin, clean UI
                    </span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="text-input" className="text-[13px] font-medium text-gray-950 dark:text-white">
                  Popis webu / Analýza firmy / Data zákazníka
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  id="text-input"
                  placeholder="Zadejte informace o firmě, její služby, cílovou skupinu, hodnoty, kontakty... Můžete vložit i JSON výstup z AI Analytika nebo jakýkoliv jiný text."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  rows={12}
                  className="font-mono text-[12px] rounded-lg border-gray-200 dark:border-gray-700"
                />
                <p className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
                  {textInput.length.toLocaleString('cs-CZ')} znaků
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                <Label className="text-[13px] font-medium text-gray-950 dark:text-white">
                  Obrázky z původního webu (volitelné, max 10)
                </Label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://example.com/image.jpg"
                    value={currentImageUrl}
                    onChange={(e) => setCurrentImageUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addImageUrl()}
                    className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-[12px] bg-white dark:bg-gray-950"
                    disabled={imageUrls.length >= 10}
                  />
                  <Button
                    onClick={addImageUrl}
                    disabled={!currentImageUrl.trim() || imageUrls.length >= 10}
                    size="sm"
                    className="rounded-lg text-[12px] font-normal"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Přidat
                  </Button>
                </div>

                {imageUrls.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="relative group border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                        <img
                          src={url}
                          alt={`Screenshot ${index + 1}`}
                          className="w-full h-32 object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200/e5e7eb/6b7280?text=Invalid+URL';
                          }}
                        />
                        <Button
                          variant="destructive"
                          size="icon"
                          className="absolute top-1 right-1 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"
                          onClick={() => removeImageUrl(index)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[11px] p-1 text-center font-normal">
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
                  <ImageIcon className="w-3 h-3 inline mr-1" />
                  {imageUrls.length} / 10 obrázků
                </p>
              </div>

              <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-gray-950 dark:text-white">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-[14px] rounded-md font-semibold px-3 py-1 bg-gray-100 dark:bg-gray-800">
                    {15 + imageUrls.length * 2} kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !textInput.trim()}
                className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generuji...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Vygenerovat prompt
                  </>
                )}
              </Button>

              {isGenerating && (
                <div className="space-y-2">
                  <Progress value={progress} />
                  <p className="text-sm text-center text-muted-foreground">
                    {currentStep}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-white dark:text-gray-900" />
                </div>
                Jak to funguje?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[12px] font-bold text-white dark:text-gray-900">
                  1
                </div>
                <div>
                  <p className="font-semibold text-[13px] text-gray-950 dark:text-white">Zadejte informace</p>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                    Vložte text s daty o firmě, službách, hodnotách. Můžete přidat i screenshoty původního webu.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[12px] font-bold text-white dark:text-gray-900">
                  2
                </div>
                <div>
                  <p className="font-semibold text-[13px] text-gray-950 dark:text-white">AI optimalizace</p>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                    AI vytvoří profesionální prompt pro generování webu
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center text-[12px] font-bold text-white dark:text-gray-900">
                  3
                </div>
                <div>
                  <p className="font-semibold text-[13px] text-gray-950 dark:text-white">Generování webu</p>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                    Vygenerujte kompletní web pomocí AI
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {result && (
            <>
              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
                
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white dark:text-gray-900" />
                    </div>
                    {(() => {
                      const keyInfo = extractKeyInfo((result.metadata as any)?.original_input || '');
                      return keyInfo.businessName 
                        ? `${keyInfo.businessName} - Optimalizovaný prompt`
                        : 'Optimalizovaný prompt';
                    })()}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                  <div className="bg-gray-900 dark:bg-gray-950 text-gray-100 dark:text-gray-200 p-4 rounded-lg overflow-x-auto max-h-96 overflow-y-auto border border-gray-700">
                    <pre className="text-[11px] font-mono whitespace-pre-wrap break-words">
                      {result.optimized_prompt}
                    </pre>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(result.optimized_prompt)}
                      className="rounded-lg text-[12px] font-normal"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Kopírovat prompt
                    </Button>
                    
                    <div className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                      {result.optimized_prompt.length.toLocaleString('cs-CZ')} znaků
                    </div>
                  </div>

                  <Button
                    onClick={generateWebWithGemini}
                    disabled={isGeneratingWeb}
                    className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm"
                    size="lg"
                  >
                    {isGeneratingWeb ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generuji web...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Vygenerovat nový web
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {result.image_urls.length > 0 && (
                <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
                  
                  <CardHeader className="relative z-10">
                    <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-white dark:text-gray-900" />
                      </div>
                      Použité obrázky ({result.image_urls.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {result.image_urls.map((url, index) => (
                        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                          <img
                            src={url}
                            alt={`Screenshot ${index + 1}`}
                            className="w-full h-32 object-cover"
                          />
                          <div className="p-2 text-center text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                            Obrázek {index + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          {generatedWebHtml ? (
            <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
              {/* Subtle decorative element */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
              
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                  <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-4 h-4 text-white dark:text-gray-900" />
                  </div>
                  Náhled vygenerovaného webu
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {generatedWebVersions.length > 1 && (
                  <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <History className="w-4 h-4 text-gray-600 dark:text-gray-400 shrink-0" />
                        <span className="text-[13px] font-medium text-gray-950 dark:text-white">
                          Verze webu ({generatedWebVersions.length})
                        </span>
                      </div>
                      <div className="flex gap-1 flex-wrap">
                        {generatedWebVersions.map((version, index) => (
                          <Button
                            key={version.id}
                            variant={selectedVersionId === version.id ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => {
                              setSelectedVersionId(version.id);
                              setGeneratedWebHtml(version.html_content);
                              setGeneratedWebUrl(version.public_url);
                              setGeneratedWebPath(version.storage_path);
                            }}
                            className={`px-3 rounded-lg ${
                              selectedVersionId === version.id 
                                ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900' 
                                : ''
                            }`}
                          >
                            <span className="text-[11px] font-semibold">V{generatedWebVersions.length - index}</span>
                            <span className="text-[11px] ml-1.5 opacity-70 font-normal">
                              {new Date(version.created_at).toLocaleTimeString('cs-CZ', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </span>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsFullscreenModalOpen(true)}
                      className="rounded-lg text-[12px] font-normal"
                    >
                      <Monitor className="w-4 h-4 mr-2" />
                      Otevřít fullscreen
                    </Button>
                    {generatedWebUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(generatedWebUrl, '_blank')}
                        className="rounded-lg text-[12px] font-normal"
                      >
                        <Globe className="w-4 h-4 mr-2" />
                        Otevřít z Storage
                      </Button>
                    )}
                  </div>

                  <div className="flex gap-1 border border-gray-200 dark:border-gray-700 rounded-lg p-1 bg-gray-100 dark:bg-gray-800">
                    <Button
                      variant={previewDevice === 'desktop' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setPreviewDevice('desktop')}
                      className={`px-2 rounded-md ${
                        previewDevice === 'desktop' 
                          ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900' 
                          : ''
                      }`}
                      title="Desktop (Full-screen)"
                    >
                      <Monitor className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={previewDevice === 'tablet' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setPreviewDevice('tablet')}
                      className={`px-2 rounded-md ${
                        previewDevice === 'tablet' 
                          ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900' 
                          : ''
                      }`}
                      title="Tablet (768px)"
                    >
                      <Tablet className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={previewDevice === 'mobile' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setPreviewDevice('mobile')}
                      className={`px-2 rounded-md ${
                        previewDevice === 'mobile' 
                          ? 'bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900' 
                          : ''
                      }`}
                      title="Mobile (375px)"
                    >
                      <Smartphone className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="border rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900 flex items-center justify-center" style={{ height: '70vh' }}>
                  <div 
                    className="bg-white transition-all duration-300 ease-in-out shadow-xl"
                    style={{
                      width: previewDevice === 'desktop' ? '100%' : previewDevice === 'tablet' ? '768px' : '375px',
                      height: '100%',
                      maxWidth: '100%'
                    }}
                  >
                    <iframe
                      srcDoc={generatedWebHtml}
                      className="w-full h-full"
                      title="Náhled webu"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm text-center py-12">
              {/* Subtle decorative element */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-full -mr-10 -mt-10"></div>
              
              <div className="relative z-10">
                <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                  Zatím nebyl vygenerován žádný web
                </p>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <History className="w-4 h-4 text-white dark:text-gray-900" />
                </div>
                Historie generací
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              {historyLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                    Zatím nemáte žádné generace
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    {history.map((record) => {
                      const keyInfo = extractKeyInfo(record.text_input);
                      return (
                        <div
                          key={record.id}
                          className="relative overflow-hidden group bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer shadow-sm"
                          onClick={async () => {
                            setResult({
                              id: record.id,
                              optimized_prompt: record.optimized_prompt,
                              lovable_link: record.lovable_link,
                              image_urls: [],
                              web_type: record.web_type,
                              created_at: record.created_at,
                              metadata: {
                                input_text_length: record.text_input.length,
                                image_count: record.image_count,
                                generation_time: 0,
                                original_input: record.text_input
                              }
                            });
                            
                            // Načíst všechny verze vygenerovaných webů
                            await loadGeneratedWebVersions(record.id);
                            
                            // Načíst nejnovější verzi
                            try {
                              const { data: generatedWeb } = await supabase
                                .from('webare_generated_webs')
                                .select('*')
                                .eq('generation_id', record.id)
                                .order('created_at', { ascending: false })
                                .limit(1)
                                .single();

                              if (generatedWeb) {
                                setGeneratedWebHtml(generatedWeb.html_content);
                                setGeneratedWebUrl(generatedWeb.public_url);
                                setGeneratedWebPath(generatedWeb.storage_path);
                                setSelectedVersionId(generatedWeb.id);
                              } else {
                                setGeneratedWebHtml(null);
                                setGeneratedWebUrl(null);
                                setGeneratedWebPath(null);
                                setSelectedVersionId(null);
                              }
                            } catch (error) {
                              console.log('No generated web found for this generation');
                              setGeneratedWebHtml(null);
                              setGeneratedWebUrl(null);
                              setGeneratedWebPath(null);
                              setSelectedVersionId(null);
                            }
                            
                            setActiveTab('results');
                          }}
                        >
                          {/* Subtle decorative element */}
                          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-8 -mt-8"></div>
                          
                          <div className="flex items-start justify-between gap-4 relative z-10">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
                                {keyInfo.businessName ? (
                                  <h4 className="text-[13px] font-semibold truncate text-gray-950 dark:text-white">
                                    {keyInfo.businessName}
                                  </h4>
                                ) : (
                                  <h4 className="text-[13px] font-semibold text-gray-600 dark:text-gray-400">
                                    Generace webu
                                  </h4>
                                )}
                                <Badge variant="secondary" className="text-[11px] shrink-0 rounded-md font-normal bg-gray-100 dark:bg-gray-800">
                                  {record.web_type === 'business_identity' && 'Business'}
                                  {record.web_type === 'design_focused' && 'Design'}
                                  {record.web_type === 'ecommerce' && 'E-shop'}
                                </Badge>
                                {isAdmin && record.user_id !== user.id && (
                                  <Badge variant="outline" className="text-[11px] shrink-0 rounded-md font-normal bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
                                    {userEmails[record.user_id] || record.user_id.slice(0, 8)}
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="flex items-center gap-2 text-[11px] text-gray-600 dark:text-gray-400 flex-wrap font-normal">
                                {keyInfo.industry && (
                                  <span className="inline-flex items-center gap-1">
                                    <Target className="w-3 h-3" />
                                    {keyInfo.industry}
                                  </span>
                                )}
                                {keyInfo.location && (
                                  <span className="inline-flex items-center gap-1">
                                    <Globe className="w-3 h-3" />
                                    {keyInfo.location}
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1 shrink-0">
                                  <History className="w-3 h-3" />
                                  {new Date(record.created_at).toLocaleDateString('cs-CZ', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric'
                                  })}
                                </span>
                                {record.image_count > 0 && (
                                  <span className="inline-flex items-center gap-1 shrink-0">
                                    <ImageIcon className="w-3 h-3" />
                                    {record.image_count}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="shrink-0 text-right relative z-10">
                              <div className="text-[13px] font-semibold text-emerald-600 dark:text-emerald-500">
                                {record.optimized_prompt.length.toLocaleString('cs-CZ')}
                              </div>
                              <div className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                                znaků
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {historyHasMore && (
                    <div className="flex justify-center pt-4">
                      <Button
                        variant="outline"
                        onClick={loadMoreHistory}
                        disabled={historyLoading}
                        className="rounded-lg text-[12px] font-normal"
                      >
                        {historyLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Načítání...
                          </>
                        ) : (
                          <>
                            Načíst starší ({history.length} načteno)
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domain" className="space-y-6">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Server className="w-4 h-4 text-white dark:text-gray-900" />
                </div>
                DNS záznamy pro mai.cz
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              {!isDnsUnlocked ? (
                <div className="max-w-md mx-auto py-12">
                  <div className="text-center mb-6">
                    <Server className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                    <h3 className="text-[15px] font-semibold mb-2 text-gray-950 dark:text-white">Přístup k DNS správě</h3>
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                      Pro přístup k DNS záznamům zadejte heslo
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="dns-password" className="text-[13px] font-medium text-gray-950 dark:text-white">Heslo</Label>
                      <Input
                        id="dns-password"
                        type="password"
                        placeholder="Zadejte heslo"
                        value={dnsPassword}
                        onChange={(e) => setDnsPassword(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (dnsPassword === 'pepa') {
                              setIsDnsUnlocked(true);
                              loadDNSRecords();
                              toast({
                                title: "Přístup povolen",
                                description: "Můžete spravovat DNS záznamy"
                              });
                            } else {
                              toast({
                                title: "Nesprávné heslo",
                                description: "Zkuste to znovu",
                                variant: "destructive"
                              });
                            }
                          }
                        }}
                        className="rounded-lg text-[12px]"
                      />
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm"
                      onClick={() => {
                        if (dnsPassword === 'pepa') {
                          setIsDnsUnlocked(true);
                          loadDNSRecords();
                          toast({
                            title: "Přístup povolen",
                            description: "Můžete spravovat DNS záznamy"
                          });
                        } else {
                          toast({
                            title: "Nesprávné heslo",
                            description: "Zkuste to znovu",
                            variant: "destructive"
                          });
                        }
                      }}
                    >
                      Odemknout
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <p className="text-[12px] text-gray-700 dark:text-gray-300 font-normal">
                        <Server className="w-4 h-4 inline mr-2" />
                        Zde můžete spravovat DNS záznamy (subdomény) pro doménu mai.cz
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <p className="text-[12px] text-gray-950 dark:text-white font-medium mb-2">
                        ℹ️ Informace:
                      </p>
                      <ul className="text-[11px] text-gray-600 dark:text-gray-400 space-y-1 ml-4 list-disc font-normal">
                        <li>Zobrazují se pouze DNS záznamy vytvořené v posledních 5 minutách</li>
                        <li>Systémové záznamy (email, www, api, atd.) jsou skryté a chráněné</li>
                        <li>Po 5 minutách budou záznamy stále funkční, ale zmizí ze seznamu</li>
                      </ul>
                    </div>
                  </div>

              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white">Přidat nový DNS záznam</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subdomain" className="text-[13px] font-medium text-gray-950 dark:text-white">
                      Subdoména
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <div className="flex gap-2 items-center">
                      <Input
                        id="subdomain"
                        placeholder="app"
                        value={newSubdomain}
                        onChange={(e) => setNewSubdomain(e.target.value)}
                        className="flex-1 rounded-lg text-[12px]"
                      />
                      <span className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">.mai.cz</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
                      Např. "app" vytvoří app.mai.cz
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recordType" className="text-[13px] font-medium text-gray-950 dark:text-white">
                      Typ záznamu
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select value={newRecordType} onValueChange={setNewRecordType}>
                      <SelectTrigger id="recordType" className="rounded-lg text-[12px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A">A (IPv4 adresa)</SelectItem>
                        <SelectItem value="AAAA">AAAA (IPv6 adresa)</SelectItem>
                        <SelectItem value="CNAME">CNAME (Alias)</SelectItem>
                        <SelectItem value="TXT">TXT (Text)</SelectItem>
                        <SelectItem value="MX">MX (Mail server)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recordData" className="text-[13px] font-medium text-gray-950 dark:text-white">
                      Data záznamu
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input
                      id="recordData"
                      placeholder={
                        newRecordType === 'A' ? '192.168.1.1' :
                        newRecordType === 'CNAME' ? 'target.example.com' :
                        newRecordType === 'TXT' ? 'verification-code' :
                        'hodnota záznamu'
                      }
                      value={newRecordData}
                      onChange={(e) => setNewRecordData(e.target.value)}
                      className="rounded-lg text-[12px]"
                    />
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
                      {newRecordType === 'A' && 'IPv4 adresa serveru'}
                      {newRecordType === 'AAAA' && 'IPv6 adresa serveru'}
                      {newRecordType === 'CNAME' && 'Cílová doména (alias)'}
                      {newRecordType === 'TXT' && 'Textový záznam'}
                      {newRecordType === 'MX' && 'Mail server (např. 10 mail.example.com)'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ttl" className="text-[13px] font-medium text-gray-950 dark:text-white">TTL (Time To Live)</Label>
                    <Select value={newTTL.toString()} onValueChange={(v) => setNewTTL(parseInt(v))}>
                      <SelectTrigger id="ttl" className="rounded-lg text-[12px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="300">5 minut (300s)</SelectItem>
                        <SelectItem value="1800">30 minut (1800s)</SelectItem>
                        <SelectItem value="3600">1 hodina (3600s)</SelectItem>
                        <SelectItem value="14400">4 hodiny (14400s)</SelectItem>
                        <SelectItem value="86400">1 den (86400s)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={addDNSRecord}
                  disabled={isAddingRecord || !newSubdomain.trim() || !newRecordData.trim()}
                  className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm"
                >
                  {isAddingRecord ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Přidávám...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Přidat DNS záznam
                    </>
                  )}
                </Button>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[15px] font-semibold text-gray-950 dark:text-white">Existující DNS záznamy</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={loadDNSRecords}
                    disabled={dnsLoading}
                    className="rounded-lg text-[12px] font-normal"
                  >
                    {dnsLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      'Obnovit'
                    )}
                  </Button>
                </div>

                {dnsLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                  </div>
                ) : dnsRecords.length === 0 ? (
                  <div className="text-center py-12">
                    <Server className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                      Žádné DNS záznamy nenalezeny
                    </p>
                  </div>
                ) : (() => {
                  const now = new Date();
                  const recentThreshold = new Date(now.getTime() - 5 * 60 * 1000);
                  
                  const userRecords = dnsRecords.filter((record) => {
                    const comment = (record.author_comment || '').toLowerCase();
                    const changedDate = record.changed_date ? new Date(record.changed_date) : null;
                    const isRecent = changedDate && changedDate > recentThreshold;
                    const hasAIComment = comment.includes('ai webař') || 
                                        comment.includes('přidáno přes') ||
                                        comment.includes('mai.cz ai') ||
                                        comment.includes('added via');
                    return hasAIComment || isRecent;
                  });
                  
                  return userRecords.length === 0 ? (
                    <div className="text-center py-12">
                      <Server className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                      <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                        Zatím jste nevytvořili žádné DNS záznamy
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2 font-normal">
                        Přidejte první záznam pomocí formuláře výše
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 overflow-x-auto">
                      <div className="min-w-[600px]">
                        <div className="grid grid-cols-[2fr_auto_auto_3fr_auto] gap-3 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-t-lg text-[11px] font-semibold text-gray-950 dark:text-white">
                          <div>Subdoména</div>
                          <div>Typ</div>
                          <div>TTL</div>
                          <div>Data</div>
                          <div className="text-right">Akce</div>
                        </div>
                        {userRecords.map((record) => (
                          <div
                            key={record.ID}
                            className="grid grid-cols-[2fr_auto_auto_3fr_auto] gap-3 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors items-center"
                          >
                            <div className="font-mono text-[12px] break-all text-gray-950 dark:text-white">
                              {record.name || '@'}.mai.cz
                            </div>
                            <div>
                              <Badge variant="outline" className="text-[11px] whitespace-nowrap rounded-md font-normal">
                                {record.rdtype}
                              </Badge>
                            </div>
                            <div className="text-[11px] text-gray-600 dark:text-gray-400 whitespace-nowrap font-normal">
                              {record.ttl}s
                            </div>
                            <div className="font-mono text-[11px] break-all text-gray-700 dark:text-gray-300" title={record.rdata}>
                              {record.rdata}
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyToClipboard(record.rdata)}
                                className="rounded-md"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteDNSRecord(record.ID!, record.name)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
              </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        {isAdmin && (
          <TabsContent value="all-webs" className="space-y-6">
            <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
              {/* Subtle decorative element */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
              
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                  <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-4 h-4 text-white dark:text-gray-900" />
                  </div>
                  Všechny vygenerované weby (Admin)
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                {allWebsLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                  </div>
                ) : allGeneratedWebs.length === 0 ? (
                  <div className="text-center py-12">
                    <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                    <p className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">
                      Zatím nebyly vygenerovány žádné weby
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {allGeneratedWebs.map((web) => {
                      const generation = web.webare_generations;
                      const keyInfo = generation ? extractKeyInfo(generation.text_input) : { businessName: null, industry: null, location: null };
                      
                      return (
                        <div
                          key={web.id}
                          className="relative overflow-hidden group bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer shadow-sm"
                          onClick={() => {
                            setGeneratedWebHtml(web.html_content);
                            setGeneratedWebUrl(web.public_url);
                            setGeneratedWebPath(web.storage_path);
                            setSelectedVersionId(web.id);
                            setActiveTab('preview');
                          }}
                        >
                          {/* Subtle decorative element */}
                          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-8 -mt-8"></div>
                          
                          <div className="flex items-start justify-between gap-4 relative z-10">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Globe className="w-4 h-4 text-blue-600 dark:text-blue-500 shrink-0" />
                                {keyInfo.businessName ? (
                                  <h4 className="text-[13px] font-semibold truncate text-gray-950 dark:text-white">
                                    {keyInfo.businessName}
                                  </h4>
                                ) : (
                                  <h4 className="text-[13px] font-semibold text-gray-600 dark:text-gray-400">
                                    Vygenerovaný web
                                  </h4>
                                )}
                                {generation && (
                                  <Badge variant="secondary" className="text-[11px] shrink-0 rounded-md font-normal bg-gray-100 dark:bg-gray-800">
                                    {generation.web_type === 'business_identity' && 'Business'}
                                    {generation.web_type === 'design_focused' && 'Design'}
                                    {generation.web_type === 'ecommerce' && 'E-shop'}
                                  </Badge>
                                )}
                                <Badge variant="outline" className="text-[11px] shrink-0 rounded-md font-normal bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
                                  {userEmails[web.user_id] || web.user_id.slice(0, 8)}
                                </Badge>
                              </div>
                              
                              <div className="flex items-center gap-2 text-[11px] text-gray-600 dark:text-gray-400 flex-wrap font-normal">
                                {keyInfo.industry && (
                                  <span className="inline-flex items-center gap-1">
                                    <Target className="w-3 h-3" />
                                    {keyInfo.industry}
                                  </span>
                                )}
                                {keyInfo.location && (
                                  <span className="inline-flex items-center gap-1">
                                    <Globe className="w-3 h-3" />
                                    {keyInfo.location}
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1 shrink-0">
                                  <History className="w-3 h-3" />
                                  {new Date(web.created_at).toLocaleDateString('cs-CZ', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                            </div>

                            <div className="shrink-0 text-right relative z-10">
                              <div className="text-[13px] font-semibold text-blue-600 dark:text-blue-500">
                                {(web.html_size || 0).toLocaleString('cs-CZ')}
                              </div>
                              <div className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                                znaků
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {isFullscreenModalOpen && generatedWebHtml && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
          <div className="flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm border-b border-white/10">
            <div className="flex items-center gap-4">
              <h3 className="text-white font-semibold text-[14px]">Náhled webu - Fullscreen</h3>
              <div className="flex gap-1 border border-white/20 rounded-lg p-1 bg-black/30">
                <Button
                  variant={previewDevice === 'desktop' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`px-2 text-white hover:text-white rounded-md ${
                    previewDevice === 'desktop' 
                      ? 'bg-white/20' 
                      : ''
                  }`}
                  title="Desktop (Full-screen)"
                >
                  <Monitor className="w-4 h-4" />
                </Button>
                <Button
                  variant={previewDevice === 'tablet' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setPreviewDevice('tablet')}
                  className={`px-2 text-white hover:text-white rounded-md ${
                    previewDevice === 'tablet' 
                      ? 'bg-white/20' 
                      : ''
                  }`}
                  title="Tablet (768px)"
                >
                  <Tablet className="w-4 h-4" />
                </Button>
                <Button
                  variant={previewDevice === 'mobile' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`px-2 text-white hover:text-white rounded-md ${
                    previewDevice === 'mobile' 
                      ? 'bg-white/20' 
                      : ''
                  }`}
                  title="Mobile (375px)"
                >
                  <Smartphone className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreenModalOpen(false)}
              className="text-white hover:text-white hover:bg-white/10 rounded-md"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-hidden flex items-center justify-center p-4">
            <div 
              className="bg-white transition-all duration-300 ease-in-out shadow-2xl h-full"
              style={{
                width: previewDevice === 'desktop' ? '100%' : previewDevice === 'tablet' ? '768px' : '375px',
                maxWidth: '100%'
              }}
            >
              <iframe
                srcDoc={generatedWebHtml}
                className="w-full h-full"
                title="Fullscreen náhled webu"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WebareAgent;
