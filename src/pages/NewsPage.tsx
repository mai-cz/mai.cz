import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Calendar, 
  ArrowRight, 
  Clock, 
  Tag, 
  ChevronRight, 
  Search, 
  Share2, 
  ExternalLink, 
  Radio,
  MessageCircle,
  ThumbsUp,
  Activity,
  Mail,
  Sparkles
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LiveIndicator } from "@/components/LiveIndicator";
import { AIReporter } from "@/components/AIReporter";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Interface pro článek z databáze
interface NewsArticle {
  id: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  image_url: string | null;
  published_at: string | null;
  author: string | null;
  read_time: number | null;
  slug: string;
  is_live?: boolean;
  is_featured?: boolean;
}

const NewsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(true);

  const categoryMap: Record<string, string> = {
    tech: "Nové technologie",
    research: "Výzkum",
    regulation: "Regulace",
    healthcare: "Zdravotnictví",
    environment: "Životní prostředí",
    ai: "Umělá inteligence",
  };

  // Načtení článků z databáze
  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoadingNews(true);
      try {
        const { data: articles, error } = await supabase
          .from("news_articles")
          .select("*")
          .order("published_at", { ascending: false })
          .limit(20);

        if (error) {
          throw error;
        }

        if (articles && articles.length > 0) {
          setNews(articles);
        } else {
          // Fallback na ukázkové články
          setNews(sampleNews);
        }
      } catch (error) {
        console.error("Chyba při načítání článků:", error);
        toast.error("Nepodařilo se načíst novinky. Používáme ukázkové články.");
        setNews(sampleNews);
      } finally {
        setIsLoadingNews(false);
      }
    };

    fetchArticles();
  }, []);

  // Ukázkové články pro fallback
  const sampleNews: NewsArticle[] = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      excerpt: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      published_at: "2025-05-10T10:00:00Z",
      category: "Nové technologie",
      image_url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "AI Novinář",
      read_time: 5,
      slug: "openai-gpt-5",
      is_live: true,
      is_featured: true
    }
  ];
  
  const featuredNews = news.find(article => article.is_featured) || news[0];
  const latestNews = news.filter(article => article.id !== featuredNews?.id);
  
  // Filter news based on active category and search query
  const filteredNews = news.filter(article => {
    const matchesSearch = searchQuery 
      ? article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (article.excerpt && article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
      
    const matchesCategory = activeCategory === "all"
      ? true
      : article.category === categoryMap[activeCategory];
      
    return matchesSearch && matchesCategory;
  });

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
      return dateString;
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error("Zadejte prosím platnou e-mailovou adresu.");
      return;
    }

    setIsLoading(true);

    try {
      // First check if email already exists
      const { data: existingEmail, error: checkError } = await supabase
        .from('newsletter_subscriptions')
        .select('email')
        .eq('email', email)
        .maybeSingle();
      
      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }
      
      if (existingEmail) {
        toast.warning("Tento e-mail je již přihlášen k odběru novinek.");
      } else {
        // If email doesn't exist, add it
        const { error: insertError } = await supabase
          .from('newsletter_subscriptions')
          .insert({ email });
        
        if (insertError) {
          throw insertError;
        }
        
        toast.success("Děkujeme za přihlášení k odběru novinek!");
        setEmail("");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("Při přihlašování k odběru došlo k chybě. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Enhanced decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-agent-purple/15 to-agent-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-tr from-agent-orange/15 to-agent-red/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/3 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>

      <Navbar />

      <main className="flex-grow relative z-10">
        {/* Top header with livestream notification */}
        <div className="bg-gradient-to-r from-agent-purple to-agent-blue text-white py-2.5 px-4 sticky top-0 z-30">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Radio className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-medium">Nejnovější události ze světa technologií</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-white/90 text-xs">
              <Clock className="h-3 w-3" />
              <span>{new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>

        {/* Search bar with AI Reporter */}
        <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-[52px] z-20">
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="search"
                  placeholder="Hledat v novinkách..."
                  className="pl-11 py-6 w-full border-gray-200 focus:border-agent-purple focus-visible:ring-agent-purple/40 text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <AIReporter />
            </div>
          </div>
        </div>
        
        {/* Featured news - top story */}
        <section className="bg-white/70 backdrop-blur-md py-8 border-b border-gray-100 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">
                <span className="bg-agent-red/20 h-6 w-2 rounded-sm"></span>
                Top zpráva dne
              </h2>
              <Link to="/news" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
                Všechny zprávy
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            {isLoadingNews ? (
              <div className="flex justify-center items-center h-64">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
              </div>
            ) : featuredNews && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 relative overflow-hidden rounded-xl">
                  <Link to={`/news/${featuredNews.slug}`} className="block group">
                    <div className="aspect-[16/9] relative overflow-hidden rounded-xl shadow-lg">
                      <img 
                        src={featuredNews.image_url || "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3"} 
                        alt={featuredNews.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/70"></div>
                      
                      <div className="absolute top-4 left-4 flex gap-3 z-20">
                        <Badge className="bg-white text-agent-purple border-0 shadow-md px-3 py-1.5 text-sm">
                          {featuredNews.category || "Technologie"}
                        </Badge>
                        {featuredNews.is_live && (
                          <Badge className="bg-gradient-to-r from-agent-red to-agent-orange text-white border-0 animate-pulse flex items-center gap-1.5 shadow-md px-3 py-1.5 text-sm">
                            <span className="h-2 w-2 bg-white rounded-full"></span>
                            LIVE
                          </Badge>
                        )}
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4 z-10">
                        <h3 className="text-xl sm:text-3xl font-bold text-white mb-3 group-hover:text-agent-blue/90 transition-colors">{featuredNews.title}</h3>
                        <p className="hidden sm:block text-white/90 mb-4 line-clamp-2 text-base">{featuredNews.excerpt}</p>
                        <div className="flex flex-wrap items-center gap-5">
                          <div className="flex items-center gap-2 text-white/90 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            <Avatar className="h-5 w-5 border border-white/30">
                              <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                              <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[10px]">
                                AI
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{featuredNews.author || "AI Novinář"}</span>
                          </div>
                          <div className="flex items-center gap-2 text-white/90 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{featuredNews.read_time || 5} min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
                
                <div className="lg:col-span-4">
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-600 uppercase text-sm flex items-center border-b border-gray-200 pb-2.5">
                      <Tag className="h-4 w-4 mr-2" />
                      Související zprávy
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-3.5">
                      {latestNews.slice(0, 3).map((item) => (
                        <Link to={`/news/${item.slug}`} key={`related-${item.id}`} className="block group">
                          <div className="flex gap-3.5 items-start p-3 rounded-xl hover:bg-white transition-colors border border-gray-100 shadow-sm bg-white/50 hover:shadow-md">
                            <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden relative">
                              <img 
                                src={item.image_url || "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3"} 
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                              {item.is_live && (
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-agent-red to-agent-orange py-[2px] text-[8px] text-white text-center font-medium">
                                  LIVE
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="font-medium text-sm line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h5>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-xs text-gray-500">{formatDate(item.published_at).split(" ")[0]}.</span>
                                <span className="text-xs text-gray-500 flex items-center">
                                  <Clock className="h-3 w-3 mr-0.5" />
                                  {item.read_time || 5}m
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    
                    <div className="pt-2">
                      <Button variant="outline" asChild className="w-full h-10 text-sm bg-white/80 hover:bg-white">
                        <Link to="/news" className="group">
                          <span>Všechny zprávy</span>
                          <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Categories tabs - enlarged and more vibrant */}
        <section className="bg-white/60 backdrop-blur-xl py-5 sticky top-[116px] z-10 shadow-sm border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6">
            <Tabs 
              defaultValue="all" 
              value={activeCategory}
              className="w-full" 
              onValueChange={setActiveCategory}
            >
              <TabsList className="bg-gray-100/50 p-2 rounded-full w-full h-auto flex justify-start overflow-x-auto scrollbar-none gap-2">
                <TabsTrigger 
                  value="all" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-purple data-[state=active]:to-agent-blue data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Vše
                </TabsTrigger>
                <TabsTrigger 
                  value="tech" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-blue data-[state=active]:to-agent-purple data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm whitespace-nowrap"
                >
                  Nové technologie
                </TabsTrigger>
                <TabsTrigger 
                  value="research" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-purple data-[state=active]:to-agent-blue data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Výzkum
                </TabsTrigger>
                <TabsTrigger 
                  value="regulation" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-blue data-[state=active]:to-agent-purple data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Regulace
                </TabsTrigger>
                <TabsTrigger 
                  value="healthcare" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-purple data-[state=active]:to-agent-blue data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Zdravotnictví
                </TabsTrigger>
                <TabsTrigger 
                  value="environment" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-blue data-[state=active]:to-agent-purple data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Životní prostředí
                </TabsTrigger>
                <TabsTrigger 
                  value="ai" 
                  className="rounded-full px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-agent-purple data-[state=active]:to-agent-blue data-[state=active]:text-white hover:bg-white/80 transition-all duration-300 text-base font-medium shadow-sm"
                >
                  Umělá inteligence
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </section>
        
        {/* News Feed - more spacious and vibrant */}
        <section className="py-10">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <h2 className="font-display font-bold text-3xl text-gray-900 flex items-center gap-3 mb-3">
                <span className="bg-gradient-to-b from-agent-purple to-agent-blue h-7 w-2 rounded-sm"></span>
                Novinky
                <Sparkles className="h-5 w-5 text-agent-purple animate-pulse-subtle" />
              </h2>
              <p className="text-gray-600 max-w-2xl text-lg">
                Aktuální informace ze světa technologií a umělé inteligence, 
                <span className="font-medium text-agent-purple"> kompletně spravované AI Novinářem</span>
              </p>
            </div>
            
            {isLoadingNews ? (
              <div className="flex justify-center items-center h-32">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {filteredNews.map((item) => (
                  <Link to={`/news/${item.slug}`} key={item.id} className="group block h-full">
                    <Card className="overflow-hidden border-0 hover:shadow-lg transition-all duration-300 h-full shadow-md bg-white/70 backdrop-blur-md rounded-xl">
                      <div className="flex flex-col h-full">
                        <div className="relative">
                          <div className="aspect-video relative">
                            <img 
                              src={item.image_url || "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3"} 
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          </div>
                          <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                            <Badge className="bg-white border border-gray-100 text-agent-purple shadow-sm text-sm px-2.5 py-1">
                              {item.category || "Technologie"}
                            </Badge>
                            {item.is_live && (
                              <Badge className="bg-gradient-to-r from-agent-red to-agent-orange text-white border-0 animate-pulse flex items-center gap-1 shadow-sm text-sm px-2.5 py-1">
                                <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                                LIVE
                              </Badge>
                            )}
                          </div>
                          <div className="absolute bottom-0 left-0 right-0">
                            <div className="px-4 py-3">
                              <h3 className="text-white text-lg font-bold line-clamp-1 group-hover:text-agent-blue/90 transition-colors">
                                {item.title}
                              </h3>
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-4 flex flex-col flex-grow">
                          <p className="text-gray-600 text-sm line-clamp-2 mb-4">{item.excerpt || "Popis článku není k dispozici."}</p>
                          
                          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6 border border-white/30">
                                <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                                <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[10px]">
                                  AI
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex flex-col">
                                <div className="text-xs font-medium flex items-center gap-1">
                                  {item.author || "AI Novinář"}
                                  <Activity className="h-3 w-3 text-agent-blue ml-0.5" />
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center text-xs text-gray-500 gap-3">
                              <span>{formatDate(item.published_at).split(" ")[0]}.</span>
                              <span className="flex items-center"><Clock className="h-3 w-3 mr-0.5" />{item.read_time || 5}m</span>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
            
            <div className="mt-12 text-center">
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white px-8 py-6 h-auto group shadow-lg text-base rounded-xl">
                <span>Načíst další novinky</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Newsletter - more vibrant with consistent styling */}
        <section className="bg-gradient-to-r from-white/40 to-white/60 backdrop-blur-xl py-16 border-t border-gray-100 shadow-sm relative overflow-hidden mt-10">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-full blur-3xl animate-pulse-slow"></div>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <LiveIndicator />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Buďte informováni v reálném čase</h2>
              <p className="mb-8 text-gray-600 text-lg">
                Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky. 
                Vše spravované naším AI Novinářem 24/7.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input 
                    type="email" 
                    placeholder="Váš e-mail" 
                    className="w-full pl-12 pr-3 py-3 border border-gray-200 rounded-lg bg-white/80 shadow-md text-base focus:outline-none focus:ring-2 focus:ring-agent-purple/30 focus:border-agent-purple/50 transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 transition-all shadow-md py-3 px-6 h-auto text-base rounded-lg"
                  disabled={isLoading}
                >
                  {isLoading ? 
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 
                    "Přihlásit se k odběru"
                  }
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;
