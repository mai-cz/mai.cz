import { useState, useEffect } from "react";
import { MessageSquare, Eye, Reply, Search, Filter, MoreVertical, Clock, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";

interface AdminMessage {
  id: string;
  user_id: string;
  sender_name: string;
  sender_email: string;
  message: string;
  is_read: boolean;
  is_replied: boolean;
  admin_reply?: string;
  replied_at?: string;
  replied_by?: string;
  created_at: string;
  updated_at: string;
}

const AdminMessagesManagement = () => {
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<AdminMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'replied' | 'unreplied'>('all');
  const { toast } = useToast();

  const loadMessages = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('admin_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMessages(data || []);
      setFilteredMessages(data || []);
    } catch (error) {
      console.error('Error loading admin messages:', error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst zprávy.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();

    // Set up realtime subscription for new messages
    const subscription = supabase
      .channel('admin_messages_management')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'admin_messages' 
      }, () => {
        loadMessages();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  // Filter messages based on search and status
  useEffect(() => {
    let filtered = messages;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(msg =>
        msg.sender_name.toLowerCase().includes(query) ||
        msg.sender_email.toLowerCase().includes(query) ||
        msg.message.toLowerCase().includes(query) ||
        (msg.admin_reply && msg.admin_reply.toLowerCase().includes(query))
      );
    }

    // Status filter
    switch (statusFilter) {
      case 'unread':
        filtered = filtered.filter(msg => !msg.is_read);
        break;
      case 'replied':
        filtered = filtered.filter(msg => msg.is_replied);
        break;
      case 'unreplied':
        filtered = filtered.filter(msg => !msg.is_replied);
        break;
    }

    setFilteredMessages(filtered);
  }, [messages, searchQuery, statusFilter]);

  const markAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('admin_messages')
        .update({ is_read: true })
        .eq('id', messageId);

      if (error) throw error;
      
      // Update local state
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, is_read: true } : msg
      ));
    } catch (error) {
      console.error('Error marking message as read:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se označit zprávu jako přečtenou.",
        variant: "destructive"
      });
    }
  };

  const sendReply = async () => {
    if (!selectedMessage || !replyText.trim()) return;

    setIsSubmittingReply(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('admin_messages')
        .update({
          admin_reply: replyText,
          is_replied: true,
          is_read: true,
          replied_at: new Date().toISOString(),
          replied_by: user?.id
        })
        .eq('id', selectedMessage.id);

      if (error) throw error;

      toast({
        title: "Odpověď odeslána",
        description: "Vaše odpověď byla odeslána uživateli.",
      });

      setIsReplyDialogOpen(false);
      setReplyText('');
      setSelectedMessage(null);
      await loadMessages();
    } catch (error) {
      console.error('Error sending reply:', error);
      toast({
        title: "Chyba odeslání",
        description: "Nepodařilo se odeslat odpověď.",
        variant: "destructive"
      });
    } finally {
      setIsSubmittingReply(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      const { error } = await supabase
        .from('admin_messages')
        .update({ is_read: true })
        .eq('is_read', false);

      if (error) throw error;

      toast({
        title: "Hotovo",
        description: "Všechny zprávy byly označeny jako přečtené.",
      });

      await loadMessages();
    } catch (error) {
      console.error('Error marking all as read:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se označit všechny zprávy jako přečtené.",
        variant: "destructive"
      });
    }
  };

  const unreadCount = messages.filter(msg => !msg.is_read).length;
  const repliedCount = messages.filter(msg => msg.is_replied).length;

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Celkem zpráv</p>
                <p className="text-2xl font-bold">{messages.length}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nepřečtené</p>
                <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
              </div>
              <Eye className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Odpovězené</p>
                <p className="text-2xl font-bold text-green-600">{repliedCount}</p>
              </div>
              <Reply className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Čekající</p>
                <p className="text-2xl font-bold text-orange-600">{messages.length - repliedCount}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Správa zpráv od uživatelů
            </CardTitle>
            <div className="flex flex-col sm:flex-row gap-2">
              {unreadCount > 0 && (
                <Button onClick={markAllAsRead} variant="outline" size="sm">
                  Označit vše jako přečtené
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Hledat ve zprávách..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechny zprávy</SelectItem>
                <SelectItem value="unread">Nepřečtené</SelectItem>
                <SelectItem value="replied">Odpovězené</SelectItem>
                <SelectItem value="unreplied">Neodpovězené</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Messages List */}
          <ScrollArea className="h-[600px]">
            {isLoading ? (
              <div className="flex justify-center items-center h-32">
                <div className="w-6 h-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4" />
                <p className="font-medium">Žádné zprávy</p>
                <p className="text-sm">
                  {searchQuery || statusFilter !== 'all' 
                    ? 'Nenalezeny žádné zprávy odpovídající filtrům.'
                    : 'Zatím jste neobdrželi žádné zprávy od uživatelů.'
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((message) => (
                  <Card key={message.id} className={`transition-colors ${
                    !message.is_read ? 'bg-blue-50 border-blue-200' : ''
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{message.sender_name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Mail className="h-3 w-3" />
                              <span>{message.sender_email}</span>
                            </div>
                            <div className="flex gap-2">
                              {!message.is_read && (
                                <Badge variant="destructive" className="text-xs">
                                  Nová
                                </Badge>
                              )}
                              {message.is_replied && (
                                <Badge variant="outline" className="text-xs bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 border-green-300 dark:border-green-800">
                                  Odpovězeno
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-1">Zpráva od uživatele:</p>
                              <p className="text-sm whitespace-pre-wrap bg-muted/50 p-3 rounded-lg">
                                {message.message}
                              </p>
                            </div>
                            
                            {message.admin_reply && (
                              <div>
                                <p className="text-sm font-medium text-muted-foreground mb-1">Vaše odpověď:</p>
                                <p className="text-sm whitespace-pre-wrap bg-green-50 dark:bg-green-950/30 p-3 rounded-lg">
                                  {message.admin_reply}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Odpovězeno {formatDistanceToNow(new Date(message.replied_at!), {
                                    addSuffix: true,
                                    locale: cs
                                  })}
                                </p>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between mt-3">
                            <p className="text-xs text-muted-foreground">
                              {formatDistanceToNow(new Date(message.created_at), {
                                addSuffix: true,
                                locale: cs
                              })}
                            </p>
                          </div>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!message.is_read && (
                              <DropdownMenuItem onClick={() => markAsRead(message.id)}>
                                <Eye className="h-4 w-4 mr-2" />
                                Označit jako přečtené
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedMessage(message);
                                setReplyText(message.admin_reply || '');
                                setIsReplyDialogOpen(true);
                                if (!message.is_read) {
                                  markAsRead(message.id);
                                }
                              }}
                            >
                              <Reply className="h-4 w-4 mr-2" />
                              {message.is_replied ? 'Upravit odpověď' : 'Odpovědět'}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Reply Dialog */}
      <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Odpověď na zprávu</DialogTitle>
            <DialogDescription>
              Odpovídáte uživateli {selectedMessage?.sender_name} ({selectedMessage?.sender_email})
            </DialogDescription>
          </DialogHeader>
          
          {selectedMessage && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">Původní zpráva:</p>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Odeslána {formatDistanceToNow(new Date(selectedMessage.created_at), {
                    addSuffix: true,
                    locale: cs
                  })}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {selectedMessage.admin_reply ? 'Upravit odpověď:' : 'Vaše odpověď:'}
                </label>
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Napište svou odpověď..."
                  className="min-h-[120px]"
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsReplyDialogOpen(false);
                setReplyText('');
                setSelectedMessage(null);
              }}
            >
              Zrušit
            </Button>
            <Button
              onClick={sendReply}
              disabled={!replyText.trim() || isSubmittingReply}
            >
              {isSubmittingReply ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Reply className="h-4 w-4 mr-2" />
              )}
              {selectedMessage?.admin_reply ? 'Aktualizovat odpověď' : 'Odeslat odpověď'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMessagesManagement; 