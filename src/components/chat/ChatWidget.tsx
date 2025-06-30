import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { logErrorToDatabase } from "@/utils/errorLogging";

interface AdminMessage {
  id: string;
  message: string;
  sender_name: string;
  sender_email: string;
  admin_reply?: string;
  is_read: boolean;
  is_replied: boolean;
  created_at: string;
  replied_at?: string;
}

interface UserData {
  user: any;
}

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(true);
  
  // Admin contact states
  const [adminMessage, setAdminMessage] = useState('');
  const [isSubmittingAdminMessage, setIsSubmittingAdminMessage] = useState(false);
  const [adminMessages, setAdminMessages] = useState<AdminMessage[]>([]);
  const [isLoadingAdminMessages, setIsLoadingAdminMessages] = useState(false);
  
  const { toast } = useToast();
  const adminMessagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    adminMessagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [adminMessages]);

  // Load user data when chat opens
  useEffect(() => {
    if (isOpen && !userData) {
      loadUserData();
    }
  }, [isOpen]);

  // Load admin messages when opening chat
  useEffect(() => {
    if (isOpen && userData?.user) {
      loadAdminMessages();
      
      // Set up real-time subscription for admin replies
      const subscription = supabase
        .channel('user_admin_messages')
        .on('postgres_changes', { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'admin_messages',
          filter: `user_id=eq.${userData.user.id}`
        }, (payload) => {
          console.log('Admin message updated:', payload);
          loadAdminMessages(); // Reload messages when admin replies
        })
        .subscribe();

      return () => {
        supabase.removeChannel(subscription);
      };
    }
  }, [isOpen, userData]);

  const loadUserData = async () => {
    try {
      setIsLoadingData(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        console.log('No authenticated user');
        setUserData(null);
        setIsLoadingData(false);
        return;
      }

      setUserData({ user });
      setIsLoadingData(false);
    } catch (error) {
      console.error('Error loading user data:', error);
      // Log error to database for admin monitoring
      await logErrorToDatabase({
        level: 'warning',
        category: 'user_action',
        message: 'Failed to load user data in ChatWidget',
        context: 'ChatWidget.loadUserData',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined
      });
      setIsLoadingData(false);
    }
  };

  const loadAdminMessages = async () => {
    if (!userData?.user) return;
    
    setIsLoadingAdminMessages(true);
    try {
      const { data, error } = await supabase
        .from('admin_messages')
        .select('*')
        .eq('user_id', userData.user.id)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setAdminMessages(data || []);
    } catch (error) {
      console.error('Error loading admin messages:', error);
      // Log error to database for admin monitoring
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to load admin messages in ChatWidget',
        context: 'ChatWidget.loadAdminMessages',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined,
        user_id: userData?.user?.id
      });
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst zprávy.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingAdminMessages(false);
    }
  };

  const sendAdminMessage = async () => {
    if (!adminMessage.trim() || !userData?.user || isSubmittingAdminMessage) return;

    setIsSubmittingAdminMessage(true);
    try {
      const { error } = await supabase
        .from('admin_messages')
        .insert({
          user_id: userData.user.id,
          sender_name: userData.user.user_metadata?.full_name || userData.user.email?.split('@')[0] || 'Uživatel',
          sender_email: userData.user.email,
          message: adminMessage
        });

      if (error) throw error;

      toast({
        title: "Zpráva odeslána",
        description: "Vaše zpráva byla odeslána administrátorovi. Odpověď obdržíte co nejdříve.",
      });

      setAdminMessage('');
      await loadAdminMessages(); // Reload messages to show the new one
    } catch (error) {
      console.error('Error sending admin message:', error);
      // Log error to database for admin monitoring
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to send admin message in ChatWidget',
        context: 'ChatWidget.sendAdminMessage',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined,
        user_id: userData?.user?.id,
        user_role: 'user'
      });
      toast({
        title: "Chyba odeslání",
        description: "Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.",
        variant: "destructive"
      });
    } finally {
      setIsSubmittingAdminMessage(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendAdminMessage();
    }
  };

  return (
    <>
      {/* Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-200"
          title="Dotaz, zpětná vazba"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-6 w-6" />
          )}
        </Button>
      </div>

      {/* Chat Widget Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)] max-h-[calc(100vh-8rem)]">
          <Card className="h-[min(500px,calc(100vh-8rem))] shadow-2xl border border-border bg-background dark:bg-gray-900 flex flex-col">
            <CardHeader className="pb-3 bg-gradient-to-r from-primary to-primary/80 text-white rounded-t-lg flex-shrink-0">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Headphones className="h-5 w-5" />
                Dotaz, zpětná vazba
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-0 flex flex-col flex-1 overflow-hidden">
              {!userData?.user ? (
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="text-center">
                    <Headphones className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="font-semibold mb-2 text-foreground">Přihlášení vyžadováno</h3>
                    <p className="text-sm text-muted-foreground">
                      Pro kontaktování administrátora se prosím přihlaste.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 p-4 overflow-y-auto">
                    {isLoadingAdminMessages ? (
                      <div className="flex justify-center items-center h-32">
                        <div className="w-6 h-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : adminMessages.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Headphones className="h-12 w-12 mx-auto mb-4" />
                        <p>Zatím jste neodeslali žádné zprávy administrátorovi.</p>
                        <p className="text-sm mt-2">Napište svůj dotaz nebo problém níže.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {adminMessages.map((msg) => (
                          <div key={msg.id} className="space-y-2">
                            <div className="flex justify-end">
                              <div className="bg-primary text-primary-foreground rounded-lg px-4 py-3 text-sm max-w-[80%]">
                                <div className="whitespace-pre-wrap">{msg.message}</div>
                                <div className="text-xs opacity-75 mt-1">
                                  {new Date(msg.created_at).toLocaleString('cs-CZ')}
                                </div>
                              </div>
                            </div>
                            {msg.admin_reply && (
                              <div className="flex justify-start">
                                <div className="bg-secondary text-secondary-foreground rounded-lg px-4 py-3 text-sm max-w-[80%] dark:bg-gray-800 dark:text-gray-100">
                                  <div className="whitespace-pre-wrap">{msg.admin_reply}</div>
                                  <div className="text-xs opacity-75 mt-1">
                                    Administrátor • {new Date(msg.replied_at!).toLocaleString('cs-CZ')}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <div ref={adminMessagesEndRef} />
                  </ScrollArea>
                  
                  <div className="p-4 border-t border-border bg-background/50 dark:bg-gray-900/50 dark:border-gray-700 flex-shrink-0">
                    <div className="flex space-x-2">
                      <Input
                        value={adminMessage}
                        onChange={(e) => setAdminMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Napište zprávu administrátorovi..."
                        className="flex-1 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
                        disabled={isSubmittingAdminMessage}
                      />
                      <Button
                        onClick={sendAdminMessage}
                        disabled={!adminMessage.trim() || isSubmittingAdminMessage}
                        className="px-4 flex-shrink-0"
                      >
                        {isSubmittingAdminMessage ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}; 