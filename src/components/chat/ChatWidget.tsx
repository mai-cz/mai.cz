import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { ChatMessage as ChatMessageComponent } from "./ChatMessage";

interface ChatMessageData {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  sources?: { title: string; url?: string }[];
  context_used?: boolean;
}

interface UserData {
  user: any;
  filesCount: number;
  urlsCount: number;
  textsCount: number;
  quickFunctionCount: number;
  communityPostsCount: number;
  recentActivity: any[];
  totalDataSize: string;
}

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [lastResponseContext, setLastResponseContext] = useState<string>('');
  const [conversationId, setConversationId] = useState<string | null>(null);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load user data when chat opens
  useEffect(() => {
    if (isOpen && !userData && messages.length === 0) {
      loadUserData();
    }
  }, [isOpen]);

  const loadUserData = async () => {
    try {
      setIsLoadingData(true);
      
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        console.log('No authenticated user');
        setUserData(null);
        // Get knowledge base count for guests too
        const { data: guestKbData } = await (supabase as any)
          .from('chatbot_knowledge_base')
          .select('id')
          .limit(100);
        
        const kbCount = guestKbData?.length || 0;
        
        const welcomeMsg: ChatMessageData = {
          id: Date.now().toString(),
          content: `Ahoj! 👋 Jsem AI asistent MAI platformy.

${kbCount > 0 ? `📚 **RAG systém aktivní** - mám přístup k ${kbCount} dokumentům pro přesné odpovědi o platformě` : ''}

Pro personalizované odpovědi se prosím přihlaste. Mohu vám ale pomoct s obecnými otázkami o platformě.

**Zkuste se zeptat:**
- "Jak funguje platforma?"
- "Co jsou to AI agenti?"
- "Jak nahrát data?"
- "Jaké funkce nabízíte?"`,
          sender: 'ai' as const,
          timestamp: new Date(),
          context_used: kbCount > 0,
          sources: []
        };
        setMessages([welcomeMsg]);
        setIsLoadingData(false);
        return;
      }

      // Check for existing knowledge base content
      const { data: kbData } = await (supabase as any)
        .from('chatbot_knowledge_base')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      // Parallel data loading
      const [
        filesResult,
        urlsResult,
        textsResult,
        quickFunctionResult,
        communityPostsResult
      ] = await Promise.all([
        supabase.storage.from('user-files').list(user.id, { limit: 100 }),
        supabase.from('user_urls').select('*').eq('user_id', user.id),
        supabase.from('user_texts').select('*').eq('user_id', user.id),
        supabase.from('quick_function_history').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('community_posts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3)
      ]);

      // Calculate total data size
      const files = filesResult.data || [];
      const totalSize = files.reduce((acc, file) => acc + (file.metadata?.size || 0), 0);
      const formatSize = (bytes: number) => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
      };

      const userData: UserData = {
        user,
        filesCount: files.length,
        urlsCount: urlsResult.data?.length || 0,
        textsCount: textsResult.data?.length || 0,
        quickFunctionCount: quickFunctionResult.data?.length || 0,
        communityPostsCount: communityPostsResult.data?.length || 0,
        recentActivity: quickFunctionResult.data || [],
        totalDataSize: formatSize(totalSize)
      };

      setUserData(userData);
      
      // Set personalized welcome message
      const userName = user.user_metadata?.full_name || 
                      user.user_metadata?.name || 
                      user.email?.split('@')[0] || 
                      'uživateli';
      
      const knowledgeBaseCount = kbData?.length || 0;
      const welcomeMessage = generateWelcomeMessage(userName, userData, knowledgeBaseCount);
            setMessages([{
        id: Date.now().toString(),
        content: welcomeMessage,
        sender: 'ai',
        timestamp: new Date(),
        context_used: knowledgeBaseCount > 0,
        sources: []
      }]);

    } catch (error) {
      console.error('Error loading user data:', error);
      toast({
        title: "Chyba načítání dat",
        description: "Nepodařilo se načíst vaše data pro personalizované odpovědi.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingData(false);
    }
  };

  const generateWelcomeMessage = (userName: string, data: UserData, knowledgeBaseCount: number): string => {
    const totalData = data.filesCount + data.urlsCount + data.textsCount;
    
    if (totalData === 0 && data.quickFunctionCount === 0) {
      return `Ahoj ${userName}! 👋 Jsem váš AI asistent pro platformu MAI.

🌟 **Vítejte na platformě!** Pomohu vám se zorientovat:

📤 **Nahrajte data** - dokumenty, texty nebo URL adresy
⚡ **Vyzkoušejte AI funkce** - jednoduché nástroje pro práci s daty  
🤖 **Vytvořte si agenta** - personalizovaného asistenta
${knowledgeBaseCount > 0 ? `📚 **RAG znalostní báze** - mám přístup k ${knowledgeBaseCount} dokumentům pro přesné odpovědi` : ''}

**Zkuste se zeptat:**
- "Jak nahrát soubor?"
- "Co umí AI agenti?"
- "Jak funguje platforma?"`;
    }
    
    return `Ahoj ${userName}! 👋

**Vaše statistiky:**
📊 ${totalData} uložených dat (${data.totalDataSize})
⚡ ${data.quickFunctionCount} AI funkcí použito
${data.communityPostsCount > 0 ? `💬 ${data.communityPostsCount} příspěvků v komunitě` : ''}
${knowledgeBaseCount > 0 ? `📚 **RAG systém aktivní** - ${knowledgeBaseCount} dokumentů v znalostní bázi` : ''}

${data.recentActivity[0] ? `🔥 **Poslední aktivita**: ${data.recentActivity[0].function_title}` : ''}

**Mohu vám pomoct pomocí:**
- Vašich nahraných dat
- Znalostní báze platformy
- Praktických rad a návodů`;
  };

  const searchKnowledgeBase = async (query: string): Promise<string | null> => {
    try {
      // Extract keywords from query for better matching
      const keywords = query.toLowerCase()
        .replace(/[^\w\sáčďéěíňóřšťůúýž]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 2)
        .slice(0, 3); // Take top 3 keywords
      
      if (keywords.length === 0) {
        return null;
      }

      // Search in title, content and tags
      const searchQueries = keywords.map(keyword => 
        `title.ilike.%${keyword}%,content.ilike.%${keyword}%,tags.cs.{${keyword}}`
      );
      
      const { data: searchData, error: searchError } = await (supabase as any)
        .from('chatbot_knowledge_base')
        .select('content, title, tags, file_url')
        .or(searchQueries.join(','))
        .limit(3);

      if (searchError) {
        console.log('Knowledge base search error:', searchError);
        return null;
      }

      if (!searchData || searchData.length === 0) {
        return null;
      }

      // Format results with relevance scoring
      const results = searchData.map((item: any) => {
        // Score based on keyword matches
        let score = 0;
        keywords.forEach(keyword => {
          if (item.title.toLowerCase().includes(keyword)) score += 3;
          if (item.content.toLowerCase().includes(keyword)) score += 1;
          if (item.tags.some((tag: string) => tag.toLowerCase().includes(keyword))) score += 2;
        });
        
        return {
          ...item,
          score
        };
      }).sort((a, b) => b.score - a.score);

      // Return top results formatted
      return results.map(item => {
        const preview = item.content.length > 300 
          ? item.content.substring(0, 300) + '...' 
          : item.content;
        
        return `**📄 ${item.title}:**\n${preview}\n${item.tags.length > 0 ? `🏷️ ${item.tags.join(', ')}` : ''}`;
      }).join('\n\n---\n\n');
    } catch (error) {
      console.error('Knowledge base search error:', error);
      return null;
    }
  };

  const generateRAGResponse = async (userMessage: string, context: string): Promise<string> => {
    const message = userMessage.toLowerCase();
    
    // Enhanced RAG response generation
    const contextStart = "**📚 Informace ze znalostní báze:**\n\n";
    const contextEnd = "\n\n---\n\n**💡 Mohu vám k tomuto tématu pomoci s něčím konkrétním?**";
    
    // Analyze query intent
    const isHowQuestion = message.includes('jak') || message.includes('how');
    const isWhatQuestion = message.includes('co ') || message.includes('what');
    const isWhereQuestion = message.includes('kde') || message.includes('where');
    const isWhyQuestion = message.includes('proč') || message.includes('why');
    
    // Generate context-aware response
    if (isHowQuestion) {
      return `${contextStart}${context}${contextEnd}
      
**🔄 Další kroky:**
- Potřebujete podrobnější návod?
- Máte konkrétní problém s implementací?
- Chcete příklady použití?`;
    }
    
    if (isWhatQuestion) {
      return `${contextStart}${context}${contextEnd}
      
**❓ Další otázky:**
- Chcete vědět více o konkrétních funkcích?
- Potřebujete příklady použití?
- Zajímají vás technické detaily?`;
    }
    
    if (isWhereQuestion) {
      return `${contextStart}${context}${contextEnd}
      
**📍 Navigace:**
- Potřebujete pomoc s orientací v aplikaci?
- Hledáte konkrétní funkci?
- Máte problém s přístupem?`;
    }
    
    if (isWhyQuestion) {
      return `${contextStart}${context}${contextEnd}
      
**🤔 Vysvětlení:**
- Potřebujete podrobnější odůvodnění?
- Zajímají vás výhody a benefity?
- Chcete porovnat s alternativami?`;
    }
    
    // Default response with smart context presentation
    return `${contextStart}${context}${contextEnd}
    
**🎯 Možné akce:**
- Zeptejte se na konkrétní detail
- Požádejte o praktický příklad
- Vyžádejte si návod krok za krokem`;
  };

  const generateDataBasedResponse = async (userMessage: string): Promise<string> => {
    try {
      // Call the Supabase Edge Function for LLM + RAG response
      const { data, error } = await supabase.functions.invoke('chatbot-rag', {
        body: {
          message: userMessage,
          user_id: userData?.user?.id,
          conversation_id: conversationId
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        throw error;
      }

      if (data && data.response) {
        return data.response;
      } else {
        throw new Error('No response from chatbot service');
      }
    } catch (error) {
      console.error('Error calling chatbot service:', error);
      
      // Fallback to local response generation
      return await generateLocalFallbackResponse(userMessage);
    }
  };

  const generateLocalFallbackResponse = async (userMessage: string): Promise<string> => {
    const message = userMessage.toLowerCase();
    
    // First try to search knowledge base
    const kbResult = await searchKnowledgeBase(userMessage);
    if (kbResult) {
      return await generateRAGResponse(userMessage, kbResult);
    }
    
    if (!userData) {
      return generateGuestResponse(userMessage);
    }

    // Prevent cycling responses by checking recent context
    if (message.includes('stav') && lastResponseContext.includes('stav')) {
      return `Váš aktuální stav jsem už zobrazil. Máte konkrétní otázku ohledně vašich dat nebo funkcí?

**Možné akce:**
- Nahrát nová data
- Vyzkoušet AI funkce  
- Vytvořit agenta
- Prozkoumat komunitu`;
    }

    // Context-aware responses based on user data
    if (message.includes('soubor') || message.includes('data') || message.includes('nahrát')) {
      if (userData.filesCount > 0) {
        return `Máte ${userData.filesCount} nahraných souborů (${userData.totalDataSize}).

**Další možnosti:**
📁 Nahrát další soubory  
🔍 Prohledat vaše data
⚡ Použít AI funkce na vaše soubory
🤖 Vytvořit agenta trénovaného na vašich datech`;
      } else {
        return `Zatím nemáte nahrané žádné soubory.

**Jak nahrát data:**
1. Přejděte do sekce "Nahrát data"
2. Vyberte soubory z počítače
3. Nebo vložte URL adresu/text
4. Data se automaticky zpracují pro AI funkce`;
      }
    }

    if (message.includes('agent') || message.includes('ai')) {
      const totalData = userData.filesCount + userData.urlsCount + userData.textsCount;
      if (totalData > 0) {
        return `S ${totalData} daty můžete vytvořit personalizovaného AI agenta!

**Výhody agenta s vašimi daty:**
🎯 Odpovídá na základě vašich informací
📚 Pracuje s vašimi dokumenty
💡 Poskytuje personalizované rady

**Jak vytvořit agenta:**
1. Jděte do sekce "AI Agenti"
2. Klikněte "Vytvořit nového agenta"  
3. Vyberte vaše data pro trénink
4. Definujte roli a chování agenta`;
      } else {
        return `Pro vytvoření užitečného AI agenta doporučuji nejdříve nahrát data.

**Typy dat pro agenty:**
📄 Dokumenty a texty
🔗 URL adresy webů
💼 Firemní materiály
📚 Znalostní báze

Po nahrání dat bude agent odpovídat na základě vašich informací!`;
      }
    }

    if (message.includes('funkc') || message.includes('co umí')) {
      if (userData.quickFunctionCount > 0) {
        const lastFunction = userData.recentActivity[0];
        return `Použili jste ${userData.quickFunctionCount} AI funkcí.

**Poslední aktivita:** ${lastFunction ? lastFunction.function_title : 'Žádná'}

**Dostupné funkce:**
⚡ Shrnutí textu
🔍 Analýza dokumentů  
💡 Generování nápadů
📊 Extrakce dat
🌐 Analýza webů

Chcete vyzkoušet novou funkci?`;
      } else {
        return `Zatím jste nevyzkoušeli žádné AI funkce!

**Rychlé funkce k vyzkoušení:**
⚡ **Shrnutí** - Shrňte dlouhé texty
🔍 **Analýza** - Analyzujte dokumenty
💡 **Brainstorming** - Generujte nápady
📊 **Extrakce** - Vytáhněte klíčové informace

Které funkce vás zajímají?`;
      }
    }

    // Default response with user's current status
    const totalData = userData.filesCount + userData.urlsCount + userData.textsCount;
    return `**Váš současný stav:**
📊 ${totalData} uložených položek dat
⚡ ${userData.quickFunctionCount} použitých AI funkcí
${userData.communityPostsCount > 0 ? `💬 ${userData.communityPostsCount} příspěvků v komunitě` : ''}

Co vás zajímá? Mohu pomoci s navigací, vysvětlit funkce nebo poradit další kroky.`;
  };

  const generateGuestResponse = async (message: string): Promise<string> => {
    const msg = message.toLowerCase();
    
    // Try knowledge base first for guests too
    const kbResult = await searchKnowledgeBase(message);
    if (kbResult) {
      return `${kbResult}

Pro personalizované odpovědi a přístup k vašim datům se prosím přihlaste.`;
    }
    
    if (msg.includes('jak') && (msg.includes('funguje') || msg.includes('platform'))) {
      return `**Jak funguje MAI platforma:**

🤖 **AI Agenti** - Vytvářejte personalizované AI asistenty
📁 **Správa dat** - Nahrajte a spravujte své dokumenty
⚡ **Rychlé funkce** - Jednoduché AI nástroje pro každodenní použití
💬 **Komunita** - Sdílejte zkušenosti s ostatními uživateli

**Začněte jednoduše:**
1. Registrace zdarma
2. Nahrání prvních dat
3. Vyzkoušení AI funkcí
4. Vytvoření vlastního agenta`;
    }

    if (msg.includes('agent') || msg.includes('ai')) {
      return `**Co jsou AI agenti na MAI:**

🎯 **Personalizovaní asistenti** - Trénovaní na vašich datech
📚 **Znalostní báze** - Odpovídají na základě vašich informací  
🔧 **Přizpůsobitelní** - Nastavíte jejich chování a roli
💼 **Praktické využití** - Pro firmu, studium nebo osobní potřeby

**Příklady agentů:**
- Firemní asistent pro dokumenty
- Studijní pomocník
- Osobní organizátor
- Technický poradce

Pro vytvoření se přihlaste a nahrajte svá data!`;
    }

    if (msg.includes('cena') || msg.includes('kolik') || msg.includes('zdarma')) {
      return `**Cenová struktura MAI:**

🆓 **Zdarma** - Základní funkce a omezené AI operace
💎 **Premium** - Rozšířené možnosti a více AI funkcí  
🏢 **Business** - Pro týmy a firmy

**Co je zdarma:**
- Registrace a základní funkce
- Omezený počet AI operací
- 1-3 AI agenti
- Základní správa dat

Pro detailní ceník se přihlaste nebo kontaktujte podporu.`;
    }

    return `Ahoj! 👋 Jsem AI asistent MAI platformy.

**Mohu vám pomoci s:**
❓ Informacemi o platformě
🤖 Vysvětlením AI agentů  
📱 Navigací a funkcemi
💡 Tipy na začátek

**Často kladené otázky:**
- "Jak funguje platforma?"
- "Co jsou AI agenti?"  
- "Kolik to stojí?"
- "Jak začít?"

Pro personalizované odpovědi se prosím přihlaste.`;
  };

  const saveConversation = async (newMessage: ChatMessageData) => {
    if (!userData?.user || !conversationId) return;

    try {
      const updatedMessages = [...messages, newMessage];
      await supabase
        .from('chat_conversations')
        .update({
          messages: updatedMessages.map(msg => ({
            content: msg.content,
            sender: msg.sender,
            timestamp: msg.timestamp.toISOString()
          }))
        })
        .eq('id', conversationId);
    } catch (error) {
      console.error('Error saving conversation:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: ChatMessageData = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Create conversation if user is logged in and none exists
    if (userData?.user && !conversationId) {
      try {
        const { data: conversation, error } = await supabase
          .from('chat_conversations')
          .insert({
            user_id: userData.user.id,
            messages: [userMessage].map(msg => ({
              content: msg.content,
              sender: msg.sender,
              timestamp: msg.timestamp.toISOString()
            }))
          })
          .select()
          .single();
          
        if (!error && conversation) {
          setConversationId(conversation.id);
        }
      } catch (error) {
        console.error('Error creating conversation:', error);
      }
    }

        try {
      let response: { content: string; context_used: boolean; sources: any[] };
      
      // Use Edge Function for both authenticated and guest users
      try {
        const { data, error } = await supabase.functions.invoke('chatbot-rag', {
          body: {
            message: userMessage.content,
            user_id: userData?.user?.id,
            conversation_id: conversationId
          }
        });

        if (error) throw error;
        
        // Extract response data including sources
        const responseData = data?.response || 'Omlouvám se, nepodařilo se mi vygenerovat odpověď.';
        const contextUsed = data?.context_used || false;
        const sources = data?.sources || [];
        
        response = { content: responseData, context_used: contextUsed, sources };
      } catch (edgeFunctionError) {
        console.error('Edge function failed, using fallback:', edgeFunctionError);
        
        // Fallback to local generation
        let fallbackResponse: string;
        if (userData) {
          fallbackResponse = await generateLocalFallbackResponse(userMessage.content);
        } else {
          fallbackResponse = await generateGuestResponse(userMessage.content);
        }
        response = { content: fallbackResponse, context_used: false, sources: [] };
      }

      // Simulate typing delay
      setTimeout(() => {
        const aiMessage: ChatMessageData = {
          id: (Date.now() + 1).toString(),
          content: response.content,
          sender: 'ai',
          timestamp: new Date(),
          context_used: response.context_used,
          sources: response.sources
        };
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
        
        // Save conversation
        saveConversation(aiMessage);
      }, 1000 + Math.random() * 1000);

    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: ChatMessageData = {
        id: (Date.now() + 1).toString(),
        content: 'Omlouvám se, došlo k chybě při generování odpovědi. Zkuste to prosím znovu.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setLastResponseContext('');
    setConversationId(null);
    if (userData) {
      loadUserData();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-40 ${
          isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Window - Increased width to 900px */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <Card className="w-[900px] h-[600px] shadow-2xl border-2 border-primary/20 bg-background/95 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary/5 rounded-t-lg">
              <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles className="h-4 w-4" />
                  </AvatarFallback>
                  </Avatar>
                <div>
                  <CardTitle className="text-lg">MAI Assistant</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {isLoadingData ? 'Načítám data...' : 'AI asistent s RAG - čte z vašich dokumentů'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetChat}
                  className="h-8 w-8 p-0 hover:bg-secondary"
                  title="Resetovat chat"
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0 hover:bg-secondary"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="p-0 h-[520px] flex flex-col">
              <ScrollArea className="flex-1 p-4">
                                <div className="space-y-4">
                  {messages.map((message) => (
                    <ChatMessageComponent key={message.id} message={message} />
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-secondary text-secondary-foreground rounded-lg px-4 py-3 text-sm mr-4">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                    )}
                  </div>
                <div ref={messagesEndRef} />
              </ScrollArea>
              
              <div className="p-4 border-t bg-background/50">
                <div className="flex space-x-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Napište svou otázku..."
                    className="flex-1"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="px-6"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}; 