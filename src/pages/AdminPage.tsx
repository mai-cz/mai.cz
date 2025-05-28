import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserManagement from "@/components/admin/UserManagement";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, BarChart3, Radio, MessageCircle, Newspaper } from "lucide-react";
import { ChartContainer } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell } from "recharts";

interface AdminStats {
  totalUsers: number;
  totalAdmins: number;
  newUsersToday: number;
  onlineUsers: number;
  communityPostsWeek: number;
  newsToday: number;
}

const AdminPage = () => {
  const { isAdmin, isLoading } = useUserRoles();
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalAdmins: 0,
    newUsersToday: 0,
    onlineUsers: 0,
    communityPostsWeek: 0,
    newsToday: 0,
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [userRegistrations, setUserRegistrations] = useState<any[]>([]);
  const [communityPosts, setCommunityPosts] = useState<any[]>([]);
  const [newsPerDay, setNewsPerDay] = useState<any[]>([]);
  const [topActiveUsers, setTopActiveUsers] = useState<any[]>([]);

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

      setStats({
        totalUsers: totalUsers || 0,
        totalAdmins: totalAdmins,
        newUsersToday: newUsersToday,
        onlineUsers: onlineUsers,
        communityPostsWeek: communityPostsWeek || 0,
        newsToday: (scrapedNewsToday || 0) + (manualNewsToday || 0),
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <Shield className="h-8 w-8 text-agent-purple" />
              Administrace
            </h1>
            <p className="text-gray-600">
              Správa uživatelů a systémových nastavení
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Celkem uživatelů
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.totalUsers
                  )}
                </div>
                <p className="text-xs text-gray-500">Registrovaní uživatelé</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Administrátoři
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.totalAdmins
                  )}
                </div>
                <p className="text-xs text-gray-500">Uživatelé s admin rolí</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Aktivita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.newUsersToday
                  )}
                </div>
                <p className="text-xs text-gray-500">Nové registrace dnes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Radio className="h-4 w-4 text-green-500" />
                  Online uživatelé
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.onlineUsers
                  )}
                </div>
                <p className="text-xs text-gray-500">Aktuálně online</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-agent-blue" />
                  Příspěvky v komunitě
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.communityPostsWeek
                  )}
                </div>
                <p className="text-xs text-gray-500">Za poslední týden</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Newspaper className="h-4 w-4 text-agent-red" />
                  Novinky dnes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoadingStats ? (
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
                  ) : (
                    stats.newsToday
                  )}
                </div>
                <p className="text-xs text-gray-500">Přidané novinky dnes</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Registrace uživatelů (30 dní)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={userRegistrations} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                    <YAxis allowDecimals={false} fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#7c3aed" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Příspěvky v komunitě (30 dní)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={communityPosts} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                    <YAxis allowDecimals={false} fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Novinky (30 dní)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={newsPerDay} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <XAxis dataKey="date" tickFormatter={d => d.slice(5)} fontSize={12} />
                    <YAxis allowDecimals={false} fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#f43f5e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Top 5 nejaktivnějších uživatelů (příspěvky za měsíc)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={topActiveUsers} layout="vertical" margin={{ top: 10, right: 30, left: 40, bottom: 0 }}>
                    <XAxis type="number" allowDecimals={false} fontSize={12} />
                    <YAxis dataKey="name" type="category" fontSize={12} width={100} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <UserManagement />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;
