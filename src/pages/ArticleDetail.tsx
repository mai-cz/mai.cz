import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  CalendarIcon, 
  Clock, 
  Share2, 
  MessageCircle, 
  ThumbsUp, 
  Bookmark,
  Activity,
  Radio,
  Facebook,
  Twitter,
  Linkedin,
  Send as Whatsapp,
  Edit,
  Trash2,
  Eye,
  Bot,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LiveIndicator } from "@/components/LiveIndicator";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Comments } from "@/components/Comments";
import { markdownToHtml } from "@/utils/markdown";
import { useUserRoles } from "@/hooks/useUserRoles";
import { useNewsData } from "@/hooks/useNewsData";
import { NewsForm } from "@/components/admin/NewsForm";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Helmet } from "react-helmet";

// Interface pro článek z databáze
interface NewsArticle {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  image_url: string | null;
  published_at: string | null;
  author: string | null;
  read_time: number | null;
  slug: string;
  is_live?: boolean;
  is_featured?: boolean;
  likes: number;
  views?: number;
  source_url?: string | null;
}

const getOrCreateSessionId = () => {
  let sessionId = localStorage.getItem('mai_session_id');
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('mai_session_id', sessionId);
  }
  return sessionId;
};

const ArticleDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated] = useState(new Date());
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const { isAdmin } = useUserRoles();
  const { updateArticle, deleteArticle } = useNewsData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [viewsCount, setViewsCount] = useState<number>(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check authentication status
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };
    
    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  // Handle Agent CTA click
  const handleAgentCTA = () => {
    if (isLoggedIn) {
      // Redirect to agent detail (assuming there's an AI Novář agent)
      navigate('/agenti/ai-novar');
    } else {
      // Redirect to registration
      navigate('/registrace');
    }
  };

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug) {
        navigate("/novinky");
        return;
      }

      setIsLoading(true);
      try {
        // Načtení článku podle slugu
        const { data: articleData, error } = await supabase
          .from('news_articles')
          .select('*')
          .eq('slug', slug)
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (!articleData) {
          navigate("/novinky");
          return;
        }

        setArticle(articleData);

        // Jednorázová aktualizace autora v databázi (spustí se jen jednou)
        if (articleData.author === "AI Novinář") {
          try {
            await supabase
              .from('news_articles')
              .update({ author: "Agent Ráďar – AI žurnalista MAI.cz" })
              .eq('id', articleData.id);
            
            // Aktualizuj lokální stav
            setArticle(prev => prev ? { ...prev, author: "Agent Ráďar – AI žurnalista MAI.cz" } : null);
          } catch (updateError) {
            console.error('Chyba při aktualizaci autora:', updateError);
          }
        }

        // --- INKREMENTACE VIEWS ---
        try {
          const { error: insertError } = await supabase.from('views').insert({
            entity_type: 'news_article',
            entity_id: articleData.id,
            session_id: getOrCreateSessionId(),
            user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
          });
          if (insertError) {
            console.error('Chyba při zápisu do views:', insertError);
            toast({
              title: 'Chyba při zápisu zhlédnutí',
              description: insertError.message,
              variant: 'destructive',
            });
          }
        } catch (e) {
          console.error('Výjimka při zápisu do views:', e);
          toast({
            title: 'Výjimka při zápisu zhlédnutí',
            description: String(e),
            variant: 'destructive',
          });
        }
        // --- NAČTENÍ POČTU VIEWS ---
        try {
          const { count, error: countError } = await supabase
            .from('views')
            .select('*', { count: 'exact', head: true })
            .eq('entity_type', 'news_article')
            .eq('entity_id', articleData.id);
          if (!countError) setViewsCount(count || 0);
        } catch (e) {}

        // Načtení souvisejících článků
        const { data: relatedData, error: relatedError } = await supabase
          .from('news_articles')
          .select('*')
          .neq('id', articleData.id)
          .order('published_at', { ascending: false })
          .limit(4);

        if (relatedError) {
          throw relatedError;
        }

        setRelatedArticles(relatedData || []);
      } catch (error) {
        console.error('Chyba při načítání článku:', error);
        navigate("/novinky");
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  // Helper function to get image URL based on article or fallback
  const getImageUrl = (article: NewsArticle, fallbackIndex: number = 0) => {
    if (article.image_url) {
      return article.image_url;
    }

    const images = [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3"
    ];
    return images[fallbackIndex % images.length];
  };

  // Helper function to format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('cs-CZ', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(date);
    } catch (error) {
      return dateString || "";
    }
  };

  // Format the current time for "last updated"
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('cs-CZ', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // Handle like button
  const handleLike = () => {
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Libí se odebráno" : "Líbí se přidáno",
      description: isLiked ? "Článek už se vám nelíbí" : "Děkujeme za hodnocení!",
    });
  };

  // Handle bookmark button
  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Záložka odstraněna" : "Uloženo do záložek",
      description: isBookmarked ? "Článek odebrán ze záložek" : "Článek uložen pro pozdější přečtení",
    });
  };

  // Handle comments
  const handleComments = () => {
    toast({
      title: "Komentáře",
      description: "Funkce komentářů bude brzy dostupná",
    });
  };

  // Handle share button click - opravená verze
  const handleShare = async (platform?: string) => {
    const shareData = {
      title: article?.title || "",
      text: article?.excerpt || "",
      url: window.location.href,
    };

    try {
      if (platform) {
        // Share to specific platform
        let shareUrl = "";
        switch (platform) {
          case "facebook":
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}`;
            break;
          case "twitter":
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareData.url)}&text=${encodeURIComponent(shareData.title)}`;
            break;
          case "linkedin":
            shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareData.url)}&title=${encodeURIComponent(shareData.title)}`;
            break;
          case "whatsapp":
            shareUrl = `https://wa.me/?text=${encodeURIComponent(shareData.title + ' ' + shareData.url)}`;
            break;
        }
        if (shareUrl) {
          window.open(shareUrl, '_blank', 'noopener,noreferrer');
        }
      } else {
        // Generic share or copy to clipboard
        if (navigator.share && /mobile/i.test(navigator.userAgent)) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(shareData.url);
          toast({
            title: "Odkaz zkopírován",
            description: "Odkaz na článek byl zkopírován do schránky"
          });
        }
      }
    } catch (err) {
      console.error("Error sharing:", err);
      // Fallback to copying URL
      try {
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Odkaz zkopírován",
          description: "Odkaz na článek byl zkopírován do schránky"
        });
      } catch (clipboardErr) {
        toast({
          title: "Chyba sdílení",
          description: "Nepodařilo se sdílet článek",
          variant: "destructive"
        });
      }
    }
  };

  const handleEdit = () => {
    setIsFormOpen(true);
  };

  const handleDelete = async () => {
    if (!article) return;
    await deleteArticle(article.id);
    navigate("/novinky");
  };

  const handleSubmit = async (data: any) => {
    if (!article) return;
    await updateArticle(article.id, data);
    setIsFormOpen(false);
    // Refresh article after update
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Načítám článek...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20">
      <Helmet>
        <title>{article.title} | MAI.cz</title>
        <meta name="description" content={article.excerpt || article.title} />
        <link rel="canonical" href={`https://www.mai.cz/novinky/${slug}`} />
        <meta property="og:title" content={`${article.title} | MAI.cz`} />
        <meta property="og:description" content={article.excerpt || article.title} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.mai.cz/novinky/${slug}`} />
        <meta property="og:image" content={article.image_url || "https://www.mai.cz/ai-platform-meta.png"} />
        <meta property="article:published_time" content={article.published_at || article.created_at} />
        {article.category && <meta property="article:section" content={article.category} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt || article.title} />
        <meta name="twitter:image" content={article.image_url || "https://www.mai.cz/ai-platform-meta.png"} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": article.title,
            "description": article.excerpt || article.title,
            "image": [article.image_url || "https://www.mai.cz/ai-platform-meta.png"],
            "datePublished": article.published_at || article.created_at,
            "dateModified": article.created_at,
            "author": {
              "@type": "Person",
              "name": article.author || "Redakce MAI.cz"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Mai Digital s.r.o.",
              "url": "https://www.mai.cz",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.mai.cz/favicon.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://www.mai.cz/novinky/${slug}`
            }
          })}
        </script>
      </Helmet>

      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-40 h-40 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      <Navbar />
      
      {/* Top header with livestream notification */}
      <div className="bg-gradient-to-r from-agent-purple to-agent-blue text-white py-1.5 px-4 sticky top-0 z-30">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 animate-pulse" />
            <span className="text-sm font-medium">Toto je výstup AI agenta. Takhle může vypadat budoucnost zpravodajství i ve vaší firmě.</span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-white/80 text-xs">
            <Clock className="h-3 w-3" />
            <span>{new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>
      
      <main className="flex-grow relative z-10">
        <div className="container py-6">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)} 
            className="mb-4 flex items-center gap-1.5 h-8 bg-white/80 backdrop-blur-sm shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět
          </Button>

          <article className="max-w-4xl mx-auto">
            {/* Header section with LIVE indicator */}
            <header className="mb-6">
              <div className="flex flex-wrap gap-2 mb-3 items-center">
                <span className={`px-3 py-1 rounded-full text-sm font-medium shadow-sm ${
                  article.category === "Návod" 
                    ? "bg-agent-purple text-white" 
                    : "bg-agent-blue text-white"
                }`}>
                  {article.category || "Článek"}
                </span>
                
                {article.is_live && <LiveIndicator className="animate-pulse" />}
                
                <div className="flex items-center text-gray-500 text-sm ml-auto">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  <span>{formatDate(article.published_at)}</span>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{article.read_time || 5} min čtení</span>
                </div>
                {isAdmin && (
                  <div className="flex gap-1 ml-4">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={handleEdit}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Smazat článek</AlertDialogTitle>
                          <AlertDialogDescription>
                            Opravdu chcete smazat článek "{article.title}"? Tato akce je nevratná.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Zrušit</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDelete}>
                            Smazat
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                )}
                {/* Zobrazení počtu zhlédnutí */}
                <div className="flex items-center text-gray-500 text-sm ml-2">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{viewsCount} zhlédnutí</span>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 leading-tight">{article.title}</h1>
              {article.excerpt && (
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{article.excerpt}</p>
              )}

              {/* AI Reporter info */}
              <div className="flex items-center justify-between mb-5 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                    <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="Agent Ráďar – AI žurnalista MAI.cz" />
                    <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-lg">{article.author || "Agent Ráďar – AI žurnalista MAI.cz"}</span>
                      <Badge variant="outline" className="text-xs bg-agent-blue/10 border-0 text-agent-blue flex gap-1 items-center">
                        <Activity className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</p>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="text-sm h-9 bg-white/90">
                  Sledovat
                </Button>
              </div>
            </header>
            
            {/* Featured Image */}
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-8 shadow-lg relative">
              <img 
                src={getImageUrl(article)} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                {article.is_live && <LiveIndicator variant="with-text" />}
              </div>
            </div>

            {/* Article Content - aktualizováno pro markdown */}
            <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-sm mb-8">
              {/* Live indicator and action buttons */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {article.is_live && <LiveIndicator variant="minimal" />}
                  <span className="text-sm text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`h-8 w-8 rounded-full p-0 ${isLiked ? 'text-red-500' : 'text-gray-500'}`}
                    onClick={handleLike}
                  >
                    <ThumbsUp className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 rounded-full p-0"
                    onClick={handleComments}
                  >
                    <MessageCircle className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`h-8 w-8 rounded-full p-0 ${isBookmarked ? 'text-blue-500' : 'text-gray-500'}`}
                    onClick={handleBookmark}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </div>
              
              {/* Content from database with proper markdown rendering */}
              <div className="prose prose-lg max-w-none">
                {article.content ? (
                  <div 
                    className="markdown-content"
                    dangerouslySetInnerHTML={{ __html: markdownToHtml(article.content) }} 
                  />
                ) : (
                  <div className="text-gray-800 leading-relaxed space-y-6">
                    <div 
                      className="text-lg"
                      dangerouslySetInnerHTML={{ 
                        __html: markdownToHtml(article.excerpt || "Obsah článku je momentálně načítán...") 
                      }} 
                    />
                    
                    <div className="border-l-4 border-agent-purple bg-purple-50 p-6 rounded-r-lg">
                      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-gray-900">
                        <span className="bg-agent-purple/20 h-6 w-2 rounded-sm"></span>
                        Klíčové body
                      </h2>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-3">
                          <span className="bg-agent-purple w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                          <span>První důležitý bod o tomto tématu</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-agent-purple w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                          <span>Druhý zajímavý fakt, který stojí za povšimnutí</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-agent-purple w-2 h-2 rounded-full mt-2 flex-shrink-0"></span>
                          <span>Třetí pohled na problematiku</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Related content carousel */}
              {relatedArticles.length > 0 && (
                <div className="mt-8 bg-gray-50/50 p-6 rounded-lg border border-gray-100">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                    <span className="bg-agent-blue/20 h-5 w-2 rounded-sm"></span>
                    Související obsah
                  </h3>
                  <Carousel className="w-full">
                    <CarouselContent>
                      {relatedArticles.map((relatedArticle, index) => (
                        <CarouselItem key={relatedArticle.id} className="md:basis-1/2 p-1">
                          <Link to={`/novinky/${relatedArticle.slug}`} className="block">
                            <Card className="border-0 shadow-sm overflow-hidden bg-white hover:shadow-md transition-shadow duration-300">
                              <div className="aspect-[16/9] relative">
                                <img 
                                  src={getImageUrl(relatedArticle, index)} 
                                  alt={relatedArticle.title}
                                  className="w-full h-full object-cover"
                                />
                                {relatedArticle.category && (
                                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-agent-blue text-white shadow-lg backdrop-blur-sm border border-white/20">
                                    {relatedArticle.category}
                                  </span>
                                )}
                              </div>
                              <CardContent className="p-4">
                                <h4 className="font-bold text-sm line-clamp-2 mb-2 hover:text-agent-purple transition-colors">
                                  {relatedArticle.title}
                                </h4>
                                <div className="flex items-center justify-between">
                                  <span className="text-xs text-gray-500">{formatDate(relatedArticle.published_at).split(" ")[0]}.</span>
                                  <span className="text-xs text-gray-500 flex items-center">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {relatedArticle.read_time || 5}m
                                  </span>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-0 -translate-x-1/2 h-8 w-8" />
                    <CarouselNext className="right-0 translate-x-1/2 h-8 w-8" />
                  </Carousel>
                </div>
              )}
            </div>
            
            {/* Share buttons - opravené */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Sdílet:</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-full h-10 w-10 bg-white/90"
                  onClick={() => handleShare()}
                >
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 bg-white/90"
                  title="Sdílet na Facebooku"
                  onClick={() => handleShare('facebook')}
                >
                  <Facebook className="h-5 w-5 text-[#1877f3]" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 bg-white/90"
                  title="Sdílet na Twitteru"
                  onClick={() => handleShare('twitter')}
                >
                  <Twitter className="h-5 w-5 text-[#1da1f2]" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 bg-white/90"
                  title="Sdílet na LinkedIn"
                  onClick={() => handleShare('linkedin')}
                >
                  <Linkedin className="h-5 w-5 text-[#0077b5]" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 bg-white/90"
                  title="Sdílet na WhatsApp"
                  onClick={() => handleShare('whatsapp')}
                >
                  <Whatsapp className="h-5 w-5 text-[#25d366]" />
                </Button>
              </div>
            </div>
            {/* Zdroj článku */}
            {article.source_url && (
              <div className="mt-8 text-sm text-gray-500 border-t pt-4">
                Zdroj článku: <a href={article.source_url} target="_blank" rel="noopener noreferrer" className="text-agent-purple underline">{article.source_url}</a>
              </div>
            )}

            {/* AI Agent CTA Section */}
            <div className="mt-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-4 -translate-x-4"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">AI Novář pro váš web</h3>
                    <p className="text-white/80 text-sm">Automatizované zpravodajství pomocí AI</p>
                  </div>
                </div>
                
                <p className="text-white/90 mb-6 leading-relaxed">
                  Tento článek byl vytvořen pomocí AI agenta, který dokáže automaticky sledovat a zpracovávat 
                  nejnovější informace z technologického světa. Představte si, jak by podobný agent mohl 
                  fungovat pro vaši firmu nebo oblast podnikání.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <Button 
                    onClick={handleAgentCTA}
                    size="lg"
                    className="bg-white text-purple-600 hover:bg-white/90 font-semibold px-6 py-3 flex items-center gap-2"
                  >
                    <Sparkles className="h-5 w-5" />
                    {isLoggedIn ? "Prozkoumat AI Nováře" : "Vyzkoušej agenta AI Nováře pro svůj web"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  
                  {!isLoggedIn && (
                    <div className="text-white/80 text-sm flex items-center gap-2">
                      <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                      <span>Registrace zdarma</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
        
        {/* Comments section - moved and properly positioned */}
        <Comments articleId={article.id} />
        <NewsForm
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          article={article}
          onSubmit={handleSubmit}
        />
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
