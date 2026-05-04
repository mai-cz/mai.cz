import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Send, Sparkles, Loader2, MessageCircle, Database } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import type { TestChatMessage, DataContextChatResponse } from '@/types/brand-memory';
import ReactMarkdown from 'react-markdown';

interface TestChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TestChatDialog({ open, onOpenChange }: TestChatDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<TestChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [contextInfo, setContextInfo] = useState<DataContextChatResponse['context_used'] | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "Jaké produkty nebo služby nabízím?",
    "V jakém stylu komunikuji?",
    "Kdo je má cílová skupina?",
    "Řekni mi víc o mých datech"
  ];

  const handleSend = async () => {
    if (!input.trim() || !user?.id) return;

    const userMessage: TestChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const { data, error } = await supabase.functions.invoke('data-context-chat', {
        body: {
          user_id: user.id,
          message: userMessage.content,
          conversation_history: conversationHistory
        }
      });

      if (error) throw error;

      if (!data.success) {
        throw new Error(data.error || 'Nepodařilo se získat odpověď');
      }

      const assistantMessage: TestChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString(),
        sources: data.sources
      };

      setMessages(prev => [...prev, assistantMessage]);
      setContextInfo(data.context_used);

    } catch (err: any) {
      console.error('Chat error:', err);
      toast({
        title: "Chyba v chatu",
        description: err.message || 'Nepodařilo se získat odpověď',
        variant: "destructive"
      });

      const errorMessage: TestChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Omlouvám se, vyskytla se chyba. Zkuste to prosím znovu.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center shadow-sm">
                <MessageCircle className="h-5 w-5 text-white dark:text-gray-900" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-950 dark:text-white">Test AI Chat</DialogTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Ověřte, že AI rozumí vašim nahraným datům
                </p>
              </div>
            </div>
            {contextInfo && (
              <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                <Database className="h-3 w-3 mr-1" />
                {contextInfo.files_count + contextInfo.urls_count + contextInfo.texts_count} zdrojů
              </Badge>
            )}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50 dark:bg-gray-900">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Sparkles className="h-8 w-8 text-white dark:text-gray-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-950 dark:text-white mb-2">Vyzkoušejte AI chat</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Zeptejte se na cokoliv z vašich nahraných dat
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-xl mx-auto">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(question)}
                    className="text-left px-4 py-3 text-sm bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 transition-all hover:shadow-sm text-gray-700 dark:text-gray-300"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-gray-950 dark:bg-white text-white dark:text-gray-950 shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-sm'
                }`}
              >
                {message.role === 'assistant' ? (
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm">{message.content}</p>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-gray-950 dark:text-white" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">AI přemýšlí...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 px-6 py-4 bg-white dark:bg-gray-900">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Napište svou otázku... (Enter = odeslat, Shift+Enter = nový řádek)"
              className="resize-none min-h-[60px] max-h-[120px] border-gray-200 dark:border-gray-800 focus:ring-gray-950 dark:focus:ring-white"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              size="lg"
              className="px-6 bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Chat používá vaše nahrané soubory, texty a AI profil jako kontext
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
