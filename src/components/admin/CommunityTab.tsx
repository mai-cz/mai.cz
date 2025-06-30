import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Eye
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

  // Stats
  const [stats, setStats] = useState({
    totalDiscussions: 0,
    totalLiveMessages: 0,
    totalUseCases: 0,
    totalBugReports: 0,
    totalIntroductions: 0,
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

  const loadStats = async () => {
    try {
      // Get real statistics from all community tables using MCP
      const today = new Date().toISOString().split('T')[0];
      
      // Execute multiple count queries via MCP
      const queries = [
        'SELECT COUNT(*) as count FROM community_posts',
        'SELECT COUNT(*) as count FROM community_messages',
        'SELECT COUNT(*) as count FROM use_case_submissions',
        'SELECT COUNT(*) as count FROM bug_reports',
        `SELECT COUNT(DISTINCT author_id) as count FROM community_posts WHERE created_at >= '${today}T00:00:00Z'`
      ];

      const results = await Promise.all(
        queries.map(async (query) => {
          try {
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
              return { data: [{ count: 0 }] };
            }

            const result = await response.json();
            return result.error ? { data: [{ count: 0 }] } : result;
          } catch {
            return { data: [{ count: 0 }] };
          }
        })
      );

      setStats({
        totalDiscussions: results[0]?.data?.[0]?.count || 0,
        totalLiveMessages: results[1]?.data?.[0]?.count || 0,
        totalUseCases: results[2]?.data?.[0]?.count || 0,
        totalBugReports: results[3]?.data?.[0]?.count || 0,
        totalIntroductions: introductions.length,
        activeUsersToday: results[4]?.data?.[0]?.count || 0
      });
    } catch (error) {
      console.error("Error loading stats:", error);
      // Fallback to basic stats if detailed query fails
      setStats({
        totalDiscussions: discussions.length,
        totalLiveMessages: liveChat.length,
        totalUseCases: useCases.length,
        totalBugReports: bugReports.length,
        totalIntroductions: introductions.length,
        activeUsersToday: 0
      });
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
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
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
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="discussions" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Diskuze
              </TabsTrigger>
              <TabsTrigger value="live-chat" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Live Chat
              </TabsTrigger>
              <TabsTrigger value="use-cases" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                Use-casy
              </TabsTrigger>
              <TabsTrigger value="problems" className="flex items-center gap-2">
                <Bug className="h-4 w-4" />
                Problémy
              </TabsTrigger>
              <TabsTrigger value="introductions" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Představení
              </TabsTrigger>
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
            <TabsContent value="live-chat" className="mt-6">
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
            <TabsContent value="use-cases" className="mt-6">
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
            <TabsContent value="problems" className="mt-6">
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
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}; 