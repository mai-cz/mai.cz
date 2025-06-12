import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserManagement from "@/components/admin/UserManagement";
import { NewsManagement } from "@/components/admin/NewsManagement";
import AgentManagement from "@/components/admin/AgentManagement";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Users, BarChart3, Radio, MessageCircle, Newspaper, Bot, BookOpen, Book, MessagesSquare, Eye, Brain, TestTube, Zap, Settings, Bell } from "lucide-react";
import { ChartContainer } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { useNavigate } from "react-router-dom";
import CourseListAdmin from "@/components/admin/CourseListAdmin";
import CommunityPostListAdmin from "@/components/admin/CommunityPostListAdmin";
import AutomationAnalysisListAdmin from "@/components/admin/AutomationAnalysisListAdmin";
import TestManagement from "@/components/admin/TestManagement";
import QuickFunctionManagement from "@/components/admin/QuickFunctionManagement";
import NotificationManagement from "@/components/admin/NotificationManagement";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { useToast } from "@/hooks/use-toast";

interface AdminStats {
  totalUsers: number;
  totalAdmins: number;
  newUsersToday: number;
  onlineUsers: number;
  communityPostsWeek: number;
  newsToday: number;
  uniqueSessions: number;
  landingPageViewsToday: number;
  courseViewsToday: number;
  newsViewsToday: number;
}

const AdminPage = () => {
  const { isAdmin, isLoading } = useUserRoles();
  const { toast } = useToast();
  const [showOnboardingTest, setShowOnboardingTest] = useState(false);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalAdmins: 0,
    newUsersToday: 0,
    onlineUsers: 0,
    communityPostsWeek: 0,
    newsToday: 0,
    uniqueSessions: 0,
    landingPageViewsToday: 0,
    courseViewsToday: 0,
    newsViewsToday: 0,
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [userRegistrations, setUserRegistrations] = useState<any[]>([]);
  const [communityPosts, setCommunityPosts] = useState<any[]>([]);
  const [newsPerDay, setNewsPerDay] = useState<any[]>([]);
  const [topActiveUsers, setTopActiveUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'news' | 'agents' | 'academy' | 'community' | 'automation' | 'tests' | 'quick-functions' | 'chatbot' | 'notifications' | 'dev-tools'>('overview');
  const navigate = useNavigate();
  const [landingPageViewsPerDay, setLandingPageViewsPerDay] = useState<any[]>([]);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
      fetchChartData();
    }
  }, [isAdmin]);

  const fetchStats = async () => {
    try {
      setIsLoadingStats(true);

      // Get all users with their roles
      const { data: usersData, error: usersError } = await supabase
        .from('user_roles')
        .select('*')
        .order('created_at', { ascending: false });

      if (usersError) throw usersError;

      // Get total users count
      const { count: totalUsers, error: totalUsersError } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true });

      if (totalUsersError) throw totalUsersError;

      // Get total admins count
      const totalAdmins = usersData?.filter(user => user.role === 'admin').length || 0;

      // Get new users today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const newUsersToday = usersData?.filter(user => 
        new Date(user.created_at || '') >= today
      ).length || 0;

      // Get number of online users (from presence channel)
      let onlineUsers = 0;
      try {
        const presenceRes = await fetch('https://rfqtmyzhzfibmtxuzgpl.supabase.co/realtime/v1/presence/online-users', {
          headers: {
            apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmcXRteXpoemZpYm10eHV6Z3BsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY4NDc5ODIsImV4cCI6MjA2MjQyMzk4Mn0.4Tb0vI1TxEI6QakmaXVozgEpni8f9cMGOn5J9FNOQP8',
          },
        });
        if (presenceRes.ok) {
          const presenceData = await presenceRes.json();
          onlineUsers = presenceData?.users?.length || 0;
        }
      } catch (e) {
        // fallback: 0
      }

      // Get number of community posts in the last 7 days
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const { count: communityPostsWeek } = await supabase
        .from('community_posts')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', weekAgo.toISOString());

      // Get number of news (scraped_articles) added today
      const { count: scrapedNewsToday } = await supabase
        .from('scraped_articles')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Get number of news (news_articles) added today
      const { count: manualNewsToday } = await supabase
        .from('news_articles')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Get number of landing page visits today (all visits, not just unique sessions)
      const todayDate = new Date();
      todayDate.setHours(0, 0, 0, 0);
      const { count: landingPageViewsToday, error: landingPageViewsTodayError } = await supabase
        .from('landing_page_views')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', todayDate.toISOString());
      if (landingPageViewsTodayError) throw landingPageViewsTodayError;

      // Get number of course views today
      const { count: courseViewsToday, error: courseViewsTodayError } = await supabase
        .from('views')
        .select('*', { count: 'exact', head: true })
        .eq('entity_type', 'course')
        .gte('created_at', todayDate.toISOString());
      if (courseViewsTodayError) throw courseViewsTodayError;

      // Get number of news article views today
      const { count: newsViewsToday, error: newsViewsTodayError } = await supabase
        .from('views')
        .select('*', { count: 'exact', head: true })
        .eq('entity_type', 'news_article')
        .gte('created_at', todayDate.toISOString());
      if (newsViewsTodayError) throw newsViewsTodayError;

      setStats({
        totalUsers: totalUsers || 0,
        totalAdmins: totalAdmins,
        newUsersToday: newUsersToday,
        onlineUsers: onlineUsers,
        communityPostsWeek: communityPostsWeek || 0,
        newsToday: (scrapedNewsToday || 0) + (manualNewsToday || 0),
        uniqueSessions: landingPageViewsToday || 0,
        landingPageViewsToday: landingPageViewsToday || 0,
        courseViewsToday: courseViewsToday || 0,
        newsViewsToday: newsViewsToday || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoadingStats(false);
    }
  };

  const fetchChartData = async () => {
    // 1. Registrace uživatelů za posledních 30 dní
    const registrationsRes = await supabase
      .from('user_roles')
      .select('created_at')
      .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());
    const registrations = registrationsRes.data || [];
    const registrationsByDay: Record<string, number> = {};
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      const key = d.toISOString().slice(0, 10);
      registrationsByDay[key] = 0;
    }
    registrations.forEach((r: any) => {
      const day = r.created_at.slice(0, 10);
      if (registrationsByDay[day] !== undefined) registrationsByDay[day]++;
    });
    setUserRegistrations(Object.entries(registrationsByDay).map(([date, count]) => ({ date, count })));

    // 2. Příspěvky v komunitě za posledních 30 dní
    const postsRes = await supabase
      .from('community_posts')
      .select('created_at')
      .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());
    const posts = postsRes.data || [];
    const postsByDay: Record<string, number> = {};
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      const key = d.toISOString().slice(0, 10);
      postsByDay[key] = 0;
    }
    posts.forEach((p: any) => {
      const day = p.created_at.slice(0, 10);
      if (postsByDay[day] !== undefined) postsByDay[day]++;
    });
    setCommunityPosts(Object.entries(postsByDay).map(([date, count]) => ({ date, count })));

    // 3. Novinky za posledních 30 dní
    const fromDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const [scrapedRes, manualRes] = await Promise.all([
      supabase.from('scraped_articles').select('created_at').gte('created_at', fromDate),
      supabase.from('news_articles').select('created_at').gte('created_at', fromDate),
    ]);
    const scraped = scrapedRes.data || [];
    const manual = manualRes.data || [];
    const newsByDay: Record<string, number> = {};
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      const key = d.toISOString().slice(0, 10);
      newsByDay[key] = 0;
    }
    scraped.forEach((n: any) => {
      const day = n.created_at.slice(0, 10);
      if (newsByDay[day] !== undefined) newsByDay[day]++;
    });
    manual.forEach((n: any) => {
      const day = n.created_at.slice(0, 10);
      if (newsByDay[day] !== undefined) newsByDay[day]++;
    });
    setNewsPerDay(Object.entries(newsByDay).map(([date, count]) => ({ date, count })));

    // 5. Top 5 nejaktivnějších uživatelů za poslední měsíc
    const postsWithUserRes = await supabase
      .from('community_posts')
      .select('user_id, author_name, created_at')
      .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());
    const postsWithUser = postsWithUserRes.data || [];
    const userActivity: Record<string, { name: string; count: number }> = {};
    postsWithUser.forEach((p: any) => {
      if (!userActivity[p.user_id]) userActivity[p.user_id] = { name: p.author_name, count: 0 };
      userActivity[p.user_id].count++;
    });
    const topUsers = Object.values(userActivity)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    setTopActiveUsers(topUsers);

    // 4. Návštěvy landing page za posledních 30 dní
    const fromDateLanding = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    fromDateLanding.setHours(0, 0, 0, 0);
    const { data: landingViewsData, error: landingViewsError } = await supabase
      .from('landing_page_views')
      .select('created_at')
      .gte('created_at', fromDateLanding.toISOString());
    if (landingViewsError) {
      setLandingPageViewsPerDay([]);
    } else {
      // Vytvořím pole s 30 dny zpět
      const viewsByDay: Record<string, number> = {};
      for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(d.getDate() - (29 - i));
        const key = d.toISOString().slice(0, 10);
        viewsByDay[key] = 0;
      }
      (landingViewsData || []).forEach((v: any) => {
        const day = v.created_at.slice(0, 10);
        if (viewsByDay[day] !== undefined) viewsByDay[day]++;
      });
      setLandingPageViewsPerDay(Object.entries(viewsByDay).map(([date, count]) => ({ date, count })));
    }
  };

  // Funkce pro reset a test onboarding wizardu
  const resetOnboardingForTesting = async () => {
    try {
      // Reset onboarding stavu v localStorage pro testování
      localStorage.removeItem('onboarding_completed');
      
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
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Ověřuji oprávnění...</p>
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
        <main className="flex-grow bg-gray-50/60">
          <div className="container py-10 px-4 sm:px-6 lg:px-8">
            {/* Headline */}
            <div className="mb-10 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-agent-blue to-agent-purple bg-clip-text text-transparent">Admin Dashboard</h1>
              <p className="text-lg text-gray-600">Rychlý přehled o dění v systému a správě obsahu</p>
            </div>

            {/* Navigation Tabs */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  variant={activeTab === 'overview' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('overview')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Přehled
                </Button>
                <Button 
                  variant={activeTab === 'users' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('users')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Uživatelé
                </Button>
                <Button 
                  variant={activeTab === 'news' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('news')}
                >
                  <Newspaper className="w-4 h-4 mr-2" />
                  Novinky
                </Button>
                <Button 
                  variant={activeTab === 'agents' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('agents')}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  AI Agenti
                </Button>
                <Button 
                  variant={activeTab === 'academy' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('academy')}
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Akademie
                </Button>
                <Button 
                  variant={activeTab === 'community' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('community')}
                >
                  <MessagesSquare className="w-4 h-4 mr-2" />
                  Komunita
                </Button>
                <Button 
                  variant={activeTab === 'automation' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('automation')}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Automatizace
                </Button>
                <Button 
                  variant={activeTab === 'tests' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('tests')}
                >
                  <TestTube className="w-4 h-4 mr-2" />
                  Testy
                </Button>
                <Button 
                  variant={activeTab === 'quick-functions' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('quick-functions')}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Rychlé funkce
                </Button>
                <Button 
                  variant={activeTab === 'chatbot' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('chatbot')}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Chatbot
                </Button>
                <Button 
                  variant={activeTab === 'notifications' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('notifications')}
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Notifikace
                </Button>
                <Button 
                  variant={activeTab === 'dev-tools' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('dev-tools')}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Dev Tools
                </Button>
              </div>
            </div>

            {/* Dev Tools Tab */}
            {activeTab === 'dev-tools' && (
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
                            onClick={resetOnboardingForTesting}
                            className="w-full bg-agent-purple hover:bg-agent-purple/90 text-white"
                          >
                            Spustit Onboarding Test
                          </Button>
                          <p className="text-xs text-gray-400 mt-2">
                            Resetuje onboarding stav a spustí wizard pro testování
                          </p>
                        </CardContent>
                      </Card>

                      {/* Placeholder pro další dev tools */}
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
            )}

            {activeTab === 'overview' && (
              <>
                {/* Statistika - přehledové boxy */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 mb-8">
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Newspaper className="h-7 w-7 text-agent-red mb-2" />
                    <div className="text-3xl font-extrabold text-agent-red">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.newsToday}</div>
                    <div className="text-xs text-gray-500 mt-1">Novinky dnes</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <BarChart3 className="h-7 w-7 text-agent-blue mb-2" />
                    <div className="text-3xl font-extrabold text-agent-blue">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.newUsersToday}</div>
                    <div className="text-xs text-gray-500 mt-1">Registrace dnes</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Radio className="h-7 w-7 text-green-500 mb-2" />
                    <div className="text-3xl font-extrabold text-green-600">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.onlineUsers}</div>
                    <div className="text-xs text-gray-500 mt-1">Online</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Users className="h-7 w-7 text-gray-700 mb-2" />
                    <div className="text-3xl font-extrabold text-gray-800">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.totalUsers}</div>
                    <div className="text-xs text-gray-500 mt-1">Celkem uživatelů</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <MessageCircle className="h-7 w-7 text-agent-blue mb-2" />
                    <div className="text-3xl font-extrabold text-agent-blue">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.communityPostsWeek}</div>
                    <div className="text-xs text-gray-500 mt-1">Příspěvky (týden)</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Shield className="h-7 w-7 text-agent-purple mb-2" />
                    <div className="text-3xl font-extrabold text-agent-purple">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.totalAdmins}</div>
                    <div className="text-xs text-gray-500 mt-1">Administrátoři</div>
                  </div>
                </div>

                {/* Zhlédnutí - nový řádek s kostkami pro zhlédnutí */}
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 mb-12">
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Eye className="h-7 w-7 text-agent-orange mb-2" />
                    <div className="text-3xl font-extrabold text-agent-orange">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.landingPageViewsToday}</div>
                    <div className="text-xs text-gray-500 mt-1">Návštěvy webu dnes</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Eye className="h-7 w-7 text-agent-purple mb-2" />
                    <div className="text-3xl font-extrabold text-agent-purple">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.courseViewsToday}</div>
                    <div className="text-xs text-gray-500 mt-1">Zhlédnutí kurzů dnes</div>
                  </div>
                  <div className="rounded-2xl bg-white shadow p-6 flex flex-col items-center">
                    <Eye className="h-7 w-7 text-agent-red mb-2" />
                    <div className="text-3xl font-extrabold text-agent-red">{isLoadingStats ? <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" /> : stats.newsViewsToday}</div>
                    <div className="text-xs text-gray-500 mt-1">Zhlédnutí novinek dnes</div>
                  </div>
                </div>

                {/* Grafy */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                  <Card className="rounded-2xl shadow bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-agent-blue">Registrace (30 dní)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={userRegistrations} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                          <YAxis allowDecimals={false} fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl shadow bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-agent-purple">Příspěvky v komunitě (30 dní)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={communityPosts} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                          <YAxis allowDecimals={false} fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl shadow bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-agent-red">Novinky (30 dní)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={newsPerDay} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                          <YAxis allowDecimals={false} fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl shadow bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-agent-orange">Návštěvy landing page (30 dní)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={landingPageViewsPerDay} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                          <YAxis allowDecimals={false} fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#f59e42" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Top aktivní uživatelé */}
                <div className="mb-12">
                  <Card className="rounded-2xl shadow bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-green-600">Top 5 nejaktivnějších uživatelů (měsíc)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="divide-y divide-gray-100">
                        {topActiveUsers.length === 0 ? (
                          <div className="text-gray-400 py-6 text-center">Žádná data</div>
                        ) : (
                          topActiveUsers.map((user, idx) => (
                            <div key={user.name} className="flex items-center justify-between py-3 px-2">
                              <div className="flex items-center gap-3">
                                <span className="text-lg font-bold text-gray-700">{idx + 1}.</span>
                                <span className="font-semibold text-gray-900">{user.name || 'Neznámý uživatel'}</span>
                              </div>
                              <span className="text-base font-bold text-green-600">{user.count}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Přehled statistik */}
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>Přehled</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div>
                        <div className="text-2xl font-bold">{stats.totalUsers}</div>
                        <div className="text-gray-500">Uživatelů</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.totalAdmins}</div>
                        <div className="text-gray-500">Adminů</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.newsToday}</div>
                        <div className="text-gray-500">Novinek dnes</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{stats.uniqueSessions}</div>
                        <div className="text-gray-500">Návštěv webu</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {activeTab === 'users' && (
              <div className="mb-16">
                <Card className="rounded-2xl shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-agent-blue">Správa uživatelů</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <UserManagement />
                  </CardContent>
                </Card>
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

            {activeTab === 'academy' && (
              <div className="mb-16">
                <Card className="rounded-2xl shadow-md mb-8">
                  <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
                    <CardTitle className="text-xl font-bold text-agent-blue">Správa akademie</CardTitle>
                    <Button 
                      onClick={() => navigate('/akademie')}
                      className="bg-gray-800 hover:bg-gray-700 text-white"
                    >
                      <BookOpen className="w-4 h-4 mr-2" /> Přejít do akademie
                    </Button>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            <Book className="w-5 h-5 mr-2 text-agent-blue" /> Kurzy
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-500 mb-4">Správa kurzů, sekcí a lekcí v akademii</p>
                          <Button 
                            onClick={() => navigate('/akademie')}
                            className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                          >
                            Spravovat kurzy
                          </Button>
                        </CardContent>
                      </Card>
                      <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            <BookOpen className="w-5 h-5 mr-2 text-agent-purple" /> Materiály
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-500 mb-4">Správa studijních materiálů a návodů</p>
                          <Button 
                            onClick={() => navigate('/akademie')}
                            className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                          >
                            Spravovat materiály
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
                {/* Course List */}
                <Card className="rounded-2xl shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-agent-blue">Existující kurzy</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CourseListAdmin />
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'community' && (
              <div className="mb-16">
                <Card className="rounded-2xl shadow-md mb-8">
                  <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
                    <CardTitle className="text-xl font-bold text-agent-blue">Správa komunity</CardTitle>
                    <Button 
                      onClick={() => navigate('/komunita')}
                      className="bg-gray-800 hover:bg-gray-700 text-white"
                    >
                      <MessagesSquare className="w-4 h-4 mr-2" /> Přejít do komunity
                    </Button>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            <MessageCircle className="w-5 h-5 mr-2 text-agent-blue" /> Příspěvky
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-500 mb-4">Správa příspěvků a komentářů v komunitě</p>
                          <Button 
                            onClick={() => navigate('/komunita')}
                            className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                          >
                            Spravovat příspěvky
                          </Button>
                        </CardContent>
                      </Card>
                      <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            <Shield className="w-5 h-5 mr-2 text-agent-purple" /> Moderace
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-500 mb-4">Moderování diskusí a nahlášeného obsahu</p>
                          <Button 
                            onClick={() => navigate('/komunita')}
                            className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                          >
                            Spravovat moderaci
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
                {/* Community Post List */}
                <Card className="rounded-2xl shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-agent-blue">Nejnovější příspěvky</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CommunityPostListAdmin />
                  </CardContent>
                </Card>
              </div>
            )}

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
                <QuickFunctionManagement />
              </div>
            )}

            {activeTab === 'chatbot' && (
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
            )}

            {activeTab === 'notifications' && (
              <div className="mb-16">
                <NotificationManagement />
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
