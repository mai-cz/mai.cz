
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const TOP_MEMBERS = [
  { name: "Jana Nováková", avatar: "JN", points: 1420 },
  { name: "Pavel Dvořák", avatar: "PD", points: 980 },
  { name: "Kristýna Malá", avatar: "KM", points: 745 },
  { name: "Marek Novotný", avatar: "MN", points: 653 },
  { name: "Tereza Veselá", avatar: "TV", points: 512 },
];

const TRENDING_TOPICS = [
  { name: "AI v marketingu", posts: 42 },
  { name: "GPT-4 tipy", posts: 36 },
  { name: "Automatizace procesů", posts: 29 },
  { name: "Datová analýza", posts: 24 },
  { name: "Generativní design", posts: 18 },
];

const COMMUNITY_STATS = {
  members: "12,845",
  discussions: "3,219",
  postsToday: "124",
};

const CommunitySidebar = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Statistiky komunity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-2xl font-bold">{COMMUNITY_STATS.members}</div>
              <div className="text-xs text-muted-foreground">Členů</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{COMMUNITY_STATS.discussions}</div>
              <div className="text-xs text-muted-foreground">Diskuzí</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{COMMUNITY_STATS.postsToday}</div>
              <div className="text-xs text-muted-foreground">Dnes</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Top členové</CardTitle>
        </CardHeader>
        <CardContent className="px-2">
          <div className="space-y-2">
            {TOP_MEMBERS.map((member, index) => (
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
