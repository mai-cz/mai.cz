import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/lib/supabase';
import { 
  ArrowLeft, Search, Filter, Building2, Phone, Globe, 
  Edit2, Trash2, Plus, X, Check, ExternalLink, RefreshCw
} from 'lucide-react';
import { 
  LeadsAgentProps, 
  Lead, 
  LeadFilters, 
  LeadStatus,
  LeadStats
} from '@/types/leads-agent';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LeadsAgent: React.FC<LeadsAgentProps> = ({ agentSlug, onBack }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    qualified: 0,
    proposal: 0,
    negotiation: 0,
    won: 0
  });
  
  const [filters, setFilters] = useState<LeadFilters>({
    search: '',
    industry: 'all',
    status: 'all'
  });
  
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editedNotes, setEditedNotes] = useState('');
  const [editedStatus, setEditedStatus] = useState<LeadStatus>('new');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState('');
  const itemsPerPage = 50;
  
  const { toast } = useToast();
  const { user } = useAuth();

  const CACHE_KEY = 'ai-leads-cache';
  const CACHE_DURATION = 30 * 60 * 1000; // 30 minut

  useEffect(() => {
    if (user) {
      loadLeads();
    }
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [filters, leads]);

  const loadLeads = async (forceRefresh = false) => {
    setLoading(true);
    try {
      // Zkontroluj cache, pokud není force refresh
      if (!forceRefresh) {
        const cachedData = localStorage.getItem(CACHE_KEY);
        if (cachedData) {
          const { data: cachedLeads, timestamp } = JSON.parse(cachedData);
          const now = Date.now();
          
          // Pokud je cache mladší než 30 minut, použij ji
          if (now - timestamp < CACHE_DURATION) {
            console.log('📦 Načítám leady z cache');
            setLeads(cachedLeads);
            calculateStats(cachedLeads);
            setLoading(false);
            return;
          } else {
            console.log('🕐 Cache vypršela (30 min), načítám z DB');
          }
        }
      }

      console.log('🔄 Načítám leady z databáze...');
      
      // Nejdřív zjistíme celkový počet
      const { count } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true });

      console.log(`📊 Celkový počet leadů v DB: ${count}`);

      // Načteme všechny leady po dávkách (Supabase má limit 1000 per request)
      const pageSize = 1000;
      const totalPages = Math.ceil((count || 0) / pageSize);
      let allLeads: Lead[] = [];

      for (let page = 0; page < totalPages; page++) {
        const from = page * pageSize;
        const to = from + pageSize - 1;
        
        const { data, error } = await supabase
          .from('leads')
          .select('*')
          .range(from, to)
          .order('company_name', { ascending: true });

        if (error) throw error;
        
        if (data) {
          allLeads = [...allLeads, ...data];
          console.log(`✅ Načtena dávka ${page + 1}/${totalPages}: ${data.length} leadů (celkem: ${allLeads.length})`);
        }
      }

      // Ulož do cache
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        data: allLeads,
        timestamp: Date.now()
      }));
      console.log('💾 Leady uloženy do cache');

      setLeads(allLeads);
      calculateStats(allLeads);
      
      console.log(`🎉 Načteno celkem ${allLeads.length} leadů z ${count}`);
      
      if (allLeads.length < (count || 0)) {
        console.warn(`⚠️ Načteno méně leadů než je v databázi: ${allLeads.length}/${count}`);
      }
    } catch (error: any) {
      console.error('❌ Chyba při načítání leadů:', error);
      toast({
        title: "Chyba při načítání leadů",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (leadsData: Lead[]) => {
    const stats: LeadStats = {
      total: leadsData.length,
      qualified: leadsData.filter(l => l.status === 'qualified').length,
      proposal: leadsData.filter(l => l.status === 'proposal').length,
      negotiation: leadsData.filter(l => l.status === 'negotiation').length,
      won: leadsData.filter(l => l.status === 'won').length
    };
    setStats(stats);
  };

  const applyFilters = () => {
    let filtered = [...leads];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(lead => 
        lead.company_name.toLowerCase().includes(searchLower) ||
        (lead.phone && lead.phone.includes(searchLower)) ||
        (lead.website && lead.website.toLowerCase().includes(searchLower))
      );
    }

    if (filters.industry !== 'all') {
      filtered = filtered.filter(lead => lead.industry === filters.industry);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(lead => lead.status === filters.status);
    }

    setFilteredLeads(filtered);
    setCurrentPage(1); // Reset na první stránku při změně filtrů
  };

  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead);
    setEditedNotes(lead.notes || '');
    setEditedStatus(lead.status);
    setIsEditModalOpen(true);
  };

  const handleSaveLead = async () => {
    if (!selectedLead) return;

    try {
      const { error } = await supabase
        .from('leads')
        .update({
          notes: editedNotes,
          status: editedStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', selectedLead.id);

      if (error) throw error;

      toast({
        title: "Lead aktualizován",
        description: "Změny byly úspěšně uloženy"
      });

      setIsEditModalOpen(false);
      
      // Reload dat z DB a aktualizuj cache
      await loadLeads(true);
    } catch (error: any) {
      toast({
        title: "Chyba při ukládání",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm('Opravdu chcete smazat tento lead?')) return;

    try {
      const { error } = await supabase
        .from('leads')
        .delete()
        .eq('id', leadId);

      if (error) throw error;

      toast({
        title: "Lead smazán",
        description: "Lead byl úspěšně odstraněn"
      });

      // Reload dat z DB a aktualizuj cache
      await loadLeads(true);
    } catch (error: any) {
      toast({
        title: "Chyba při mazání",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const getStatusBadgeVariant = (status: LeadStatus): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'new': return 'secondary';
      case 'contacted': return 'outline';
      case 'qualified': return 'outline';
      case 'disqualified': return 'destructive';
      case 'proposal': return 'outline';
      case 'negotiation': return 'outline';
      case 'won': return 'default';
      case 'lost': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusLabel = (status: LeadStatus) => {
    const labels: Record<LeadStatus, string> = {
      'new': 'Nový',
      'contacted': 'Kontaktován',
      'qualified': 'Kvalifikován',
      'disqualified': 'Nekvalifikován',
      'proposal': 'Nabídka',
      'negotiation': 'Jednání',
      'won': 'Získán',
      'lost': 'Ztracen'
    };
    return labels[status] || status;
  };

  const getRowBackgroundClass = (status: LeadStatus) => {
    switch (status) {
      case 'won': return 'bg-emerald-50/30 dark:bg-emerald-950/10 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20';
      case 'qualified': return 'bg-blue-50/30 dark:bg-blue-950/10 hover:bg-blue-50/50 dark:hover:bg-blue-950/20';
      case 'proposal': return 'bg-purple-50/30 dark:bg-purple-950/10 hover:bg-purple-50/50 dark:hover:bg-purple-950/20';
      case 'negotiation': return 'bg-amber-50/30 dark:bg-amber-950/10 hover:bg-amber-50/50 dark:hover:bg-amber-950/20';
      case 'disqualified': return 'bg-red-50/30 dark:bg-red-950/10 hover:bg-red-50/50 dark:hover:bg-red-950/20';
      case 'lost': return 'bg-gray-50/50 dark:bg-gray-900/20 hover:bg-gray-100/50 dark:hover:bg-gray-900/30';
      case 'contacted': return 'bg-cyan-50/30 dark:bg-cyan-950/10 hover:bg-cyan-50/50 dark:hover:bg-cyan-950/20';
      default: return 'hover:bg-muted/50';
    }
  };

  const handleRefreshCache = async () => {
    localStorage.removeItem(CACHE_KEY);
    await loadLeads(true);
    toast({
      title: "Data obnovena",
      description: "Leady byly znovu načteny z databáze"
    });
  };

  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="h-9 w-9">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">AI Leads</h1>
            <p className="text-sm text-muted-foreground">Databáze potenciálních zákazníků</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleRefreshCache}
          disabled={loading}
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Obnovit data
        </Button>
      </div>

      {/* Stats Cards - Kompaktnější */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-4 pb-3">
            <div className="text-xs text-muted-foreground mb-1">Celkem</div>
            <div className="text-2xl font-bold">{stats.total.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-4 pb-3">
            <div className="text-xs text-muted-foreground mb-1">Kvalifikované</div>
            <div className="text-2xl font-bold">{stats.qualified.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="pt-4 pb-3">
            <div className="text-xs text-muted-foreground mb-1">Nabídka</div>
            <div className="text-2xl font-bold">{stats.proposal.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="pt-4 pb-3">
            <div className="text-xs text-muted-foreground mb-1">Jednání</div>
            <div className="text-2xl font-bold">{stats.negotiation.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="pt-4 pb-3">
            <div className="text-xs text-muted-foreground mb-1">Získané</div>
            <div className="text-2xl font-bold">{stats.won.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtry - Kompaktnější design */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Vyhledat firmu, telefon nebo web..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-44">
              <Select
                value={filters.industry}
                onValueChange={(value) => setFilters({ ...filters, industry: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Odvětví" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Všechna odvětví</SelectItem>
                  <SelectItem value="Elektronika">Elektronika</SelectItem>
                  <SelectItem value="Gastro">Gastro</SelectItem>
                  <SelectItem value="Nábytek">Nábytek</SelectItem>
                  <SelectItem value="Auto-Moto">Auto-Moto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-44">
              <Select
                value={filters.status}
                onValueChange={(value) => setFilters({ ...filters, status: value as LeadStatus | 'all' })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Všechny statusy</SelectItem>
                  <SelectItem value="new">Nový</SelectItem>
                  <SelectItem value="contacted">Kontaktován</SelectItem>
                  <SelectItem value="qualified">Kvalifikován</SelectItem>
                  <SelectItem value="disqualified">Nekvalifikován</SelectItem>
                  <SelectItem value="proposal">Nabídka</SelectItem>
                  <SelectItem value="negotiation">Jednání</SelectItem>
                  <SelectItem value="won">Získán</SelectItem>
                  <SelectItem value="lost">Ztracen</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabulka leadů */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              Leady ({filteredLeads.length.toLocaleString()})
            </CardTitle>
            {filteredLeads.length > 0 && (
              <div className="text-sm text-muted-foreground">
                Zobrazeno {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredLeads.length)} z {filteredLeads.length.toLocaleString()}
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[25%]">Firma</TableHead>
                  <TableHead className="w-[13%]">Telefon</TableHead>
                  <TableHead className="w-[22%]">Web</TableHead>
                  <TableHead className="w-[12%]">Odvětví</TableHead>
                  <TableHead className="w-[13%]">Status</TableHead>
                  <TableHead className="text-right w-[15%]">Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span>Načítám leady...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredLeads.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <Building2 className="h-8 w-8 opacity-50" />
                        <p>Žádné leady nenalezeny</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedLeads.map((lead) => (
                    <TableRow key={lead.id} className={getRowBackgroundClass(lead.status)}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-4 w-4 text-primary" />
                          </div>
                          <span className="font-medium">{lead.company_name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {lead.phone ? (
                          <a 
                            href={`tel:${lead.phone}`} 
                            className="flex items-center gap-2 text-sm hover:text-primary transition-colors whitespace-nowrap"
                          >
                            <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                            <span className="whitespace-nowrap">{lead.phone}</span>
                          </a>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {lead.website ? (
                          <a 
                            href={`https://${lead.website.replace(/^https?:\/\//, '')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors max-w-xs truncate"
                          >
                            <Globe className="h-3.5 w-3.5 flex-shrink-0" />
                            <span className="truncate">{lead.website}</span>
                            <ExternalLink className="h-3 w-3 flex-shrink-0" />
                          </a>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {lead.industry}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(lead.status)} className="text-xs">
                          {getStatusLabel(lead.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditLead(lead)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteLead(lead.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          
          {/* Paginace */}
          {filteredLeads.length > itemsPerPage && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Stránka {currentPage} z {totalPages}
              </div>
              
              <div className="flex items-center gap-3">
                {/* Skok na stránku */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground whitespace-nowrap">Jít na:</span>
                  <Input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const page = parseInt(pageInput);
                        if (page >= 1 && page <= totalPages) {
                          setCurrentPage(page);
                          setPageInput('');
                        }
                      }
                    }}
                    placeholder={currentPage.toString()}
                    className="w-16 h-8 text-center"
                  />
                </div>
                
                {/* Navigace */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Předchozí
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                          className="h-8 w-8 p-0"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Další
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Modal - Vylepšený design */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Upravit lead
            </DialogTitle>
            <DialogDescription className="text-base font-medium">
              {selectedLead?.company_name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {selectedLead && (
              <div className="space-y-3 p-3 bg-muted/50 rounded-lg text-sm">
                {selectedLead.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedLead.phone}</span>
                  </div>
                )}
                {selectedLead.website && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{selectedLead.website}</span>
                  </div>
                )}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={editedStatus} onValueChange={(value) => setEditedStatus(value as LeadStatus)}>
                <SelectTrigger id="edit-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">🆕 Nový</SelectItem>
                  <SelectItem value="contacted">📞 Kontaktován</SelectItem>
                  <SelectItem value="qualified">✅ Kvalifikován</SelectItem>
                  <SelectItem value="disqualified">⛔ Nekvalifikován</SelectItem>
                  <SelectItem value="proposal">📄 Nabídka</SelectItem>
                  <SelectItem value="negotiation">💬 Jednání</SelectItem>
                  <SelectItem value="won">🎉 Získán</SelectItem>
                  <SelectItem value="lost">❌ Ztracen</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-notes">Poznámky</Label>
              <Textarea
                id="edit-notes"
                value={editedNotes}
                onChange={(e) => setEditedNotes(e.target.value)}
                rows={4}
                placeholder="Přidejte poznámky k tomuto leadu..."
                className="resize-none"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Zrušit
            </Button>
            <Button onClick={handleSaveLead}>
              <Check className="h-4 w-4 mr-2" />
              Uložit změny
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LeadsAgent;
