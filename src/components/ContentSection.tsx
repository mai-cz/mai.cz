import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Newspaper, ArrowRight, Sparkles, ChevronRight, Activity, Radio } from "lucide-react";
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
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-4">
            <Radio className="h-4 w-4 animate-pulse text-agent-red" />
            <span className="text-sm font-medium">LIVE zpravodajství</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky & Aktuálně</h2>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.slice(0, 4).map((item, index) => (
              <Card 
                key={item.id} 
                className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm transform transition-all duration-300 hover:shadow-lg rounded-xl"
              >
                <Link to={getArticleUrl(item)} className="block group h-full">
                  <div className="flex flex-col h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={getImageUrl(item, index)} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <Badge className="font-medium bg-white/90 backdrop-blur-sm text-agent-purple border-0">
                          {item.category || "Technologie"}
                        </Badge>
                        {item.is_live && <LiveIndicator variant="minimal" />}
                      </div>
                    </div>
                    
                    <CardContent className="flex-1 p-4">
                      <h3 className="font-bold text-lg mb-2 group-hover:text-agent-purple transition-colors">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.excerpt || ""}</p>
                      
                      <CardFooter className="p-0 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <span>{formatDate(item.published_date)}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1 text-agent-blue">
                            <Activity className="h-3 w-3" />
                            <span>AI Novinář</span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <span className="text-xs font-medium flex items-center text-agent-purple">
                            <Newspaper className="h-3 w-3 mr-1" />
                            {item.read_time || 5} min
                          </span>
                        </div>
                      </CardFooter>
                    </CardContent>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        )}
        
        <div className="mt-10 text-center">
          <Link to="/news">
            <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white px-6 py-2">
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
