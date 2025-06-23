import React, { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCards } from "./StatsCards";
import { AdminCharts } from "./AdminCharts";
import { QuickFunctionsTodayCard } from "./QuickFunctionsTodayCard";
import { TopActiveUsersCard } from "./TopActiveUsersCard";
import { AdminStats, ChartData, UserActivity } from "@/hooks/useAdminData";
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from "lucide-react";

interface AdminOverviewProps {
  stats: AdminStats;
  isLoadingStats: boolean;
  userRegistrations: ChartData[];
  communityPosts: ChartData[];
  newsPerDay: ChartData[];
  landingPageViewsPerDay: ChartData[];
  topActiveUsers: UserActivity[];
  quickFunctionsToday: any;
  adminTopUsers: any[];
  isLoadingAdminStats: boolean;
}

interface TrendData {
  current: number;
  previous: number;
  trend: 'up' | 'down' | 'stable';
  percentage: number;
}

const calculateTrend = (data: ChartData[]): TrendData => {
  if (data.length < 2) return { current: 0, previous: 0, trend: 'stable', percentage: 0 };
  
  const recent = data.slice(-7); // Last 7 days
  const previous = data.slice(-14, -7); // Previous 7 days
  
  const currentSum = recent.reduce((sum, item) => sum + item.count, 0);
  const previousSum = previous.reduce((sum, item) => sum + item.count, 0);
  
  if (previousSum === 0) return { current: currentSum, previous: 0, trend: 'stable', percentage: 0 };
  
  const percentage = ((currentSum - previousSum) / previousSum) * 100;
  const trend = percentage > 5 ? 'up' : percentage < -5 ? 'down' : 'stable';
  
  return { current: currentSum, previous: previousSum, trend, percentage: Math.abs(percentage) };
};

const TrendIndicator: React.FC<{ trend: TrendData }> = React.memo(({ trend }) => {
  const Icon = trend.trend === 'up' ? TrendingUp : trend.trend === 'down' ? TrendingDown : Minus;
  const color = trend.trend === 'up' ? 'text-green-600 dark:text-green-400' : trend.trend === 'down' ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground';
  
  return (
    <div className={`flex items-center gap-1 text-sm ${color}`}>
      <Icon className="w-4 h-4" />
      <span>{trend.percentage.toFixed(1)}%</span>
    </div>
  );
});

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  stats,
  isLoadingStats,
  userRegistrations,
  communityPosts,
  newsPerDay,
  landingPageViewsPerDay,
  topActiveUsers,
  quickFunctionsToday,
  adminTopUsers,
  isLoadingAdminStats
}) => {
  // 🚀 PERFORMANCE: Memoize expensive calculations
  const trends = useMemo(() => ({
    user: calculateTrend(userRegistrations),
    community: calculateTrend(communityPosts),
    news: calculateTrend(newsPerDay),
    views: calculateTrend(landingPageViewsPerDay)
  }), [userRegistrations, communityPosts, newsPerDay, landingPageViewsPerDay]);

  // 🚀 PERFORMANCE: Memoize system health calculation
  const systemHealth = useMemo(() => {
    const health = {
      users: stats.totalUsers > 0 ? 'healthy' : 'warning',
      activity: stats.communityPostsWeek > 0 ? 'healthy' : 'warning',
      content: stats.newsToday > 0 ? 'healthy' : 'warning',
      traffic: stats.landingPageViewsToday > 0 ? 'healthy' : 'warning'
    };

    const healthyCount = Object.values(health).filter(status => status === 'healthy').length;
    const overallHealth = healthyCount >= 3 ? 'healthy' : healthyCount >= 2 ? 'warning' : 'critical';

    return { health, overallHealth };
  }, [stats.totalUsers, stats.communityPostsWeek, stats.newsToday, stats.landingPageViewsToday]);

  return (
    <>
      {/* System Health Overview - Most Important */}
      <Card className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-2 mb-8">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-agent-blue flex items-center gap-2">
            {systemHealth.overallHealth === 'healthy' ? (
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            )}
            Stav systému
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{stats.totalUsers}</div>
              <div className="text-sm text-muted-foreground">Celkem uživatelů</div>
              <div className={`w-3 h-3 rounded-full mx-auto mt-2 ${
                systemHealth.health.users === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'
              }`} />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{stats.onlineUsers}</div>
              <div className="text-sm text-muted-foreground">Online nyní</div>
              <div className={`w-3 h-3 rounded-full mx-auto mt-2 ${
                stats.onlineUsers > 0 ? 'bg-green-500' : 'bg-gray-400'
              }`} />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{stats.communityPostsWeek}</div>
              <div className="text-sm text-muted-foreground">Aktivita (týden)</div>
              <div className={`w-3 h-3 rounded-full mx-auto mt-2 ${
                systemHealth.health.activity === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'
              }`} />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{stats.landingPageViewsToday}</div>
              <div className="text-sm text-muted-foreground">Návštěvy dnes</div>
              <div className={`w-3 h-3 rounded-full mx-auto mt-2 ${
                systemHealth.health.traffic === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'
              }`} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics with Trends - Second Priority */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="rounded-2xl shadow bg-card border border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.newUsersToday}</div>
                <div className="text-sm text-muted-foreground">Nové registrace dnes</div>
              </div>
              <TrendIndicator trend={trends.user} />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow bg-card border border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{trends.community.current}</div>
                <div className="text-sm text-muted-foreground">Příspěvky (7 dní)</div>
              </div>
              <TrendIndicator trend={trends.community} />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow bg-card border border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.newsToday}</div>
                <div className="text-sm text-muted-foreground">Novinky dnes</div>
              </div>
              <TrendIndicator trend={trends.news} />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow bg-card border border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{trends.views.current}</div>
                <div className="text-sm text-muted-foreground">Návštěvy (7 dní)</div>
              </div>
              <TrendIndicator trend={trends.views} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Active Users - Third Priority */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <QuickFunctionsTodayCard 
          stats={quickFunctionsToday} 
          isLoading={isLoadingAdminStats} 
        />
        <TopActiveUsersCard 
          users={adminTopUsers} 
          isLoading={isLoadingAdminStats} 
        />
      </div>

      {/* Detailed Statistics Cards - Fourth Priority */}
      <StatsCards stats={stats} isLoading={isLoadingStats} />

      {/* Charts - Fifth Priority */}
      <AdminCharts 
        userRegistrations={userRegistrations}
        communityPosts={communityPosts}
        newsPerDay={newsPerDay}
        landingPageViewsPerDay={landingPageViewsPerDay}
        topActiveUsers={topActiveUsers}
      />

      {/* Recent Activity Summary */}
      <Card className="rounded-2xl shadow bg-card border mb-8">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-agent-blue">Souhrn aktivity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.courseViewsToday}</div>
              <div className="text-sm text-muted-foreground mt-1">Zhlédnutí kurzů dnes</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.newsViewsToday}</div>
              <div className="text-sm text-muted-foreground mt-1">Zhlédnutí novinek dnes</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.totalAdmins}</div>
              <div className="text-sm text-muted-foreground mt-1">Aktivní administrátoři</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}; 