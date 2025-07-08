import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageSquare, Share2, Users, Image, Video, Youtube, Play, Edit, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { cs } from "date-fns/locale";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Input } from "@/components/ui/input";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { commonThemeClasses } from "@/lib/theme-colors";
import { logErrorToDatabase } from "@/utils/errorLogging";
import { getDisplayName } from "@/utils/userUtils";

type Post = {
  id: string;
  author_name: string;
  author_avatar: string | null;
  content: string;
  created_at: string;
  likes: number;
  comments: number;
  liked?: boolean;
  media_url?: string | null;
  media_type?: string | null;
  user_id: string;
};

const CommunityFeed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video" | "youtube" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userLikes, setUserLikes] = useState<Record<string, boolean>>({});
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("Uživatel");
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isAdmin } = useUserRoles();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [editContent, setEditContent] = useState("");
  const [editMediaUrl, setEditMediaUrl] = useState("");
  const [editMediaType, setEditMediaType] = useState<"image" | "video" | "youtube" | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch current user data
  useEffect(() => {
    const fetchUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        // Get proper display name using utility function
        const displayName = getDisplayName(user);
        setUserName(displayName);
      }
    };
    
    fetchUserData();
  }, []);

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching posts:", error);
        await logErrorToDatabase({
          level: 'error',
          category: 'api_error',
          message: 'Failed to fetch community posts',
          context: 'CommunityFeed.fetchPosts',
          error_details: error,
          user_id: userId || undefined
        });
        toast.error("Nepodařilo se načíst příspěvky");
        return;
      }

      if (data) {
        setPosts(data as Post[]);
        
        // If user is logged in, fetch their likes
        if (userId) {
          fetchUserLikes(userId, data.map((post: Post) => post.id));
        }
      }
    };

    fetchPosts();

    // Set up realtime subscription for posts
    const postsChannel = supabase
      .channel('public:community_posts')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'community_posts' 
      }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setPosts(prevPosts => [payload.new as Post, ...prevPosts]);
        } else if (payload.eventType === 'UPDATE') {
          setPosts(prevPosts => 
            prevPosts.map(post => post.id === payload.new.id ? payload.new as Post : post)
          );
        } else if (payload.eventType === 'DELETE') {
          setPosts(prevPosts => 
            prevPosts.filter(post => post.id !== payload.old.id)
          );
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(postsChannel);
    };
  }, [userId]);

  // Fetch user likes
  const fetchUserLikes = async (userId: string, postIds: string[]) => {
    if (!postIds.length) return;

    const { data, error } = await supabase
      .from('community_post_likes')
      .select('post_id')
      .eq('user_id', userId);
    
    if (error) {
      console.error("Error fetching user likes:", error);
      await logErrorToDatabase({
        level: 'warning',
        category: 'api_error',
        message: 'Failed to fetch user likes for community posts',
        context: 'CommunityFeed.fetchUserLikes',
        error_details: error,
        user_id: userId
      });
      return;
    }
    
    if (data) {
      const likes: Record<string, boolean> = {};
      data.forEach(like => {
        likes[like.post_id] = true;
      });
      
      setUserLikes(likes);
      
      // Update posts with like status
      setPosts(prevPosts => 
        prevPosts.map(post => ({
          ...post,
          liked: likes[post.id] || false
        }))
      );
    }
  };

  const handlePostSubmit = async () => {
    if (!newPost.trim() || !userId) return;
    
    setIsSubmitting(true);
    
    // Get current user data for avatar
    const { data: { user } } = await supabase.auth.getUser();
    const avatarUrl = user?.user_metadata?.avatar_url || null;
    const avatarText = userName.charAt(0).toUpperCase();

    const newPostData = {
      user_id: userId,
      content: newPost,
      author_name: userName,
      author_avatar: avatarUrl || avatarText,
      media_url: mediaUrl || null,
      media_type: mediaType || null
    };

    const { data, error } = await supabase
      .from('community_posts')
      .insert(newPostData)
      .select()
      .single();
    
    setIsSubmitting(false);
    
    if (error) {
      console.error("Error adding post:", error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to add community post',
        context: 'CommunityFeed.handlePostSubmit',
        error_details: error,
        user_id: userId || undefined
      });
      toast.error("Nepodařilo se přidat příspěvek");
      return;
    }
    
    // Log community participation activity for onboarding tracking
    await logCommunityActivity();
    
    // Reset form
    setNewPost("");
    setMediaUrl("");
    setMediaType(null);
    
    toast.success("Příspěvek byl úspěšně přidán");
  };

  const logCommunityActivity = async () => {
    try {
      const contentPreview = newPost.substring(0, 100) + (newPost.length > 100 ? '...' : '');
      
      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: userId!,
          activity_type: 'community_post',
          title: 'Příspěvek v komunitě',
          description: `Uživatel přidal příspěvek do AI komunity. Náhled: ${contentPreview}`,
          metadata: {
            post_content_length: newPost.length,
            has_media: !!(mediaUrl && mediaType),
            media_type: mediaType
          }
        });

      if (error) {
        console.error('Error logging community activity:', error);
        await logErrorToDatabase({
          level: 'warning',
          category: 'api_error',
          message: 'Failed to log community activity',
          context: 'CommunityFeed.logCommunityActivity',
          error_details: error,
          user_id: userId || undefined
        });
      }
    } catch (error) {
      console.error('Error logging community activity:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'system_error',
        message: 'Unexpected error logging community activity',
        context: 'CommunityFeed.logCommunityActivity.catch',
        error_details: error,
        user_id: userId || undefined
      });
    }
  };

  const handleLike = async (postId: string, currentlyLiked: boolean | undefined) => {
    if (!userId) {
      toast.error("Pro hodnocení příspěvku se prosím přihlaste");
      return;
    }
    
    try {
      if (currentlyLiked) {
        // Unlike post
        await supabase
          .from('community_post_likes')
          .delete()
          .eq('user_id', userId)
          .eq('post_id', postId);
        
        // Fixed: Correct way to update the likes count
        await supabase
          .from('community_posts')
          .update({ likes: (await supabase.from('community_posts').select('likes').eq('id', postId).single()).data.likes - 1 })
          .eq('id', postId);
        
        setUserLikes(prev => ({
          ...prev,
          [postId]: false
        }));
        
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === postId 
              ? { ...post, likes: post.likes - 1, liked: false } 
              : post
          )
        );
      } else {
        // Like post
        await supabase
          .from('community_post_likes')
          .insert({ user_id: userId, post_id: postId });
        
        // Fixed: Correct way to update the likes count
        await supabase
          .from('community_posts')
          .update({ likes: (await supabase.from('community_posts').select('likes').eq('id', postId).single()).data.likes + 1 })
          .eq('id', postId);
        
        setUserLikes(prev => ({
          ...prev,
          [postId]: true
        }));
        
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === postId 
              ? { ...post, likes: post.likes + 1, liked: true } 
              : post
          )
        );
      }
    } catch (error) {
      console.error("Error updating like:", error);
      await logErrorToDatabase({
        level: 'error',
        category: 'user_action',
        message: 'Failed to update post like in community',
        context: 'CommunityFeed.handleLike',
        error_details: error,
        user_id: userId || undefined
      });
      toast.error("Nepodařilo se aktualizovat hodnocení");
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

  const detectMediaType = (url: string) => {
    if (!url.trim()) {
      setMediaType(null);
      return;
    }
    
    if (url.match(/\.(jpeg|jpg|gif|png)$/i)) {
      setMediaType("image");
    } else if (url.match(/\.(mp4|webm|ogg)$/i)) {
      setMediaType("video");
    } else if (url.match(/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)/i)) {
      setMediaType("youtube");
    } else {
      setMediaType(null);
    }
  };

  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}`
      : null;
  };

  const renderMediaPreview = (url: string, type: string | undefined | null) => {
    if (!url || !type) return null;

    switch (type) {
      case "image":
        return (
          <AspectRatio ratio={16/9} className="overflow-hidden rounded-md bg-muted">
            <img src={url} alt="Náhled" className="object-cover w-full h-full" />
          </AspectRatio>
        );
      case "video":
        return (
          <AspectRatio ratio={16/9} className="overflow-hidden rounded-md bg-black">
            <video 
              ref={videoRef}
              src={url} 
              controls 
              className="w-full h-full" 
              preload="metadata"
            />
          </AspectRatio>
        );
      case "youtube":
        const embedUrl = getYoutubeEmbedUrl(url);
        if (!embedUrl) return null;
        
        return (
          <AspectRatio ratio={16/9} className="overflow-hidden rounded-md">
            <iframe
              src={embedUrl}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        );
      default:
        return null;
    }
  };

  const openEditDialog = (post: Post) => {
    setEditPost(post);
    setEditContent(post.content);
    setEditMediaUrl(post.media_url || "");
    setEditMediaType((post.media_type as "image" | "video" | "youtube") || null);
    setEditDialogOpen(true);
  };

  const handleEditSave = async () => {
    if (!editPost) return;
    setIsEditing(true);
    const { error } = await supabase
      .from('community_posts')
      .update({ content: editContent, media_url: editMediaUrl, media_type: editMediaType })
      .eq('id', editPost.id);
    setIsEditing(false);
    if (error) {
      toast.error("Nepodařilo se upravit příspěvek");
      return;
    }
    setPosts(posts => posts.map(p => p.id === editPost.id ? { ...p, content: editContent, media_url: editMediaUrl, media_type: editMediaType } : p));
    setEditDialogOpen(false);
    toast.success("Příspěvek byl upraven");
  };

  return (
    <div className="space-y-3">
      {userId ? (
        <Card className={`${commonThemeClasses.card} shadow-sm`}>
          <CardHeader className="pb-2 pt-4">
            <h3 className={`text-base font-medium ${commonThemeClasses.headingPrimary}`}>Vytvořit příspěvek</h3>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-3">
              <Textarea 
                placeholder="Co máte na mysli? Sdílejte své zkušenosti, nápad nebo dotaz..."
                className="min-h-[80px]"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
              />
              
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setMediaUrl("");
                      setMediaType("image");
                    }}
                    className={cn(mediaType === "image" && "bg-blue-50 dark:bg-blue-900/50")}
                  >
                    <Image className="mr-1 h-4 w-4" />
                    Obrázek
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setMediaUrl("");
                      setMediaType("video");
                    }}
                    className={cn(mediaType === "video" && "bg-blue-50 dark:bg-blue-900/50")}
                  >
                    <Video className="mr-1 h-4 w-4" />
                    Video
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setMediaUrl("");
                      setMediaType("youtube");
                    }}
                    className={cn(mediaType === "youtube" && "bg-blue-50 dark:bg-blue-900/50")}
                  >
                    <Youtube className="mr-1 h-4 w-4" />
                    YouTube
                  </Button>
                </div>
                
                {mediaType && (
                  <div className="space-y-2">
                    <Input 
                      type="url" 
                      placeholder={
                        mediaType === "image" ? "Vložte URL obrázku..." :
                        mediaType === "video" ? "Vložte URL videa..." :
                        "Vložte URL YouTube videa..."
                      } 
                      value={mediaUrl}
                      onChange={(e) => {
                        setMediaUrl(e.target.value);
                        if (mediaType !== "youtube") {
                          detectMediaType(e.target.value);
                        }
                      }}
                    />
                    
                    {mediaUrl && (
                      <div className="mt-2">
                        {renderMediaPreview(mediaUrl, mediaType)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between pt-3 pb-4">
            <div className={`text-xs ${commonThemeClasses.textMuted}`}>
              Příspěvky jsou veřejné pro všechny uživatele komunity
            </div>
            <Button 
              onClick={handlePostSubmit} 
              disabled={!newPost.trim() || isSubmitting}
              size="sm"
            >
              {isSubmitting ? "Publikuji..." : "Publikovat"}
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card className={`${commonThemeClasses.card} opacity-60`}>
          <CardContent className="pt-4 pb-4 text-center">
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>Pro přidání příspěvku se prosím přihlaste.</p>
          </CardContent>
        </Card>
      )}
      
      <div className="space-y-3">
        {posts.length === 0 && (
          <div className={`relative p-6 text-center ${commonThemeClasses.card} rounded-xl shadow-sm`}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
            <p className={`text-base font-medium ${commonThemeClasses.headingPrimary}`}>Zatím zde nejsou žádné příspěvky</p>
            <p className={`text-sm ${commonThemeClasses.textMuted} mt-1`}>Buďte první, kdo přidá příspěvek!</p>
          </div>
        )}
        {posts.map((post) => (
          <div
            key={post.id}
            className={`${commonThemeClasses.card} rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group relative overflow-hidden`}
          >
            {(isAdmin || (userId && post.user_id === userId)) && (
              <div className="absolute top-3 right-3 flex gap-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  className={`p-1.5 rounded-lg ${commonThemeClasses.card} hover:bg-blue-50 dark:hover:bg-blue-900/50 ${commonThemeClasses.textMuted} hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm`}
                  title="Upravit příspěvek"
                  onClick={() => openEditDialog(post)}
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>
                <button
                  className={`p-1.5 rounded-lg ${commonThemeClasses.card} hover:bg-red-50 dark:hover:bg-red-900/50 ${commonThemeClasses.textMuted} hover:text-red-600 dark:hover:text-red-400 transition-colors shadow-sm`}
                  title="Smazat příspěvek"
                  onClick={async () => {
                    if (window.confirm('Opravdu chcete smazat tento příspěvek?')) {
                      await supabase.from('community_posts').delete().eq('id', post.id);
                      setPosts(posts => posts.filter(p => p.id !== post.id));
                      toast.success('Příspěvek byl smazán.');
                    }
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-3 p-4 pb-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium text-sm">
                  {post.author_avatar || post.author_name.charAt(0).toUpperCase()}
                </AvatarFallback>
                <AvatarImage 
                  src={post.author_avatar?.startsWith('http') 
                    ? post.author_avatar 
                    : `https://api.dicebear.com/7.x/personas/svg?seed=${post.author_name}`
                  } 
                />
              </Avatar>
              <div className="flex-1">
                <p className={`font-semibold ${commonThemeClasses.headingPrimary} text-sm`}>{post.author_name}</p>
                <p className={`text-xs ${commonThemeClasses.textMuted}`}>{formatTimeAgo(post.created_at)}</p>
              </div>
            </div>
            <div className="px-4 pb-3">
              <p className={`whitespace-pre-wrap text-sm leading-normal ${commonThemeClasses.headingPrimary}`}>{post.content}</p>
              {post.media_url && (
                <div className="mt-3">
                  {renderMediaPreview(post.media_url, post.media_type)}
                </div>
              )}
            </div>
            <div className={`flex justify-between items-center px-4 pb-3 pt-2 border-t ${commonThemeClasses.border}`}>
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={cn(`${commonThemeClasses.textMuted} hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors text-xs`, post.liked && "text-red-500 bg-red-50 dark:bg-red-900/20")}
                  onClick={() => handleLike(post.id, post.liked)}
                >
                  <Heart className={cn("mr-1 h-3.5 w-3.5", post.liked ? "fill-red-500" : "")}/>
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className={`${commonThemeClasses.textMuted} hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-xs`}>
                  <MessageSquare className="mr-1 h-3.5 w-3.5" />
                  {post.comments}
                </Button>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className={`${commonThemeClasses.textMuted} hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-xs`}
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Odkaz zkopírován do schránky");
                }}
              >
                <Share2 className="mr-1 h-3.5 w-3.5" />
                Sdílet
              </Button>
            </div>
          </div>
        ))}
      </div>
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upravit příspěvek</DialogTitle>
          </DialogHeader>
          <Textarea
            className="min-h-[120px] mb-4"
            value={editContent}
            onChange={e => setEditContent(e.target.value)}
            autoFocus
          />
          <Input
            type="url"
            placeholder="URL obrázku/videa/YouTube (volitelné)"
            value={editMediaUrl}
            onChange={e => {
              setEditMediaUrl(e.target.value);
              if (!e.target.value.trim()) setEditMediaType(null);
              else if (e.target.value.match(/\.(jpeg|jpg|gif|png)$/i)) setEditMediaType("image");
              else if (e.target.value.match(/\.(mp4|webm|ogg)$/i)) setEditMediaType("video");
              else if (e.target.value.match(/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)/i)) setEditMediaType("youtube");
              else setEditMediaType(null);
            }}
            className="mb-2"
          />
          {editMediaUrl && renderMediaPreview(editMediaUrl, editMediaType)}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)} disabled={isEditing}>Zrušit</Button>
            <Button onClick={handleEditSave} disabled={isEditing || !editContent.trim()}>{isEditing ? "Ukládám..." : "Uložit změny"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CommunityFeed;
