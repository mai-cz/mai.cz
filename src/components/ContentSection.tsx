
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Newspaper, ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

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
          setNews(articles);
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

  // Spustíme scrapování při prvním načtení komponenty
  useEffect(() => {
    const triggerScraping = async () => {
      try {
        const response = await fetch("https://rfqtmyzhzfibmtxuzgpl.supabase.co/functions/v1/scrape-cc-cz", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmcXRteXpoemZpYm10eHV6Z3BsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY4NDc5ODIsImV4cCI6MjA2MjQyMzk4Mn0.4Tb0vI1TxEI6QakmaXVozgEpni8f9cMGOn5J9FNOQP8`,
          }
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Nepodařilo se scrapovat články");
        }

        const data = await response.json();
        console.log("Scrapování dokončeno:", data);
      } catch (error) {
        console.error("Chyba při spouštění scrapování:", error);
      }
    };

    // Pokud není produkční prostředí, nebudeme spouštět scrapování automaticky
    if (process.env.NODE_ENV !== "development") {
      triggerScraping();
    }
  }, []);

  // Ukázkové články pro případ, že nemáme žádné články v databázi
  const sampleNews = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      excerpt: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      published_date: "2025-05-10",
      category: "Nové technologie",
      read_time: 5,
      author: "Jan Novák",
      image_url: null,
      original_url: "/news/1"
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      excerpt: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      published_date: "2025-05-08",
      category: "Regulace",
      read_time: 8,
      author: "Petra Svobodová",
      image_url: null,
      original_url: "/news/2"
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      excerpt: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      published_date: "2025-05-04",
      category: "Výzkum",
      read_time: 10,
      author: "Martin Dvořák",
      image_url: null,
      original_url: "/news/3"
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      excerpt: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      published_date: "2025-05-01",
      category: "Životní prostředí",
      read_time: 7,
      author: "Lucie Nováková", 
      image_url: null,
      original_url: "/news/4"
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
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Nejnovější trendy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky & Aktuálně</h2>
          <p className="text-gray-600 text-lg">Objevte nejnovější zprávy ze světa AI a technologií</p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {news.slice(0, 4).map((item, index) => (
              <ArticleLink key={item.id} article={item}>
                <Card className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl rounded-xl">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                    <img 
                      src={getImageUrl(item, index)} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <Badge 
                      className="absolute top-4 left-4 font-medium z-20 bg-white/90 backdrop-blur-sm text-agent-purple border-0"
                    >
                      {item.category || "Technologie"}
                    </Badge>
                    
                    <div className="absolute bottom-4 right-4 z-20">
                      <div className="flex items-center text-xs text-white bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-md">
                        <Newspaper className="h-3 w-3 mr-1" />
                        <span>{item.read_time || 5} min čtení</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-5 sm:p-6 flex-grow">
                    <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h3>
                    <p className="text-gray-600 line-clamp-2 leading-relaxed text-sm sm:text-base">{item.excerpt || ""}</p>
                  </CardContent>
                  
                  <CardFooter className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm text-gray-500">{formatDate(item.published_date)}</span>
                      <span className="text-agent-purple font-medium text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                        Číst více
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </span>
                    </div>
                  </CardFooter>
                </Card>
              </ArticleLink>
            ))}
          </div>
        )}
        
        <div className="mt-14 sm:mt-16 text-center">
          <Link to="/news">
            <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-8 py-6 rounded-xl shadow-md hover:shadow-lg transition-all group">
              <span>Zobrazit všechny novinky</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
