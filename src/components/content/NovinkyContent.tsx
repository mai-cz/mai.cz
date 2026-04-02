
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Newspaper, Calendar, Clock, ArrowRight, Search, Globe, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type NewsArticle = Tables<"news_articles">;

const NovinkyContent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [platformArticles, setPlatformArticles] = useState<NewsArticle[]>([]);
  const [worldArticles, setWorldArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("platform");

  // Načítání dat ze Supabase
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const { data: newsData, error: newsError } = await supabase
          .from("news_articles")
          .select("*")
          .order("published_at", { ascending: false })
          .limit(20);

        if (newsError) {
          console.error("Error fetching news:", newsError);
        } else {
          const allArticles = newsData || [];
          // Rozdělení článků podle typu
          const platform = allArticles.filter(article => article.article_type === 'platform');
          const world = allArticles.filter(article => article.article_type === 'world' || !article.article_type);
          
          setPlatformArticles(platform);
          setWorldArticles(world);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // Filtering pro aktuální tab
  const getFilteredArticles = (articles: NewsArticle[]) => {
    return articles.filter(
      (article) =>
        searchTerm === "" ||
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (article.excerpt && article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (article.category && article.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  const filteredPlatformNews = getFilteredArticles(platformArticles);
  const filteredWorldNews = getFilteredArticles(worldArticles);

  // Helper funkce pro formátování data
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('cs-CZ');
  };

  // Helper funkce pro read time
  const formatReadTime = (readTime: number | null) => {
    if (!readTime) return "5 min";
    return `${readTime} min`;
  };

  // Render článků
  const renderArticles = (articles: NewsArticle[]) => {
    if (loading) {
      return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="overflow-hidden rounded-lg animate-pulse border border-gray-200 dark:border-gray-800">
              <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-800"></div>
              <CardHeader className="p-3.5">
                <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded mb-1.5"></div>
                <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded mb-1.5"></div>
                <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded w-3/4"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      );
    }

    if (articles.length === 0) {
      return (
        <div className="text-center py-10">
          <div className="w-11 h-11 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2.5">
            <Newspaper className="h-5 w-5 text-gray-400" />
          </div>
          <h3 className="text-[15px] font-medium text-gray-900 dark:text-white mb-1">Žádné novinky nenalezeny</h3>
          <p className="text-[12px] text-gray-600 dark:text-gray-400">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
        </div>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article, index) => (
          <Link key={article.id} to={`/novinky/${article.slug || article.id}`} className="block">
            <Card className="group overflow-hidden rounded-lg border border-gray-200/80 dark:border-gray-800/80 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer h-full bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30">
              <div className="aspect-[16/9] bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-850 relative overflow-hidden">
                {article.image_url ? (
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <Newspaper className="h-8 w-8 text-gray-400" />
                  </div>
                )}
                {/* Badge pro typ článku */}
                {article.article_type === 'platform' && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-blue-600 text-white text-[11px] rounded">
                      <Building2 className="h-3 w-3 mr-1" />
                      Mai.cz
                    </Badge>
                  </div>
                )}
              </div>

              <CardHeader className="p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-0 rounded h-4 px-1.5 font-medium">
                    {article.category || "Technologie"}
                  </Badge>
                  {/* Show date and read time info only on larger screens for cleaner mobile layout */}
                  <div className="hidden sm:flex items-center gap-2 text-[10px] text-gray-500 font-normal">
                    <div className="flex items-center gap-0.5">
                      <Calendar className="h-2.5 w-2.5" />
                      {formatDate(article.published_at)}
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Clock className="h-2.5 w-2.5" />
                      {formatReadTime(article.read_time)}
                    </div>
                  </div>
                </div>

                <CardTitle className="text-[14px] line-clamp-2 font-medium leading-[1.3] mb-1.5 tracking-[-0.01em] text-gray-950 dark:text-white">
                  {article.title}
                </CardTitle>
                {article.excerpt && (
                  <CardDescription className="line-clamp-2 text-gray-600 dark:text-gray-400 leading-[1.5] text-[12px] font-normal">
                    {article.excerpt}
                  </CardDescription>
                )}
                
                {/* Show simplified meta info on mobile */}
                <div className="sm:hidden flex items-center gap-1.5 text-[10px] text-gray-500 mt-1.5 font-normal">
                  <span>{formatDate(article.published_at)}</span>
                  <span>•</span>
                  <span>{formatReadTime(article.read_time)}</span>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">Sledujte nejnovější zprávy o Mai.cz platformě a světě AI</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          {/* Search for News */}
          <div className="w-full sm:w-64">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <Input
                placeholder="Hledat v novinkách..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 h-8 text-[12px] border-gray-300 dark:border-gray-700 rounded-md focus:border-gray-400 focus:ring-gray-400"
              />
            </div>
          </div>
          <Button variant="outline" size="sm" asChild className="h-8 px-3 text-[12px] rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 whitespace-nowrap border-gray-300 dark:border-gray-700">
            <Link to="/novinky">
              Všechny novinky
              <ArrowRight className="h-3 w-3 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="inline-flex w-auto h-8 bg-gray-100 dark:bg-gray-900 p-0.5 rounded-lg border border-gray-200 dark:border-gray-800">
          <TabsTrigger value="platform" className="flex items-center gap-1.5 text-[12px] px-3 py-1.5 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-950 data-[state=active]:shadow-sm rounded-md">
            <Building2 className="h-3 w-3" />
            O platformě
            {platformArticles.length > 0 && (
              <span className="ml-1 text-[10px] text-gray-500">
                {platformArticles.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="world" className="flex items-center gap-1.5 text-[12px] px-3 py-1.5 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-950 data-[state=active]:shadow-sm rounded-md">
            <Globe className="h-3 w-3" />
            Ze světa AI
            {worldArticles.length > 0 && (
              <span className="ml-1 text-[10px] text-gray-500">
                {worldArticles.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="mt-5">
          {platformArticles.length === 0 && !loading ? (
            <div className="text-center py-10">
              <div className="w-11 h-11 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2.5">
                <Building2 className="h-5 w-5 text-gray-400" />
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 dark:text-white mb-1">Zatím žádné novinky o platformě</h3>
              <p className="text-[12px] text-gray-600 dark:text-gray-400">Brzy zde najdete články o novinkách a vylepšeních naší platformy Mai.cz</p>
            </div>
          ) : (
            renderArticles(filteredPlatformNews)
          )}
        </TabsContent>

        <TabsContent value="world" className="mt-5">
          {worldArticles.length === 0 && !loading ? (
            <div className="text-center py-10">
              <div className="w-11 h-11 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2.5">
                <Globe className="h-5 w-5 text-gray-400" />
              </div>
              <h3 className="text-[15px] font-medium text-gray-900 dark:text-white mb-1">Zatím žádné novinky ze světa</h3>
              <p className="text-[12px] text-gray-600 dark:text-gray-400">Brzy zde najdete články o novinkách ze světa umělé inteligence</p>
            </div>
          ) : (
            renderArticles(filteredWorldNews)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NovinkyContent;
