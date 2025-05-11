import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Users } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow, format } from "date-fns";
import { cs } from "date-fns/locale";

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
    
    // Get the first character of the username for avatar fallback
    const avatarText = userName.charAt(0).toUpperCase();

    const newMessageData = {
      user_id: userId,
      content: newMessage,
      author_name: userName,
      author_avatar: avatarText
    };

    const { error } = await supabase
      .from('community_messages')
      .insert(newMessageData);
    
    if (error) {
      console.error("Error sending message:", error);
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
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            Live Chat
            <div className="relative">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full absolute top-0 right-0"></span>
              <Users className="h-5 w-5 text-muted-foreground ml-1" />
            </div>
          </div>
          <span className="text-sm font-normal text-muted-foreground">
            {onlineUsers} online
          </span>
        </CardTitle>
      </CardHeader>
      <ScrollArea className="h-[450px] px-6" ref={scrollAreaRef}>
        <div className="space-y-4 pb-4">
          {isLoading ? (
            <div className="flex justify-center items-center h-[250px]">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Žádné zprávy. Buďte první, kdo napíše!
            </div>
          ) : (
            messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex items-start gap-3 ${message.isUser ? "justify-end" : ""}`}
              >
                {!message.isUser && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{message.author_avatar || message.author_name.charAt(0)}</AvatarFallback>
                    {message.author_name !== "Systém" && (
                      <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${message.author_name}`} />
                    )}
                  </Avatar>
                )}
                <div className={`max-w-[80%]`}>
                  <div 
                    className={`px-4 py-2 rounded-lg text-sm ${
                      message.isUser 
                        ? "bg-agent-purple text-white" 
                        : message.author_name === "Systém"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {message.content}
                  </div>
                  <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                    {!message.isUser && <span>{message.author_name}</span>}
                    <span>{formatMessageTime(message.created_at)}</span>
                  </div>
                </div>
                {message.isUser && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{message.author_avatar || message.author_name.charAt(0)}</AvatarFallback>
                    <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${message.author_name}`} />
                  </Avatar>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      <CardFooter className="pt-3 border-t">
        <form 
          className="flex w-full gap-2" 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
        >
          <Input
            placeholder={userId ? "Napište zprávu..." : "Pro odeslání zprávy se přihlaste"}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1"
            disabled={!userId}
          />
          <Button type="submit" disabled={!newMessage.trim() || !userId}>Odeslat</Button>
        </form>
      </CardFooter>
    </Card>
  );
};

export default CommunityChat;
