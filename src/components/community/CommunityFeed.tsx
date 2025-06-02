
import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Send, Image, Video, Youtube, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type MediaType = "image" | "video" | "youtube";

interface Post {
  id: string;
  content: string;
  author_name: string;
  author_avatar: string | null;
  created_at: string;
  likes: number;
  comments: number;
  media_url: string | null;
  media_type: MediaType | null;
  user_id: string;
}

const CommunityFeed = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaType, setMediaType] = useState<MediaType>("image");
  const [isLoading, setIsLoading] = useState(false);
  const [showMediaInput, setShowMediaInput] = useState(false);

  const detectMediaType = (url: string): MediaType | null => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'youtube';
    }
    if (url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      return 'image';
    }
    if (url.match(/\.(mp4|webm|ogg|mov)$/i)) {
      return 'video';
    }
    return null;
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Type-safe conversion of database results
      const typedPosts: Post[] = (data || []).map(post => ({
        ...post,
        media_type: post.media_type as MediaType | null
      }));
      
      setPosts(typedPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast({
        title: "Chyba při načítání příspěvků",
        description: "Nepodařilo se načíst příspěvky",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newPost.trim()) return;

    setIsLoading(true);
    try {
      const postData = {
        content: newPost.trim(),
        author_name: user.email?.split('@')[0] || 'Anonymní uživatel',
        author_avatar: null,
        user_id: user.id,
        media_url: mediaUrl || null,
        media_type: mediaUrl ? mediaType : null,
      };

      const { error } = await supabase
        .from('community_posts')
        .insert([postData]);

      if (error) throw error;

      setNewPost("");
      setMediaUrl("");
      setShowMediaInput(false);
      await fetchPosts();
      
      toast({
        title: "Příspěvek byl přidán",
        description: "Váš příspěvek byl úspěšně publikován",
      });
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: "Chyba při vytváření příspěvku",
        description: "Nepodařilo se vytvořit příspěvek",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    if (!user) return;

    try {
      // Check if user already liked this post
      const { data: existingLike } = await supabase
        .from('community_post_likes')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .single();

      if (existingLike) {
        // Unlike the post
        await supabase
          .from('community_post_likes')
          .delete()
          .eq('post_id', postId)
          .eq('user_id', user.id);

        await supabase
          .from('community_posts')
          .update({ likes: posts.find(p => p.id === postId)!.likes - 1 })
          .eq('id', postId);
      } else {
        // Like the post
        await supabase
          .from('community_post_likes')
          .insert([{ post_id: postId, user_id: user.id }]);

        await supabase
          .from('community_posts')
          .update({ likes: posts.find(p => p.id === postId)!.likes + 1 })
          .eq('id', postId);
      }

      await fetchPosts();
    } catch (error) {
      console.error('Error handling like:', error);
    }
  };

  const renderMedia = (post: Post) => {
    if (!post.media_url) return null;

    switch (post.media_type) {
      case 'youtube':
        const videoId = post.media_url.includes('youtu.be') 
          ? post.media_url.split('/').pop()
          : post.media_url.split('v=')[1]?.split('&')[0];
        
        return (
          <div className="mt-3 rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video"
              frameBorder="0"
              allowFullScreen
              className="w-full"
            />
          </div>
        );
      
      case 'image':
        return (
          <div className="mt-3">
            <img 
              src={post.media_url} 
              alt="Příloha" 
              className="w-full max-w-md rounded-lg object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        );
      
      case 'video':
        return (
          <div className="mt-3">
            <video 
              controls 
              className="w-full max-w-md rounded-lg"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            >
              <source src={post.media_url} type="video/mp4" />
              Váš prohlížeč nepodporuje video tag.
            </video>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Create Post Form */}
      {user && (
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Sdílet nový příspěvek</h3>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                placeholder="Co se děje?"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[100px]"
              />
              
              {showMediaInput && (
                <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={mediaType === "image" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMediaType("image")}
                    >
                      <Image className="h-4 w-4 mr-1" />
                      Obrázek
                    </Button>
                    <Button
                      type="button"
                      variant={mediaType === "video" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMediaType("video")}
                    >
                      <Video className="h-4 w-4 mr-1" />
                      Video
                    </Button>
                    <Button
                      type="button"
                      variant={mediaType === "youtube" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMediaType("youtube")}
                    >
                      <Youtube className="h-4 w-4 mr-1" />
                      YouTube
                    </Button>
                  </div>
                  
                  <Input
                    placeholder={
                      mediaType === "youtube" 
                        ? "Vložte YouTube URL" 
                        : `Vložte URL ${mediaType === "image" ? "obrázku" : "videa"}`
                    }
                    value={mediaUrl}
                    onChange={(e) => {
                      setMediaUrl(e.target.value);
                      if (mediaType !== "youtube") {
                        const detectedType = detectMediaType(e.target.value);
                        if (detectedType && (detectedType === "image" || detectedType === "video")) {
                          setMediaType(detectedType);
                        }
                      }
                    }}
                  />
                </div>
              )}
              
              <div className="flex justify-between items-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMediaInput(!showMediaInput)}
                >
                  <Upload className="h-4 w-4 mr-1" />
                  {showMediaInput ? "Zrušit média" : "Přidat média"}
                </Button>
                
                <Button 
                  type="submit" 
                  disabled={!newPost.trim() || isLoading}
                  className="bg-agent-purple hover:bg-agent-purple/90"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isLoading ? "Publikuji..." : "Publikovat"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <Avatar>
                  <AvatarImage src={post.author_avatar || undefined} />
                  <AvatarFallback>
                    {post.author_name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{post.author_name}</p>
                    <span className="text-gray-500 text-xs">
                      {new Date(post.created_at).toLocaleDateString('cs-CZ')}
                    </span>
                  </div>
                  
                  <p className="mt-2 text-gray-900 whitespace-pre-wrap">{post.content}</p>
                  
                  {renderMedia(post)}
                  
                  <div className="flex items-center gap-6 mt-4 pt-3 border-t">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id)}
                      className="text-gray-500 hover:text-red-500"
                    >
                      <Heart className="h-4 w-4 mr-1" />
                      {post.likes}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-blue-500"
                    >
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {post.comments}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-green-500"
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Sdílet
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {posts.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500">Zatím zde nejsou žádné příspěvky.</p>
            {user && (
              <p className="text-sm text-gray-400 mt-2">
                Buďte první, kdo něco sdílí!
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CommunityFeed;
