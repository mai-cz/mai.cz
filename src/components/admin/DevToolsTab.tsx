import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Users, Brain, BarChart3, TestTube } from "lucide-react";

interface DevToolsTabProps {
  onResetOnboarding: () => void;
}

export const DevToolsTab: React.FC<DevToolsTabProps> = ({ onResetOnboarding }) => {
  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow border">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-agent-blue">Dev Tools & Testing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Test nástroje</h3>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg bg-muted/50">
                <h4 className="font-medium mb-2 text-foreground">Onboarding Wizard Test</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Otestujte onboarding flow pro nové uživatele. Toto resetuje stav onboardingu a spustí ho znovu.
                </p>
                <Button 
                  onClick={onResetOnboarding}
                  className="w-full bg-agent-purple hover:bg-agent-purple/90 text-white"
                >
                  <TestTube className="w-4 h-4 mr-2" />
                  Spustit test onboardingu
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg bg-muted/50">
                <h4 className="font-medium mb-2 text-foreground">Quick Functions Onboarding Test</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Otestujte onboarding modál pro rychlé funkce. Toto resetuje stav a spustí ho znovu.
                </p>
                <Button 
                  onClick={() => {
                    // Redirect to quick functions page with reset parameter
                    window.location.href = '/dashboard/rychle-funkce?resetQuickFunctionsOnboarding=true';
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <TestTube className="w-4 h-4 mr-2" />
                  Spustit test Quick Functions onboardingu
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 