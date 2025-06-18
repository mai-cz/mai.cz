import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { useUserRoles } from "@/hooks/useUserRoles";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

type IntroPost = {
  id: string;
  user_id: string;
  author_name: string;
  author_avatar: string | null;
  content: string;
  created_at: string;
};

const CommunityProfiles = () => {
  const [introPosts, setIntroPosts] = useState<IntroPost[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [newIntro, setNewIntro] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userName, setUserName] = useState<string>("Uživatel");
  const { isAdmin } = useUserRoles();

  useEffect(() => {
    fetchCurrentUser();
    fetchIntroPosts();
  }, []);

  const fetchCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setCurrentUser(user);
      const displayName = user.user_metadata?.full_name || 
                         user.user_metadata?.name ||
                         user.email?.split('@')[0] || 
                         "Uživatel";
      setUserName(displayName);
    }
  };

  const fetchIntroPosts = async () => {
    // Pro jednoduchý prototyp použijeme community_posts tabulku s tag "intro"
    // V reálné aplikaci by bylo lepší mít separátní tabulku
    const { data, error } = await supabase
      .from('community_posts')
      .select('*')
      .like('content', '%#představení%')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error("Error fetching intro posts:", error);
      // Fallback na mock data
      setIntroPosts([
        {
          id: "1",
          user_id: "user1",
          author_name: "Jan Novák",
          author_avatar: "JN",
          content: "Ahoj! 👋 Jsem Jan, AI Developer s 5 lety zkušeností. Pracuji hlavně s NLP a computer vision. Těším se na diskuze o ML!",
          created_at: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: "2", 
          user_id: "user2",
          author_name: "Marie Svobodová",
          author_avatar: "MS",
          content: "Čau všem! ✨ Product Manager se zaměřením na AI produkty. Pomáhám firmám implementovat AI do businessu. Ráda bych se připojila k diskuzím!",
          created_at: new Date(Date.now() - 7200000).toISOString()
        },
        {
          id: "3",
          user_id: "user3", 
          author_name: "Tomáš Kraus",
          author_avatar: "TK",
          content: "Hello! 🚀 Data Scientist a ML Engineer. Dělám prediktivní modely a big data analytics. Zajímá mě hlavně deep learning.",
          created_at: new Date(Date.now() - 10800000).toISOString()
        }
      ]);
    } else {
      setIntroPosts(data || []);
    }
  };

  const handleSubmitIntro = async () => {
    if (!newIntro.trim() || !currentUser) return;
    
    setIsSubmitting(true);
    
    const introContent = `${newIntro} #představení`;
    const avatarUrl = currentUser.user_metadata?.avatar_url || null;
    const avatarText = userName.charAt(0).toUpperCase();

    const newPost = {
      user_id: currentUser.id,
      content: introContent,
      author_name: userName,
      author_avatar: avatarUrl || avatarText
    };

    const { data, error } = await supabase
      .from('community_posts')
      .insert(newPost)
      .select()
      .single();
    
    setIsSubmitting(false);
    
    if (error) {
      console.error("Error adding intro:", error);
      toast.error("Nepodařilo se přidat představení");
      return;
    }
    
    // Log community participation activity for onboarding tracking
    await logCommunityActivity();
    
    // Add to local state
    setIntroPosts(prev => [data, ...prev]);
    setNewIntro("");
    toast.success("Představení bylo úspěšně přidáno");
  };

  const logCommunityActivity = async () => {
    try {
      const contentPreview = newIntro.substring(0, 100) + (newIntro.length > 100 ? '...' : '');
      
      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: currentUser.id,
          activity_type: 'community_post',
          title: 'Představení v komunitě',
          description: `Uživatel se představil v AI komunitě. Náhled: ${contentPreview}`,
          metadata: {
            post_content_length: newIntro.length,
            post_type: 'introduction'
          }
        });

      if (error) {
        console.error('Error logging community activity:', error);
      }
    } catch (error) {
      console.error('Error logging community activity:', error);
    }
  };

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

  return (
    <div className="space-y-4">
      {/* Formulář pro nové představení */}
      {currentUser && (
        <div className={`${commonThemeClasses.card} rounded-lg p-4 space-y-3`}>
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-sm">{userName.charAt(0)}</AvatarFallback>
              <AvatarImage 
                src={currentUser?.user_metadata?.avatar_url 
                  ? currentUser.user_metadata.avatar_url 
                  : `https://api.dicebear.com/7.x/personas/svg?seed=${userName}`
                } 
              />
            </Avatar>
            <span className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>{userName}</span>
          </div>
          
          <Textarea
            placeholder="Ahoj! Jsem... (napište krátce kdo jste, čím se zabýváte, co vás zajímá na AI)"
            value={newIntro}
            onChange={(e) => setNewIntro(e.target.value)}
            className="min-h-[80px] resize-none"
          />
          
          <div className="flex justify-end">
            <Button 
              onClick={handleSubmitIntro} 
              disabled={!newIntro.trim() || isSubmitting}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Send className="h-4 w-4 mr-1" />
              {isSubmitting ? "Odesílám..." : "Odeslat"}
            </Button>
          </div>
        </div>
      )}

      {/* Seznam představení - chat styl */}
      <div className="space-y-3">
        {introPosts.map((post) => (
          <div key={post.id} className="flex gap-3 py-2">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarFallback className="text-sm bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                {post.author_avatar || post.author_name.charAt(0)}
              </AvatarFallback>
              <AvatarImage 
                src={post.author_avatar?.startsWith('http') 
                  ? post.author_avatar 
                  : `https://api.dicebear.com/7.x/personas/svg?seed=${post.author_name}`
                } 
              />
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>{post.author_name}</span>
                  <span className={`text-xs ${commonThemeClasses.textMuted}`}>{formatTimeAgo(post.created_at)}</span>
                </div>
                {(isAdmin || (currentUser && post.user_id === currentUser.id)) && (
                  <button
                    className={`p-1 ${commonThemeClasses.textMuted} hover:text-red-500 dark:hover:text-red-400`}
                    title="Smazat příspěvek"
                    onClick={async () => {
                      if (window.confirm('Opravdu chcete smazat tento příspěvek?')) {
                        try {
                          console.log('Attempting to delete intro post:', post.id, 'isAdmin:', isAdmin, 'currentUserId:', currentUser?.id);
                          
                          const { error } = await supabase
                            .from('community_posts')
                            .delete()
                            .eq('id', post.id);
                          
                          if (error) {
                            console.error('Error deleting intro post:', error);
                            toast.error(`Chyba při mazání: ${error.message}`);
                            return;
                          }
                          
                          setIntroPosts(posts => posts.filter(p => p.id !== post.id));
                          toast.success('Příspěvek byl smazán.');
                        } catch (error) {
                          console.error('Unexpected error deleting intro post:', error);
                          toast.error('Neočekávaná chyba při mazání příspěvku');
                        }
                      }
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
              
              <div className={`text-sm ${commonThemeClasses.textMuted} leading-relaxed`}>
                {post.content.replace('#představení', '').trim()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {introPosts.length === 0 && (
        <div className={`text-center py-8 ${commonThemeClasses.textMuted}`}>
          <p className="text-sm">Zatím se nikdo nepředstavil. Buďte první!</p>
        </div>
      )}
    </div>
  );
};

export default CommunityProfiles; 