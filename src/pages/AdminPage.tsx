import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { useUserRoles } from "@/hooks/useUserRoles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserManagement from "@/components/admin/UserManagement";
import { NewsManagement } from "@/components/admin/NewsManagement";
import AgentManagement from "@/components/admin/AgentManagement";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { ErrorLogsManagement } from "@/components/admin/ErrorLogsManagement";
import { TopActiveUsersCard } from "@/components/admin/TopActiveUsersCard";
import { useAdminStats } from "@/hooks/useAdminStats";
import AutomationAnalysisListAdmin from "@/components/admin/AutomationAnalysisListAdmin";
import TestManagement from "@/components/admin/TestManagement";
import NotificationManagement from "@/components/admin/NotificationManagement";
import { AdminLoadingSimple } from "@/components/ui/admin-loading";

// Import new modular components
import { AdminNavigation, type AdminTab } from "@/components/admin/AdminNavigation";
import { StatsCards } from "@/components/admin/StatsCards";
import { AdminCharts } from "@/components/admin/AdminCharts";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { DevToolsTab } from "@/components/admin/DevToolsTab";
import { AcademyTab } from "@/components/admin/AcademyTab";
import { CommunityTab } from "@/components/admin/CommunityTab";
import { ChatbotTab } from "@/components/admin/ChatbotTab";
import AdminMessagesManagement from "@/components/admin/AdminMessagesManagement";
import RoadmapBacklogManagement from "@/components/admin/RoadmapBacklogManagement";
import { EmailSubscriptionsManagement } from "@/components/admin/EmailSubscriptionsManagement";
import { CreditsManagement } from "@/components/admin/CreditsManagement";
import { useAdminData } from "@/hooks/useAdminData";

const AdminPage = () => {
  const { isAdmin, isLoading } = useUserRoles();
  const { toast } = useToast();
  const [showOnboardingTest, setShowOnboardingTest] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  
  // Use the new custom hook for admin data
  const {
    stats,
    isLoadingStats,
    userRegistrations,
    communityPosts,
    newsPerDay,
    topActiveUsers,
    landingPageViewsPerDay,
    refetchData
  } = useAdminData();
  
  const { topActiveUsers: adminTopUsers, quickFunctionsToday, isLoading: isLoadingAdminStats } = useAdminStats();



  // Funkce pro reset a test onboarding wizardu
  const resetOnboardingForTesting = async () => {
    try {
      // Reset onboarding stavu v localStorage pro testování
      // Note: In production, this would use actual user ID
      const testUserId = 'admin-test';
      localStorage.removeItem(`onboarding_shown_${testUserId}`);
      localStorage.removeItem(`user_session_${testUserId}`);
      
      // Spuštění onboarding wizardu
      setShowOnboardingTest(true);

      toast({
        title: "Onboarding test spuštěn",
        description: "Onboarding wizard byl spuštěn pro testování.",
      });
    } catch (error) {
      console.error("Error starting onboarding test:", error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se spustit onboarding test.",
        variant: "destructive",
      });
    }
  };

  // Zobrazení načítání
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <AdminLoadingSimple />
        <Footer />
      </div>
    );
  }

  // Zobrazení načítání admin dat
  if (isLoadingStats && isLoadingAdminStats) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow bg-background">
          <div className="container py-10 px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent">Admin Dashboard</h1>
              <p className="text-lg text-muted-foreground">Rychlý přehled o dění v systému a správě obsahu</p>
            </div>
            <AdminNavigation 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            <div className="text-center py-20">
              <div className="h-16 w-16 border-4 border-gray-200 rounded-full animate-spin border-t-blue-600 mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Načítám data...</h3>
              <p className="text-muted-foreground">Připravuji statistiky a grafy</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Přesměrování pokud není admin
  if (!isAdmin) {
    console.log('User is not admin, redirecting to home');
    return <Navigate to="/" replace />;
  }

  return (
    <>
      {showOnboardingTest && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Test Onboarding Wizardu</h2>
                <Button 
                  variant="outline" 
                  onClick={() => setShowOnboardingTest(false)}
                >
                  Zavřít test
                </Button>
              </div>
              <OnboardingWizard 
                user={{ id: 'admin-test' }}
                onComplete={() => {
                  setShowOnboardingTest(false);
                  toast({
                    title: "Test dokončen",
                    description: "Onboarding wizard byl úspěšně dokončen.",
                  });
                }}
              />
            </div>
          </div>
        </div>
      )}
      
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow bg-background">
          <div className="container py-10 px-4 sm:px-6 lg:px-8">
            {/* Headline */}
            <div className="mb-10 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent">Admin Dashboard</h1>
              <p className="text-lg text-muted-foreground">Rychlý přehled o dění v systému a správě obsahu</p>
            </div>

            {/* Navigation Tabs */}
            <AdminNavigation 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />

            {/* Dev Tools Tab */}
            {activeTab === 'dev-tools' && (
              <DevToolsTab onResetOnboarding={resetOnboardingForTesting} />
            )}

            {activeTab === 'overview' && (
              <AdminOverview
                stats={stats}
                isLoadingStats={isLoadingStats}
                userRegistrations={userRegistrations}
                communityPosts={communityPosts}
                newsPerDay={newsPerDay}
                landingPageViewsPerDay={landingPageViewsPerDay}
                topActiveUsers={topActiveUsers}
                quickFunctionsToday={quickFunctionsToday}
                adminTopUsers={adminTopUsers}
                isLoadingAdminStats={isLoadingAdminStats}
              />
            )}

            {activeTab === 'users' && (
              <div className="mb-16">
                <Card className="rounded-2xl shadow border">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-agent-blue">Správa uživatelů</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <UserManagement />
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'credits' && (
              <div className="mb-16">
                <CreditsManagement />
              </div>
            )}

            {activeTab === 'news' && (
              <div className="mb-16">
                <NewsManagement />
              </div>
            )}

            {activeTab === 'agents' && (
              <div className="mb-16">
                <AgentManagement />
              </div>
            )}

            {activeTab === 'academy' && <AcademyTab />}

            {activeTab === 'community' && <CommunityTab />}

            {activeTab === 'automation' && (
              <div className="mb-16">
                <AutomationAnalysisListAdmin />
              </div>
            )}

            {activeTab === 'tests' && (
              <div className="mb-16">
                <TestManagement />
              </div>
            )}

            {activeTab === 'quick-functions' && (
              <div className="mb-16">
                <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-gray-600 dark:text-gray-400">Quick Functions byly nahrazeny AI Studiem</p>
                </div>
              </div>
            )}

            {activeTab === 'chatbot' && <ChatbotTab />}

            {activeTab === 'error-logs' && (
              <div className="mb-16">
                <ErrorLogsManagement />
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="mb-16">
                <AdminMessagesManagement />
              </div>
            )}

            {activeTab === 'email-subscriptions' && (
              <div className="mb-16">
                <EmailSubscriptionsManagement />
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="mb-16">
                <NotificationManagement />
              </div>
            )}

            {activeTab === 'roadmap' && (
              <div className="mb-16">
                <RoadmapBacklogManagement />
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AdminPage;
