
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ChatMessage = {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  isUser?: boolean;
};

// Simulovaná data pro chat
const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    author: "Systém",
    avatar: "AI",
    content: "Vítejte v komunitním chatu! Můžete zde diskutovat o AI, sdílet tipy nebo se jen seznámit s ostatními.",
    timestamp: "12:00"
  },
  {
    id: 2,
    author: "Karel",
    avatar: "K",
    content: "Ahoj všichni! Právě jsem se připojil.",
    timestamp: "12:05"
  },
  {
    id: 3,
    author: "Monika",
    avatar: "M",
    content: "Ahoj Karle, vítej v komunitě!",
    timestamp: "12:06"
  },
  {
    id: 4,
    author: "Tomáš",
    avatar: "T",
    content: "Má někdo zkušenosti s použitím GPT-4 pro analýzu českých textů?",
    timestamp: "12:15"
  }
];

// Simulovaná jména pro automatické odpovědi
const BOT_NAMES = [
  { name: "Alena", avatar: "A" },
  { name: "Petr", avatar: "P" },
  { name: "Lucie", avatar: "L" },
  { name: "David", avatar: "D" },
  { name: "Eva", avatar: "E" },
];

// Simulované odpovědi bota
const BOT_RESPONSES = [
  "Zajímavý postřeh! Díky za sdílení.",
  "To zní skvěle, už jsi to zkoušel aplikovat v praxi?",
  "Mám podobnou zkušenost, určitě to stojí za vyzkoušení.",
  "Přesně tohle jsem hledal, děkuji!",
  "Můžeš prosím sdílet nějaké detaily navíc?",
  "To je fascinující, nikdy by mě nenapadlo to takto využít.",
  "Super tip! Určitě to vyzkouším."
];

const CommunityChat = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    // Přidat zprávu uživatele
    const userMessage: ChatMessage = {
      id: Date.now(),
      author: "Vy",
      avatar: "VY",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isUser: true
    };
    
    setMessages([...messages, userMessage]);
    setNewMessage("");
    
    // Simulace odpovědi od jiného uživatele
    setIsTyping(true);
    
    setTimeout(() => {
      const randomBot = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
      const randomResponse = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
      
      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        author: randomBot.name,
        avatar: randomBot.avatar,
        content: randomResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center">
          <div className="flex items-center gap-2">
            Live Chat
            <div className="relative">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full absolute top-0 right-0"></span>
              <Users className="h-5 w-5 text-muted-foreground ml-1" />
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <ScrollArea className="h-[300px] px-6">
        <div className="space-y-4 pb-4">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`flex items-start gap-3 ${message.isUser ? "justify-end" : ""}`}
            >
              {!message.isUser && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{message.avatar}</AvatarFallback>
                  {message.author !== "Systém" && (
                    <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${message.author}`} />
                  )}
                </Avatar>
              )}
              <div className={`max-w-[80%]`}>
                <div 
                  className={`px-4 py-2 rounded-lg text-sm ${
                    message.isUser 
                      ? "bg-agent-purple text-white" 
                      : message.author === "Systém"
                        ? "bg-gray-100 text-gray-700"
                        : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {message.content}
                </div>
                <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                  {!message.isUser && <span>{message.author}</span>}
                  <span>{message.timestamp}</span>
                </div>
              </div>
              {message.isUser && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{message.avatar}</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>...</AvatarFallback>
              </Avatar>
              <div className="bg-gray-200 px-4 py-2 rounded-lg text-gray-800">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{animationDelay: "0ms"}}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{animationDelay: "200ms"}}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{animationDelay: "400ms"}}></div>
                </div>
              </div>
            </div>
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
            placeholder="Napište zprávu..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={!newMessage.trim()}>Odeslat</Button>
        </form>
      </CardFooter>
    </Card>
  );
};

export default CommunityChat;
