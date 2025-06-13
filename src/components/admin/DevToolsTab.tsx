import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Users, Brain, BarChart3 } from "lucide-react";

interface DevToolsTabProps {
  onResetOnboarding: () => void;
}

export const DevToolsTab: React.FC<DevToolsTabProps> = ({ onResetOnboarding }) => {
  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-agent-blue flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Vývojářské nástroje
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Onboarding Test */}
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Users className="w-5 h-5 mr-2 text-agent-purple" /> 
                  Onboarding Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">
                  Testování úvodního wizardu s personalizačními otázkami
                </p>
                <Button 
                  onClick={onResetOnboarding}
                  className="w-full bg-agent-purple hover:bg-agent-purple/90 text-white"
                >
                  Spustit Onboarding Test
                </Button>
                <p className="text-xs text-gray-400 mt-2">
                  Resetuje onboarding stav a spustí wizard pro testování
                </p>
              </CardContent>
            </Card>

            {/* AI Debug Console - Coming Soon */}
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow opacity-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-gray-400" /> 
                  AI Debug Console
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">
                  Debug nástroje pro AI personalizaci (coming soon)
                </p>
                <Button 
                  disabled
                  className="w-full"
                  variant="outline"
                >
                  Brzy dostupné
                </Button>
              </CardContent>
            </Card>

            {/* Analytics Preview - Coming Soon */}
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow opacity-50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-gray-400" /> 
                  Analytics Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">
                  Náhled personalizačních dat uživatelů (coming soon)
                </p>
                <Button 
                  disabled
                  className="w-full"
                  variant="outline"
                >
                  Brzy dostupné
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 