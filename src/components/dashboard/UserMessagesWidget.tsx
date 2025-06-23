import { useState, useEffect } from "react";
import { MessageSquare, Eye, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";

interface AdminMessage {
  id: string;
  sender_admin_id: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export function UserMessagesWidget() {
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const loadMessages = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('admin_user_messages')
        .select('*')
        .eq('recipient_user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error loading user messages:', error);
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
      .channel('user_messages')
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'admin_user_messages' 
             }, async (payload) => {
         const { data: { user } } = await supabase.auth.getUser();
         if (user && payload.new.recipient_user_id === user.id) {
           setMessages(prev => [payload.new as AdminMessage, ...prev]);
           toast({
             title: "Nová zpráva od administrace",
             description: "Obdrželi jste novou zprávu.",
           });
         }
       })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [toast]);

  const markAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('admin_user_messages')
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

  const deleteMessage = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('admin_user_messages')
        .delete()
        .eq('id', messageId);

      if (error) throw error;
      
      setMessages(prev => prev.filter(msg => msg.id !== messageId));
      toast({
        title: "Zpráva smazána",
        description: "Zpráva byla úspěšně smazána.",
      });
    } catch (error) {
      console.error('Error deleting message:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat zprávu.",
        variant: "destructive"
      });
    }
  };

  const unreadCount = messages.filter(msg => !msg.is_read).length;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Zprávy od administrace
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Zprávy od administrace
            </div>
            {unreadCount > 0 && (
              <Badge variant="destructive">{unreadCount}</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {messages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Žádné zprávy</p>
            </div>
          ) : (
            <ScrollArea className="h-[300px]">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors hover:bg-accent/50 ${
                      !message.is_read ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800' : 'bg-background'
                    }`}
                    onClick={() => {
                      setSelectedMessage(message);
                      setIsDetailOpen(true);
                      if (!message.is_read) {
                        markAsRead(message.id);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {!message.is_read && (
                            <div className="h-2 w-2 bg-blue-500 rounded-full" />
                          )}
                          <span className="text-sm text-muted-foreground">
                            {formatDistanceToNow(new Date(message.created_at), { addSuffix: true, locale: cs })}
                          </span>
                        </div>
                        <p className="text-sm line-clamp-2">
                          {message.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMessage(message);
                            setIsDetailOpen(true);
                            if (!message.is_read) {
                              markAsRead(message.id);
                            }
                          }}
                          className="h-8 w-8 p-0"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteMessage(message.id);
                          }}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Dialog pro detail zprávy */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Zpráva od administrace</DialogTitle>
            <DialogDescription>
              {selectedMessage && formatDistanceToNow(new Date(selectedMessage.created_at), { addSuffix: true, locale: cs })}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {selectedMessage?.message}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                if (selectedMessage) {
                  deleteMessage(selectedMessage.id);
                  setIsDetailOpen(false);
                }
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Smazat
            </Button>
            <Button onClick={() => setIsDetailOpen(false)}>
              Zavřít
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
} 