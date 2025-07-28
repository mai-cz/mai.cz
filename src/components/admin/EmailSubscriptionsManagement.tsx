import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Mail, Download, Send, Filter, Search, Users, Calendar, MoreVertical } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface EmailSubscription {
  id: string;
  email: string;
  subscription_type: string;
  created_at: string;
  is_active: boolean;
  last_email_sent?: string;
  email_count?: number;
}

interface BulkEmailData {
  subject: string;
  content: string;
  subscription_types: string[];
}

const subscriptionTypes = [
  { value: 'general', label: 'Obecný newsletter', color: 'bg-blue-100 text-blue-800' },
  { value: 'academy', label: 'AI Akademie', color: 'bg-green-100 text-green-800' },
  { value: 'business', label: 'Business', color: 'bg-purple-100 text-purple-800' },
  { value: 'education', label: 'Vzdělávání', color: 'bg-orange-100 text-orange-800' },
  { value: 'marketing', label: 'Marketing', color: 'bg-pink-100 text-pink-800' }
];

export const EmailSubscriptionsManagement = () => {
  const { toast } = useToast();
  const [subscriptions, setSubscriptions] = useState<EmailSubscription[]>([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState<EmailSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [bulkEmailDialog, setBulkEmailDialog] = useState(false);
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [bulkEmailData, setBulkEmailData] = useState<BulkEmailData>({
    subject: "",
    content: "",
    subscription_types: []
  });

  // Načtení subscriptions
  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      
      // Načteme data ze všech tabulek a sjednotíme je
      const [generalRes, academyRes] = await Promise.all([
        supabase.from('newsletter_subscriptions').select('*'),
        supabase.from('academy_newsletter').select('*')
      ]);

      const unified: EmailSubscription[] = [];

      // Přidáme obecné newslettery
      if (generalRes.data) {
        generalRes.data.forEach(item => {
          unified.push({
            id: `general_${item.id}`,
            email: item.email,
            subscription_type: 'general',
            created_at: item.created_at,
            is_active: true
          });
        });
      }

      // Přidáme academy newslettery
      if (academyRes.data) {
        academyRes.data.forEach(item => {
          unified.push({
            id: `academy_${item.id}`,
            email: item.email,
            subscription_type: 'academy',
            created_at: item.created_at,
            is_active: true
          });
        });
      }

      // Deduplikujeme podle emailu (pokud je email ve více typech)
      const emailMap = new Map();
      unified.forEach(sub => {
        const existing = emailMap.get(sub.email);
        if (existing) {
          // Spojíme typy
          existing.subscription_type = `${existing.subscription_type},${sub.subscription_type}`;
        } else {
          emailMap.set(sub.email, sub);
        }
      });

      const deduplicatedSubs = Array.from(emailMap.values());
      setSubscriptions(deduplicatedSubs);
      setFilteredSubscriptions(deduplicatedSubs);

    } catch (error) {
      console.error('Chyba při načítání subscriptions:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst email subscriptions",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Filtrace subscriptions
  useEffect(() => {
    let filtered = subscriptions;

    if (searchTerm) {
      filtered = filtered.filter(sub => 
        sub.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(sub => 
        sub.subscription_type.includes(typeFilter)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(sub => 
        statusFilter === "active" ? sub.is_active : !sub.is_active
      );
    }

    setFilteredSubscriptions(filtered);
  }, [subscriptions, searchTerm, typeFilter, statusFilter]);

  // Odeslání hromadného emailu
  const sendBulkEmail = async () => {
    if (!bulkEmailData.subject || !bulkEmailData.content) {
      toast({
        title: "Chyba",
        description: "Vyplňte předmět a obsah emailu",
        variant: "destructive"
      });
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('bulk-email-send', {
        body: {
          subject: bulkEmailData.subject,
          content: bulkEmailData.content,
          subscription_types: bulkEmailData.subscription_types.length > 0 
            ? bulkEmailData.subscription_types 
            : undefined
        }
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Email odeslán",
        description: data.message || `Email byl odeslán ${data.recipients_count} odběratelům`,
      });

      setBulkEmailDialog(false);
      setBulkEmailData({ subject: "", content: "", subscription_types: [] });

    } catch (error) {
      console.error('Chyba při odesílání emailu:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se odeslat email",
        variant: "destructive"
      });
    }
  };

  // Export do CSV
  const exportToCSV = () => {
    const csv = [
      ['Email', 'Typ', 'Datum registrace', 'Aktivní'],
      ...filteredSubscriptions.map(sub => [
        sub.email,
        sub.subscription_type,
        new Date(sub.created_at).toLocaleDateString('cs-CZ'),
        sub.is_active ? 'Ano' : 'Ne'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `email_subscriptions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getTypeLabel = (type: string) => {
    if (type.includes(',')) {
      return type.split(',').map(t => 
        subscriptionTypes.find(st => st.value === t)?.label || t
      ).join(', ');
    }
    return subscriptionTypes.find(st => st.value === type)?.label || type;
  };

  const getTypeColor = (type: string) => {
    if (type.includes(',')) return 'bg-gray-100 text-gray-800';
    return subscriptionTypes.find(st => st.value === type)?.color || 'bg-gray-100 text-gray-800';
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Správa Email Subscriptions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Statistiky */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-sm text-gray-600">Celkem odběratelů</p>
                    <p className="text-2xl font-bold">{subscriptions.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm text-gray-600">Obecný newsletter</p>
                    <p className="text-2xl font-bold">
                      {subscriptions.filter(s => s.subscription_type.includes('general')).length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-sm text-gray-600">AI Akademie</p>
                    <p className="text-2xl font-bold">
                      {subscriptions.filter(s => s.subscription_type.includes('academy')).length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Send className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-600">Filtrovaní</p>
                    <p className="text-2xl font-bold">{filteredSubscriptions.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Akce a filtry */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Hledat podle emailu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filtr podle typu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechny typy</SelectItem>
                {subscriptionTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filtr podle stavu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechny stavy</SelectItem>
                <SelectItem value="active">Aktivní</SelectItem>
                <SelectItem value="inactive">Neaktivní</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button onClick={exportToCSV} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              
              <Dialog open={bulkEmailDialog} onOpenChange={setBulkEmailDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Send className="h-4 w-4 mr-2" />
                    Hromadný email
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Odeslat hromadný email</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="subject">Předmět</Label>
                      <Input
                        id="subject"
                        value={bulkEmailData.subject}
                        onChange={(e) => setBulkEmailData(prev => ({ ...prev, subject: e.target.value }))}
                        placeholder="Předmět emailu..."
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="content">Obsah</Label>
                      <Textarea
                        id="content"
                        value={bulkEmailData.content}
                        onChange={(e) => setBulkEmailData(prev => ({ ...prev, content: e.target.value }))}
                        placeholder="Obsah emailu..."
                        rows={8}
                      />
                    </div>
                    
                    <div>
                      <Label>Typy subscriptions</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {subscriptionTypes.map(type => (
                          <Button
                            key={type.value}
                            variant={bulkEmailData.subscription_types.includes(type.value) ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              const types = bulkEmailData.subscription_types.includes(type.value)
                                ? bulkEmailData.subscription_types.filter(t => t !== type.value)
                                : [...bulkEmailData.subscription_types, type.value];
                              setBulkEmailData(prev => ({ ...prev, subscription_types: types }));
                            }}
                          >
                            {type.label}
                          </Button>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        {bulkEmailData.subscription_types.length === 0 
                          ? `Email bude odeslán všem ${filteredSubscriptions.length} filtrovaným odběratelům`
                          : `Email bude odeslán odběratelům vybraných typů`
                        }
                      </p>
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setBulkEmailDialog(false)}>
                        Zrušit
                      </Button>
                      <Button onClick={sendBulkEmail}>
                        <Send className="h-4 w-4 mr-2" />
                        Odeslat email
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Tabulka subscriptions */}
          {loading ? (
            <div className="text-center py-8">Načítání...</div>
          ) : (
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Typ subscription</TableHead>
                    <TableHead>Datum registrace</TableHead>
                    <TableHead>Stav</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubscriptions.map((subscription) => (
                    <TableRow key={subscription.id}>
                      <TableCell className="font-medium">
                        {subscription.email}
                      </TableCell>
                      <TableCell>
                        <Badge className={getTypeColor(subscription.subscription_type)}>
                          {getTypeLabel(subscription.subscription_type)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(subscription.created_at).toLocaleDateString('cs-CZ')}
                      </TableCell>
                      <TableCell>
                        <Badge variant={subscription.is_active ? "default" : "secondary"}>
                          {subscription.is_active ? "Aktivní" : "Neaktivní"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Mail className="h-4 w-4 mr-2" />
                              Odeslat email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              Odstranit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {filteredSubscriptions.length === 0 && !loading && (
                <div className="text-center py-8 text-gray-500">
                  Žádné email subscriptions nenalezeny
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}; 