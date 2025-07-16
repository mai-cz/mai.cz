import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, MessageSquare, Zap, Crown, Database } from 'lucide-react';
import { useAdminStats } from '@/hooks/useAdminStats';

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

interface Props {
  users: TopActiveUser[];
  isLoading: boolean;
}

export function TopActiveUsersCard({ users, isLoading }: Props) {

  const getMedalIcon = (index: number) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return null;
    }
  };

  const getSubscriptionBadge = (subscriptionType: string) => {
    const badges = {
      enterprise: (
                          <Badge className="bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 text-xs">
          <Crown className="h-3 w-3 mr-1" />
          Enterprise
        </Badge>
      ),
      pro: (
                          <Badge className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-xs">
          <Crown className="h-3 w-3 mr-1" />
          Pro
        </Badge>
      ),
      basic: (
                          <Badge className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 text-xs">
          Basic
        </Badge>
      ),
      free: (
                        <Badge className="bg-muted text-muted-foreground text-xs">
          Free
        </Badge>
      )
    };
    return badges[subscriptionType as keyof typeof badges] || badges.free;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Nejaktivnější uživatelé (30 dní)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-border border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-8">
            <Database className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">Žádná aktivita za posledních 30 dní</p>
          </div>
        ) : (
          <div className="space-y-3">
                         {users.map((user, index) => (
              <div key={user.user_id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
                    {index < 3 ? (
                      <span className="text-lg">{getMedalIcon(index)}</span>
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                    )}
                  </div>
                  
                  <div>
                    <div className="font-medium text-sm">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 text-xs">
                    {user.agent_usage > 0 && (
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-blue-500" />
                        <span>{user.agent_usage}</span>
                      </div>
                    )}
                    {user.quick_functions > 0 && (
                      <div className="flex items-center gap-1">
                        <Zap className="h-3 w-3 text-yellow-500" />
                        <span>{user.quick_functions}</span>
                      </div>
                    )}
                    {user.community_comments > 0 && (
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-3 w-3 text-green-500" />
                        <span>{user.community_comments}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col items-end gap-1">
                    {getSubscriptionBadge(user.subscription_type)}
                    <div className="text-xs font-medium text-foreground">
                      {user.total_activity} aktivit
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 