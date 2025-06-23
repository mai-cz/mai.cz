import { useState, useEffect, useMemo } from "react";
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

  // Memoized date calculations
  const dateRanges = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    return {
      today: today.toISOString(),
      weekAgo: weekAgo.toISOString(),
      monthAgo: monthAgo.toISOString(),
    };
  }, []);

  const fetchAllData = async () => {
    // 🔒 SECURITY: Only allow admins to fetch admin statistics
    if (!isAdmin) {
      console.warn('Non-admin user attempting to access admin data');
      setIsLoadingStats(false);
      return;
    }

    try {
      setIsLoadingStats(true);

      // 🚀 PERFORMANCE: Execute ALL queries in parallel
      const [
        // Basic stats queries
        usersResult,
        userRolesResult,
        communityPostsWeekResult,
        scrapedNewsResult,
        manualNewsResult,
        landingViewsTodayResult,
        courseViewsTodayResult,
        newsViewsTodayResult,
        
        // Chart data queries
        userRegistrationsResult,
        communityPostsChartResult,
        scrapedNewsChartResult,
        manualNewsChartResult,
        landingViewsChartResult,
        communityPostsWithUserResult,
      ] = await Promise.allSettled([
        // Basic stats - optimized with specific selects
        supabase.from('user_roles').select('*', { count: 'exact', head: true }),
        supabase.from('user_roles').select('role, created_at').order('created_at', { ascending: false }),
        supabase.from('community_posts').select('*', { count: 'exact', head: true }).gte('created_at', dateRanges.weekAgo),
        supabase.from('scraped_articles').select('*', { count: 'exact', head: true }).gte('created_at', dateRanges.today),
        supabase.from('news_articles').select('*', { count: 'exact', head: true }).gte('created_at', dateRanges.today),
        supabase.from('landing_page_views').select('*', { count: 'exact', head: true }).gte('created_at', dateRanges.today),
        supabase.from('views').select('*', { count: 'exact', head: true }).eq('entity_type', 'course').gte('created_at', dateRanges.today),
        supabase.from('views').select('*', { count: 'exact', head: true }).eq('entity_type', 'news_article').gte('created_at', dateRanges.today),
        
        // Chart data
        supabase.from('user_roles').select('created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('community_posts').select('created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('scraped_articles').select('created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('news_articles').select('created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('landing_page_views').select('created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('community_posts').select('user_id, author_name, created_at').gte('created_at', dateRanges.monthAgo),
      ]);

      // Process basic stats
      const totalUsers = usersResult.status === 'fulfilled' ? (usersResult.value.count || 0) : 0;
      const userRolesData = userRolesResult.status === 'fulfilled' ? (userRolesResult.value.data || []) : [];
      
      const totalAdmins = userRolesData.filter(user => user.role === 'admin').length;
      const newUsersToday = userRolesData.filter(user => 
        new Date(user.created_at || '') >= new Date(dateRanges.today)
      ).length;

      const communityPostsWeek = communityPostsWeekResult.status === 'fulfilled' ? (communityPostsWeekResult.value.count || 0) : 0;
      const scrapedNewsToday = scrapedNewsResult.status === 'fulfilled' ? (scrapedNewsResult.value.count || 0) : 0;
      const manualNewsToday = manualNewsResult.status === 'fulfilled' ? (manualNewsResult.value.count || 0) : 0;
      const landingPageViewsToday = landingViewsTodayResult.status === 'fulfilled' ? (landingViewsTodayResult.value.count || 0) : 0;
      const courseViewsToday = courseViewsTodayResult.status === 'fulfilled' ? (courseViewsTodayResult.value.count || 0) : 0;
      const newsViewsToday = newsViewsTodayResult.status === 'fulfilled' ? (newsViewsTodayResult.value.count || 0) : 0;

      // Get online users in the background (non-blocking)
      let onlineUsers = 0;
      fetch('https://rfqtmyzhzfibmtxuzgpl.supabase.co/realtime/v1/presence/online-users', {
        headers: {
          apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmcXRteXpoemZpYm10eHV6Z3BsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY4NDc5ODIsImV4cCI6MjA2MjQyMzk4Mn0.4Tb0vI1TxEI6QakmaXVozgEpni8f9cMGOn5J9FNOQP8',
        },
      }).then(res => res.json()).then(data => {
        const newOnlineUsers = data?.users?.length || 0;
        setStats(prev => ({ ...prev, onlineUsers: newOnlineUsers }));
      }).catch(() => {
        // Silently fail for online users, don't block the UI
      });

      // Set stats immediately (without waiting for online users)
      setStats({
        totalUsers,
        totalAdmins,
        newUsersToday,
        onlineUsers, // Will be updated later via the fetch above
        communityPostsWeek,
        newsToday: scrapedNewsToday + manualNewsToday,
        uniqueSessions: landingPageViewsToday,
        landingPageViewsToday,
        courseViewsToday,
        newsViewsToday,
      });

      // Process chart data
      const processChartData = (data: any[], days: number = 30): ChartData[] => {
        const chartData: Record<string, number> = {};
        for (let i = 0; i < days; i++) {
          const d = new Date();
          d.setDate(d.getDate() - (days - 1 - i));
          const key = d.toISOString().slice(0, 10);
          chartData[key] = 0;
        }
        data.forEach((item: any) => {
          const day = item.created_at.slice(0, 10);
          if (chartData[day] !== undefined) chartData[day]++;
        });
        return Object.entries(chartData).map(([date, count]) => ({ date, count }));
      };

      // User registrations
      if (userRegistrationsResult.status === 'fulfilled') {
        setUserRegistrations(processChartData(userRegistrationsResult.value.data || []));
      }

      // Community posts
      if (communityPostsChartResult.status === 'fulfilled') {
        setCommunityPosts(processChartData(communityPostsChartResult.value.data || []));
      }

      // News (combine scraped and manual)
      const scrapedNewsData = scrapedNewsChartResult.status === 'fulfilled' ? (scrapedNewsChartResult.value.data || []) : [];
      const manualNewsData = manualNewsChartResult.status === 'fulfilled' ? (manualNewsChartResult.value.data || []) : [];
      const combinedNewsData = [...scrapedNewsData, ...manualNewsData];
      setNewsPerDay(processChartData(combinedNewsData));

      // Landing page views
      if (landingViewsChartResult.status === 'fulfilled') {
        setLandingPageViewsPerDay(processChartData(landingViewsChartResult.value.data || []));
      }

      // Top active users
      if (communityPostsWithUserResult.status === 'fulfilled') {
        const postsWithUser = communityPostsWithUserResult.value.data || [];
        const userActivity: Record<string, { name: string; count: number }> = {};
        postsWithUser.forEach((p: any) => {
          if (!userActivity[p.user_id]) userActivity[p.user_id] = { name: p.author_name, count: 0 };
          userActivity[p.user_id].count++;
        });
        const topUsers = Object.values(userActivity)
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);
        setTopActiveUsers(topUsers);
      }

    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setIsLoadingStats(false);
    }
  };

  useEffect(() => {
    // Only fetch data once role is loaded and user is admin
    if (!isRoleLoading && isAdmin) {
      fetchAllData();
    } else if (!isRoleLoading && !isAdmin) {
      setIsLoadingStats(false);
    }
  }, [isAdmin, isRoleLoading, dateRanges]);

  return {
    stats,
    isLoadingStats,
    userRegistrations,
    communityPosts,
    newsPerDay,
    topActiveUsers,
    landingPageViewsPerDay,
    refetchData: fetchAllData
  };
}; 