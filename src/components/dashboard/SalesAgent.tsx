import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
  Mail, Loader2, Sparkles, 
  History, Trash2, ArrowLeft, Copy,
  ExternalLink, Send, Target, 
  Lightbulb, Zap, CheckCircle, RotateCcw
} from 'lucide-react';
import { 
  SalesAgentProps, 
  PreparedEmail,
  SalesHistoryRecord 
} from '@/types/sales-agent';

const SalesAgent: React.FC<SalesAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  
  const [customerEmail, setCustomerEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  
  const [result, setResult] = useState<PreparedEmail | null>(null);
  const [history, setHistory] = useState<SalesHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  const [editedSubject, setEditedSubject] = useState('');
  const [editedMessage, setEditedMessage] = useState('');
  const [isEdited, setIsEdited] = useState(false);

  const { toast } = useToast();
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const { isAdmin } = useUserRoles();

  useEffect(() => {
    if (user && activeTab === 'history') {
      loadHistory();
    }
  }, [user, activeTab]);

  const handleGenerate = async () => {
    if (!user) {
      toast({
        title: "Přihlášení vyžadováno",
        description: "Pro použití AI Sales Agenta se musíte přihlásit",
        variant: "destructive"
      });
      return;
    }

    if (!customerEmail.trim() || !websiteUrl.trim()) {
      toast({
        title: "Chybí vstupní data",
        description: "Zadejte emailovou adresu zákazníka a URL webu",
        variant: "destructive"
      });
      return;
    }

    // Validace emailu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail.trim())) {
      toast({
        title: "Neplatný email",
        description: "Zadejte platnou emailovou adresu",
        variant: "destructive"
      });
      return;
    }

    // Validace URL
    let validatedUrl = websiteUrl.trim();
    if (!validatedUrl.startsWith('http://') && !validatedUrl.startsWith('https://')) {
      validatedUrl = `https://${validatedUrl}`;
    }

    try {
      new URL(validatedUrl);
    } catch {
      toast({
        title: "Neplatná URL",
        description: "Zadejte platnou URL adresu webu",
        variant: "destructive"
      });
      return;
    }

    const totalCredits = 8;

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

      setCurrentStep('Generování prodejního emailu...');
      
      const { data, error } = await supabase.functions.invoke('ai-agent-sales', {
        body: {
          customer_email: customerEmail.trim(),
          website_url: validatedUrl,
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
        await deductCredits(totalCredits, 'ai-agent-sales', 'AI Sales Agent - Cold email generator');
      }

      setProgress(100);
      setCurrentStep('Hotovo!');
      
      const newResult = {
        id: data.email_id,
        sender: data.sender,
        recipient: data.recipient,
        subject: data.subject,
        message: data.message,
        website_url: validatedUrl,
        created_at: new Date().toISOString(),
        metadata: data.metadata
      };
      
      setResult(newResult);
      setEditedSubject(data.subject);
      setEditedMessage(data.message);
      setIsEdited(false);

      setActiveTab('results');

      toast({
        title: "Email připraven",
        description: "Prodejní email byl úspěšně vygenerován",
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
        .from('sales_emails')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;

      const historyRecords: SalesHistoryRecord[] = (data || []).map(record => ({
        id: record.id,
        user_id: record.user_id,
        customer_email: record.customer_email,
        website_url: record.website_url,
        subject: record.subject,
        message: record.message,
        sent: record.sent || false,
        sent_at: record.sent_at,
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

  const deleteEmail = async (emailId: string) => {
    try {
      const { error } = await supabase
        .from('sales_emails')
        .delete()
        .eq('id', emailId);

      if (error) throw error;

      setHistory(history.filter(h => h.id !== emailId));
      
      toast({
        title: "Smazáno",
        description: "Email byl úspěšně smazán",
      });
    } catch (error: any) {
      console.error('Error deleting email:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat email",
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

  const handleSendEmail = () => {
    if (!result) return;
    
    // Připravíme mailto link s editovanými daty
    const mailtoLink = `mailto:${result.recipient}?subject=${encodeURIComponent(editedSubject)}&body=${encodeURIComponent(editedMessage)}`;
    
    window.location.href = mailtoLink;
    
    toast({
      title: "Email otevřen",
      description: "Váš emailový klient byl otevřen s předvyplněným emailem",
    });
  };

  const handleResetEdits = () => {
    if (!result) return;
    
    setEditedSubject(result.subject);
    setEditedMessage(result.message);
    setIsEdited(false);
    
    toast({
      title: "Změny zrušeny",
      description: "Email byl obnoven na původní verzi",
    });
  };

  const handleSendDirectly = async () => {
    if (!result) return;
    
    setIsSending(true);
    
    try {
      // Pokud byl email upraven, nejprve aktualizuj v databázi
      if (isEdited) {
        const { error: updateError } = await supabase
          .from('sales_emails')
          .update({
            subject: editedSubject,
            message: editedMessage
          })
          .eq('id', result.id);

        if (updateError) {
          throw new Error('Chyba při ukládání úprav: ' + updateError.message);
        }
      }

      const { data, error } = await supabase.functions.invoke('ai-agent-sales', {
        body: { 
          action: 'send',
          email_id: result.id 
        }
      });

      if (error) {
        throw new Error(error.message || 'Chyba při odesílání');
      }

      if (!data.success) {
        throw new Error(data.error || 'Odeslání selhalo');
      }

      toast({
        title: "Email odeslán",
        description: `Email byl úspěšně odeslán na ${result.recipient}`,
      });

      // Aktualizuj result jako odeslaný
      setResult({
        ...result,
        metadata: {
          ...result.metadata,
          sent: true,
          sent_at: new Date().toISOString()
        }
      });

      // Reload historie
      if (activeTab === 'history') {
        loadHistory();
      }

    } catch (error: any) {
      console.error('Send error:', error);
      toast({
        title: "Chyba při odesílání",
        description: error.message || 'Nepodařilo se odeslat email',
        variant: "destructive"
      });
    } finally {
      setIsSending(false);
    }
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
          <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Sales Agent</h1>
            <p className="text-muted-foreground">
              Automatické vytváření prodejních cold emailů
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge variant="secondary">
            <Sparkles className="w-3 h-3 mr-1" />
            AI-powered
          </Badge>
          <Badge variant="secondary">
            <Mail className="w-3 h-3 mr-1" />
            Cold emails
          </Badge>
          <Badge variant="secondary">
            <Zap className="w-3 h-3 mr-1" />
            High CTR
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!result}>
            <Sparkles className="w-4 h-4 mr-2" />
            Výsledek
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
                <Mail className="w-5 h-5" />
                Vstupní data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="customer-email">
                  Email potenciálního zákazníka
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="zakaznik@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="website-url">
                  URL nově vytvořeného webu
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="website-url"
                  type="url"
                  placeholder="https://novy-web.lovable.app"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Zadejte URL webu, který jste vytvořili pro zákazníka
                </p>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-base">
                    8 kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !customerEmail.trim() || !websiteUrl.trim()}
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
                    Vygenerovat prodejní email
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
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Zadejte kontaktní údaje</p>
                  <p className="text-sm text-muted-foreground">
                    Email zákazníka a URL jeho nového webu
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">AI vytvoří prodejní email</p>
                  <p className="text-sm text-muted-foreground">
                    Maximálně konverzní text s vysokým CTR
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-100 dark:bg-pink-900 flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">Odešlete email</p>
                  <p className="text-sm text-muted-foreground">
                    Jedním kliknutím otevřete předvyplněný email
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {result && (
            <>
              <Card className={`border-orange-200 ${result.metadata.sent ? 'bg-green-50/50 dark:bg-green-950/20' : 'bg-orange-50/50 dark:bg-orange-950/20'}`}>
                <CardHeader>
                  <CardTitle className={`flex items-center gap-2 ${result.metadata.sent ? 'text-green-700 dark:text-green-400' : 'text-orange-700 dark:text-orange-400'}`}>
                    <CheckCircle className="w-5 h-5" />
                    {result.metadata.sent ? 'Email byl odeslán' : 'Email připraven k odeslání'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Od</p>
                      <p className="text-sm font-medium">{result.sender}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Komu</p>
                      <p className="text-sm font-medium">{result.recipient}</p>
                    </div>
                  </div>

                  {result.metadata.sent ? (
                    <div className="flex items-center justify-center gap-2 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-700 dark:text-green-400">
                        Email byl odeslán {result.metadata.sent_at && `dne ${new Date(result.metadata.sent_at).toLocaleString('cs-CZ')}`}
                      </span>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSendDirectly}
                        disabled={isSending}
                        className="flex-1 bg-orange-600 hover:bg-orange-700"
                        size="lg"
                      >
                        {isSending ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Odesílám...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Odeslat email
                          </>
                        )}
                      </Button>
                      <Button
                        onClick={handleSendEmail}
                        variant="outline"
                        size="lg"
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Otevřít v klientu
                      </Button>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Délka předmětu</p>
                      <p className="text-lg font-bold text-blue-600">
                        {editedSubject.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Délka zprávy</p>
                      <p className="text-lg font-bold text-purple-600">
                        {editedMessage.length}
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

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Předmět emailu
                    </span>
                    {isEdited && (
                      <Badge variant="secondary" className="bg-yellow-100 dark:bg-yellow-900">
                        Upraveno
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <Input
                      value={editedSubject}
                      onChange={(e) => {
                        setEditedSubject(e.target.value);
                        setIsEdited(true);
                      }}
                      className="font-semibold text-base"
                      placeholder="Předmět emailu"
                      disabled={result.metadata.sent}
                    />
                    <p className="text-xs text-muted-foreground">
                      {editedSubject.length} znaků
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(editedSubject)}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Kopírovat předmět
                    </Button>
                    {isEdited && !result.metadata.sent && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResetEdits}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Obnovit původní
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Zpráva emailu
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <Textarea
                      value={editedMessage}
                      onChange={(e) => {
                        setEditedMessage(e.target.value);
                        setIsEdited(true);
                      }}
                      rows={12}
                      className="font-sans text-sm"
                      placeholder="Zpráva emailu"
                      disabled={result.metadata.sent}
                    />
                    <p className="text-xs text-muted-foreground">
                      {editedMessage.length} znaků
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(editedMessage)}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Kopírovat zprávu
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(result.website_url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Otevřít web
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Historie emailů
              </CardTitle>
            </CardHeader>
            <CardContent>
              {historyLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12">
                  <Mail className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Zatím nemáte žádné vygenerované emaily
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map((record) => (
                    <div
                      key={record.id}
                      className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium mb-2">
                            {record.subject}
                          </p>
                          <div className="flex gap-2 flex-wrap mb-2">
                            <Badge variant="outline" className="text-xs">
                              {record.customer_email}
                            </Badge>
                            {record.sent && (
                              <Badge variant="secondary" className="text-xs bg-green-100 dark:bg-green-900">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Odesláno
                              </Badge>
                            )}
                            <Badge variant="secondary" className="text-xs">
                              {new Date(record.created_at).toLocaleDateString('cs-CZ')}
                            </Badge>
                          </div>
                          <a 
                            href={record.website_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-orange-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {record.website_url}
                          </a>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const loadedResult = {
                                id: record.id,
                                sender: 'web@mai.cz',
                                recipient: record.customer_email,
                                subject: record.subject,
                                message: record.message,
                                website_url: record.website_url,
                                created_at: record.created_at,
                                metadata: {
                                  generation_time: 0,
                                  email_length: record.message.length,
                                  subject_length: record.subject.length,
                                  sent: record.sent,
                                  sent_at: record.sent_at
                                }
                              };
                              setResult(loadedResult);
                              setEditedSubject(record.subject);
                              setEditedMessage(record.message);
                              setIsEdited(false);
                              setActiveTab('results');
                            }}
                          >
                            <Sparkles className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteEmail(record.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SalesAgent;
