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
import { getDisplayName } from "@/utils/userUtils";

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
      const displayName = getDisplayName(user);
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
        <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-6 bg-white dark:bg-gray-950 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-10 w-10 ring-2 ring-gray-100 dark:ring-gray-800">
              <AvatarFallback className="text-sm bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 font-semibold">
                {userName.charAt(0)}
              </AvatarFallback>
              <AvatarImage 
                src={currentUser?.user_metadata?.avatar_url 
                  ? currentUser.user_metadata.avatar_url 
                  : `https://api.dicebear.com/7.x/personas/svg?seed=${userName}`
                } 
              />
            </Avatar>
            <span className="text-base font-semibold text-gray-950 dark:text-white">{userName}</span>
          </div>
          
          <Textarea
            placeholder="Ahoj! Jsem... (napište krátce kdo jste, čím se zabýváte, co vás zajímá na AI)"
            value={newIntro}
            onChange={(e) => setNewIntro(e.target.value)}
            className="min-h-[100px] resize-none text-sm border-gray-200 dark:border-gray-800 focus:border-gray-300 dark:focus:border-gray-700 rounded-lg mb-4"
          />
          
          <div className="flex justify-end">
            <Button 
              onClick={handleSubmitIntro} 
              disabled={!newIntro.trim() || isSubmitting}
              size="sm"
              className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-9 px-4 rounded-md font-medium text-sm shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Send className="h-4 w-4 mr-1.5" />
              {isSubmitting ? "Odesílám..." : "Odeslat"}
            </Button>
          </div>
        </div>
      )}

      {/* Seznam představení - moderní card styl */}
      <div className="space-y-3">
        {introPosts.map((post) => (
          <div key={post.id} className="border border-gray-200 dark:border-gray-800 rounded-xl p-5 bg-white dark:bg-gray-950 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm">
            <div className="flex gap-4">
              <Avatar className="h-10 w-10 flex-shrink-0 ring-2 ring-gray-100 dark:ring-gray-800">
                <AvatarFallback className="text-sm bg-gradient-to-br from-blue-600 to-blue-500 text-white font-semibold">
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
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-950 dark:text-white">{post.author_name}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">{formatTimeAgo(post.created_at)}</span>
                  </div>
                  {(isAdmin || (currentUser && post.user_id === currentUser.id)) && (
                    <button
                      className="p-1.5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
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
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                
                <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {post.content.replace('#představení', '').trim()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {introPosts.length === 0 && (
        <div className="text-center py-12 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950">
          <p className="text-sm text-gray-500 dark:text-gray-500">Zatím se nikdo nepředstavil. Buďte první!</p>
        </div>
      )}
    </div>
  );
};

export default CommunityProfiles; 