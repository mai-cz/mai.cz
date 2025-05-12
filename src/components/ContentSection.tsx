
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Newspaper, ArrowRight, Sparkles, ChevronRight, Activity, Radio, Clock, MessageCircle, ThumbsUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { LiveIndicator } from "@/components/LiveIndicator";

// Definice typu pro články
interface Article {
  id: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  image_url: string | null;
  published_date: string | null;
  author: string | null;
  read_time: number | null;
  original_url: string;
  is_live?: boolean;
}

const ContentSection = () => {
  const [news, setNews] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Načtení článků z Supabase
  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      try {
        // Nejprve zkusíme načíst články z databáze
        const { data: articles, error } = await supabase
          .from("scraped_articles")
          .select("*")
          .order("published_date", { ascending: false })
          .limit(8);

        if (error) {
          throw error;
        }

        if (articles && articles.length > 0) {
          // Add is_live flag randomly to some articles
          const articlesWithLiveFlag = articles.map(article => ({
            ...article,
            is_live: Math.random() > 0.5, // Randomly assign live status
            author: "AI Novinář" // Set AI journalist as author
          }));
          setNews(articlesWithLiveFlag);
        } else {
          // Pokud nemáme žádné články, použijeme ukázkové články
          setNews(sampleNews);
        }
      } catch (error) {
        console.error("Chyba při načítání článků:", error);
        toast({
          title: "Nepodařilo se načíst novinky",
          description: "Používáme ukázkové články.",
          variant: "destructive",
        });
        setNews(sampleNews);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [toast]);

  // Ukázkové články pro případ, že nemáme žádné články v databázi
  const sampleNews = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      excerpt: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      published_date: "2025-05-10",
      category: "Nové technologie",
      read_time: 5,
      author: "AI Novinář",
      image_url: null,
      original_url: "/news/1",
      is_live: true
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      excerpt: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      published_date: "2025-05-08",
      category: "Regulace",
      read_time: 8,
      author: "AI Novinář",
      image_url: null,
      original_url: "/news/2",
      is_live: false
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      excerpt: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      published_date: "2025-05-04",
      category: "Výzkum",
      read_time: 10,
      author: "AI Novinář",
      image_url: null,
      original_url: "/news/3",
      is_live: true
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      excerpt: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      published_date: "2025-05-01",
      category: "Životní prostředí",
      read_time: 7,
      author: "AI Novinář", 
      image_url: null,
      original_url: "/news/4",
      is_live: false
    }
  ];

  // Helper function to get image URL based on index or use the article's image_url
  const getImageUrl = (article: Article, index: number) => {
    if (article.image_url) {
      return article.image_url;
    }

    const images = [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3"
    ];
    return images[index % images.length];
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
      console.error("Chyba při formátování data:", error);
      return dateString;
    }
  };

  // Příprava URL článku - buď z original_url nebo fallback na interní cestu
  const getArticleUrl = (article: Article) => {
    if (article.original_url && article.original_url.startsWith('http')) {
      return article.original_url;
    }
    return `/news/${article.id}`;
  };

  // Určení cíle odkazu (interní nebo externí)
  const ArticleLink = ({ article, children }: { article: Article, children: React.ReactNode }) => {
    const isExternal = article.original_url && article.original_url.startsWith('http');
    
    if (isExternal) {
      return (
        <a 
          href={article.original_url}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          {children}
        </a>
      );
    }
    
    return (
      <Link to={`/news/${article.id}`} className="group">
        {children}
      </Link>
    );
  };

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-white via-blue-50/20 to-purple-50/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-40 h-40 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-3">
            <Radio className="h-4 w-4 animate-pulse text-agent-red" />
            <span className="text-sm font-medium">Novinky ze světa AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky & Aktuálně</h2>
          <p className="text-gray-600">
            Objevte nejnovější zprávy ze světa AI a technologií, plně spravované
            <span className="font-medium"> AI Novinářem</span>
          </p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center h-32">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            {/* Hlavní článek - větší */}
            <div className="col-span-12 lg:col-span-7 xl:col-span-8">
              <Card 
                className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 rounded-xl h-full"
              >
                <Link to={getArticleUrl(news[0])} className="block group h-full">
                  <div className="flex flex-col h-full">
                    <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
                      <img 
                        src={getImageUrl(news[0], 0)} 
                        alt={news[0].title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      
                      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                        <Badge className="bg-white/90 text-agent-purple border-0 backdrop-blur-sm px-3 py-1">
                          {news[0].category || "Technologie"}
                        </Badge>
                        {news[0].is_live && (
                          <Badge className="bg-agent-red text-white border-0 px-3 animate-pulse flex items-center gap-1">
                            <span className="h-2 w-2 bg-white rounded-full"></span>
                            LIVE
                          </Badge>
                        )}
                      </div>
                      
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 z-10">
                        <h3 className="font-bold text-2xl md:text-3xl text-white mb-2 group-hover:text-agent-blue/90 transition-colors">{news[0].title}</h3>
                        <p className="hidden sm:block text-white/90 line-clamp-2 mb-4">{news[0].excerpt || ""}</p>
                        
                        <div className="flex flex-wrap items-center justify-between">
                          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-0">
                            <div className="flex items-center gap-1.5 text-white/90 bg-black/30 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
                              <Activity className="h-3.5 w-3.5 text-agent-blue" />
                              <span className="text-xs sm:text-sm">AI Novinář</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-white/90 bg-black/30 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
                              <Clock className="h-3 w-3" />
                              <span className="text-xs sm:text-sm">{news[0].read_time || 5} min</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5 text-white/80 text-xs">
                              <MessageCircle className="h-3 w-3" />
                              <span>{Math.floor(Math.random() * 20) + 5}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-white/80 text-xs">
                              <ThumbsUp className="h-3 w-3" />
                              <span>{Math.floor(Math.random() * 50) + 10}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            </div>
            
            {/* Boční články - vertikální sloupec */}
            <div className="col-span-12 lg:col-span-5 xl:col-span-4 grid grid-cols-1 gap-4">
              {news.slice(1, 4).map((item, index) => (
                <Card 
                  key={item.id} 
                  className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 rounded-xl h-full"
                >
                  <Link to={getArticleUrl(item)} className="block group h-full">
                    <div className="flex h-full">
                      <div className="relative w-1/3 sm:w-2/5 h-full overflow-hidden">
                        <img 
                          src={getImageUrl(item, index + 1)} 
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {item.is_live && (
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-agent-red text-white border-0 px-2 text-xs animate-pulse flex items-center gap-1">
                              <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                              LIVE
                            </Badge>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                      </div>
                      
                      <div className="relative flex flex-col p-3 sm:p-4 flex-1">
                        <div className="mb-1.5">
                          <Badge className={`
                            ${index === 0 ? 'bg-agent-blue/90' : index === 1 ? 'bg-agent-purple/90' : 'bg-agent-orange/90'} 
                            text-white border-0 text-xs px-2 py-0.5`
                          }>
                            {item.category || "Technologie"}
                          </Badge>
                        </div>
                        
                        <h4 className="font-bold text-sm sm:text-base line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h4>
                        
                        <div className="flex items-center justify-between mt-auto pt-2 text-2xs sm:text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{item.read_time || 5} min</span>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <span>{formatDate(item.published_date).split(' ')[0]}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Druhá řada článků - horizontální */}
        {!isLoading && news.length > 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 sm:mt-6">
            {news.slice(4, 8).map((item, index) => (
              <Card 
                key={item.id} 
                className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 rounded-xl h-full"
              >
                <Link to={getArticleUrl(item)} className="block group h-full">
                  <div className="flex flex-col h-full">
                    <div className="relative h-32 overflow-hidden">
                      <img 
                        src={getImageUrl(item, index + 4)} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {item.is_live && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-agent-red text-white border-0 px-2 text-xs animate-pulse flex items-center gap-1">
                            <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                            LIVE
                          </Badge>
                        </div>
                      )}
                      <div className="absolute top-2 right-2">
                        <Badge className={`${
                          index === 0 ? 'bg-agent-red/90' : 
                          index === 1 ? 'bg-agent-orange/90' : 
                          index === 2 ? 'bg-agent-blue/90' : 
                          'bg-agent-purple/90'
                        } text-white border-0 px-2 py-0.5 text-xs`}>
                          {item.category || "Technologie"}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h4 className="font-bold text-sm text-white group-hover:text-agent-blue/90 transition-colors line-clamp-2">{item.title}</h4>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 text-xs">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Activity className="h-3 w-3 text-agent-blue" />
                        <span>AI Novinář</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{item.read_time || 5} min</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        )}
        
        <div className="mt-8 text-center">
          <Link to="/news">
            <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white px-6 py-2 group">
              <span>Zobrazit všechny novinky</span>
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
