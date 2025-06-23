import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useUserRoles } from '@/hooks/useUserRoles';

interface TopActiveUser {
  user_id: string;
  name: string;
  email: string;
  total_activity: number;
  agent_usage: number;
  quick_functions: number;
  community_comments: number;
  subscription_type: string;
}

interface QuickFunctionStats {
  total_today: number;
  by_type: Array<{
    type: string;
    count: number;
    label: string;
  }>;
  trend_7_days: Array<{
    date: string;
    count: number;
  }>;
}

interface AdminStats {
  topActiveUsers: TopActiveUser[];
  quickFunctionsToday: QuickFunctionStats;
  isLoading: boolean;
  error: string | null;
}

export function useAdminStats(): AdminStats {
  const { isAdmin, isLoading: isRoleLoading } = useUserRoles();
  const [topActiveUsers, setTopActiveUsers] = useState<TopActiveUser[]>([]);
  const [quickFunctionsToday, setQuickFunctionsToday] = useState<QuickFunctionStats>({
    total_today: 0,
    by_type: [],
    trend_7_days: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Memoized date calculations
  const dateRanges = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return {
      today: today.toISOString(),
      monthAgo: monthAgo.toISOString(),
      sevenDaysAgo: sevenDaysAgo.toISOString(),
    };
  }, []);

  const fetchAllAdminStats = async () => {
    // 🔒 SECURITY: Only allow admins to fetch admin statistics
    if (!isAdmin) {
      console.warn('Non-admin user attempting to access admin user activity data');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // 🚀 PERFORMANCE: Execute ALL queries in parallel
      const [
        userRolesResult,
        quickFunctionsTodayResult,
        quickFunctionsWeekResult,
        communityPostsResult,
        communityMessagesResult,
        agentViewsResult,
      ] = await Promise.allSettled([
        supabase.from('user_roles').select('user_id, role'),
        supabase.from('quick_function_history').select('function_type, created_at, user_id').gte('created_at', dateRanges.today),
        supabase.from('quick_function_history').select('function_type, created_at, user_id').gte('created_at', dateRanges.sevenDaysAgo),
        supabase.from('community_posts').select('user_id, created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('community_messages').select('user_id, created_at').gte('created_at', dateRanges.monthAgo),
        supabase.from('views').select('entity_id, entity_type, created_at').eq('entity_type', 'agent').gte('created_at', dateRanges.monthAgo),
      ]);

      // Process Quick Functions Today
      const todayQuickFunctions = quickFunctionsTodayResult.status === 'fulfilled' ? (quickFunctionsTodayResult.value.data || []) : [];
      const weekQuickFunctions = quickFunctionsWeekResult.status === 'fulfilled' ? (quickFunctionsWeekResult.value.data || []) : [];

      // Type labels for quick functions
      const typeLabels: Record<string, string> = {
        'facebook': 'Facebook post',
        'instagram': 'Instagram post', 
        'linkedin-post': 'LinkedIn post',
        'email': 'Email odpověď',
        'blog': 'Blog článek',
        'newsletter': 'Newsletter',
        'sms-message': 'SMS zpráva',
        'twitter': 'Twitter post',
        'youtube': 'YouTube popis',
        'tiktok': 'TikTok popis'
      };

      // Process today's functions by type
      const typeMap = new Map<string, number>();
      todayQuickFunctions.forEach(qf => {
        const functionType = qf.function_type || 'unknown';
        typeMap.set(functionType, (typeMap.get(functionType) || 0) + 1);
      });

      const byType = Array.from(typeMap.entries()).map(([type, count]) => ({
        type,
        count,
        label: typeLabels[type] || type
      })).sort((a, b) => b.count - a.count);

      // Process 7-day trend
      const trendMap = new Map<string, number>();
      for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        date.setHours(0, 0, 0, 0);
        const key = date.toISOString().slice(0, 10);
        trendMap.set(key, 0);
      }

      weekQuickFunctions.forEach(qf => {
        const day = qf.created_at.slice(0, 10);
        if (trendMap.has(day)) {
          trendMap.set(day, trendMap.get(day)! + 1);
        }
      });

      const trend7Days = Array.from(trendMap.entries()).map(([date, count]) => ({
        date,
        count
      }));

      setQuickFunctionsToday({
        total_today: todayQuickFunctions.length,
        by_type: byType,
        trend_7_days: trend7Days
      });

      // Process Top Active Users
      const userActivityMap = new Map<string, {
        name: string;
        email: string;
        subscription_type: string;
        agent_usage: number;
        quick_functions: number;
        community_comments: number;
      }>();

      // Process quick functions for user activity
      weekQuickFunctions.forEach(qf => {
        if (!userActivityMap.has(qf.user_id)) {
          userActivityMap.set(qf.user_id, {
            name: `Uživatel ${qf.user_id.slice(0, 8)}`,
            email: 'email@example.com',
            subscription_type: 'free',
            agent_usage: 0,
            quick_functions: 0,
            community_comments: 0
          });
        }
        const userData = userActivityMap.get(qf.user_id);
        if (userData) {
          userData.quick_functions++;
        }
      });

      // Process community posts
      const communityPosts = communityPostsResult.status === 'fulfilled' ? (communityPostsResult.value.data || []) : [];
      communityPosts.forEach(post => {
        if (!userActivityMap.has(post.user_id)) {
          userActivityMap.set(post.user_id, {
            name: `Uživatel ${post.user_id.slice(0, 8)}`,
            email: 'email@example.com',
            subscription_type: 'free',
            agent_usage: 0,
            quick_functions: 0,
            community_comments: 0
          });
        }
        const userData = userActivityMap.get(post.user_id);
        if (userData) {
          userData.community_comments++;
        }
      });

      // Process community messages
      const communityMessages = communityMessagesResult.status === 'fulfilled' ? (communityMessagesResult.value.data || []) : [];
      communityMessages.forEach(message => {
        if (!userActivityMap.has(message.user_id)) {
          userActivityMap.set(message.user_id, {
            name: `Uživatel ${message.user_id.slice(0, 8)}`,
            email: 'email@example.com',
            subscription_type: 'free',
            agent_usage: 0,
            quick_functions: 0,
            community_comments: 0
          });
        }
        const userData = userActivityMap.get(message.user_id);
        if (userData) {
          userData.community_comments++;
        }
      });

      // Note: Views tabulka pro sledování zobrazení agentů
      // Pro views zatím nelze přiřadit ke konkrétním uživatelům, protože tabulka neobsahuje user_id

      // Create final list of top users
      const topUsers: TopActiveUser[] = Array.from(userActivityMap.entries())
        .map(([userId, userData]) => ({
          user_id: userId,
          name: userData.name,
          email: userData.email,
          total_activity: userData.agent_usage + userData.quick_functions + userData.community_comments,
          agent_usage: userData.agent_usage,
          quick_functions: userData.quick_functions,
          community_comments: userData.community_comments,
          subscription_type: userData.subscription_type
        }))
        .filter(user => user.total_activity > 0)
        .sort((a, b) => b.total_activity - a.total_activity)
        .slice(0, 10);

      setTopActiveUsers(topUsers);

    } catch (err) {
      console.error('Error fetching admin stats:', err);
      setError('Chyba při načítání admin statistik');
      // Set fallback data
      setTopActiveUsers([]);
      setQuickFunctionsToday({
        total_today: 0,
        by_type: [],
        trend_7_days: []
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch data once role is loaded and user is admin
    if (!isRoleLoading && isAdmin) {
      fetchAllAdminStats();
    } else if (!isRoleLoading && !isAdmin) {
      setIsLoading(false);
      setError('Unauthorized: Admin access required');
    }
  }, [isAdmin, isRoleLoading, dateRanges]);

  return {
    topActiveUsers,
    quickFunctionsToday,
    isLoading,
    error
  };
} 