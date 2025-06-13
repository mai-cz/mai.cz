import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, BookOpen, Settings } from "lucide-react";

export const ChatbotTab: React.FC = () => {
  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow-md mb-8">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
          <CardTitle className="text-xl font-bold text-agent-blue">Konfigurace Chatbota</CardTitle>
          <Button 
            onClick={() => window.open('/admin/chatbot-config', '_blank')}
            className="bg-gray-800 hover:bg-gray-700 text-white"
          >
            <Brain className="w-4 h-4 mr-2" /> Otevřít konfiguraci
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-agent-blue" /> Znalostní báze
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Spravujte obsah pro RAG systém chatbota</p>
                <Button 
                  onClick={() => window.open('/admin/chatbot-config', '_blank')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Spravovat znalostní bázi
                </Button>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-agent-purple" /> Konfigurace AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Nastavte chování a parametry chatbota</p>
                <Button 
                  onClick={() => window.open('/admin/chatbot-config', '_blank')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Konfigurace AI
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 