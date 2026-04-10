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
  const HISTORY_PAGE_SIZE = 100;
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
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [editingNotesValue, setEditingNotesValue] = useState('');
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
        sms_id: record.sms_id,
        notes: record.notes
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

  const startEditingNotes = (record: SalesHistoryRecord) => {
    setEditingNotesId(record.id);
    setEditingNotesValue(record.notes || '');
  };

  const cancelEditingNotes = () => {
    setEditingNotesId(null);
    setEditingNotesValue('');
  };

  const saveNotes = async (emailId: string) => {
    try {
      const { error } = await supabase
        .from('sales_emails')
        .update({ notes: editingNotesValue })
        .eq('id', emailId);

      if (error) throw error;

      setHistory(prev => 
        prev.map(record => 
          record.id === emailId 
            ? { ...record, notes: editingNotesValue }
            : record
        )
      );

      setEditingNotesId(null);
      setEditingNotesValue('');

      toast({
        title: "Poznámka uložena",
        description: "Poznámka byla úspěšně uložena",
      });
    } catch (error) {
      console.error('Error updating notes:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit poznámku",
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
    <div className="container mx-auto pb-6 px-4 max-w-7xl">
      <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-xl px-5 py-3.5 mb-6 border border-gray-200 dark:border-gray-800 shadow-sm">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full -mr-10 -mt-10"></div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center shadow-sm">
              <Mail className="w-5 h-5 text-white dark:text-gray-900" />
            </div>
            <div>
              <h1 className="text-[15px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em] leading-tight">AI Sales Agent</h1>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal leading-tight">
                Automatické vytváření prodejních cold emailů
              </p>
            </div>
          </div>

          <div className="flex gap-1.5 flex-wrap">
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Sparkles className="w-2.5 h-2.5 mr-1" />
              AI-powered
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Mail className="w-2.5 h-2.5 mr-1" />
              Cold emails
            </Badge>
            <Badge variant="secondary" className="rounded-md text-[10px] font-normal px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Zap className="w-2.5 h-2.5 mr-1" />
              High CTR
            </Badge>
          </div>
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
      }} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700">
          <TabsTrigger value="input" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Target className="w-4 h-4 mr-2" />
            Vstup
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!result} className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <Sparkles className="w-4 h-4 mr-2" />
            Výsledek
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-900 data-[state=active]:to-gray-800 data-[state=active]:dark:from-white data-[state=active]:dark:to-gray-100 data-[state=active]:text-white data-[state=active]:dark:text-gray-900 data-[state=active]:shadow-sm rounded-md text-[13px] font-medium">
            <History className="w-4 h-4 mr-2" />
            Historie
          </TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-4">
          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="relative z-10 pb-3">
              <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                </div>
                Vstupní data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5 relative z-10">
              <div className="space-y-1.5">
                <Label htmlFor="customer-email" className="text-[12px] font-medium text-gray-950 dark:text-white">
                  Email potenciálního zákazníka
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  id="customer-email"
                  placeholder="zakaznik@example.com&#10;dalsi@example.com&#10;treti@example.com&#10;&#10;(můžete zadat více emailů, každý na nový řádek nebo oddělené čárkou)"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  rows={4}
                  className="font-mono text-[11px] rounded-lg border-gray-200 dark:border-gray-700 resize-none"
                />
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal">
                  💡 Můžete zadat více emailů najednou - každý na nový řádek nebo oddělené čárkou
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="customer-phone" className="text-[12px] font-medium text-gray-950 dark:text-white">
                  Telefonní číslo zákazníka (pro SMS)
                </Label>
                <Input
                  id="customer-phone"
                  type="tel"
                  placeholder="777 123 456 nebo +420 777 123 456"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="rounded-lg text-[12px] h-9"
                />
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal">
                  📱 Volitelné - pokud chcete odeslat i SMS zprávu
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="website-url" className="text-[12px] font-medium text-gray-950 dark:text-white">
                  URL nově vytvořeného webu
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="website-url"
                  type="url"
                  placeholder="novy-web.mai.cz"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="rounded-lg text-[12px] h-9"
                />
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal">
                  Zadejte URL webu, který jste vytvořili pro zákazníka
                </p>
              </div>

              <div className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-gray-950 dark:text-white">Odhadovaná cena:</span>
                  <Badge variant="secondary" className="text-[12px] rounded-md font-semibold px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
                    8 kreditů
                  </Badge>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !customerEmail.trim() || !websiteUrl.trim()}
                className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm h-10"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span className="text-[13px] font-medium">Generuji...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    <span className="text-[13px] font-medium">Vygenerovat prodejní email</span>
                  </>
                )}
              </Button>

              {isGenerating && (
                <div className="space-y-1.5">
                  <Progress value={progress} className="h-1.5" />
                  <p className="text-[11px] text-center text-gray-600 dark:text-gray-400 font-normal">
                    {currentStep}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            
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
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 dark:from-orange-500 dark:to-red-500 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                  1
                </div>
                <div>
                  <p className="font-medium text-[12px] text-gray-950 dark:text-white">Zadejte kontaktní údaje</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                    Email zákazníka (nebo více emailů) a URL jeho nového webu
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 dark:from-orange-500 dark:to-red-500 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                  2
                </div>
                <div>
                  <p className="font-medium text-[12px] text-gray-950 dark:text-white">AI vytvoří prodejní email</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                    Maximálně konverzní text s vysokým CTR
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 dark:from-orange-500 dark:to-red-500 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                  3
                </div>
                <div>
                  <p className="font-medium text-[12px] text-gray-950 dark:text-white">Odešlete email</p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-normal">
                    Jedním kliknutím otevřete předvyplněný email
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-3.5">
          {result && (
            <>
              {/* Email Card */}
              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
                
                <CardHeader className="relative z-10 pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Email
                      {result.is_follow_up && (
                        <Badge variant="outline" className="ml-2 border-blue-300 text-blue-700 dark:border-blue-700 dark:text-blue-300 rounded-md text-[10px] font-normal px-2 py-0.5">
                          <Reply className="w-2.5 h-2.5 mr-1" />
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
                      <Badge className="bg-green-600 text-white rounded-md text-[10px] font-normal px-2 py-0.5">
                        <CheckCircle className="w-2.5 h-2.5 mr-1" />
                        Odesláno
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                  <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-normal">Od</p>
                      <p className="font-medium text-gray-950 dark:text-white">{result.sender}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-normal">Komu</p>
                      <p className="font-medium text-gray-950 dark:text-white">{result.recipient}</p>
                    </div>
                  </div>

                  {result.metadata.sent ? (
                    <div className="flex items-center gap-2 p-2.5 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                      <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-500" />
                      <span className="text-[12px] font-medium text-green-700 dark:text-green-400">
                        Odesláno {result.metadata.sent_at && new Date(result.metadata.sent_at).toLocaleString('cs-CZ')}
                      </span>
                    </div>
                  ) : (
                    <Button
                      onClick={handleOpenPreview}
                      disabled={isSending}
                      className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm h-9"
                    >
                      <Send className="w-3.5 h-3.5 mr-2" />
                      <span className="text-[12px] font-medium">Odeslat email</span>
                    </Button>
                  )}

                  <div className="grid grid-cols-3 gap-2 text-[10px]">
                    <div className="text-center p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                      <p className="text-gray-500 dark:text-gray-400 mb-1 font-normal uppercase tracking-wider">Předmět</p>
                      <p className="font-bold text-gray-950 dark:text-white">{editedSubject.length}</p>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                      <p className="text-gray-500 dark:text-gray-400 mb-1 font-normal uppercase tracking-wider">Zpráva</p>
                      <p className="font-bold text-gray-950 dark:text-white">{editedMessage.length}</p>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                      <p className="text-gray-500 dark:text-gray-400 mb-1 font-normal uppercase tracking-wider">Čas</p>
                      <p className="font-bold text-gray-950 dark:text-white">{Math.round(result.metadata.generation_time / 1000)}s</p>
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
                  <Card className="relative overflow-hidden border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-gradient-to-b from-gray-50/30 to-white dark:from-gray-800/20 dark:to-gray-900 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-all duration-200 cursor-pointer rounded-xl shadow-sm">
                    <CardContent className="p-3 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow flex-shrink-0">
                          <Globe className="w-4 h-4 text-white dark:text-gray-900" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-0.5">Web zákazníka</p>
                          <p className="text-[12px] font-bold text-gray-950 dark:text-white truncate group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                            {result.website_url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </p>
                          <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">{result.website_url}</p>
                        </div>
                        <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              )}

              {/* SMS Card */}
              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
                
                <CardHeader className="relative z-10 pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      SMS notifikace
                    </CardTitle>
                    {result.metadata.sms_sent && (
                      <Badge className="bg-green-600 text-white rounded-md text-[10px] font-normal px-2 py-0.5">
                        <CheckCircle className="w-2.5 h-2.5 mr-1" />
                        Odesláno
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                  {result.metadata.sms_sent ? (
                    <>
                      <div className="flex items-center gap-2 p-2.5 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                        <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-500" />
                        <span className="text-[12px] font-medium text-green-700 dark:text-green-400">
                          SMS odeslána na {result.customer_phone}
                        </span>
                      </div>
                      {result.sms_message && (
                        <div>
                          <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1.5 font-normal">Odeslaná zpráva:</p>
                          <div className="p-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-lg text-[11px] font-mono">
                            {result.sms_message}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg space-y-2.5">
                        <div>
                          <p className="text-[10px] font-medium text-blue-700 dark:text-blue-300 mb-1.5">
                            📱 Náhled zprávy
                          </p>
                          <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-gray-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            {generateSMSPreview(result.recipient, result.website_url || websiteUrl)}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-gray-500 dark:text-gray-400">
                          <span>Délka: {generateSMSPreview(result.recipient, result.website_url || websiteUrl).length} znaků</span>
                          <span className="text-green-600">✓ Vejde se do 1 SMS</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <Label htmlFor="sms-phone" className="text-[12px] font-medium text-gray-950 dark:text-white">Telefonní číslo zákazníka</Label>
                        <Input
                          id="sms-phone"
                          type="tel"
                          placeholder="777 123 456 nebo +420 777 123 456"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          disabled={isSendingSMS}
                          className="rounded-lg text-[12px] h-9"
                        />
                      </div>
                      
                      <Button
                        onClick={handleSendSMS}
                        disabled={isSendingSMS || !customerPhone.trim()}
                        className="w-full bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:opacity-90 rounded-lg shadow-sm h-9"
                      >
                        {isSendingSMS ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                            <span className="text-[12px] font-medium">Odesílám SMS...</span>
                          </>
                        ) : (
                          <>
                            <MessageSquare className="w-3.5 h-3.5 mr-2" />
                            <span className="text-[12px] font-medium">Odeslat SMS</span>
                          </>
                        )}
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
                
                <CardHeader className="relative z-10 pb-3">
                  <CardTitle className="flex items-center justify-between text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                    <span className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                      </div>
                      Předmět emailu
                    </span>
                    {isEdited && (
                      <Badge variant="secondary" className="bg-yellow-100 dark:bg-yellow-900 rounded-md text-[10px] font-normal px-2 py-0.5">
                        Upraveno
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 relative z-10">
                  <div className="space-y-1.5">
                    <Input
                      value={editedSubject}
                      onChange={(e) => {
                        setEditedSubject(e.target.value);
                        setIsEdited(true);
                      }}
                      className="font-semibold text-[13px] rounded-lg h-9"
                      placeholder="Předmět emailu"
                      disabled={result.metadata.sent}
                    />
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal">
                      {editedSubject.length} znaků
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(editedSubject)}
                      className="h-8 rounded-lg text-[11px] font-normal"
                    >
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                      Kopírovat předmět
                    </Button>
                    {isEdited && !result.metadata.sent && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResetEdits}
                        className="h-8 rounded-lg text-[11px] font-normal"
                      >
                        <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                        Obnovit původní
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-10 -mt-10"></div>
                
                <CardHeader className="relative z-10 pb-3">
                  <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                    <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                    </div>
                    Zpráva emailu
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 relative z-10">
                  <div className="space-y-1.5">
                    <Textarea
                      value={editedMessage}
                      onChange={(e) => {
                        setEditedMessage(e.target.value);
                        setIsEdited(true);
                      }}
                      rows={12}
                      className="font-sans text-[11px] rounded-lg resize-none"
                      placeholder="Zpráva emailu"
                      disabled={result.metadata.sent}
                    />
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal">
                      {editedMessage.length} znaků
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(editedMessage)}
                      className="h-8 rounded-lg text-[11px] font-normal"
                    >
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                      Kopírovat zprávu
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(result.website_url, '_blank')}
                      className="h-8 rounded-lg text-[11px] font-normal"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                      Otevřít web
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-3.5">
          {history.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'draft' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'draft' ? 'all' : 'draft')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Koncepty</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.draft}</p>
                    </div>
                    <Clock className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'sent' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'sent' ? 'all' : 'sent')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Odesláno</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.sent}</p>
                    </div>
                    <Send className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'followup1' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'followup1' ? 'all' : 'followup1')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Follow-up #1</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.followup1}</p>
                    </div>
                    <Reply className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'followup2' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'followup2' ? 'all' : 'followup2')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Follow-up #2</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.followup2}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'negotiation' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'negotiation' ? 'all' : 'negotiation')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Jednání</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.negotiation}</p>
                    </div>
                    <Briefcase className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`relative overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-lg ${statusFilter === 'paid' ? 'ring-2 ring-gray-400' : ''}`}
                onClick={() => setStatusFilter(statusFilter === 'paid' ? 'all' : 'paid')}
              >
                <CardContent className="p-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5 font-normal uppercase tracking-wider">Zaplaceno</p>
                      <p className="text-[17px] font-bold text-gray-950 dark:text-white">{leadStats.paid}</p>
                    </div>
                    <DollarSign className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          {history.length > 0 && historyHasMore && (
            <p className="text-[10px] text-gray-500 dark:text-gray-400 text-center -mt-1.5 mb-1 font-normal">
              Statistiky výše odpovídají pouze načteným záznamům — starší načtěte tlačítkem dole.
            </p>
          )}

          <Card className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border-gray-200 dark:border-gray-800 shadow-sm rounded-xl">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full -mr-10 -mt-10"></div>
            
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-[14px] font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">
                  <div className="w-7 h-7 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center">
                    <Target className="w-3.5 h-3.5 text-white dark:text-gray-900" />
                  </div>
                  Cold Mailing Leads
                </CardTitle>
                <Badge variant="secondary" className="text-[12px] rounded-md font-semibold px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800">
                  {filteredHistory.length} / {history.length} {history.length === 1 ? 'lead' : 'leadů'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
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
                  <div className="flex gap-2 mb-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <Input
                        placeholder="Jméno, email, telefon, web..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 rounded-lg text-[12px] h-9"
                      />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="gap-2 h-9 rounded-lg text-[12px] font-normal">
                          <Filter className="w-3.5 h-3.5" />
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
                    <div className="rounded-lg border border-gray-200 dark:border-gray-800">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[140px]">Klient</TableHead>
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[180px]">Kontakt</TableHead>
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[140px]">Web</TableHead>
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[90px]">Datum</TableHead>
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[100px]">Stav</TableHead>
                            <TableHead className="font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[180px]">Poznámka</TableHead>
                            <TableHead className="text-right font-semibold text-[11px] text-gray-700 dark:text-gray-300 w-[140px]">Akce</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredHistory.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={7} className="h-32 text-center align-middle text-muted-foreground">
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
                          className={`hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors ${record.is_follow_up ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''}`}
                        >
                          <TableCell className="font-medium text-[12px]">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center text-white font-semibold text-[11px] flex-shrink-0">
                                {extractCustomerName(record.customer_email).charAt(0).toUpperCase()}
                              </div>
                              {editingNameId === record.id ? (
                                <div className="flex items-center gap-1 flex-1">
                                  <Input
                                    value={editingNameValue}
                                    onChange={(e) => setEditingNameValue(e.target.value)}
                                    className="h-7 text-[11px] rounded-md"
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
                                    className="h-6 w-6 p-0 rounded-md"
                                  >
                                    <Check className="w-3 h-3 text-green-600" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={cancelEditingName}
                                    className="h-6 w-6 p-0 rounded-md"
                                  >
                                    <X className="w-3 h-3 text-red-600" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1 group">
                                  <span className="text-[12px]">
                                    {record.customer_name || extractCustomerName(record.customer_email)}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => startEditingName(record)}
                                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"
                                  >
                                    <Edit2 className="w-2.5 h-2.5" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <Mail className="w-3 h-3 text-gray-400 flex-shrink-0 mt-0.5" />
                                <span className="text-[11px] text-gray-600 dark:text-gray-400 break-all">{record.customer_email}</span>
                                {record.is_follow_up && getFollowUpNumber(record) > 0 && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 shrink-0">
                                    <Reply className="w-2.5 h-2.5" />
                                    #{getFollowUpNumber(record)}
                                  </span>
                                )}
                              </div>
                              {record.customer_phone?.trim() ? (
                                <a
                                  href={`tel:${record.customer_phone.replace(/\s/g, '')}`}
                                  className="inline-flex items-center gap-1.5 text-[11px] text-gray-950 dark:text-white hover:text-orange-600 transition-colors w-fit max-w-full"
                                >
                                  <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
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
                              className="text-[11px] text-orange-600 hover:underline flex items-center gap-1 max-w-[200px] truncate"
                            >
                              <ExternalLink className="w-3 h-3 flex-shrink-0" />
                              <span className="truncate">{record.website_url.replace(/https?:\/\//, '')}</span>
                            </a>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[11px] text-gray-950 dark:text-white">
                                {new Date(record.created_at).toLocaleDateString('cs-CZ', { 
                                  day: '2-digit', 
                                  month: '2-digit',
                                  year: 'numeric'
                                })}
                              </span>
                              <span className="text-[10px] text-gray-500 dark:text-gray-400">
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
                          <TableCell>
                            {editingNotesId === record.id ? (
                              <div className="flex items-center gap-1">
                                <Textarea
                                  value={editingNotesValue}
                                  onChange={(e) => setEditingNotesValue(e.target.value)}
                                  className="h-20 text-[11px] rounded-md resize-none"
                                  placeholder="Např. zavolal jsem, klient má zájem..."
                                  autoFocus
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && e.ctrlKey) saveNotes(record.id);
                                    if (e.key === 'Escape') cancelEditingNotes();
                                  }}
                                />
                                <div className="flex flex-col gap-1">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => saveNotes(record.id)}
                                    className="h-6 w-6 p-0 rounded-md"
                                    title="Uložit (Ctrl+Enter)"
                                  >
                                    <Check className="w-3 h-3 text-green-600" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={cancelEditingNotes}
                                    className="h-6 w-6 p-0 rounded-md"
                                    title="Zrušit (Esc)"
                                  >
                                    <X className="w-3 h-3 text-red-600" />
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div 
                                className="group cursor-pointer min-h-[32px] flex items-center"
                                onClick={() => startEditingNotes(record)}
                              >
                                {record.notes ? (
                                  <div className="flex items-start gap-1.5 w-full">
                                    <p className="text-[11px] text-gray-700 dark:text-gray-300 whitespace-pre-wrap max-h-20 overflow-y-auto flex-1 leading-relaxed">
                                      {record.notes}
                                    </p>
                                    <Edit2 className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-gray-500 transition-colors">
                                    <Edit2 className="w-3 h-3 flex-shrink-0" />
                                    <span className="text-[11px]">Přidat poznámku</span>
                                  </div>
                                )}
                              </div>
                            )}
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
                                    'h-7 px-2.5 rounded-lg text-[11px] font-normal border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 dark:border-blue-800 dark:hover:bg-blue-950 no-underline',
                                    isGeneratingFollowUp && 'opacity-50'
                                  )}
                                  aria-disabled={isGeneratingFollowUp}
                                >
                                  {isGeneratingFollowUp ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <>
                                      <Reply className="w-3 h-3 mr-1" />
                                      <span className="text-[11px] font-medium">Follow-up</span>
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
                                className="h-7 w-7 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                                title="Zobrazit email"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                          )))}
                        </TableBody>
                      </Table>
                    </div>
                    {historyHasMore && history.length > 0 && (
                      <div className="flex justify-center pt-3">
                        <Button
                          variant="outline"
                          onClick={loadMoreHistory}
                          disabled={historyLoading}
                          className="h-9 rounded-lg text-[12px] font-normal"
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

            <DialogHeader className="px-6 pt-6 pb-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <DialogTitle className="flex items-center gap-2 text-[15px] font-semibold text-gray-950 dark:text-white">
                      <Eye className="w-4 h-4" />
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
                        <Badge className="bg-blue-600 text-white rounded-md text-[10px] font-normal px-2 py-0.5">
                          <Reply className="w-2.5 h-2.5 mr-1" />
                          Follow-up #{num}
                        </Badge>
                      ) : null;
                    })()}
                  </div>
                  <DialogDescription className="text-[11px] text-gray-600 dark:text-gray-400">
                    Náhled, jak bude email vypadat v emailovém klientu příjemce
                  </DialogDescription>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowPreviewModal(false)}
                    disabled={isSending}
                    className="h-9 rounded-lg text-[12px] font-normal"
                  >
                    <X className="w-3.5 h-3.5 mr-2" />
                    Zrušit
                  </Button>
                  <Button
                    onClick={handleConfirmSend}
                    disabled={isSending}
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-90 text-white h-9 rounded-lg shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    <span className="text-[12px] font-medium">Odeslat</span>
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
                    <div className="mb-3 p-2.5 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                      <div className="flex items-center gap-2">
                        <Reply className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[12px] font-medium text-blue-900">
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
                  <div className="px-6 py-3 bg-white border-b border-slate-100">
                    <h2 className="text-[16px] font-semibold text-slate-900">
                      {editedSubject}
                    </h2>
                  </div>

                  {/* Email body - realistic styling with LIGHT background */}
                  <div className="px-6 py-5 bg-white min-h-[300px]">
                    <div className="text-slate-900" style={{
                      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                      fontSize: '13px',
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
                  <div className="px-6 py-2.5 bg-slate-50 border-t border-slate-200">
                    <div className="flex items-center gap-2.5 text-[10px] text-slate-500 flex-wrap">
                      <span>📞 777 89 69 55</span>
                      <span>•</span>
                      <span>📧 {result.sender}</span>
                      <span>•</span>
                      <span>🌐 mai.cz</span>
                    </div>
                  </div>
                </div>

                {isEdited && (
                  <div className="flex items-center gap-2 p-2.5 mt-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Lightbulb className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0" />
                    <p className="text-[11px] text-yellow-800">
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
