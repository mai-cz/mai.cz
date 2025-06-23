import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, BookOpen, Settings, MessageSquare, BarChart3 } from "lucide-react";

export const ChatbotTab: React.FC = () => {
  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow border">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 dark:from-agent-blue/20 dark:to-agent-purple/20 rounded-t-lg">
          <CardTitle className="text-lg font-bold text-agent-blue">Nastavení Chatbota</CardTitle>
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground"
            size="sm"
          >
            <Settings className="w-4 h-4 mr-2" />
            Upravit nastavení
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Testovat chatbota
            </Button>
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Statistiky konverzací
            </Button>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Konfigurace</h3>
            <p className="text-muted-foreground">Chatbot konfigurace bude brzy k dispozici.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 