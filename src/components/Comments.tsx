
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Comment {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  author_name?: string;
  author_avatar?: string;
}

interface CommentsProps {
  articleId: string;
}

export const Comments = ({ articleId }: CommentsProps) => {
  const { session } = useAuth();
  const { toast } = useToast();
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch comments
  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("news_comments")
        .select("*")
        .eq("article_id", articleId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setComments(data || []);
    } catch (error) {
      console.error("Error fetching comments:", error);
      toast({
        title: "Chyba při načítání komentářů",
        description: "Zkuste to prosím později",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Submit comment
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user || !comment.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("news_comments").insert({
        article_id: articleId,
        content: comment.trim(),
        user_id: session.user.id,
      });

      if (error) throw error;

      setComment("");
      fetchComments();
      toast({
        title: "Komentář přidán",
        description: "Váš komentář byl úspěšně přidán",
      });
    } catch (error) {
      console.error("Error adding comment:", error);
      toast({
        title: "Chyba při přidávání komentáře",
        description: "Zkuste to prosím později",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load comments on mount
  useEffect(() => {
    fetchComments();
  }, [articleId]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Komentáře</h2>
        <span className="text-gray-500 text-sm">{comments.length} komentářů</span>
      </div>

      {/* Comment form */}
      {session?.user ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea 
            placeholder="Napište komentář..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="min-h-[100px]"
          />
          <Button 
            type="submit" 
            disabled={isSubmitting || !comment.trim()}
            className="bg-gradient-to-r from-agent-purple to-agent-blue text-white"
          >
            {isSubmitting ? "Odesílám..." : "Přidat komentář"}
          </Button>
        </form>
      ) : (
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-gray-600">Pro přidání komentáře se musíte přihlásit</p>
          <Button 
            variant="link" 
            asChild 
            className="text-agent-purple hover:text-agent-blue"
          >
            <Link to="/auth">Přihlásit se</Link>
          </Button>
        </div>
      )}

      {/* Comments list */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto" />
            <p className="mt-2 text-gray-500">Načítám komentáře...</p>
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <div 
              key={comment.id} 
              className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-gray-100"
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 border border-gray-200">
                  <AvatarImage src={comment.author_avatar} />
                  <AvatarFallback className="bg-agent-purple/10 text-agent-purple">
                    {comment.author_name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {comment.author_name || "Uživatel"}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(comment.created_at).toLocaleDateString('cs')}
                    </span>
                  </div>
                  <p className="mt-1 text-gray-700">{comment.content}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-8">
            Zatím zde nejsou žádné komentáře
          </p>
        )}
      </div>
    </div>
  );
};
