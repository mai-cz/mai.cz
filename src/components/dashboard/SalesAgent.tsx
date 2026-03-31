import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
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
  History, Copy,
  ExternalLink, Send, Target, 
  Lightbulb, Zap, CheckCircle, RotateCcw,
  Eye, Clock, DollarSign, User, Search, Filter, Edit2, Check, X, Reply, MessageSquare, Phone,
  Globe, Briefcase, ArrowRight
} from 'lucide-react';
import { 
  SalesAgentProps, 
  PreparedEmail,
  SalesHistoryRecord,
  LeadStatus,
  SalesFilterStatus
} from '@/types/sales-agent';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const SALES_GENERATE_FOLLOWUP_QUERY = 'salesGenerateFollowUp';

const SalesAgent: React.FC<SalesAgentProps> = ({ agentSlug, onBack }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const followUpFromUrlLockRef = useRef(false);
  const salesGenerateFollowUpParam = searchParams.get(SALES_GENERATE_FOLLOWUP_QUERY);

  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [result, setResult] = useState<PreparedEmail | null>(null);
  const [isSendingSMS, setIsSendingSMS] = useState(false);
  const [history, setHistory] = useState<SalesHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyPage, setHistoryPage] = useState(0);
  const [historyHasMore, setHistoryHasMore] = useState(true);
  const HISTORY_PAGE_SIZE = 20;
  const [leadsStatusMap, setLeadsStatusMap] = useState<Record<string, string>>({});
  const [negotiationCount, setNegotiationCount] = useState(0);
  const [globalStats, setGlobalStats] = useState<{draft: number, sent: number, followup1: number, followup2: number, paid: number} | null>(null);
  const [isSending, setIsSending] = useState(false);
  
  const [editedSubject, setEditedSubject] = useState('');
  const [editedMessage, setEditedMessage] = useState('');
  const [isEdited, setIsEdited] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<SalesFilterStatus>('all');
  const [editingNameId, setEditingNameId] = useState<string | null>(null);
  const [editingNameValue, setEditingNameValue] = useState('');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isGeneratingFollowUp, setIsGeneratingFollowUp] = useState(false);

  const { toast } = useToast();
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const { isAdmin } = useUserRoles();

  useEffect(() => {
    if (activeTab === 'history' && user) {
      const timer = setTimeout(() => {
        setHistoryPage(0);
        loadHistory(0, false, searchQuery);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchQuery, activeTab, user]);

  // Helper function to generate SMS preview (matches backend logic)
  const generateSMSPreview = (customerEmail: string, websiteUrl: string): string => {
    const emailPrefix = customerEmail.split('@')[0].toLowerCase();
    const commonNames: { [key: string]: string } = {
      'adam': 'Adame',
      'petr': 'Petre',
      'jan': 'Jane',
      'jana': 'Jano',
      'martin': 'Martine',
      'tomas': 'Tomasi',
      'jakub': 'Jakube',
      'lukas': 'Lukasi',
      'david': 'Davide',
      'ondrej': 'Ondreji',
      'michal': 'Michale',
      'pavel': 'Pavle',
      'jiri': 'Jiri',
      'marek': 'Marku',
      'vojtech': 'Vojtechu'
    };
    
    const personalizedName = commonNames[emailPrefix];
    const greeting = personalizedName ? `Ahoj ${personalizedName.slice(0, -1)}e!` : "Ahoj!";
    
    const message = `${greeting} Vytvorili jsme pro vas novy web: ${websiteUrl}
Libi se? Do 24h jen 10.000 Kc!
Mai.cz 777896955`;

    return message;
  };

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

    // Parsování více emailů (oddělené čárkou nebo novým řádkem)
    const emailList = customerEmail
      .split(/[\n,]+/)
      .map(e => e.trim())
      .filter(e => e.length > 0);

    // Validace všech emailů
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = emailList.filter(email => !emailRegex.test(email));
    
    if (invalidEmails.length > 0) {
      toast({
        title: "Neplatné emaily",
        description: `Tyto emaily mají neplatný formát: ${invalidEmails.join(', ')}`,
        variant: "destructive"
      });
      return;
    }

    if (emailList.length === 0) {
      toast({
        title: "Chybí email",
        description: "Zadejte alespoň jeden email",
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

    const creditsPerEmail = 8;
    const totalCredits = creditsPerEmail * emailList.length;

    if (!isAdmin && !hasCredits(totalCredits)) {
      toast({
        title: "Nedostatek kreditů",
        description: `Pro generování ${emailList.length} emailů potřebujete ${totalCredits} kreditů (${creditsPerEmail} kreditů/email)`,
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setCurrentStep(`Příprava ${emailList.length} emailů...`);

    try {
      const results = [];
      let successCount = 0;
      let failCount = 0;

      for (let i = 0; i < emailList.length; i++) {
        const email = emailList[i];
        setCurrentStep(`Generování emailu ${i + 1}/${emailList.length} (${email})...`);
        setProgress((i / emailList.length) * 90);

        try {
          const { data, error } = await supabase.functions.invoke('ai-agent-sales', {
            body: {
              customer_email: email,
              website_url: validatedUrl,
              user_id: user.id
            }
          });

          if (error || !data.success) {
            console.error(`Failed to generate email for ${email}:`, error || data.error);
            failCount++;
            continue;
          }

          results.push({
            id: data.email_id,
            sender: data.sender,
            recipient: data.recipient,
            subject: data.subject,
            message: data.message,
            website_url: validatedUrl,
            created_at: new Date().toISOString(),
            metadata: data.metadata
          });
          
          successCount++;
        } catch (err) {
          console.error(`Error generating email for ${email}:`, err);
          failCount++;
        }
      }

      if (!isAdmin && successCount > 0) {
        await deductCredits(successCount * creditsPerEmail, 'ai-agent-sales', `AI Sales Agent - ${successCount} cold emails`);
      }

      setProgress(100);
      setCurrentStep('Hotovo!');

      // Zobraz poslední vygenerovaný email
      if (results.length > 0) {
        const lastResult = results[results.length - 1];
        setResult(lastResult);
        setEditedSubject(lastResult.subject);
        setEditedMessage(lastResult.message);
        setIsEdited(false);
        setCustomerPhone(''); // Reset phone for new email
      }

      // Reload historie
      await loadHistory(0, false);

      // Při jednom emailu jdi na results, při více emailech na history
      if (results.length === 1) {
        setActiveTab('results');
      } else if (results.length > 1) {
        setActiveTab('history');
      } else {
        setActiveTab('input');
      }

      toast({
        title: results.length > 0 ? "Emaily připraveny" : "Chyba",
        description: results.length > 0 
          ? `Úspěšně vygenerováno ${successCount} emailů${failCount > 0 ? `, ${failCount} selhalo` : ''}`
          : "Nepodařilo se vygenerovat žádný email",
        variant: results.length > 0 ? "default" : "destructive"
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

  const loadHistory = async (page: number = 0, append: boolean = false, search: string = '') => {
    if (!user) return;

    setHistoryLoading(true);
    try {
      const from = page * HISTORY_PAGE_SIZE;
      const to = from + HISTORY_PAGE_SIZE - 1;

      let query = supabase
        .from('sales_emails')
        .select('*')
        .order('created_at', { ascending: false });

      if (!isAdmin) {
        query = query.eq('user_id', user.id);
      }

      if (search.trim()) {
        const searchTerm = search.toLowerCase().trim();
        query = query.or(`customer_email.ilike.%${searchTerm}%,customer_name.ilike.%${searchTerm}%,website_url.ilike.%${searchTerm}%,subject.ilike.%${searchTerm}%,customer_phone.ilike.%${searchTerm}%`);
      }

      query = query.range(from, to);

      const { data, error } = await query;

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
        created_at: record.created_at,
        status: record.status,
        customer_name: record.customer_name,
        is_follow_up: record.is_follow_up || false,
        original_email_id: record.original_email_id,
        customer_phone: record.customer_phone,
        sms_sent: record.sms_sent || false,
        sms_sent_at: record.sms_sent_at,
        sms_message: record.sms_message,
        sms_id: record.sms_id
      }));

      setHistoryHasMore(historyRecords.length === HISTORY_PAGE_SIZE);

      if (append) {
        setHistory(prev => [...prev, ...historyRecords]);
      } else {
        setHistory(historyRecords);
      }

      fetchLeadsStatusMap(historyRecords);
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
    loadHistory(nextPage, true, searchQuery);
  };

  const fetchLeadsStatusMap = async (records: SalesHistoryRecord[]) => {
    try {
      const { data: allLeads } = await supabase
        .from('leads')
        .select('id, phone, website, status');
      
      if (!allLeads) return;

      const negotiationLeads = allLeads.filter(l => l.status === 'negotiation');
      setNegotiationCount(negotiationLeads.length);

      if (isAdmin) {
        const { data: allEmails } = await supabase
          .from('sales_emails')
          .select('id, status, sent, is_follow_up, original_email_id, created_at');
        
        if (allEmails) {
          const gStats = {
            draft: 0,
            sent: 0,
            followup1: 0,
            followup2: 0,
            paid: 0
          };

          const followUpMap = new Map<string, number>();
          allEmails
            .filter(e => e.is_follow_up && e.original_email_id)
            .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
            .forEach(email => {
              const key = email.original_email_id!;
              followUpMap.set(email.id, (followUpMap.get(key) || 0) + 1);
              followUpMap.set(key, (followUpMap.get(key) || 0) + 1);
            });

          allEmails.forEach(record => {
            const status = record.status || (record.sent ? 'sent' : 'draft');
            
            if (status === 'paid') {
              gStats.paid++;
            } else if (record.is_follow_up) {
              if (status === 'draft') return;
              const fuNum = followUpMap.get(record.id) || 1;
              if (fuNum === 1) gStats.followup1++;
              else if (fuNum >= 2) gStats.followup2++;
            } else {
              if (status === 'draft') {
                gStats.draft++;
              } else if (['sent', 'opened', 'replied'].includes(status)) {
                gStats.sent++;
              }
            }
          });

          setGlobalStats(gStats);
        }
      }

      const map: Record<string, string> = {};
      
      for (const record of records) {
        const normalizedPhone = record.customer_phone?.replace(/[\s\-+]/g, '');
        const emailDomain = record.customer_email.split('@')[1]?.toLowerCase();
        
        const matchedLead = allLeads.find(lead => {
          const leadPhone = lead.phone?.replace(/[\s\-+]/g, '');
          const leadWebsite = lead.website?.toLowerCase();
          
          if (normalizedPhone && leadPhone) {
            if (leadPhone.includes(normalizedPhone) || normalizedPhone.includes(leadPhone)) return true;
          }
          
          if (emailDomain && leadWebsite?.includes(emailDomain)) return true;
          
          return false;
        });
        
        if (matchedLead) {
          const key = `${record.customer_email}|${record.customer_phone || ''}`;
          map[key] = matchedLead.status;
        }
      }
      
      setLeadsStatusMap(map);
    } catch (err) {
      console.error('Error fetching leads status map:', err);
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

  const handleSendSMS = async () => {
    if (!result || !customerPhone.trim()) {
      toast({
        title: "Chybí telefonní číslo",
        description: "Zadejte telefonní číslo pro odeslání SMS",
        variant: "destructive"
      });
      return;
    }

    if (!result.id) {
      toast({
        title: "Chyba",
        description: "Email ID není dostupné. Zkuste znovu načíst email.",
        variant: "destructive"
      });
      return;
    }

    setIsSendingSMS(true);

    try {
      console.log('Sending SMS for email:', result.id, 'to phone:', customerPhone.trim());
      
      const { data, error } = await supabase.functions.invoke('ai-agent-sales', {
        body: {
          action: 'send_sms',
          email_id: result.id,
          phone_number: customerPhone.trim()
        }
      });

      if (error) {
        console.error('Supabase function error:', error);
        throw new Error(error.message || 'Chyba při odesílání SMS');
      }

      if (!data || !data.success) {
        console.error('SMS send failed:', data);
        throw new Error(data?.error || 'Odeslání SMS selhalo');
      }

      toast({
        title: "SMS odeslána",
        description: `SMS byla úspěšně odeslána na ${customerPhone}`,
      });

      // Aktualizuj result
      setResult({
        ...result,
        customer_phone: customerPhone,
        sms_message: data.sms_message,
        metadata: {
          ...result.metadata,
          sms_sent: true,
          sms_sent_at: new Date().toISOString(),
          sms_id: data.sms_id
        }
      });

      // Reload historie
      await loadHistory(0, false);

    } catch (error: any) {
      console.error('SMS send error:', error);
      toast({
        title: "Chyba při odesílání SMS",
        description: error.message || "Nepodařilo se odeslat SMS",
        variant: "destructive"
      });
    } finally {
      setIsSendingSMS(false);
    }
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

  const extractCustomerName = (email: string): string => {
    const localPart = email.split('@')[0];
    const name = localPart
      .replace(/[._-]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
    return name || email;
  };

  const getFollowUpNumber = (record: SalesHistoryRecord): number => {
    if (!record.is_follow_up || !record.original_email_id) return 0;

    const followUps = history
      .filter(h => h.original_email_id === record.original_email_id && h.is_follow_up)
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

    const index = followUps.findIndex(h => h.id === record.id);
    return index >= 0 ? index + 1 : 1;
  };

  const getStatusBadge = (record: SalesHistoryRecord) => {
    const status = record.status || (record.sent ? 'sent' : 'draft');
    
    const mapKey = `${record.customer_email}|${record.customer_phone || ''}`;
    const leadStatus = leadsStatusMap[mapKey];
    const isInNegotiation = leadStatus === 'negotiation';

    const fuNum = record.is_follow_up ? getFollowUpNumber(record) : 0;
    const isSentFollowUp = record.is_follow_up && (status === 'sent' || status === 'opened' || status === 'replied');

    const statusConfig = {
      paid: { 
        label: 'Zaplaceno', 
        icon: DollarSign, 
        className: 'bg-green-600 hover:bg-green-700 cursor-pointer' 
      },
      replied: { 
        label: 'Odpověděl', 
        icon: Mail, 
        className: 'bg-blue-600 hover:bg-blue-700 cursor-pointer' 
      },
      opened: { 
        label: 'Otevřeno', 
        icon: Eye, 
        className: 'bg-purple-600 hover:bg-purple-700 cursor-pointer' 
      },
      sent: { 
        label: isSentFollowUp ? `Follow-up #${fuNum}` : 'Odesláno', 
        icon: isSentFollowUp ? Reply : Send, 
        className: isSentFollowUp ? 'bg-blue-500 hover:bg-blue-600 cursor-pointer' : 'bg-orange-600 hover:bg-orange-700 cursor-pointer'
      },
      draft: { 
        label: 'Koncept', 
        icon: Clock, 
        className: 'cursor-pointer' 
      }
    };

    const config = statusConfig[status as LeadStatus] || statusConfig.draft;
    const Icon = config.icon;

    return (
      <div className="flex flex-col gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Badge className={config.className}>
              <Icon className="w-3 h-3 mr-1" />
              {config.label}
            </Badge>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => updateLeadStatus(record.id, 'draft')}>
              <Clock className="w-4 h-4 mr-2" />
              Koncept
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateLeadStatus(record.id, 'sent')}>
              <Send className="w-4 h-4 mr-2" />
              Odesláno
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateLeadStatus(record.id, 'opened')}>
              <Eye className="w-4 h-4 mr-2" />
              Otevřeno
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateLeadStatus(record.id, 'replied')}>
              <Mail className="w-4 h-4 mr-2" />
              Odpověděl
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateLeadStatus(record.id, 'paid')}>
              <DollarSign className="w-4 h-4 mr-2" />
              Zaplaceno
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {isInNegotiation && (
          <Badge className="bg-amber-500 hover:bg-amber-500 text-white text-[10px] px-1.5 py-0.5 w-fit">
            <Briefcase className="w-2.5 h-2.5 mr-1" />
            V jednání
          </Badge>
        )}
      </div>
    );
  };

  const updateLeadStatus = async (emailId: string, newStatus: LeadStatus) => {
    try {
      const { error } = await supabase
        .from('sales_emails')
        .update({ 
          status: newStatus,
          // Pokud nastavujeme na 'sent', aktualizujeme i sent flag
          ...(newStatus === 'sent' && { sent: true, sent_at: new Date().toISOString() })
        })
        .eq('id', emailId);

      if (error) throw error;

      // Aktualizujeme lokální stav
      setHistory(prev => 
        prev.map(record => 
          record.id === emailId 
            ? { ...record, status: newStatus, ...(newStatus === 'sent' && { sent: true, sent_at: new Date().toISOString() }) }
            : record
        )
      );

      const statusLabels: Record<LeadStatus, string> = {
        draft: 'Koncept',
        sent: 'Odesláno',
        opened: 'Otevřeno',
        replied: 'Odpověděl',
        paid: 'Zaplaceno'
      };

      toast({
        title: "Status aktualizován",
        description: `Lead byl označen jako: ${statusLabels[newStatus]}`,
      });
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se aktualizovat status leadu",
        variant: "destructive",
      });
    }
  };

  const filteredHistory = history.filter(record => {
    // Filtr podle statusu
    if (statusFilter !== 'all') {
      const recordStatus = record.status || (record.sent ? 'sent' : 'draft');
      
      if (statusFilter === 'draft') {
        if (recordStatus !== 'draft' || record.is_follow_up) return false;
      } else if (statusFilter === 'sent') {
        if (record.is_follow_up || !['sent', 'opened', 'replied'].includes(recordStatus)) return false;
      } else if (statusFilter === 'followup1') {
        if (!record.is_follow_up || getFollowUpNumber(record) !== 1) return false;
      } else if (statusFilter === 'followup2') {
        if (!record.is_follow_up || getFollowUpNumber(record) < 2) return false;
      } else if (statusFilter === 'negotiation') {
        const mapKey = `${record.customer_email}|${record.customer_phone || ''}`;
        if (leadsStatusMap[mapKey] !== 'negotiation') return false;
      } else if (statusFilter === 'paid') {
        if (recordStatus !== 'paid') return false;
      }
    }

    return true;
  });

  const getLeadStats = () => {
    const stats = {
      draft: 0,
      sent: 0,
      followup1: 0,
      followup2: 0,
      negotiation: negotiationCount,
      paid: 0
    };

    history.forEach(record => {
      const status = record.status || (record.sent ? 'sent' : 'draft');
      
      if (status === 'paid') {
        stats.paid++;
        return;
      }
      
      if (record.is_follow_up) {
        if (status === 'draft') return;
        const fuNum = getFollowUpNumber(record);
        if (fuNum === 1) stats.followup1++;
        else if (fuNum >= 2) stats.followup2++;
      } else {
        if (status === 'draft') {
          stats.draft++;
        } else if (['sent', 'opened', 'replied'].includes(status)) {
          stats.sent++;
        }
      }
    });

    return stats;
  };

  const localStats = getLeadStats();
  const leadStats = isAdmin && globalStats ? { ...globalStats, negotiation: negotiationCount } : localStats;

  const startEditingName = (record: SalesHistoryRecord) => {
    setEditingNameId(record.id);
    setEditingNameValue(record.customer_name || extractCustomerName(record.customer_email));
  };

  const cancelEditingName = () => {
    setEditingNameId(null);
    setEditingNameValue('');
  };

  const saveCustomerName = async (emailId: string) => {
    try {
      const { error } = await supabase
        .from('sales_emails')
        .update({ customer_name: editingNameValue })
        .eq('id', emailId);

      if (error) throw error;

      setHistory(prev => 
        prev.map(record => 
          record.id === emailId 
            ? { ...record, customer_name: editingNameValue }
            : record
        )
      );

      setEditingNameId(null);
      setEditingNameValue('');

      toast({
        title: "Jméno aktualizováno",
        description: "Jméno klienta bylo úspěšně uloženo",
      });
    } catch (error) {
      console.error('Error updating name:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se aktualizovat jméno",
        variant: "destructive",
      });
    }
  };

  const handleGenerateFollowUp = async (originalEmail: SalesHistoryRecord) => {
    setIsGeneratingFollowUp(true);
    
    try {
      const totalCredits = 5;
      const canProceed = await deductCredits(totalCredits, 'ai-agent-sales-followup', 'AI Sales Agent - Follow-up email');
      
      if (!canProceed) {
        toast({
          title: "Nedostatek kreditů",
          description: `Pro vygenerování follow-up emailu potřebujete ${totalCredits} kreditů`,
          variant: "destructive",
        });
        return;
      }

      // Spočítáme kolikátý follow-up to je
      const { count: followUpCount } = await supabase
        .from('sales_emails')
        .select('id', { count: 'exact', head: true })
        .eq('original_email_id', originalEmail.id)
        .eq('is_follow_up', true);

      const followUpNumber = (followUpCount || 0) + 1;

      const { data, error } = await supabase.functions.invoke('ai-agent-sales', {
        body: { 
          action: 'generate_followup',
          customer_email: originalEmail.customer_email,
          website_url: originalEmail.website_url,
          original_email_id: originalEmail.id,
          follow_up_number: followUpNumber,
          user_id: user?.id
        }
      });

      if (error) throw error;
      if (!data.success) throw new Error(data.error);

      const newFollowUp = {
        id: data.email_id,
        sender: data.sender,
        recipient: data.recipient,
        subject: data.subject,
        message: data.message,
        website_url: originalEmail.website_url,
        created_at: new Date().toISOString(),
        is_follow_up: true,
        original_email_id: originalEmail.id,
        metadata: data.metadata
      };
      
      setResult(newFollowUp);
      setEditedSubject(data.subject);
      setEditedMessage(data.message);
      setIsEdited(false);
      setCustomerPhone(''); // Reset phone for follow-up
      setActiveTab('results');

      // Refresh history
      await loadHistory(0, false);

      toast({
        title: `Follow-up #${followUpNumber} vygenerován`,
        description: "Připomínkový email byl úspěšně vytvořen",
      });

    } catch (error) {
      console.error('Error generating follow-up:', error);
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : "Nepodařilo se vygenerovat follow-up email",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingFollowUp(false);
    }
  };

  useEffect(() => {
    const id = salesGenerateFollowUpParam;
    if (!id || !user) return;
    if (followUpFromUrlLockRef.current) return;
    followUpFromUrlLockRef.current = true;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(SALES_GENERATE_FOLLOWUP_QUERY);
        return next;
      },
      { replace: true }
    );

    void (async () => {
      try {
        let query = supabase.from('sales_emails').select('*').eq('id', id);
        if (!isAdmin) {
          query = query.eq('user_id', user.id);
        }
        const { data, error } = await query.maybeSingle();

        if (error) throw error;
        if (!data) {
          toast({
            title: 'Záznam nenalezen',
            description: 'Email v historii neexistuje nebo k němu nemáte přístup.',
            variant: 'destructive',
          });
          return;
        }
        if (!data.sent || data.is_follow_up) {
          toast({
            title: 'Follow-up nelze vygenerovat',
            description: 'Lze ho vytvořit jen z odeslaného původního emailu (ne z follow-upu).',
            variant: 'destructive',
          });
          return;
        }

        const originalEmail: SalesHistoryRecord = {
          id: data.id,
          user_id: data.user_id,
          customer_email: data.customer_email,
          website_url: data.website_url,
          subject: data.subject,
          message: data.message,
          sent: data.sent || false,
          sent_at: data.sent_at,
          created_at: data.created_at,
          status: data.status,
          customer_name: data.customer_name,
          is_follow_up: data.is_follow_up || false,
          original_email_id: data.original_email_id,
          customer_phone: data.customer_phone,
          sms_sent: data.sms_sent || false,
          sms_sent_at: data.sms_sent_at,
          sms_message: data.sms_message,
          sms_id: data.sms_id,
        };

        await handleGenerateFollowUp(originalEmail);
      } catch (e) {
        console.error('Follow-up from URL:', e);
        toast({
          title: 'Chyba',
          description: e instanceof Error ? e.message : 'Nepodařilo se načíst záznam pro follow-up.',
          variant: 'destructive',
        });
      } finally {
        followUpFromUrlLockRef.current = false;
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- jednorázová akce podle query; handleGenerateFollowUp je stabilní vůči tomuto toku
  }, [salesGenerateFollowUpParam, user, isAdmin]);

  const handleOpenPreview = () => {
    setShowPreviewModal(true);
  };

  const handleConfirmSend = async () => {
    if (!result) return;
    
    setShowPreviewModal(false);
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
        loadHistory(0, false);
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

      <Tabs value={activeTab} onValueChange={(tab) => {
        setActiveTab(tab);
        if (tab === 'history' && user) {
          setHistoryPage(0);
          setLeadsStatusMap({});
          setSearchQuery('');
          loadHistory(0, false, '');
        }
      }} className="space-y-6">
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
                <Textarea
                  id="customer-email"
                  placeholder="zakaznik@example.com&#10;dalsi@example.com&#10;treti@example.com&#10;&#10;(můžete zadat více emailů, každý na nový řádek nebo oddělené čárkou)"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  rows={4}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  💡 Můžete zadat více emailů najednou - každý na nový řádek nebo oddělené čárkou
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer-phone">
                  Telefonní číslo zákazníka (pro SMS)
                </Label>
                <Input
                  id="customer-phone"
                  type="tel"
                  placeholder="777 123 456 nebo +420 777 123 456"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  📱 Volitelné - pokud chcete odeslat i SMS zprávu
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website-url">
                  URL nově vytvořeného webu
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="website-url"
                  type="url"
                  placeholder="novy-web.mai.cz"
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
                    Email zákazníka (nebo více emailů) a URL jeho nového webu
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

        <TabsContent value="results" className="space-y-4">
          {result && (
            <>
              {/* Email Card */}
              <Card className={`${result.metadata.sent ? 'border-green-200 bg-green-50/30 dark:bg-green-950/10' : 'border-orange-200 bg-orange-50/30 dark:bg-orange-950/10'}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Mail className="w-5 h-5 text-orange-600" />
                      Email
                      {result.is_follow_up && (
                        <Badge variant="outline" className="ml-2 border-blue-300 text-blue-700 dark:border-blue-700 dark:text-blue-300">
                          <Reply className="w-3 h-3 mr-1" />
                          Follow-up
                          {(() => {
                            const num = getFollowUpNumber({ 
                              ...result, 
                              customer_email: result.recipient,
                              user_id: user?.id || '',
                              sent: result.metadata.sent || false,
                              sent_at: result.metadata.sent_at
                            } as SalesHistoryRecord);
                            return num > 0 ? ` #${num}` : '';
                          })()}
                        </Badge>
                      )}
                    </CardTitle>
                    {result.metadata.sent && (
                      <Badge className="bg-green-600 text-white">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Odesláno
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Od</p>
                      <p className="font-medium">{result.sender}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Komu</p>
                      <p className="font-medium">{result.recipient}</p>
                    </div>
                  </div>

                  {result.metadata.sent ? (
                    <div className="flex items-center gap-2 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700 dark:text-green-400">
                        Odesláno {result.metadata.sent_at && new Date(result.metadata.sent_at).toLocaleString('cs-CZ')}
                      </span>
                    </div>
                  ) : (
                    <Button
                      onClick={handleOpenPreview}
                      disabled={isSending}
                      className="w-full bg-orange-600 hover:bg-orange-700"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Odeslat email
                    </Button>
                  )}

                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div className="text-center p-2 bg-muted rounded">
                      <p className="text-muted-foreground mb-1">Předmět</p>
                      <p className="font-bold text-blue-600">{editedSubject.length}</p>
                    </div>
                    <div className="text-center p-2 bg-muted rounded">
                      <p className="text-muted-foreground mb-1">Zpráva</p>
                      <p className="font-bold text-purple-600">{editedMessage.length}</p>
                    </div>
                    <div className="text-center p-2 bg-muted rounded">
                      <p className="text-muted-foreground mb-1">Čas</p>
                      <p className="font-bold text-orange-600">{Math.round(result.metadata.generation_time / 1000)}s</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Website Card */}
              {result.website_url && (
                <a
                  href={result.website_url.startsWith('http') ? result.website_url : `https://${result.website_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <Card className="border-2 border-dashed border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 hover:bg-orange-50/40 dark:hover:bg-orange-950/20 transition-all duration-200 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow flex-shrink-0">
                          <Globe className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Web zákazníka</p>
                          <p className="text-sm font-bold text-foreground truncate group-hover:text-orange-600 transition-colors">
                            {result.website_url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 truncate">{result.website_url}</p>
                        </div>
                        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center group-hover:bg-orange-200 dark:group-hover:bg-orange-900/60 transition-colors">
                          <ExternalLink className="w-4 h-4 text-orange-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              )}

              {/* SMS Card */}
              <Card className={`${result.metadata.sms_sent ? 'border-green-200 bg-green-50/30 dark:bg-green-950/10' : 'border-blue-200 bg-blue-50/30 dark:bg-blue-950/10'}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                      SMS notifikace
                    </CardTitle>
                    {result.metadata.sms_sent && (
                      <Badge className="bg-green-600 text-white">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Odesláno
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.metadata.sms_sent ? (
                    <>
                      <div className="flex items-center gap-2 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-700 dark:text-green-400">
                          SMS odeslána na {result.customer_phone}
                        </span>
                      </div>
                      {result.sms_message && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-2">Odeslaná zpráva:</p>
                          <div className="p-3 bg-white dark:bg-slate-900 border rounded-lg text-sm font-mono">
                            {result.sms_message}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg space-y-3">
                        <div>
                          <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-2">
                            📱 Náhled zprávy
                          </p>
                          <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border text-sm font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            {generateSMSPreview(result.recipient, result.website_url || websiteUrl)}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Délka: {generateSMSPreview(result.recipient, result.website_url || websiteUrl).length} znaků</span>
                          <span className="text-green-600">✓ Vejde se do 1 SMS</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="sms-phone" className="text-sm">Telefonní číslo zákazníka</Label>
                        <Input
                          id="sms-phone"
                          type="tel"
                          placeholder="777 123 456 nebo +420 777 123 456"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          disabled={isSendingSMS}
                        />
                      </div>
                      
                      <Button
                        onClick={handleSendSMS}
                        disabled={isSendingSMS || !customerPhone.trim()}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {isSendingSMS ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Odesílám SMS...
                          </>
                        ) : (
                          <>
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Odeslat SMS
                          </>
                        )}
                      </Button>
                    </>
                  )}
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

        <TabsContent value="history" className="space-y-4">
          {history.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              <Card 
                className={`border-l-4 border-l-slate-400 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors ${statusFilter === 'draft' ? 'ring-2 ring-slate-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'draft' ? 'all' : 'draft')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Koncepty</p>
                      <p className="text-xl font-bold">{leadStats.draft}</p>
                    </div>
                    <Clock className="w-6 h-6 text-slate-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`border-l-4 border-l-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/50 transition-colors ${statusFilter === 'sent' ? 'ring-2 ring-orange-500' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'sent' ? 'all' : 'sent')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Odesláno</p>
                      <p className="text-xl font-bold">{leadStats.sent}</p>
                    </div>
                    <Send className="w-6 h-6 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`border-l-4 border-l-blue-400 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/50 transition-colors ${statusFilter === 'followup1' ? 'ring-2 ring-blue-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'followup1' ? 'all' : 'followup1')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Follow-up #1</p>
                      <p className="text-xl font-bold">{leadStats.followup1}</p>
                    </div>
                    <Reply className="w-6 h-6 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`border-l-4 border-l-indigo-500 cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/50 transition-colors ${statusFilter === 'followup2' ? 'ring-2 ring-indigo-500' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'followup2' ? 'all' : 'followup2')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Follow-up #2</p>
                      <p className="text-xl font-bold">{leadStats.followup2}</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-indigo-500" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`border-l-4 border-l-amber-500 cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-900/50 transition-colors ${statusFilter === 'negotiation' ? 'ring-2 ring-amber-500' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'negotiation' ? 'all' : 'negotiation')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Jednání</p>
                      <p className="text-xl font-bold">{leadStats.negotiation}</p>
                    </div>
                    <Briefcase className="w-6 h-6 text-amber-500" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`border-l-4 border-l-green-500 cursor-pointer hover:bg-green-50 dark:hover:bg-green-900/50 transition-colors ${statusFilter === 'paid' ? 'ring-2 ring-green-500' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'paid' ? 'all' : 'paid')}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground mb-0.5">Zaplaceno</p>
                      <p className="text-xl font-bold">{leadStats.paid}</p>
                    </div>
                    <DollarSign className="w-6 h-6 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          {history.length > 0 && historyHasMore && (
            <p className="text-xs text-muted-foreground text-center -mt-2 mb-1">
              Statistiky výše odpovídají pouze načteným záznamům — starší načtěte tlačítkem dole.
            </p>
          )}

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Cold Mailing Leads
                </CardTitle>
                <Badge variant="secondary" className="text-sm">
                  {filteredHistory.length} / {history.length} {history.length === 1 ? 'lead' : 'leadů'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {historyLoading && history.length === 0 && !searchQuery.trim() ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : history.length === 0 && !searchQuery.trim() && statusFilter === 'all' ? (
                <div className="text-center py-12">
                  <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Zatím nemáte žádné leady
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Začněte generováním prvního cold emailu
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex gap-3 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Jméno, email, telefon, web..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="gap-2">
                          <Filter className="w-4 h-4" />
                          {statusFilter === 'all' ? 'Všechny stavy' : 
                            statusFilter === 'draft' ? 'Koncepty' :
                            statusFilter === 'sent' ? 'Odesláno' :
                            statusFilter === 'followup1' ? 'Follow-up #1' :
                            statusFilter === 'followup2' ? 'Follow-up #2' :
                            statusFilter === 'negotiation' ? 'Jednání' :
                            'Zaplaceno'}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                          Všechny stavy
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('draft')}>
                          <Clock className="w-4 h-4 mr-2" />
                          Koncepty
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('sent')}>
                          <Send className="w-4 h-4 mr-2" />
                          Odesláno
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('followup1')}>
                          <Reply className="w-4 h-4 mr-2" />
                          Follow-up #1
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('followup2')}>
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Follow-up #2
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('negotiation')}>
                          <Briefcase className="w-4 h-4 mr-2" />
                          Jednání
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setStatusFilter('paid')}>
                          <DollarSign className="w-4 h-4 mr-2" />
                          Zaplaceno
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {historyLoading && history.length === 0 && searchQuery.trim() ? (
                    <div className="flex items-center justify-center py-16 border rounded-md">
                      <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <>
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold">Klient</TableHead>
                            <TableHead className="font-semibold min-w-[200px]">Kontakt</TableHead>
                            <TableHead className="font-semibold">Web</TableHead>
                            <TableHead className="font-semibold">Datum</TableHead>
                            <TableHead className="font-semibold">Stav</TableHead>
                            <TableHead className="text-right font-semibold">Akce</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredHistory.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={6} className="h-32 text-center align-middle text-muted-foreground">
                                <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">
                                  {searchQuery.trim()
                                    ? 'Žádné záznamy pro toto vyhledávání'
                                    : 'Žádné záznamy pro zvolený stav'}
                                </p>
                                <p className="text-xs mt-1 opacity-80">
                                  Upravte vyhledávání nebo filtr
                                </p>
                              </TableCell>
                            </TableRow>
                          ) : (
                          filteredHistory.map((record) => (
                        <TableRow 
                          key={record.id}
                          className={`hover:bg-muted/30 transition-colors ${record.is_follow_up ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''}`}
                        >
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                                {extractCustomerName(record.customer_email).charAt(0).toUpperCase()}
                              </div>
                              {editingNameId === record.id ? (
                                <div className="flex items-center gap-1 flex-1">
                                  <Input
                                    value={editingNameValue}
                                    onChange={(e) => setEditingNameValue(e.target.value)}
                                    className="h-7 text-sm"
                                    autoFocus
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') saveCustomerName(record.id);
                                      if (e.key === 'Escape') cancelEditingName();
                                    }}
                                  />
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => saveCustomerName(record.id)}
                                    className="h-7 w-7 p-0"
                                  >
                                    <Check className="w-3 h-3 text-green-600" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={cancelEditingName}
                                    className="h-7 w-7 p-0"
                                  >
                                    <X className="w-3 h-3 text-red-600" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1 group">
                                  <span className="text-sm">
                                    {record.customer_name || extractCustomerName(record.customer_email)}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => startEditingName(record)}
                                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <Edit2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1.5 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <Mail className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-muted-foreground break-all">{record.customer_email}</span>
                                {record.is_follow_up && getFollowUpNumber(record) > 0 && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 shrink-0">
                                    <Reply className="w-2.5 h-2.5" />
                                    #{getFollowUpNumber(record)}
                                  </span>
                                )}
                              </div>
                              {record.customer_phone?.trim() ? (
                                <a
                                  href={`tel:${record.customer_phone.replace(/\s/g, '')}`}
                                  className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-orange-600 transition-colors w-fit max-w-full"
                                >
                                  <Phone className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                                  <span className="whitespace-nowrap tabular-nums">{record.customer_phone.trim()}</span>
                                </a>
                              ) : null}
                            </div>
                          </TableCell>
                          <TableCell>
                            <a 
                              href={record.website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-orange-600 hover:underline flex items-center gap-1 max-w-[200px] truncate"
                            >
                              <ExternalLink className="w-3 h-3 flex-shrink-0" />
                              <span className="truncate">{record.website_url.replace(/https?:\/\//, '')}</span>
                            </a>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-sm">
                                {new Date(record.created_at).toLocaleDateString('cs-CZ', { 
                                  day: '2-digit', 
                                  month: '2-digit',
                                  year: 'numeric'
                                })}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(record.created_at).toLocaleTimeString('cs-CZ', { 
                                  hour: '2-digit', 
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(record)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-1.5 justify-end items-center">
                              {record.sent && !record.is_follow_up && (
                                <a
                                  href={`${pathname}?${SALES_GENERATE_FOLLOWUP_QUERY}=${encodeURIComponent(record.id)}`}
                                  onClick={(e) => {
                                    if (e.button !== 0) return;
                                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                                    e.preventDefault();
                                    if (isGeneratingFollowUp) return;
                                    void handleGenerateFollowUp(record);
                                  }}
                                  className={cn(
                                    buttonVariants({ variant: 'outline', size: 'sm' }),
                                    'h-8 px-3 border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 dark:border-blue-800 dark:hover:bg-blue-950 no-underline',
                                    isGeneratingFollowUp && 'opacity-50'
                                  )}
                                  aria-disabled={isGeneratingFollowUp}
                                >
                                  {isGeneratingFollowUp ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <>
                                      <Reply className="w-3.5 h-3.5 mr-1.5" />
                                      <span className="text-xs font-medium">Follow-up</span>
                                    </>
                                  )}
                                </a>
                              )}
                              <Button
                                variant="ghost"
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
                                    is_follow_up: record.is_follow_up,
                                    original_email_id: record.original_email_id,
                                    customer_phone: record.customer_phone,
                                    sms_message: record.sms_message,
                                    metadata: {
                                      generation_time: 0,
                                      email_length: record.message.length,
                                      subject_length: record.subject.length,
                                      sent: record.sent,
                                      sent_at: record.sent_at,
                                      sms_sent: record.sms_sent,
                                      sms_sent_at: record.sms_sent_at,
                                      sms_id: record.sms_id
                                    }
                                  };
                                  setResult(loadedResult);
                                  setEditedSubject(record.subject);
                                  setEditedMessage(record.message);
                                  setIsEdited(false);
                                  setCustomerPhone(record.customer_phone || ''); // Load phone if exists
                                  setActiveTab('results');
                                }}
                                className="h-8 w-8 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
                                title="Zobrazit email"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                          )))}
                        </TableBody>
                      </Table>
                    </div>
                    {historyHasMore && history.length > 0 && (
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
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
          <div className="flex flex-col h-full relative">
            {/* Loading Overlay */}
            {isSending && (
              <div className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 z-50 flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
                  <Send className="w-6 h-6 text-orange-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">Odesílám email...</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Prosím vyčkejte</p>
                </div>
              </div>
            )}

            <DialogHeader className="px-6 pt-6 pb-4 border-b">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <DialogTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Preview emailu
                    </DialogTitle>
                    {result?.is_follow_up && (() => {
                      const num = getFollowUpNumber({ 
                        ...result, 
                        customer_email: result.recipient,
                        user_id: user?.id || '',
                        sent: result.metadata.sent || false,
                        sent_at: result.metadata.sent_at
                      } as SalesHistoryRecord);
                      
                      return num > 0 ? (
                        <Badge className="bg-blue-600 text-white">
                          <Reply className="w-3.5 h-3.5 mr-1" />
                          Follow-up #{num}
                        </Badge>
                      ) : null;
                    })()}
                  </div>
                  <DialogDescription>
                    Náhled, jak bude email vypadat v emailovém klientu příjemce
                  </DialogDescription>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowPreviewModal(false)}
                    disabled={isSending}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Zrušit
                  </Button>
                  <Button
                    onClick={handleConfirmSend}
                    disabled={isSending}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Odeslat
                  </Button>
                </div>
              </div>
            </DialogHeader>

            {result && (
              <div className="flex-1 overflow-y-auto px-6 py-4 bg-slate-100 dark:bg-slate-800">
                {/* Follow-up indicator banner */}
                {result.is_follow_up && (() => {
                  const num = getFollowUpNumber({ 
                    ...result, 
                    customer_email: result.recipient,
                    user_id: user?.id || '',
                    sent: result.metadata.sent || false,
                    sent_at: result.metadata.sent_at
                  } as SalesHistoryRecord);
                  
                  return (
                    <div className="mb-4 p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                      <div className="flex items-center gap-2">
                        <Reply className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">
                          {num > 0 ? `Follow-up email #${num}` : 'Follow-up email'} - Připomínka pro zákazníka
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {/* Gmail/Seznam-like email preview - ALWAYS light background */}
                <div className="bg-white rounded-lg border border-slate-300 shadow-lg overflow-hidden">
                  {/* Email Header - Gmail style */}
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                        {result.sender.charAt(0).toUpperCase()}
                      </div>
                      
                      {/* Email info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="font-semibold text-slate-900">
                            Mai.cz Web
                          </span>
                          <span className="text-xs text-slate-500">
                            &lt;{result.sender}&gt;
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <span>komu:</span>
                          <span className="font-medium text-slate-900">{result.recipient}</span>
                        </div>
                      </div>

                      {/* Date/Time */}
                      <div className="text-xs text-slate-500">
                        {new Date().toLocaleString('cs-CZ', { 
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Subject line - prominent */}
                  <div className="px-6 py-4 bg-white border-b border-slate-100">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {editedSubject}
                    </h2>
                  </div>

                  {/* Email body - realistic styling with LIGHT background */}
                  <div className="px-6 py-6 bg-white min-h-[300px]">
                    <div className="text-slate-900" style={{
                      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                      fontSize: '14px',
                      lineHeight: '1.6'
                    }}>
                      <div className="whitespace-pre-wrap break-words font-sans text-slate-900" style={{
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        lineHeight: 'inherit',
                        color: '#0f172a'
                      }}>
                        {editedMessage.split(/(https?:\/\/[^\s]+)/g).map((part, index) => {
                          if (part.match(/^https?:\/\//)) {
                            return (
                              <a
                                key={index}
                                href={part}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                                style={{ color: '#1d4ed8' }}
                              >
                                {part}
                              </a>
                            );
                          }
                          return <span key={index}>{part}</span>;
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Email footer - Gmail style */}
                  <div className="px-6 py-3 bg-slate-50 border-t border-slate-200">
                    <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                      <span>📞 777 89 69 55</span>
                      <span>•</span>
                      <span>📧 {result.sender}</span>
                      <span>•</span>
                      <span>🌐 mai.cz</span>
                    </div>
                  </div>
                </div>

                {isEdited && (
                  <div className="flex items-center gap-2 p-3 mt-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Lightbulb className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    <p className="text-sm text-yellow-800">
                      Email byl upraven. Změny budou uloženy před odesláním.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SalesAgent;
