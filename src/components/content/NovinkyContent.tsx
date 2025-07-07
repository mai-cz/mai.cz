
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="overflow-hidden rounded-lg animate-pulse">
              <div className="aspect-[16/10] bg-gray-200"></div>
              <CardHeader className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-3"></div>
                <div className="h-6 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      );
    }

    if (articles.length === 0) {
      return (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Newspaper className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné novinky nenalezeny</h3>
          <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
        </div>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <Link key={article.id} to={`/novinky/${article.slug || article.id}`} className="block">
            <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
              <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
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
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <Newspaper className="h-12 w-12 text-gray-400" />
                  </div>
                )}
                {/* Badge pro typ článku */}
                {article.article_type === 'platform' && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-blue-600 text-white text-xs">
                      <Building2 className="h-3 w-3 mr-1" />
                      Mai.cz
                    </Badge>
                  </div>
                )}
              </div>

              <CardHeader className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="text-xs bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                    {article.category || "Technologie"}
                  </Badge>
                  {/* Show date and read time info only on larger screens for cleaner mobile layout */}
                  <div className="hidden sm:flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(article.published_at)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatReadTime(article.read_time)}
                    </div>
                  </div>
                </div>

                <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                  {article.title}
                </CardTitle>
                {article.excerpt && (
                  <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                    {article.excerpt}
                  </CardDescription>
                )}
                
                {/* Show simplified meta info on mobile */}
                <div className="sm:hidden flex items-center gap-3 text-xs text-gray-500 mt-2">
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
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Novinky o AI 🤖</h2>
          <p className="text-gray-600">Sledujte nejnovější zprávy o Mai.cz platformě a světě AI.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search for News */}
          <div className="w-full sm:w-80">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Hledat v novinkách..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
              />
            </div>
          </div>
          <Button variant="outline" size="lg" asChild className="rounded-lg hover:bg-gray-50 transition-all duration-300 whitespace-nowrap">
            <Link to="/novinky">
              Všechny novinky
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="platform" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            O platformě Mai.cz
            {platformArticles.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {platformArticles.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="world" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Ze světa AI
            {worldArticles.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {worldArticles.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="mt-6">
          {platformArticles.length === 0 && !loading ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Zatím žádné novinky o platformě</h3>
              <p className="text-gray-600">Brzy zde najdete články o novinkách a vylepšeních naší platformy Mai.cz</p>
            </div>
          ) : (
            renderArticles(filteredPlatformNews)
          )}
        </TabsContent>

        <TabsContent value="world" className="mt-6">
          {worldArticles.length === 0 && !loading ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Zatím žádné novinky ze světa</h3>
              <p className="text-gray-600">Brzy zde najdete články o novinkách ze světa umělé inteligence</p>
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
