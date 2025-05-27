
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
  Radio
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
}

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated] = useState(new Date());

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) {
        navigate("/news");
        return;
      }

      setIsLoading(true);
      try {
        // Načtení článku podle slugu
        const { data: articleData, error } = await supabase
          .from('news_articles')
          .select('*')
          .eq('slug', id)
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (!articleData) {
          navigate("/news");
          return;
        }

        setArticle(articleData);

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
        navigate("/news");
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
    window.scrollTo(0, 0);
  }, [id, navigate]);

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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-blue-50/10 to-purple-50/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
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
            <span className="text-sm font-medium">Nejnovější události ze světa technologií</span>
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
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900">{article.title}</h1>
              <p className="text-base text-gray-600 mb-5">{article.excerpt}</p>

              {/* AI Reporter info */}
              <div className="flex items-center justify-between mb-5 p-3 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <Avatar className="h-9 w-9 border-2 border-white shadow-sm">
                    <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="AI Novinář" />
                    <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium">{article.author || "AI Novinář"}</span>
                      <Badge variant="outline" className="text-xs bg-agent-blue/10 border-0 text-agent-blue flex gap-1 items-center">
                        <Activity className="h-2.5 w-2.5" />
                        Verified
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</p>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="text-xs h-8 bg-white/90">
                  Sledovat
                </Button>
              </div>
            </header>
            
            {/* Featured Image */}
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-6 shadow-md relative">
              <img 
                src={getImageUrl(article)} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3">
                {article.is_live && <LiveIndicator variant="with-text" />}
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-base max-w-none bg-white/90 backdrop-blur-sm rounded-xl p-5 md:p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {article.is_live && <LiveIndicator variant="minimal" />}
                  <span className="text-xs text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-7 w-7 rounded-full p-0">
                    <ThumbsUp className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 rounded-full p-0">
                    <MessageCircle className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 rounded-full p-0">
                    <Bookmark className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </div>
              
              {/* Content from database or fallback */}
              <div className="prose prose-base">
                {article.content ? (
                  <div dangerouslySetInnerHTML={{ __html: article.content }} />
                ) : (
                  <>
                    <p>
                      {article.excerpt || "Obsah článku je momentálně načítán..."}
                    </p>
                    
                    <h2 className="text-xl font-bold mt-5 mb-3 flex items-center gap-2">
                      <span className="bg-agent-purple/20 h-5 w-1.5 rounded-sm"></span>
                      Klíčové body
                    </h2>
                    <ul className="space-y-1 pl-5 list-disc marker:text-agent-purple">
                      <li>První důležitý bod o tomto tématu</li>
                      <li>Druhý zajímavý fakt, který stojí za povšimnutí</li>
                      <li>Třetí pohled na problematiku</li>
                    </ul>
                  </>
                )}
              </div>
              
              {/* Related content carousel */}
              {relatedArticles.length > 0 && (
                <div className="my-6 bg-gray-50/50 p-4 rounded-lg border border-gray-100">
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <span className="bg-agent-blue/20 h-4 w-1 rounded-sm"></span>
                    Související obsah
                  </h3>
                  <Carousel className="w-full">
                    <CarouselContent>
                      {relatedArticles.map((relatedArticle, index) => (
                        <CarouselItem key={relatedArticle.id} className="md:basis-1/2 p-1">
                          <Card className="border-0 shadow-sm overflow-hidden bg-white">
                            <div className="aspect-[16/9] relative">
                              <img 
                                src={getImageUrl(relatedArticle, index)} 
                                alt={relatedArticle.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute bottom-2 left-2">
                                <Badge className="bg-agent-purple text-white text-xs border-0 shadow-sm">
                                  {relatedArticle.category || "Technologie"}
                                </Badge>
                              </div>
                            </div>
                            <CardContent className="p-3">
                              <h4 className="font-bold text-sm line-clamp-2 mb-1">
                                {relatedArticle.title}
                              </h4>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500">{formatDate(relatedArticle.published_at).split(" ")[0]}.</span>
                                <span className="text-xs text-gray-500 flex items-center">
                                  <Clock className="h-3 w-3 mr-0.5" />
                                  {relatedArticle.read_time || 5}m
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-0 -translate-x-1/2 h-7 w-7" />
                    <CarouselNext className="right-0 translate-x-1/2 h-7 w-7" />
                  </Carousel>
                </div>
              )}
            </div>
            
            {/* Related articles grid - visual enhancement */}
            {relatedArticles.length > 0 && (
              <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <span className="bg-agent-red/20 h-5 w-1.5 rounded-sm"></span>
                  Další články
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedArticles.slice(0, 2).map((item, index) => (
                    <Link to={`/news/${item.slug}`} key={item.id} className="group">
                      <div className="flex gap-2 p-2 rounded-lg hover:bg-gray-50 border border-gray-100 transition-colors">
                        <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
                          <img 
                            src={getImageUrl(item, index)} 
                            alt={item.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="flex-1">
                          <Badge className="bg-agent-blue/90 text-white text-xs border-0 mb-1">
                            {item.category || "Technologie"}
                          </Badge>
                          <h4 className="text-sm font-medium line-clamp-2 group-hover:text-agent-purple">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            
            {/* Share buttons */}
            <div className="mt-5 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-gray-700 font-medium text-sm">Sdílet:</span>
                <Button variant="outline" size="icon" className="rounded-full h-8 w-8 bg-white/90">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
