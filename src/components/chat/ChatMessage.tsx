import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText, Copy } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface ChatSource {
  title: string;
  url?: string;
}

interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    sender: 'user' | 'ai';
    timestamp: Date;
    sources?: ChatSource[];
    context_used?: boolean;
  };
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { toast } = useToast();

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Zkopírováno",
        description: "Text byl zkopírován do schránky",
      });
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  return (
    <div
      className={`flex ${
        message.sender === 'user' ? 'justify-end' : 'justify-start'
      }`}
    >
      <div
        className={`max-w-[85%] rounded-lg px-4 py-3 text-sm relative group ${
          message.sender === 'user'
            ? 'bg-primary text-primary-foreground ml-4'
            : 'bg-secondary text-secondary-foreground mr-4'
        }`}
      >
        {/* Copy button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(message.content)}
          className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Copy className="h-3 w-3" />
        </Button>

        {/* Message content */}
        <div className="whitespace-pre-wrap pr-8">
          {message.content}
        </div>

        {/* RAG indicator and sources */}
        {message.sender === 'ai' && message.context_used && (
          <div className="mt-3 pt-2 border-t border-current/20">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                📚 RAG
              </Badge>
              <span className="text-xs opacity-70">
                Odpověď vygenerována na základě znalostní báze
              </span>
            </div>
            
            {message.sources && message.sources.length > 0 && (
              <div className="space-y-1">
                <div className="text-xs font-medium opacity-80">
                  Zdroje:
                </div>
                {message.sources.map((source, index) => (
                  <div key={index} className="flex items-center space-x-2 text-xs">
                    <FileText className="h-3 w-3 opacity-60" />
                    <span className="flex-1 opacity-70">{source.title}</span>
                    {source.url && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(source.url, '_blank')}
                        className="h-4 w-4 p-0 opacity-60 hover:opacity-100"
                      >
                        <ExternalLink className="h-2 w-2" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs opacity-50 mt-2">
          {message.timestamp.toLocaleTimeString('cs-CZ', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </div>
    </div>
  );
}; 