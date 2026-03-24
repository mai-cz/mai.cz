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
  Lightbulb, Zap, Target, Server, Plus, Check
} from 'lucide-react';
import { 
  WebareAgentProps, 
  LovableOutput,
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
  
  const [result, setResult] = useState<LovableOutput | null>(null);
  const [history, setHistory] = useState<WebareHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const [dnsRecords, setDnsRecords] = useState<DNSRecord[]>([]);
  const [dnsLoading, setDnsLoading] = useState(false);
  const [newSubdomain, setNewSubdomain] = useState('');
  const [newRecordType, setNewRecordType] = useState('A');
  const [newRecordData, setNewRecordData] = useState('');
  const [newTTL, setNewTTL] = useState(3600);
  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [dnsPassword, setDnsPassword] = useState('');
  const [isDnsUnlocked, setIsDnsUnlocked] = useState(false);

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
      loadHistory();
    }
    if (user && activeTab === 'domain') {
      loadDNSRecords();
    }
  }, [user, activeTab]);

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
      const functionName = webType === 'design_focused' 
        ? 'ai-agent-webare-design'
        : 'ai-agent-webare'; // business_identity a ostatní (zatím)
      
      const { data, error } = await supabase.functions.invoke(functionName, {
        body: {
          text_input: textInput.trim(),
          image_urls: imageUrls,
          web_type: webType,
          user_id: user.id
        }
      });

      clearInterval(progressInterval);

      if (error) {
        throw new Error(error.message || 'Chyba při generování');
      }

      if (!data.success) {
        throw new Error(data.error || 'Generování selhalo');
      }

      if (!isAdmin) {
        await deductCredits(totalCredits, 'AI Webař - Lovable web generator');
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
        metadata: data.metadata
      });

      setActiveTab('results');

      toast({
        title: "Lovable link vygenerován",
        description: "Klikněte na link pro vytvoření webu v Lovable",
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

  const loadHistory = async () => {
    if (!user) return;
    
    setHistoryLoading(true);
    try {
      const { data, error } = await supabase
        .from('webare_generations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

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

      setHistory(historyRecords);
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

  const loadDNSRecords = async () => {
    setDnsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('wedos-dns', {
        body: {
          action: 'list',
          domain: 'mai.cz'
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
      const { data, error } = await supabase.functions.invoke('wedos-dns', {
        body: {
          action: 'add',
          domain: 'mai.cz',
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

      const commitResult = await supabase.functions.invoke('wedos-dns', {
        body: {
          action: 'commit',
          domain: 'mai.cz'
        }
      });

      if (commitResult.error || !commitResult.data.success) {
        throw new Error('Záznam přidán, ale nepodařilo se uložit změny');
      }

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
      const { data, error } = await supabase.functions.invoke('wedos-dns', {
        body: {
          action: 'delete',
          domain: 'mai.cz',
          row_id: rowId
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Chyba při mazání DNS záznamu');
      }

      const commitResult = await supabase.functions.invoke('wedos-dns', {
        body: {
          action: 'commit',
          domain: 'mai.cz'
        }
      });

      if (commitResult.error || !commitResult.data.success) {
        throw new Error('Záznam smazán, ale nepodařilo se uložit změny');
      }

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

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="mb-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zpět na přehled
        </Button>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Webař</h1>
            <p className="text-muted-foreground">
              Automatické vytváření webů přes Lovable.dev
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
            Lovable.dev
          </Badge>
          <Badge variant="secondary">
            <Zap className="w-3 h-3 mr-1" />
            Instant web
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="input">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!result}>
            <Sparkles className="w-4 h-4 mr-2" />
            Výsledek
          </TabsTrigger>
          <TabsTrigger value="domain">
            <Server className="w-4 h-4 mr-2" />
            Doména
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Vstupní informace
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Typ webu
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button
                    variant={webType === 'business_identity' ? 'default' : 'outline'}
                    onClick={() => setWebType('business_identity')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start"
                  >
                    <span className="font-semibold text-left w-full">Business Identity</span>
                    <span className="text-xs opacity-80 text-left w-full leading-relaxed">
                      Maximální personalizace, USP, hodnoty, důvěryhodnost
                    </span>
                  </Button>
                  
                  <Button
                    variant={webType === 'design_focused' ? 'default' : 'outline'}
                    onClick={() => setWebType('design_focused')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start"
                  >
                    <span className="font-semibold text-left w-full">Design-focused</span>
                    <span className="text-xs opacity-80 text-left w-full leading-relaxed">
                      Vizuálně působivý, kreativní, portfolio
                    </span>
                  </Button>
                  
                  <Button
                    variant={webType === 'conversion_focused' ? 'default' : 'outline'}
                    onClick={() => setWebType('conversion_focused')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start"
                    disabled
                  >
                    <span className="font-semibold text-left w-full">Conversion-focused</span>
                    <span className="text-xs opacity-80 text-left w-full leading-relaxed">
                      Optimalizovaný pro prodej, lead generation
                    </span>
                    <Badge variant="secondary" className="text-xs mt-1">Připravujeme</Badge>
                  </Button>
                  
                  <Button
                    variant={webType === 'portfolio' ? 'default' : 'outline'}
                    onClick={() => setWebType('portfolio')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start"
                    disabled
                  >
                    <span className="font-semibold text-left w-full">Portfolio</span>
                    <span className="text-xs opacity-80 text-left w-full leading-relaxed">
                      Prezentace prací, projektů, case studies
                    </span>
                    <Badge variant="secondary" className="text-xs mt-1">Připravujeme</Badge>
                  </Button>
                  
                  <Button
                    variant={webType === 'ecommerce' ? 'default' : 'outline'}
                    onClick={() => setWebType('ecommerce')}
                    className="h-auto py-4 px-4 flex flex-col items-start gap-1.5 justify-start"
                    disabled
                  >
                    <span className="font-semibold text-left w-full">E-commerce</span>
                    <span className="text-xs opacity-80 text-left w-full leading-relaxed">
                      Online obchod, produkty, košík
                    </span>
                    <Badge variant="secondary" className="text-xs mt-1">Připravujeme</Badge>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="text-input">
                  Popis webu / Analýza firmy / Data zákazníka
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  id="text-input"
                  placeholder="Zadejte informace o firmě, její služby, cílovou skupinu, hodnoty, kontakty... Můžete vložit i JSON výstup z AI Analytika nebo jakýkoliv jiný text."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  rows={12}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  {textInput.length} / 50,000 znaků
                </p>
              </div>

              <div className="pt-4 border-t space-y-3">
                <Label>
                  Obrázky z původního webu (volitelné, max 10)
                </Label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://example.com/image.jpg"
                    value={currentImageUrl}
                    onChange={(e) => setCurrentImageUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addImageUrl()}
                    className="flex-1 px-3 py-2 border rounded-md text-sm"
                    disabled={imageUrls.length >= 10}
                  />
                  <Button
                    onClick={addImageUrl}
                    disabled={!currentImageUrl.trim() || imageUrls.length >= 10}
                    size="sm"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Přidat
                  </Button>
                </div>

                {imageUrls.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="relative group border rounded-lg overflow-hidden">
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
                          className="absolute top-1 right-1 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeImageUrl(index)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-1 text-center">
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-xs text-muted-foreground">
                  <ImageIcon className="w-3 h-3 inline mr-1" />
                  {imageUrls.length} / 10 obrázků
                </p>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-base">
                    {15 + imageUrls.length * 2} kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !textInput.trim()}
                className="w-full"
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
                    Vygenerovat Lovable link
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

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="w-5 h-5" />
                Jak to funguje?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Zadejte informace</p>
                  <p className="text-sm text-muted-foreground">
                    Vložte text s daty o firmě, službách, hodnotách. Můžete přidat i screenshoty původního webu.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">AI optimalizace</p>
                  <p className="text-sm text-muted-foreground">
                    AI vytvoří profesionální prompt optimalizovaný pro Lovable.dev
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">Lovable link</p>
                  <p className="text-sm text-muted-foreground">
                    Získáte odkaz, který po kliknutí automaticky vytvoří web v Lovable
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {result && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Optimalizovaný prompt pro Lovable
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto max-h-96 overflow-y-auto">
                    <pre className="text-xs font-mono whitespace-pre-wrap break-words">
                      {result.optimized_prompt}
                    </pre>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(result.optimized_prompt)}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Kopírovat prompt
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 bg-emerald-50/50 dark:bg-emerald-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="w-5 h-5" />
                    Lovable Link
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border-2 border-emerald-300">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="w-4 h-4 text-emerald-600" />
                      <Label className="text-sm font-semibold">Klikněte pro vytvoření webu:</Label>
                    </div>
                    <a 
                      href={result.lovable_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 underline font-mono text-sm"
                    >
                      {result.lovable_link.length > 100 
                        ? `${result.lovable_link.substring(0, 100)}...` 
                        : result.lovable_link}
                    </a>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => window.open(result.lovable_link, '_blank')}
                      className="flex-1"
                      size="lg"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Otevřít v Lovable
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => copyToClipboard(result.lovable_link)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Typ webu</p>
                      <p className="text-sm font-bold text-emerald-600">
                        {result.web_type === 'business_identity' && 'Business Identity'}
                        {result.web_type === 'design_focused' && 'Design-focused'}
                        {result.web_type === 'conversion_focused' && 'Conversion'}
                        {result.web_type === 'portfolio' && 'Portfolio'}
                        {result.web_type === 'ecommerce' && 'E-commerce'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Vstupní text</p>
                      <p className="text-lg font-bold text-blue-600">
                        {result.metadata.input_text_length}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Obrázky</p>
                      <p className="text-lg font-bold text-purple-600">
                        {result.metadata.image_count}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Čas generace</p>
                      <p className="text-lg font-bold text-orange-600">
                        {Math.round(result.metadata.generation_time / 1000)}s
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {result.image_urls.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" />
                      Použité obrázky ({result.image_urls.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {result.image_urls.map((url, index) => (
                        <div key={index} className="border rounded-lg overflow-hidden">
                          <img
                            src={url}
                            alt={`Screenshot ${index + 1}`}
                            className="w-full h-32 object-cover"
                          />
                          <div className="p-2 text-center text-xs text-muted-foreground">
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

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Historie generací
              </CardTitle>
            </CardHeader>
            <CardContent>
              {historyLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <Globe className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Zatím nemáte žádné generace
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map((record) => {
                    const keyInfo = extractKeyInfo(record.text_input);
                    return (
                      <div
                        key={record.id}
                        className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            {keyInfo.businessName && (
                              <h4 className="text-base font-semibold mb-2 flex items-center gap-2">
                                <Globe className="w-4 h-4 text-emerald-600" />
                                {keyInfo.businessName}
                              </h4>
                            )}
                            
                            <div className="space-y-1 mb-3 text-sm">
                              {keyInfo.industry && (
                                <p className="text-muted-foreground">
                                  <span className="font-medium">Obor:</span> {keyInfo.industry}
                                </p>
                              )}
                              {keyInfo.location && (
                                <p className="text-muted-foreground">
                                  <span className="font-medium">Lokace:</span> {keyInfo.location}
                                </p>
                              )}
                              {keyInfo.description && (
                                <p className="text-muted-foreground line-clamp-2">
                                  {keyInfo.description}
                                </p>
                              )}
                              {!keyInfo.businessName && !keyInfo.industry && !keyInfo.location && (
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {record.text_input.substring(0, 150)}...
                                </p>
                              )}
                            </div>

                            <div className="flex gap-2 flex-wrap mb-2">
                              <Badge variant="default" className="text-xs">
                                {record.web_type === 'business_identity' && 'Business Identity'}
                                {record.web_type === 'design_focused' && 'Design-focused'}
                                {record.web_type === 'conversion_focused' && 'Conversion-focused'}
                                {record.web_type === 'portfolio' && 'Portfolio'}
                                {record.web_type === 'ecommerce' && 'E-commerce'}
                              </Badge>
                              {record.image_count > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  {record.image_count} obrázků
                                </Badge>
                              )}
                              <Badge variant="secondary" className="text-xs">
                                {new Date(record.created_at).toLocaleDateString('cs-CZ', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric'
                                })}
                              </Badge>
                            </div>
                            <a 
                              href={record.lovable_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              Otevřít v Lovable
                            </a>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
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
                                    generation_time: 0
                                  }
                                });
                                setActiveTab('results');
                              }}
                            >
                              <Sparkles className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteGeneration(record.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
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

        <TabsContent value="domain" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5" />
                DNS záznamy pro mai.cz
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!isDnsUnlocked ? (
                <div className="max-w-md mx-auto py-12">
                  <div className="text-center mb-6">
                    <Server className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">Přístup k DNS správě</h3>
                    <p className="text-sm text-muted-foreground">
                      Pro přístup k DNS záznamům zadejte heslo
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="dns-password">Heslo</Label>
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
                      />
                    </div>
                    
                    <Button 
                      className="w-full"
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
                    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        <Server className="w-4 h-4 inline mr-2" />
                        Zde můžete spravovat DNS záznamy (subdomény) pro doménu mai.cz
                      </p>
                    </div>
                    
                    <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                      <p className="text-sm text-amber-800 dark:text-amber-200 font-medium mb-2">
                        ℹ️ Informace:
                      </p>
                      <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1 ml-4 list-disc">
                        <li>Zobrazují se pouze DNS záznamy vytvořené v posledních 5 minutách</li>
                        <li>Systémové záznamy (email, www, api, atd.) jsou skryté a chráněné</li>
                        <li>Po 5 minutách budou záznamy stále funkční, ale zmizí ze seznamu</li>
                      </ul>
                    </div>
                  </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Přidat nový DNS záznam</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subdomain">
                      Subdoména
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <div className="flex gap-2 items-center">
                      <Input
                        id="subdomain"
                        placeholder="app"
                        value={newSubdomain}
                        onChange={(e) => setNewSubdomain(e.target.value)}
                        className="flex-1"
                      />
                      <span className="text-sm text-muted-foreground">.mai.cz</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Např. "app" vytvoří app.mai.cz
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recordType">
                      Typ záznamu
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select value={newRecordType} onValueChange={setNewRecordType}>
                      <SelectTrigger id="recordType">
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
                    <Label htmlFor="recordData">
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
                    />
                    <p className="text-xs text-muted-foreground">
                      {newRecordType === 'A' && 'IPv4 adresa serveru'}
                      {newRecordType === 'AAAA' && 'IPv6 adresa serveru'}
                      {newRecordType === 'CNAME' && 'Cílová doména (alias)'}
                      {newRecordType === 'TXT' && 'Textový záznam'}
                      {newRecordType === 'MX' && 'Mail server (např. 10 mail.example.com)'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ttl">TTL (Time To Live)</Label>
                    <Select value={newTTL.toString()} onValueChange={(v) => setNewTTL(parseInt(v))}>
                      <SelectTrigger id="ttl">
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
                  className="w-full"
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

              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Existující DNS záznamy</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={loadDNSRecords}
                    disabled={dnsLoading}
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
                    <Server className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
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
                      <Server className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Zatím jste nevytvořili žádné DNS záznamy
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Přidejte první záznam pomocí formuláře výše
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 overflow-x-auto">
                      <div className="min-w-[600px]">
                        <div className="grid grid-cols-[2fr_auto_auto_3fr_auto] gap-3 px-4 py-2 bg-muted rounded-t-lg text-xs font-semibold">
                          <div>Subdoména</div>
                          <div>Typ</div>
                          <div>TTL</div>
                          <div>Data</div>
                          <div className="text-right">Akce</div>
                        </div>
                        {userRecords.map((record) => (
                          <div
                            key={record.ID}
                            className="grid grid-cols-[2fr_auto_auto_3fr_auto] gap-3 px-4 py-3 border rounded-lg hover:bg-muted/50 transition-colors items-center"
                          >
                            <div className="font-mono text-sm break-all">
                              {record.name || '@'}.mai.cz
                            </div>
                            <div>
                              <Badge variant="outline" className="text-xs whitespace-nowrap">
                                {record.rdtype}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground whitespace-nowrap">
                              {record.ttl}s
                            </div>
                            <div className="font-mono text-xs break-all" title={record.rdata}>
                              {record.rdata}
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyToClipboard(record.rdata)}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteDNSRecord(record.ID!, record.name)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
      </Tabs>
    </div>
  );
};

export default WebareAgent;
