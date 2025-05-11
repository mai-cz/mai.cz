
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { articles } from "@/data/articles";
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
  Activity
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

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(articles.find(a => a.id === id));
  const [lastUpdated] = useState(new Date());

  useEffect(() => {
    if (!article) {
      navigate("/news");
    }
    window.scrollTo(0, 0);
  }, [article, navigate]);

  if (!article) return null;

  // Helper function to get image URL based on ID
  const getImageUrl = (id: string) => {
    const index = parseInt(id);
    const images = [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3"
    ];
    return images[index % images.length];
  };

  // Format the current time for "last updated"
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('cs-CZ', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="container py-8">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)} 
            className="mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět
          </Button>

          <article className="max-w-4xl mx-auto">
            {/* Header section with LIVE indicator */}
            <header className="mb-8">
              <div className="flex flex-wrap gap-3 mb-4 items-center">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  article.category === "Návod" 
                    ? "bg-agent-purple/10 text-agent-purple" 
                    : "bg-agent-blue/10 text-agent-blue"
                }`}>
                  {article.category === "Návod" ? "Návod" : "Článek"}
                </span>
                
                <LiveIndicator className="animate-pulse" />
                
                <div className="flex items-center text-gray-500 text-sm ml-auto">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  <span>{article.date}</span>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{article.readTime} min čtení</span>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{article.excerpt}</p>

              {/* AI Reporter info */}
              <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                    <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="AI Novinář" />
                    <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">AI Novinář</span>
                      <Badge variant="outline" className="text-xs bg-agent-blue/10 border-0 text-agent-blue flex gap-1 items-center">
                        <Activity className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</p>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="text-xs">
                  Sledovat
                </Button>
              </div>
            </header>
            
            {/* Featured Image */}
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-10 shadow-md">
              <img 
                src={getImageUrl(article.id)} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content - Placeholder */}
            <div className="prose prose-lg max-w-none bg-white rounded-xl p-8 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LiveIndicator variant="minimal" />
                  <span className="text-xs text-gray-500">Aktualizováno v {formatTime(lastUpdated)}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
                    <ThumbsUp className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
                    <MessageCircle className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
                    <Bookmark className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </div>
              
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. 
                Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. 
                Praesent et diam eget libero egestas mattis sit amet vitae augue.
              </p>
              
              <h2>Klíčové body</h2>
              <ul>
                <li>První důležitý bod o tomto tématu</li>
                <li>Druhý zajímavý fakt, který stojí za povšimnutí</li>
                <li>Třetí pohled na problematiku</li>
              </ul>
              
              <p>
                Fusce nec urna ut tellus accumsan fermentum. Aliquam eleifend metus at magna pulvinar, 
                vel fringilla felis luctus. Vestibulum aliquam eros nec lorem porta, id tristique sapien pulvinar.
                Nullam non est et ipsum fringilla vestibulum.
              </p>
              
              {/* Related content carousel */}
              <div className="my-8">
                <h3 className="text-xl font-bold mb-4">Související obsah</h3>
                <Carousel className="w-full">
                  <CarouselContent>
                    {articles.filter(a => a.id !== article.id).map((relatedArticle) => (
                      <CarouselItem key={relatedArticle.id} className="md:basis-1/2">
                        <Card className="border-0 shadow-sm overflow-hidden">
                          <div className="aspect-[16/9] relative">
                            <img 
                              src={getImageUrl(relatedArticle.id)} 
                              alt={relatedArticle.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-2 left-2">
                              <LiveIndicator variant="with-text" />
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h4 className="font-bold text-sm line-clamp-2 mb-1">
                              {relatedArticle.title}
                            </h4>
                            <p className="text-xs text-gray-500">{relatedArticle.readTime} min čtení</p>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-0 -translate-x-1/2" />
                  <CarouselNext className="right-0 translate-x-1/2" />
                </Carousel>
              </div>
              
              <h2>Praktické využití</h2>
              <p>
                Nulla facilisi. Integer lacinia sollicitudin massa. Cras metus. Sed aliquet risus a tortor. 
                Integer id quam. Morbi mi. Quisque nisl felis, venenatis tristique, dignissim in, ultrices sit amet, augue. 
                Proin sodales libero eget ante.
              </p>
              
              <blockquote>
                "Umělá inteligence má potenciál změnit každý aspekt našeho života a práce, ale 
                nejdůležitější je porozumět jejím možnostem i omezením."
              </blockquote>
              
              <p>
                Aliquam erat volutpat. Nunc eleifend leo vitae magna. In id erat non orci commodo lobortis. 
                Proin neque massa, cursus ut, gravida ut, lobortis eget, lacus. Sed diam. Praesent fermentum tempor tellus. 
                Nullam tempus. Mauris ac felis vel velit tristique imperdiet.
              </p>
            </div>
            
            {/* Share buttons */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Sdílet:</span>
                <Button variant="outline" size="icon" className="rounded-full">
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
