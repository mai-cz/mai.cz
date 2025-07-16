import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type Post = {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
  likes: number;
  comments: number;
};

const CommunityPostListAdmin = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("community_posts")
        .select("id, author_name, content, created_at, likes, comments")
        .order("created_at", { ascending: false })
        .limit(10);
      if (!error && data) setPosts(data);
      setIsLoading(false);
    };
    fetchPosts();
  }, []);

  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), {
        addSuffix: true,
        locale: cs
      });
    } catch (error) {
      return "";
    }
  };

  const truncateContent = (content: string, maxLength: number = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + "...";
  };

  const filteredPosts = posts.filter(post => {
    const q = search.toLowerCase();
    return (
      post.author_name?.toLowerCase().includes(q) ||
      post.content?.toLowerCase().includes(q)
    );
  });

  if (isLoading) return <div>Načítám příspěvky...</div>;

  return (
    <Card className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Správa příspěvků</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 max-w-xs">
          <Input
            placeholder="Hledat příspěvky..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Autor</TableHead>
                <TableHead>Obsah</TableHead>
                <TableHead>Vytvořeno</TableHead>
                <TableHead>Reakce</TableHead>
                <TableHead className="text-right">Akce</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    {search ? 'Žádné příspěvky neodpovídají hledání.' : 'Zatím nejsou v systému žádné příspěvky.'}
                  </TableCell>
                </TableRow>
              )}
              {filteredPosts.map((post) => (
                <TableRow key={post.id} className="hover:bg-accent/50 transition-colors">
                  <TableCell className="font-medium text-foreground max-w-xs truncate">{post.author_name}</TableCell>
                  <TableCell className="text-foreground max-w-xs truncate">{truncateContent(post.content)}</TableCell>
                  <TableCell className="text-gray-500">{formatTimeAgo(post.created_at)}</TableCell>
                  <TableCell className="text-gray-500">{post.likes} ❤️ | {post.comments} 💬</TableCell>
                  <TableCell className="text-right">
                    {/* Akce (např. detail, smazat) lze doplnit zde */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommunityPostListAdmin; 