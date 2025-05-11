
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";

type TopMember = {
  name: string;
  avatar: string;
  points: number;
};

type TrendingTopic = {
  name: string;
  posts: number;
};

type CommunityStats = {
  members: number;
  discussions: number;
  postsToday: number;
};

const TRENDING_TOPICS: TrendingTopic[] = [
  { name: "AI v marketingu", posts: 42 },
  { name: "GPT-4 tipy", posts: 36 },
  { name: "Automatizace procesů", posts: 29 },
  { name: "Datová analýza", posts: 24 },
  { name: "Generativní design", posts: 18 },
];

const CommunitySidebar = () => {
  const [topMembers, setTopMembers] = useState<TopMember[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    members: 0,
    discussions: 0,
    postsToday: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      // Fetch community stats from the view
      const { data: statsData, error: statsError } = await supabase
        .from('community_stats')
        .select('*')
        .single();

      if (statsError) {
        console.error("Error fetching community stats:", statsError);
      } else if (statsData) {
        setStats({
          members: statsData.members || 0,
          discussions: statsData.discussions || 0,
          postsToday: statsData.posts_today || 0
        });
      }

      // Fetch top posters based on number of posts
      const { data: postsData, error: postsError } = await supabase
        .from('community_posts')
        .select('user_id, author_name, author_avatar')
        .order('created_at', { ascending: false });

      if (postsError) {
        console.error("Error fetching posts for top members:", postsError);
      } else if (postsData) {
        // Count posts by user and get top 5
        const userPostCounts: Record<string, { count: number; name: string; avatar: string }> = {};
        
        postsData.forEach(post => {
          if (post.user_id in userPostCounts) {
            userPostCounts[post.user_id].count += 1;
          } else {
            userPostCounts[post.user_id] = { 
              count: 1, 
              name: post.author_name, 
              avatar: post.author_avatar || post.author_name.charAt(0).toUpperCase() 
            };
          }
        });
        
        // Convert to array and sort by count
        const sortedMembers = Object.entries(userPostCounts)
          .map(([userId, data]) => ({
            name: data.name,
            avatar: data.avatar,
            points: data.count * 100 // Convert post count to points
          }))
          .sort((a, b) => b.points - a.points)
          .slice(0, 5);
        
        setTopMembers(sortedMembers);
      }
      
      setIsLoading(false);
    };

    fetchStats();

    // Set up subscription for stats changes
    const postsChannel = supabase
      .channel('posts-changes')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'community_posts' 
      }, () => {
        // Refetch stats when posts change
        fetchStats();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(postsChannel);
    };
  }, []);

  // If no top members from real data, show placeholders
  const displayTopMembers = topMembers.length > 0 ? topMembers : [
    { name: "Jana Nováková", avatar: "JN", points: 1420 },
    { name: "Pavel Dvořák", avatar: "PD", points: 980 },
    { name: "Kristýna Malá", avatar: "KM", points: 745 },
    { name: "Marek Novotný", avatar: "MN", points: 653 },
    { name: "Tereza Veselá", avatar: "TV", points: 512 },
  ];

  const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num/1000).toFixed(1)}k` : num.toString();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Statistiky komunity</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-2">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-agent-purple" />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-2xl font-bold">{formatNumber(stats.members)}</div>
                <div className="text-xs text-muted-foreground">Členů</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{formatNumber(stats.discussions)}</div>
                <div className="text-xs text-muted-foreground">Diskuzí</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{formatNumber(stats.postsToday)}</div>
                <div className="text-xs text-muted-foreground">Dnes</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Top členové</CardTitle>
        </CardHeader>
        <CardContent className="px-2">
          {isLoading ? (
            <div className="flex justify-center py-4">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-agent-purple" />
            </div>
          ) : (
            <div className="space-y-2">
              {displayTopMembers.map((member, index) => (
                <div key={member.name} className="flex items-center justify-between py-1 px-2 rounded-lg hover:bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="text-gray-400 text-sm w-4">{index + 1}</div>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{member.avatar}</AvatarFallback>
                      <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${member.name}`} />
                    </Avatar>
                    <div className="text-sm font-medium">{member.name}</div>
                  </div>
                  <div className="text-sm font-medium">{member.points}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Trendy</CardTitle>
        </CardHeader>
        <CardContent className="px-2">
          <div className="space-y-2">
            {TRENDING_TOPICS.map((topic) => (
              <div key={topic.name} className="flex items-center justify-between py-1 px-2 rounded-lg hover:bg-slate-50">
                <div className="text-sm"># {topic.name}</div>
                <div className="text-xs bg-slate-100 px-2 py-0.5 rounded-full">{topic.posts} příspěvků</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunitySidebar;
