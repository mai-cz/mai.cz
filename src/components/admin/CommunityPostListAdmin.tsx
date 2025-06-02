import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";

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

  if (isLoading) return <div>Načítám příspěvky...</div>;
  if (posts.length === 0) return <div>Žádné příspěvky nebyly nalezeny.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="py-2 px-4 text-left font-medium text-gray-600">Autor</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Obsah</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Vytvořeno</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Reakce</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-2 px-4 font-medium text-gray-900">{post.author_name}</td>
              <td className="py-2 px-4 text-gray-700">{truncateContent(post.content)}</td>
              <td className="py-2 px-4 text-gray-500">{formatTimeAgo(post.created_at)}</td>
              <td className="py-2 px-4 text-gray-500">
                {post.likes} ❤️ | {post.comments} 💬
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommunityPostListAdmin; 