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
        // Use email as name if no other name is available
        const displayName = user.user_metadata?.full_name || 
                           user.user_metadata?.name ||
                           user.email?.split('@')[0] || 
                           "Uživatel";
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
    
    // Get the first character of the username for avatar fallback
    const avatarText = userName.charAt(0).toUpperCase();

    const newPostData = {
      user_id: userId,
      content: newPost,
      author_name: userName,
      author_avatar: avatarText,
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
      }
    } catch (error) {
      console.error('Error logging community activity:', error);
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
    setEditMediaType(post.media_type || null);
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
    <div className="space-y-6">
      {userId ? (
        <Card>
          <CardHeader className="pb-3">
            <h3 className="text-lg font-medium">Vytvořit příspěvek</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea 
                placeholder="Co máte na mysli? Sdílejte své zkušenosti, nápad nebo dotaz..."
                className="min-h-[120px]"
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
                    className={cn(mediaType === "image" && "bg-blue-50")}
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
                    className={cn(mediaType === "video" && "bg-blue-50")}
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
                    className={cn(mediaType === "youtube" && "bg-blue-50")}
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
          <CardFooter className="flex justify-between">
            <div className="text-xs text-muted-foreground">
              Příspěvky jsou veřejné pro všechny uživatele komunity
            </div>
            <Button 
              onClick={handlePostSubmit} 
              disabled={!newPost.trim() || isSubmitting}
            >
              {isSubmitting ? "Publikuji..." : "Publikovat"}
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card className="bg-muted/50">
          <CardContent className="pt-6 pb-6 text-center">
            <p>Pro přidání příspěvku se prosím přihlaste.</p>
          </CardContent>
        </Card>
      )}
      
      <div className="space-y-4">
        {posts.length === 0 && (
          <div className="p-6 text-center text-muted-foreground bg-white/80 rounded-2xl shadow-sm">
            <p>Zatím zde nejsou žádné příspěvky. Buďte první, kdo přidá příspěvek!</p>
          </div>
        )}
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white/90 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-200 px-0 md:px-2 py-4 md:py-6 flex flex-col gap-2 group relative"
          >
            {(isAdmin || (userId && post.user_id === userId)) && (
              <div className="absolute top-4 right-6 flex gap-2 z-10">
                <button
                  className="p-2 rounded-full hover:bg-black/10 text-black"
                  title="Upravit příspěvek"
                  onClick={() => openEditDialog(post)}
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  className="p-2 rounded-full hover:bg-red-50 text-red-600"
                  title="Smazat příspěvek"
                  onClick={async () => {
                    if (window.confirm('Opravdu chcete smazat tento příspěvek?')) {
                      await supabase.from('community_posts').delete().eq('id', post.id);
                      setPosts(posts => posts.filter(p => p.id !== post.id));
                      toast.success('Příspěvek byl smazán.');
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-3 px-6">
              <Avatar>
                <AvatarFallback>{post.author_avatar || post.author_name.charAt(0)}</AvatarFallback>
                <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${post.author_name}`} />
              </Avatar>
              <div>
                <p className="font-medium">{post.author_name}</p>
                <p className="text-xs text-gray-400">{formatTimeAgo(post.created_at)}</p>
              </div>
            </div>
            <div className="pt-2 px-6 pb-2">
              <p className="whitespace-pre-wrap text-base text-gray-900">{post.content}</p>
              {post.media_url && (
                <div className="mt-3">
                  {renderMediaPreview(post.media_url, post.media_type)}
                </div>
              )}
            </div>
            <div className="flex justify-between items-center px-6 pt-2">
              <div className="flex gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={cn("text-black hover:bg-black/10", post.liked && "text-red-500")}
                  onClick={() => handleLike(post.id, post.liked)}
                >
                  <Heart className={cn("mr-1 h-4 w-4", post.liked ? "fill-red-500" : "text-black")}/>
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-black hover:bg-black/10">
                  <MessageSquare className="mr-1 h-4 w-4 text-black" />
                  {post.comments}
                </Button>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-black hover:bg-black/10"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Odkaz zkopírován do schránky");
                }}
              >
                <Share2 className="mr-1 h-4 w-4 text-black" />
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
