import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MessageCircle, 
  Users, 
  Lightbulb, 
  Bug, 
  Target, 
  MessageSquare,
  Trash2,
  Edit,
  Search,
  Calendar,
  User,
  Plus,
  MoreVertical,
  Eye,
  Share2,
  ExternalLink,
  Copy
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";

interface CommunityPost {
  id: string;
  author_name: string;
  author_id: string;
  content: string;
  title?: string;
  created_at: string;
  likes: number;
  comments: number;
  media_url?: string;
  media_type?: string;
}

interface CommunityMessage {
  id: string;
  author_name: string;
  user_id: string;
  content: string;
  created_at: string;
}

interface UseCase {
  id: string;
  title: string;
  description: string;
  author_name: string;
  created_at: string;
  status: string;
}

interface BugReport {
  id: string;
  title: string;
  description: string;
  author_name: string;
  created_at: string;
  status: string;
  priority: string;
}

export const CommunityTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState("discussions");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // States for different content types
  const [discussions, setDiscussions] = useState<CommunityPost[]>([]);
  const [liveChat, setLiveChat] = useState<CommunityMessage[]>([]);
  const [useCases, setUseCases] = useState<UseCase[]>([]);
  const [bugReports, setBugReports] = useState<BugReport[]>([]);
  const [introductions, setIntroductions] = useState<CommunityPost[]>([]);
  const [sharedAnalyses, setSharedAnalyses] = useState<any[]>([]);

  // Stats
  const [stats, setStats] = useState({
    totalDiscussions: 0,
    totalLiveMessages: 0,
    totalUseCases: 0,
    totalBugReports: 0,
    totalIntroductions: 0,
    totalSharedAnalyses: 0,
    activeUsersToday: 0
  });

  const PROJECT_ID = 'rfqtmyzhzfibmtxuzgpl'; // Project ID from conversation context

  useEffect(() => {
    loadCommunityData();
  }, []);

  const loadCommunityData = async () => {
    setIsLoading(true);
    try {
      await Promise.all([
        loadDiscussions(),
        loadLiveChat(),
        loadUseCases(),
        loadBugReports(),
        loadIntroductions(),
        loadSharedAnalyses(),
        loadStats()
      ]);
    } catch (error) {
      console.error("Error loading community data:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst data komunity.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadDiscussions = async () => {
    const { data, error } = await supabase
      .from("community_posts")
      .select("*")
      .not('content', 'like', '%#představení%')
      .order("created_at", { ascending: false })
      .limit(50);
    
    if (!error && data) setDiscussions(data);
  };

  const loadLiveChat = async () => {
    const { data, error } = await supabase
      .from("community_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    
    if (!error && data) setLiveChat(data);
  };

  const loadUseCases = async () => {
    try {
      const query = `
        SELECT * FROM use_case_submissions 
        ORDER BY created_at DESC 
        LIMIT 50
      `;

      // Use MCP Supabase to execute the query
      const response = await fetch('/api/mcp-supabase-execute-sql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project_id: PROJECT_ID,
          query: query
        })
      });

      if (!response.ok) {
        console.error('Failed to fetch use cases from MCP');
        return;
      }

      const result = await response.json();

      if (result.error) {
        console.error('MCP Error loading use cases:', result.error);
        return;
      }

      // Map the data to match our UseCase interface
      const mappedUseCases: UseCase[] = (result.data || []).map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        author_name: item.author_name,
        created_at: item.created_at,
        status: item.status || 'active'
      }));

      setUseCases(mappedUseCases);
    } catch (error) {
      console.error('Error loading use cases:', error);
      setUseCases([]);
    }
  };

  const loadBugReports = async () => {
    try {
      const query = `
        SELECT * FROM bug_reports 
        ORDER BY created_at DESC 
        LIMIT 50
      `;

      // Use MCP Supabase to execute the query
      const response = await fetch('/api/mcp-supabase-execute-sql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project_id: PROJECT_ID,
          query: query
        })
      });

      if (!response.ok) {
        console.error('Failed to fetch bug reports from MCP');
        return;
      }

      const result = await response.json();

      if (result.error) {
        console.error('MCP Error loading bug reports:', result.error);
        return;
      }

      // Map the data to match our BugReport interface
      const mappedBugReports: BugReport[] = (result.data || []).map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        author_name: item.author_name,
        created_at: item.created_at,
        status: item.status || 'open',
        priority: item.priority || 'medium'
      }));

      setBugReports(mappedBugReports);
    } catch (error) {
      console.error('Error loading bug reports:', error);
      setBugReports([]);
    }
  };

  const loadIntroductions = async () => {
    const { data, error } = await supabase
      .from("community_posts")
      .select("*")
      .like('content', '%#představení%')
      .order("created_at", { ascending: false })
      .limit(30);
    
    if (!error && data) setIntroductions(data);
  };

  const loadSharedAnalyses = async () => {
    try {
      const { data, error } = await supabase
        .from("marketplace_analysis_history")
        .select(`
          id,
          share_token,
          is_public,
          shared_at,
          share_title,
          product_name,
          product_analysis,
          generated_platforms,
          created_at,
          user_id
        `)
        .eq('is_public', true)
        .order("shared_at", { ascending: false })
        .limit(20);
      
      if (!error && data) {
        setSharedAnalyses(data);
      }
    } catch (error) {
      console.error("Error loading shared analyses:", error);
    }
  };

  const loadStats = async () => {
    try {
      const [
        discussionsCount,
        liveChatCount, 
        useCasesCount,
        bugReportsCount,
        introductionsCount,
        sharedAnalysesCount,
        activeUsers
      ] = await Promise.all([
        supabase.from("community_posts").select("*", { count: "exact", head: true }),
        supabase.from("community_messages").select("*", { count: "exact", head: true }),
        supabase.from("community_posts").select("*", { count: "exact", head: true }).like('content', '%use case%'),
        supabase.from("community_posts").select("*", { count: "exact", head: true }).like('content', '%bug%'),
        supabase.from("community_posts").select("*", { count: "exact", head: true }).like('content', '%#představení%'),
        supabase.from("marketplace_analysis_history").select("*", { count: "exact", head: true }).eq('is_public', true),
        supabase.from("user_activities").select("user_id", { count: "exact", head: true }).gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
      ]);

      setStats({
        totalDiscussions: discussionsCount.count || 0,
        totalLiveMessages: liveChatCount.count || 0,
        totalUseCases: useCasesCount.count || 0,
        totalBugReports: bugReportsCount.count || 0,
        totalIntroductions: introductionsCount.count || 0,
        totalSharedAnalyses: sharedAnalysesCount.count || 0,
        activeUsersToday: activeUsers.count || 0
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const handleDeletePost = async (id: string, type: 'discussion' | 'introduction') => {
    if (!confirm('Opravdu chcete smazat tento příspěvek?')) return;

    try {
      const { error } = await supabase
        .from('community_posts')
        .delete()
        .eq('id', id);

      if (error) throw error;

      if (type === 'discussion') {
        setDiscussions(prev => prev.filter(d => d.id !== id));
      } else {
        setIntroductions(prev => prev.filter(i => i.id !== id));
      }

      toast({
        title: "Úspěch",
        description: "Příspěvek byl smazán.",
      });
    } catch (error) {
      console.error("Error deleting post:", error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat příspěvek.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Opravdu chcete smazat tuto zprávu?')) return;

    try {
      const { error } = await supabase
        .from('community_messages')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setLiveChat(prev => prev.filter(m => m.id !== id));

      toast({
        title: "Úspěch",
        description: "Zpráva byla smazána.",
      });
    } catch (error) {
      console.error("Error deleting message:", error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat zprávu.",
        variant: "destructive"
      });
    }
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), {
        addSuffix: true,
        locale: cs
      });
    } catch (error) {
      return "N/A";
    }
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const filterContent = (content: any[], searchField: string) => {
    if (!searchTerm.trim()) return content;
    const search = searchTerm.toLowerCase();
    return content.filter(item => 
      item[searchField]?.toLowerCase().includes(search) ||
      item.author_name?.toLowerCase().includes(search)
    );
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'open': 'bg-red-100 text-red-800',
      'resolved': 'bg-green-100 text-green-800',
      'in_progress': 'bg-yellow-100 text-yellow-800'
    };
    return <Badge className={colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      'high': 'bg-red-100 text-red-800',
      'medium': 'bg-yellow-100 text-yellow-800',
      'low': 'bg-gray-100 text-gray-800'
    };
    return <Badge className={colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{priority}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.totalDiscussions}</div>
              <div className="text-xs text-muted-foreground">Diskuze</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.totalLiveMessages}</div>
              <div className="text-xs text-muted-foreground">Live zprávy</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.totalUseCases}</div>
              <div className="text-xs text-muted-foreground">Use-casy</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.totalBugReports}</div>
              <div className="text-xs text-muted-foreground">Problémy</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{stats.totalIntroductions}</div>
              <div className="text-xs text-muted-foreground">Představení</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{stats.totalSharedAnalyses}</div>
              <div className="text-xs text-muted-foreground">Sdílené analýzy</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{stats.activeUsersToday}</div>
              <div className="text-xs text-muted-foreground">Aktivní dnes</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main content */}
      <Card className="rounded-2xl shadow border">
        <CardHeader>
          <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-agent-blue">Správa komunity</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Hledat v komunitě..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button onClick={loadCommunityData} variant="outline" size="sm">
                Obnovit
          </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="discussions">Diskuze ({stats.totalDiscussions})</TabsTrigger>
              <TabsTrigger value="livechat">Live Chat ({stats.totalLiveMessages})</TabsTrigger>
              <TabsTrigger value="usecases">Use Cases ({stats.totalUseCases})</TabsTrigger>
              <TabsTrigger value="bugs">Bug Reports ({stats.totalBugReports})</TabsTrigger>
              <TabsTrigger value="introductions">Představení ({stats.totalIntroductions})</TabsTrigger>
              <TabsTrigger value="shared">Sdílené analýzy ({stats.totalSharedAnalyses})</TabsTrigger>
              <TabsTrigger value="stats">Statistiky</TabsTrigger>
            </TabsList>

            {/* Discussions */}
            <TabsContent value="discussions" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Diskuzní příspěvky</h3>
                  <Badge variant="outline">{filterContent(discussions, 'content').length} příspěvků</Badge>
                </div>
                {isLoading ? (
                  <div className="text-center py-8">Načítám...</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Autor</TableHead>
                        <TableHead>Obsah</TableHead>
                        <TableHead>Datum</TableHead>
                        <TableHead>Reakce</TableHead>
                        <TableHead className="text-right">Akce</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterContent(discussions, 'content').map((post) => (
                        <TableRow key={post.id}>
                          <TableCell className="font-medium">{post.author_name}</TableCell>
                          <TableCell className="max-w-xs">
                            {post.title && <div className="font-medium mb-1">{post.title}</div>}
                            <div className="text-sm text-muted-foreground">{truncateText(post.content)}</div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{formatTimeAgo(post.created_at)}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              ❤️ {post.likes} • 💬 {post.comments}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Detail
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Upravit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  className="text-red-600"
                                  onClick={() => handleDeletePost(post.id, 'discussion')}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Smazat
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </TabsContent>

            {/* Live Chat */}
            <TabsContent value="livechat" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Live Chat zprávy</h3>
                  <Badge variant="outline">{filterContent(liveChat, 'content').length} zpráv</Badge>
                </div>
                {isLoading ? (
                  <div className="text-center py-8">Načítám...</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Autor</TableHead>
                        <TableHead>Zpráva</TableHead>
                        <TableHead>Čas</TableHead>
                        <TableHead className="text-right">Akce</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterContent(liveChat, 'content').map((message) => (
                        <TableRow key={message.id}>
                          <TableCell className="font-medium">{message.author_name}</TableCell>
                          <TableCell className="max-w-md">
                            <div className="text-sm">{truncateText(message.content, 150)}</div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{formatTimeAgo(message.created_at)}</TableCell>
                          <TableCell className="text-right">
            <Button 
                              variant="ghost" 
              size="sm"
                              onClick={() => handleDeleteMessage(message.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </TabsContent>

            {/* Use Cases */}
            <TabsContent value="usecases" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Use-casy a zkušenosti</h3>
                  <Badge variant="outline">{useCases.length} use-casů</Badge>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Název</TableHead>
                      <TableHead>Popis</TableHead>
                      <TableHead>Autor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Datum</TableHead>
                      <TableHead className="text-right">Akce</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {useCases.map((useCase) => (
                      <TableRow key={useCase.id}>
                        <TableCell className="font-medium">{useCase.title}</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="text-sm text-muted-foreground">{truncateText(useCase.description)}</div>
                        </TableCell>
                        <TableCell>{useCase.author_name}</TableCell>
                        <TableCell>{getStatusBadge(useCase.status)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{formatTimeAgo(useCase.created_at)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreVertical className="h-4 w-4" />
            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Upravit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Bug Reports */}
            <TabsContent value="bugs" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Problémy a bug reporty</h3>
                  <Badge variant="outline">{bugReports.length} reportů</Badge>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Název</TableHead>
                      <TableHead>Popis</TableHead>
                      <TableHead>Autor</TableHead>
                      <TableHead>Priorita</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Datum</TableHead>
                      <TableHead className="text-right">Akce</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bugReports.map((bug) => (
                      <TableRow key={bug.id}>
                        <TableCell className="font-medium">{bug.title}</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="text-sm text-muted-foreground">{truncateText(bug.description)}</div>
                        </TableCell>
                        <TableCell>{bug.author_name}</TableCell>
                        <TableCell>{getPriorityBadge(bug.priority)}</TableCell>
                        <TableCell>{getStatusBadge(bug.status)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{formatTimeAgo(bug.created_at)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreVertical className="h-4 w-4" />
            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Upravit status
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
          </div>
            </TabsContent>
          
            {/* Introductions */}
            <TabsContent value="introductions" className="mt-6">
          <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Představení uživatelů</h3>
                  <Badge variant="outline">{filterContent(introductions, 'content').length} představení</Badge>
                </div>
                {isLoading ? (
                  <div className="text-center py-8">Načítám...</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Uživatel</TableHead>
                        <TableHead>Představení</TableHead>
                        <TableHead>Datum</TableHead>
                        <TableHead className="text-right">Akce</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterContent(introductions, 'content').map((intro) => (
                        <TableRow key={intro.id}>
                          <TableCell className="font-medium">{intro.author_name}</TableCell>
                          <TableCell className="max-w-md">
                            <div className="text-sm">{truncateText(intro.content.replace('#představení', '').trim(), 200)}</div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{formatTimeAgo(intro.created_at)}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Detail
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  className="text-red-600"
                                  onClick={() => handleDeletePost(intro.id, 'introduction')}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Smazat
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
          </div>
            </TabsContent>

            {/* Shared Analyses */}
            <TabsContent value="shared" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Share2 className="w-5 h-5" />
                    Sdílené Marketplace Analýzy
                  </CardTitle>
                  <CardDescription>
                    Přehled veřejně sdílených analýz z Montera agenta
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="mt-2 text-muted-foreground">Načítání sdílených analýz...</p>
                    </div>
                  ) : sharedAnalyses.length > 0 ? (
                    <div className="space-y-4">
                      {sharedAnalyses.map((analysis, index) => (
                        <Card key={analysis.id} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold">
                                    {analysis.share_title || analysis.product_name || `Analýza #${index + 1}`}
                                  </h4>
                                  <Badge variant="outline" className="text-xs">
                                    {analysis.generated_platforms?.join(', ') || 'Neznámé platformy'}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  Sdíleno: {new Date(analysis.shared_at).toLocaleDateString('cs-CZ', { 
                                    day: '2-digit', 
                                    month: '2-digit', 
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Uživatel ID: {analysis.user_id}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => window.open(`/marketplace/shared/${analysis.share_token}`, '_blank')}
                                >
                                  <ExternalLink className="w-4 h-4 mr-1" />
                                  Zobrazit
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => navigator.clipboard.writeText(`${window.location.origin}/marketplace/shared/${analysis.share_token}`)}
                                >
                                  <Copy className="w-4 h-4 mr-1" />
                                  Kopírovat
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Share2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Žádné sdílené analýzy</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Stats */}
            <TabsContent value="stats" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-blue-600 mb-2">Celkové diskuze</h3>
                    <p className="text-4xl font-bold">{stats.totalDiscussions}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-green-600 mb-2">Celkové zprávy</h3>
                    <p className="text-4xl font-bold">{stats.totalLiveMessages}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-purple-600 mb-2">Celkové use-casy</h3>
                    <p className="text-4xl font-bold">{stats.totalUseCases}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-orange-600 mb-2">Celkové problémy</h3>
                    <p className="text-4xl font-bold">{stats.totalBugReports}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-indigo-600 mb-2">Celková představení</h3>
                    <p className="text-4xl font-bold">{stats.totalIntroductions}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-emerald-600 mb-2">Celkové sdílené analýzy</h3>
                    <p className="text-4xl font-bold">{stats.totalSharedAnalyses}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-emerald-600 mb-2">Aktivní uživatelé dnes</h3>
                    <p className="text-4xl font-bold">{stats.activeUsersToday}</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}; 