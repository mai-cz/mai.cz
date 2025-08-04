import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Users, Brain, BarChart3, TestTube, Play } from "lucide-react";
import { WelcomeModal } from "@/components/onboarding/WelcomeModal";

interface DevToolsTabProps {
  onResetOnboarding: () => void;
}

export const DevToolsTab: React.FC<DevToolsTabProps> = ({ onResetOnboarding }) => {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  // Mock user pro testování welcome modal
  const mockUser = {
    id: 'admin-test-user',
    email: 'admin@test.com'
  };

  const handleOpenWelcomeModal = () => {
    setShowWelcomeModal(true);
  };

  const handleCloseWelcomeModal = () => {
    setShowWelcomeModal(false);
  };

  const resetWelcomeModalState = () => {
    // Reset localStorage pro různé uživatele
    const testUserIds = ['admin-test-user', 'test-user', 'demo-user'];
    testUserIds.forEach(userId => {
      localStorage.removeItem(`welcome_modal_shown_${userId}`);
    });
    
    // Reset pro aktuálního uživatele pokud existuje
    const authData = localStorage.getItem('sb-kgpqhilboyjtgqhayvcr-auth-token');
    if (authData) {
      try {
        const parsed = JSON.parse(authData);
        const currentUserId = parsed?.user?.id;
        if (currentUserId) {
          localStorage.removeItem(`welcome_modal_shown_${currentUserId}`);
        }
      } catch (e) {
        console.log('Could not parse auth data for welcome modal reset');
      }
    }
    
    console.log('Welcome modal state reset for testing');
  };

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

              <div className="p-4 border rounded-lg bg-muted/50">
                <h4 className="font-medium mb-2 text-foreground">Welcome Modal Test</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Otestujte welcome modal, který se zobrazuje po dokončení onboardingu. Otevře se v aktuálním theme (light/dark).
                </p>
                <div className="space-y-2">
                  <Button 
                    onClick={handleOpenWelcomeModal}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Otevřít Welcome Modal
                  </Button>
                  <Button 
                    onClick={resetWelcomeModalState}
                    variant="outline"
                    className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900/20"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Reset Welcome Modal stavu
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Welcome Modal for testing */}
      {showWelcomeModal && (
        <WelcomeModal
          user={mockUser}
          onClose={handleCloseWelcomeModal}
        />
      )}
    </div>
  );
}; 