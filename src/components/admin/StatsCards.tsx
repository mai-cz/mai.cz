import React from "react";
import { Newspaper, BarChart3, Radio, Users, MessageCircle, Shield, Eye } from "lucide-react";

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

interface StatsCardsProps {
  stats: AdminStats;
  isLoading: boolean;
}

const LoadingSpinner = () => (
  <div className="h-7 w-7 animate-spin rounded-full border-4 border-t-agent-purple" />
);

export const StatsCards: React.FC<StatsCardsProps> = ({ stats, isLoading }) => {
  return (
    <>
      {/* Main Statistics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 mb-8">
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Newspaper className="h-7 w-7 text-agent-red mb-2" />
          <div className="text-3xl font-extrabold text-agent-red">
            {isLoading ? <LoadingSpinner /> : stats.newsToday}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Novinky dnes</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <BarChart3 className="h-7 w-7 text-agent-blue mb-2" />
          <div className="text-3xl font-extrabold text-agent-blue">
            {isLoading ? <LoadingSpinner /> : stats.newUsersToday}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Registrace dnes</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Radio className="h-7 w-7 text-green-500 mb-2" />
          <div className="text-3xl font-extrabold text-green-600 dark:text-green-400">
            {isLoading ? <LoadingSpinner /> : stats.onlineUsers}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Online</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Users className="h-7 w-7 text-foreground mb-2" />
          <div className="text-3xl font-extrabold text-foreground">
            {isLoading ? <LoadingSpinner /> : stats.totalUsers}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Celkem uživatelů</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <MessageCircle className="h-7 w-7 text-agent-blue mb-2" />
          <div className="text-3xl font-extrabold text-agent-blue">
            {isLoading ? <LoadingSpinner /> : stats.communityPostsWeek}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Příspěvky (týden)</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Shield className="h-7 w-7 text-agent-purple mb-2" />
          <div className="text-3xl font-extrabold text-agent-purple">
            {isLoading ? <LoadingSpinner /> : stats.totalAdmins}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Administrátoři</div>
        </div>
      </div>

      {/* Views Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 mb-12">
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Eye className="h-7 w-7 text-agent-orange mb-2" />
          <div className="text-3xl font-extrabold text-agent-orange">
            {isLoading ? <LoadingSpinner /> : stats.landingPageViewsToday}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Návštěvy webu dnes</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Eye className="h-7 w-7 text-agent-purple mb-2" />
          <div className="text-3xl font-extrabold text-agent-purple">
            {isLoading ? <LoadingSpinner /> : stats.courseViewsToday}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Zhlédnutí kurzů dnes</div>
        </div>
        
        <div className="rounded-2xl bg-card border shadow p-6 flex flex-col items-center">
          <Eye className="h-7 w-7 text-agent-blue mb-2" />
          <div className="text-3xl font-extrabold text-agent-blue">
            {isLoading ? <LoadingSpinner /> : stats.newsViewsToday}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Zhlédnutí novinek dnes</div>
        </div>
      </div>
    </>
  );
}; 