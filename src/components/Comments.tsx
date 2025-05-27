import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";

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
  // const { session } = useAuth();
  const { toast } = useToast();
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user || null);
    };
    fetchUser();
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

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
    if (!user || !comment.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("news_comments").insert({
        article_id: articleId,
        content: comment.trim(),
        user_id: user.id,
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 max-w-4xl mx-auto mt-4">
      <div className="mb-2 flex items-center gap-2">
        <h2 className="text-xl font-bold text-gray-900">Komentáře</h2>
        <span className="text-gray-400 text-sm font-medium">({comments.length})</span>
      </div>
      <div className="border-t border-gray-100 my-4" />
      {/* Comment form */}
      {user ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <Textarea 
            placeholder="Napište komentář..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="min-h-[80px] text-sm"
          />
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={isSubmitting || !comment.trim()}
              className="bg-gradient-to-r from-agent-purple to-agent-blue text-white px-6 py-2 rounded-lg text-sm shadow"
            >
              {isSubmitting ? "Odesílám..." : "Přidat komentář"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 p-3 rounded-lg text-center text-sm">
          <p className="text-gray-500 mb-2">Pro přidání komentáře se musíte přihlásit</p>
          <Button 
            variant="link" 
            asChild 
            className="text-agent-purple hover:text-agent-blue text-sm"
          >
            <Link to="/auth">Přihlásit se</Link>
          </Button>
        </div>
      )}
      <div className="border-t border-gray-100 my-4" />
      {/* Comments list */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="text-center py-6">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-t-agent-purple mx-auto" />
            <p className="mt-2 text-gray-400 text-sm">Načítám komentáře...</p>
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <div 
              key={comment.id} 
              className="bg-gray-50 p-3 rounded-lg flex items-start gap-3 border border-gray-100 shadow-sm"
            >
              <Avatar className="h-7 w-7 border border-gray-200 mt-1">
                <AvatarImage src={comment.author_avatar} />
                <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                  {comment.author_name?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-gray-900">
                    {comment.author_name || "Uživatel"}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(comment.created_at).toLocaleDateString('cs')}
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-snug">{comment.content}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 py-6 text-sm">
            Zatím zde nejsou žádné komentáře
          </p>
        )}
      </div>
    </div>
  );
};
