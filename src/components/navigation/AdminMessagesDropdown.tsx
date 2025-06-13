import { useState, useEffect } from "react";
import { MessageSquare, Eye, Reply, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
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

const AdminMessagesDropdown = () => {
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const { toast } = useToast();

  const loadMessages = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('admin_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setMessages(data || []);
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
      .channel('admin_messages_channel')
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'admin_messages' 
      }, () => {
        loadMessages(); // Reload messages when new one arrives
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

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

  const unreadCount = messages.filter(msg => !msg.is_read).length;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-9 w-9 p-0" title="Admin zprávy">
            <MessageSquare className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs flex items-center justify-center"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            )}
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent align="end" className="w-96">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-sm">Admin zprávy</h3>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} nových zpráv` : 'Žádné nové zprávy'}
            </p>
          </div>
          
          <ScrollArea className="h-[400px]">
            {isLoading ? (
              <div className="p-4 text-center">
                <div className="w-6 h-6 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              </div>
            ) : messages.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground text-sm">
                Žádné zprávy
              </div>
            ) : (
              <div className="p-1">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-3 border-b last:border-b-0 hover:bg-accent/50 transition-colors ${
                      !message.is_read ? 'bg-accent/20' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm truncate">
                            {message.sender_name}
                          </span>
                          {!message.is_read && (
                            <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                              Nová
                            </Badge>
                          )}
                          {message.is_replied && (
                            <Badge variant="outline" className="text-xs px-1.5 py-0.5">
                              Odpovězeno
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2 truncate">
                          {message.sender_email}
                        </p>
                        <p className="text-sm line-clamp-2 mb-2">
                          {message.message}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(message.created_at), {
                            addSuffix: true,
                            locale: cs
                          })}
                        </p>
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
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
          
          {messages.length > 0 && (
            <>
              <DropdownMenuSeparator />
              <div className="p-2">
                <Button 
                  variant="ghost" 
                  className="w-full text-sm"
                  onClick={() => window.open('/administrace?tab=messages', '_blank')}
                >
                  Zobrazit všechny zprávy
                </Button>
              </div>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Reply Dialog */}
      <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Odpověď na zprávu</DialogTitle>
            <DialogDescription>
              Odpovídáte uživateli {selectedMessage?.sender_name} ({selectedMessage?.sender_email})
            </DialogDescription>
          </DialogHeader>
          
          {selectedMessage && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Původní zpráva:</p>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
              </div>
              
              {selectedMessage.admin_reply && (
                <div className="p-3 bg-accent rounded-lg">
                  <p className="text-sm font-medium mb-1">Současná odpověď:</p>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {selectedMessage.admin_reply}
                  </p>
                </div>
              )}
              
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {selectedMessage.admin_reply ? 'Nová odpověď:' : 'Vaše odpověď:'}
                </label>
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Napište svou odpověď..."
                  className="min-h-[100px]"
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
    </>
  );
};

export default AdminMessagesDropdown; 