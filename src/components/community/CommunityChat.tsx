import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Users, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow, format } from "date-fns";
import { cs } from "date-fns/locale";
import { useUserRoles } from "@/hooks/useUserRoles";
import { commonThemeClasses } from "@/lib/theme-colors";
import { logErrorToDatabase } from "@/utils/errorLogging";

type ChatMessage = {
  id: string;
  author_name: string;
  author_avatar: string | null;
  content: string;
  created_at: string;
  user_id: string;
  isUser?: boolean;
};

const CommunityChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("Uživatel");
  const [onlineUsers, setOnlineUsers] = useState<number>(0);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isAdmin } = useUserRoles();

  // Fetch current user data
  useEffect(() => {
    const fetchUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        // Use email as name if no other name is available
        const displayName = user.user_metadata?.full_name || 
                           user.user_metadata?.name ||
                           user.email?.split('@')[0] || 
                           "Uživatel";
        setUserName(displayName);
      }
    };
    
    fetchUserData();
  }, []);

  // Fetch chat messages
  useEffect(() => {
    const fetchMessages = async () => {
      setIsLoading(true);
      
      const { data, error } = await supabase
        .from('community_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error("Error fetching messages:", error);
        // Log error to database for admin monitoring
        await logErrorToDatabase({
          level: 'error',
          category: 'api_error',
          message: 'Failed to fetch community messages',
          context: 'CommunityChat.fetchMessages',
          error_details: error,
          stack_trace: error instanceof Error ? error.stack : undefined,
          user_id: userId || undefined
        });
        toast.error("Nepodařilo se načíst zprávy");
        setIsLoading(false);
        return;
      }

      if (data) {
        // Reverse to show oldest first
        const reversedMessages = [...data].reverse();
        
        setMessages(reversedMessages.map(msg => ({
          ...msg,
          isUser: msg.user_id === userId
        })));
      }
      
      setIsLoading(false);
    };

    fetchMessages();

    // Set up realtime subscription for messages
    const messagesChannel = supabase
      .channel('public:community_messages')
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'community_messages' 
      }, (payload) => {
        const newMessage = payload.new as ChatMessage;
        setMessages(prevMessages => [
          ...prevMessages, 
          { ...newMessage, isUser: newMessage.user_id === userId }
        ]);
        
        // Scroll to bottom when new message arrives
        setTimeout(() => {
          scrollToBottom();
        }, 100);
      })
      .subscribe();

    // Presence channel for online users
    const presenceChannel = supabase.channel('online-users');
    
    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const presenceState = presenceChannel.presenceState();
        const userCount = Object.keys(presenceState).length;
        setOnlineUsers(userCount);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED' && userId) {
          await presenceChannel.track({ user_id: userId, online_at: new Date().toISOString() });
        }
      });

    return () => {
      supabase.removeChannel(messagesChannel);
      supabase.removeChannel(presenceChannel);
    };
  }, [userId]);

  // Scroll to bottom on initial load
  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      scrollToBottom();
    }
  }, [isLoading]);

  // Function to scroll to bottom of messages
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      scrollToBottom();
    }
  }, [isLoading, messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (!newMessage.trim() || !userId) return;
    
    // Get current user data for avatar
    const { data: { user } } = await supabase.auth.getUser();
    const avatarUrl = user?.user_metadata?.avatar_url || null;
    const avatarText = userName.charAt(0).toUpperCase();

    const newMessageData = {
      user_id: userId,
      content: newMessage,
      author_name: userName,
      author_avatar: avatarUrl || avatarText
    };

    const { error } = await supabase
      .from('community_messages')
      .insert(newMessageData);
    
    if (error) {
      console.error("Error sending message:", error);
      // Log error to database for admin monitoring
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to send community message',
        context: 'CommunityChat.handleSendMessage',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined,
        user_id: userId || undefined,
        user_role: 'user'
      });
      toast.error("Nepodařilo se odeslat zprávu");
      return;
    }
    
    setNewMessage("");
  };

  const formatMessageTime = (dateString: string) => {
    try {
      return format(new Date(dateString), 'HH:mm');
    } catch (error) {
      return "";
    }
  };

  // Add a system message at the beginning
  const systemMessage = messages.length > 0 ? messages[0] : null;
  const isFirstMessageSystem = systemMessage?.author_name === "Systém";
  
  if (!isFirstMessageSystem && !isLoading) {
    setMessages(prevMessages => [
      {
        id: "system-welcome",
        author_name: "Systém",
        author_avatar: "AI",
        content: "Vítejte v komunitním chatu! Můžete zde diskutovat o AI, sdílet tipy nebo se jen seznámit s ostatními.",
        created_at: new Date().toISOString(),
        user_id: "system",
        isUser: false
      },
      ...prevMessages
    ]);
  }

  return (
    <div className={`h-[700px] ${commonThemeClasses.card} rounded-2xl shadow-sm overflow-hidden`}>
      {/* Chat header */}
      <div className="p-4 bg-emerald-500 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse shadow-lg"></div>
            <span className="font-semibold text-lg">Live Chat</span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
              {onlineUsers} online
            </span>
          </div>
          <div className="text-sm text-emerald-100">
            Živá diskuze komunity
          </div>
        </div>
      </div>

      {/* Zprávy s moderním scrollbarem */}
      <div className="flex-1 overflow-y-auto p-4 h-[580px]" ref={scrollAreaRef}>
        <div className="space-y-3">
          {isLoading ? (
            <div className="flex justify-center items-center h-full">
              <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💬</div>
              <p className={`${commonThemeClasses.textMuted} text-lg font-medium`}>Žádné zprávy</p>
              <p className={`${commonThemeClasses.textMuted} text-sm opacity-75`}>Buďte první, kdo napíše!</p>
            </div>
          ) : (
            messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex gap-3 hover:bg-muted/20 p-3 rounded-xl transition-all duration-200 group`}
              >
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback className="text-xs bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-semibold">
                    {message.author_avatar || message.author_name.charAt(0)}
                  </AvatarFallback>
                  {message.author_name !== "Systém" && (
                    <AvatarImage 
                      src={message.author_avatar?.startsWith('http') 
                        ? message.author_avatar 
                        : `https://api.dicebear.com/7.x/personas/svg?seed=${message.author_name}`
                      } 
                    />
                  )}
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm font-semibold ${commonThemeClasses.headingPrimary}`}>{message.author_name}</span>
                    <span className={`text-xs ${commonThemeClasses.textMuted} opacity-0 group-hover:opacity-100 transition-opacity`}>
                      {formatMessageTime(message.created_at)}
                    </span>
                    {(isAdmin || (userId && message.user_id === userId)) && message.author_name !== "Systém" && (
                      <button
                        className={`p-1 ${commonThemeClasses.textMuted} hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity ml-auto`}
                        title="Smazat zprávu"
                        onClick={async () => {
                          if (window.confirm('Opravdu chcete smazat tuto zprávu?')) {
                            try {
                              console.log('Attempting to delete message:', message.id, 'isAdmin:', isAdmin, 'userId:', userId);
                              
                              const { error } = await supabase
                                .from('community_messages')
                                .delete()
                                .eq('id', message.id);
                              
                              if (error) {
                                console.error('Error deleting message:', error);
                                // Log error to database for admin monitoring
                                await logErrorToDatabase({
                                  level: 'error',
                                  category: 'user_action',
                                  message: 'Failed to delete community message',
                                  context: 'CommunityChat.deleteMessage',
                                  error_details: error,
                                  stack_trace: error instanceof Error ? error.stack : undefined,
                                  user_id: userId || undefined,
                                  user_role: isAdmin ? 'admin' : 'user'
                                });
                                toast.error(`Chyba při mazání: ${error.message}`);
                                return;
                              }
                              
                              setMessages(msgs => msgs.filter(m => m.id !== message.id));
                              toast.success('Zpráva byla smazána.');
                            } catch (error) {
                              console.error('Unexpected error deleting message:', error);
                              // Log error to database for admin monitoring
                              await logErrorToDatabase({
                                level: 'critical',
                                category: 'system_error',
                                message: 'Unexpected error while deleting community message',
                                context: 'CommunityChat.deleteMessage.catch',
                                error_details: error,
                                stack_trace: error instanceof Error ? error.stack : undefined,
                                user_id: userId || undefined,
                                user_role: isAdmin ? 'admin' : 'user'
                              });
                              toast.error('Neočekávaná chyba při mazání zprávy');
                            }
                          }
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <div className={`text-sm ${commonThemeClasses.headingPrimary} leading-relaxed`}>
                    {message.content}
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input form */}
      <div className={`p-4 ${commonThemeClasses.card} border-t ${commonThemeClasses.border}`}>
        <form 
          className="flex gap-3 items-end" 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
        >
          <div className="flex-1">
            <Input
              placeholder={userId ? "Napište zprávu do komunity..." : "Pro odeslání zprávy se přihlaste"}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="focus:border-emerald-400 focus:ring-emerald-400/20 rounded-xl px-4 py-3 text-sm"
              disabled={!userId}
            />
          </div>
          <Button 
            type="submit" 
            disabled={!newMessage.trim() || !userId}
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl px-6 py-3 shadow-lg transition-all duration-200 hover:shadow-xl"
          >
            <span className="mr-2">🚀</span>
            Odeslat
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CommunityChat;
