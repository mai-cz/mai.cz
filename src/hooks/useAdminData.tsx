import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRoles } from "@/hooks/useUserRoles";

export interface AdminStats {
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

export interface ChartData {
  date: string;
  count: number;
}

export interface UserActivity {
  name: string;
  count: number;
}

export const useAdminData = () => {
  const { isAdmin, isLoading: isRoleLoading } = useUserRoles();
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
  const [userRegistrations, setUserRegistrations] = useState<ChartData[]>([]);
  const [communityPosts, setCommunityPosts] = useState<ChartData[]>([]);
  const [newsPerDay, setNewsPerDay] = useState<ChartData[]>([]);
  const [topActiveUsers, setTopActiveUsers] = useState<UserActivity[]>([]);
  const [landingPageViewsPerDay, setLandingPageViewsPerDay] = useState<ChartData[]>([]);

  const fetchStats = async () => {
    // 🔒 SECURITY: Only allow admins to fetch admin statistics
    if (!isAdmin) {
      console.warn('Non-admin user attempting to access admin data');
      setIsLoadingStats(false);
      return;
    }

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

      // Get number of landing page visits today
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
    // 🔒 SECURITY: Only allow admins to fetch admin chart data
    if (!isAdmin) {
      console.warn('Non-admin user attempting to access admin chart data');
      return;
    }

    // 1. User registrations for the last 30 days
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

    // 2. Community posts for the last 30 days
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

    // 3. News for the last 30 days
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

    // 4. Landing page views for the last 30 days
    const fromDateLanding = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    fromDateLanding.setHours(0, 0, 0, 0);
    const { data: landingViewsData, error: landingViewsError } = await supabase
      .from('landing_page_views')
      .select('created_at')
      .gte('created_at', fromDateLanding.toISOString());
    if (landingViewsError) {
      setLandingPageViewsPerDay([]);
    } else {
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

    // 5. Top 5 most active users in the last month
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

  useEffect(() => {
    // Only fetch data once role is loaded and user is admin
    if (!isRoleLoading && isAdmin) {
      fetchStats();
      fetchChartData();
    } else if (!isRoleLoading && !isAdmin) {
      setIsLoadingStats(false);
    }
  }, [isAdmin, isRoleLoading]);

  return {
    stats,
    isLoadingStats,
    userRegistrations,
    communityPosts,
    newsPerDay,
    topActiveUsers,
    landingPageViewsPerDay,
    refetchData: () => {
      fetchStats();
      fetchChartData();
    }
  };
}; 