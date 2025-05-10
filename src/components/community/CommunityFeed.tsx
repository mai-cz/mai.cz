
import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageSquare, Share2, Users } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Simulovaná data příspěvků
const INITIAL_POSTS = [
  {
    id: 1,
    author: "Jana Nováková",
    avatar: "JN",
    role: "AI Developer",
    content: "Právě jsem vyzkoušela nového agenta pro analýzu dat. Výsledky jsou neuvěřitelné! Dokázal zpracovat 10 000 řádků během několika sekund.",
    time: "Před 2 hodinami",
    likes: 24,
    comments: 5,
    liked: false,
  },
  {
    id: 2,
    author: "Petr Svoboda",
    avatar: "PS",
    role: "Content Creator",
    content: "Hledám doporučení na AI nástroj pro psaní článků v češtině. Můžete někdo poradit něco s dobrou podporou českého jazyka?",
    time: "Před 5 hodinami",
    likes: 8,
    comments: 12,
    liked: false,
  },
  {
    id: 3,
    author: "Martin Kovář",
    avatar: "MK",
    role: "Student",
    content: "Právě jsem dokončil kurz na MAI akademii o strojovém učení. Mohu jen doporučit, obsah je aktuální a srozumitelný i pro začátečníky.",
    time: "Včera",
    likes: 42,
    comments: 7,
    liked: false,
  },
];

const CommunityFeed = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [newPost, setNewPost] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulace odeslání příspěvku s krátkým zpožděním
    setTimeout(() => {
      const post = {
        id: Date.now(),
        author: "Vy",
        avatar: "VY",
        role: "Uživatel",
        content: newPost,
        time: "Právě teď",
        likes: 0,
        comments: 0,
        liked: false,
      };
      
      setPosts([post, ...posts]);
      setNewPost("");
      setIsSubmitting(false);
      
      toast({
        title: "Příspěvek přidán",
        description: "Váš příspěvek byl úspěšně přidán do feedu.",
      });
    }, 500);
  };

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return { 
            ...post, 
            liked: !post.liked, 
            likes: post.liked ? post.likes - 1 : post.likes + 1 
          };
        }
        return post;
      })
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <h3 className="text-lg font-medium">Vytvořit příspěvek</h3>
        </CardHeader>
        <CardContent>
          <Textarea 
            placeholder="Co máte na mysli? Sdílejte své zkušenosti, nápad nebo dotaz..."
            className="min-h-[120px]"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="text-xs text-muted-foreground">
            Příspěvky jsou veřejné pro všechny uživatele komunity
          </div>
          <Button 
            onClick={handlePostSubmit} 
            disabled={!newPost.trim() || isSubmitting}
          >
            Publikovat
          </Button>
        </CardFooter>
      </Card>
      
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="overflow-hidden">
            <CardHeader className="pb-0">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{post.avatar}</AvatarFallback>
                  {post.id !== Date.now() && (
                    <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${post.author}`} />
                  )}
                </Avatar>
                <div>
                  <p className="font-medium">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.role} • {post.time}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="whitespace-pre-wrap">{post.content}</p>
            </CardContent>
            <CardFooter className="border-t pt-4 flex justify-between">
              <div className="flex gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={cn(post.liked && "text-red-500")}
                  onClick={() => handleLike(post.id)}
                >
                  <Heart className={cn("mr-1 h-4 w-4", post.liked && "fill-red-500")} />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm">
                  <MessageSquare className="mr-1 h-4 w-4" />
                  {post.comments}
                </Button>
              </div>
              <Button variant="ghost" size="sm">
                <Share2 className="mr-1 h-4 w-4" />
                Sdílet
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CommunityFeed;
