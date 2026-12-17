import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Plus, Edit, Trash2, CalendarDays, Newspaper, Globe } from "lucide-react";
import { Newsletter } from "@/components/Newsletter";
import { useUserRoles } from "@/hooks/useUserRoles";
import { useNewsData, NewsArticle } from "@/hooks/useNewsData";
import { NewsForm } from "@/components/admin/NewsForm";
import { UrlScrapingDialog } from "@/components/admin/UrlScrapingDialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Helmet } from "react-helmet";

const NewsPage = () => {
  const { articles, isLoading, createArticle, updateArticle, deleteArticle } = useNewsData();
  const { isAdmin } = useUserRoles();
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Všechny');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isScrapingDialogOpen, setIsScrapingDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | undefined>();

  // Výběr článků aktuálního týdne
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7)); // pondělí
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);
  endOfWeek.setHours(23, 59, 59, 999);
  const weekArticles = articles.filter(a => {
    if (!a.published_at) return false;
    const d = new Date(a.published_at);
    return d >= startOfWeek && d < endOfWeek;
  }).slice(0, 3);

  useEffect(() => {
    if (articles.length > 0) {
      // Extract unique categories
      const uniqueCategories = [...new Set(articles.map(article => article.category).filter(Boolean))] as string[];
      setCategories(uniqueCategories);

      // Jednorázová aktualizace všech článků s autorem "AI Novinář"
      const updateOldAuthors = async () => {
        const articlesToUpdate = articles.filter(article => article.author === "AI Novinář");
        if (articlesToUpdate.length > 0) {
          try {
            await supabase
              .from('news_articles')
              .update({ author: "Agent Ráďar – AI žurnalista MAI.cz" })
              .in('id', articlesToUpdate.map(a => a.id));
            
            console.log(`Aktualizováno ${articlesToUpdate.length} článků s novým autorem.`);
            
          } catch (error) {
            console.error('Chyba při aktualizaci autorů:', error);
          }
        }
      };

      updateOldAuthors();
    }
    window.scrollTo(0, 0);
  }, [articles]);

  // Filter articles based on selected category and search term
  useEffect(() => {
    let filtered = articles;

    // Filter by category
    if (selectedCategory !== 'Všechny') {
      filtered = filtered.filter(article => article.category?.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(article => 
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        article.content?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredArticles(filtered);
  }, [articles, selectedCategory, searchTerm]);

  // Handle category selection
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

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

  const handleSubmit = async (data: any) => {
    if (editingArticle) {
      await updateArticle(editingArticle.id, data);
    } else {
      await createArticle(data);
    }
    setEditingArticle(undefined);
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deleteArticle(id);
  };

  const openCreateForm = () => {
    setEditingArticle(undefined);
    setIsFormOpen(true);
  };

  const openScrapingDialog = () => {
    setIsScrapingDialogOpen(true);
  };

  const handleScrapingComplete = () => {
    // Refresh článků po úspěšném scrapování
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-blue-50/10 to-purple-50/20 relative overflow-hidden">
      <Helmet>
        <title>Nejnovější zprávy ze světa AI & automatizace | MAI.cz</title>
        <meta name="description" content="Sledujte aktuální novinky, trendy a analýzy ze světa umělé inteligence, AI agentů a automatizace procesů. Čerstvé zprávy tvořené AI." />
        <link rel="canonical" href="https://www.mai.cz/novinky" />
        <meta property="og:title" content="Nejnovější zprávy ze světa AI | MAI.cz" />
        <meta property="og:description" content="Sledujte aktuální novinky, trendy a analýzy ze světa umělé inteligence, AI agentů a automatizace procesů." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/novinky" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nejnovější zprávy ze světa AI | MAI.cz" />
        <meta name="twitter:description" content="Sledujte aktuální novinky ze světa AI a automatizace." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "AI Novinky a zprávy",
            "url": "https://www.mai.cz/novinky",
            "description": "Aktuální zprávy a články o umělé inteligenci a automatizaci byznysu.",
            "publisher": {
              "@type": "Organization",
              "name": "Mai Digital s.r.o.",
              "url": "https://www.mai.cz"
            }
          })}
        </script>
      </Helmet>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-40 h-40 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      <Navbar />
      
      <main className="flex-grow container py-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 pt-5 pb-0 md:pt-8 md:pb-0">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Nejnovější zprávy ze světa AI</h1>
          
          {/* Tlačítka pro administrátory - vystředěná */}
          {isAdmin && (
            <div className="flex items-center justify-center gap-4 mb-4">
              <Button 
                onClick={openCreateForm} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Nový článek
              </Button>
              <Button 
                onClick={openScrapingDialog}
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-2"
              >
                <Globe className="h-4 w-4 mr-2" />
                Vysrapuj
              </Button>
            </div>
          )}
          
          <p className="text-lg text-gray-600">Autonomně získává, zpracovává a publikuje  náš Agent Ráďar – AI žurnalista MAI.cz 🤖 24/7</p>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {['Všechny', ...categories].map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategorySelect(category)}
                className={`
                  transition-all duration-200 hover:scale-105
                  ${selectedCategory === category ? 'bg-black text-white shadow-lg border-black' : 'bg-white text-black border border-black hover:bg-black hover:text-white'}
                `}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Hledat články..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm border-gray-200"
            />
          </div>
        </div>

        {/* Shrnutí aktuálního týdne */}
        {weekArticles.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <Newspaper className="h-7 w-7 text-agent-blue" />
              <span className="text-2xl font-bold text-black">Hlavní zprávy tohoto týdne</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weekArticles.map((article, idx) => (
                <Card key={article.id} className="bg-white/90 backdrop-blur-sm border-0 shadow-sm overflow-hidden group relative">
                  <Link to={`/novinky/${article.slug}`} className="block">  
                    <div className="aspect-video relative">
                      <img
                        src={getImageUrl(article, idx)}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {article.category && (
                        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-agent-blue text-white shadow-lg backdrop-blur-sm border border-white/20">
                          {article.category}
                        </span>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-2 hover:text-agent-purple transition-colors duration-200">
                        {article.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                        {article.excerpt || 'Přečtěte si více...'}
                      </p>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xs text-gray-500">
                          {formatDate(article.published_at)}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center">
                          {article.read_time || 5} min čtení
                        </span>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Titulek nad gridem novinek */}
        <h2 className="text-2xl font-bold text-black mb-6">Nejnovější zprávy</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <Card key={index} className="overflow-hidden animate-pulse">
                <div className="aspect-video bg-gray-200" />
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded mb-2 w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </CardContent>
              </Card>
            ))
          ) : filteredArticles.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-500">
                {searchTerm || selectedCategory !== 'Všechny' 
                  ? 'Žádné články neodpovídají vašim kritériím.' 
                  : 'Zatím nejsou k dispozici žádné články.'}
              </div>
            </div>
          ) : (
            filteredArticles.map((article, index) => (
              <Card key={article.id} className="bg-white/90 backdrop-blur-sm border-0 shadow-sm overflow-hidden group relative">
                {isAdmin && (
                  <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleEdit(article)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <AlertDialog>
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
                            <AlertDialogAction onClick={() => handleDelete(article.id)}>
                              Smazat
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                )}
                <Link to={`/novinky/${article.slug}`} className="block">
                  <div className="aspect-video relative">
                    <img
                      src={getImageUrl(article, index)}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {article.category && (
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-agent-blue text-white shadow-lg backdrop-blur-sm border border-white/20">
                        {article.category}
                      </span>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2 hover:text-agent-purple transition-colors duration-200">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {article.excerpt || 'Přečtěte si více...'}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-gray-500">
                        {formatDate(article.published_at)}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        {article.read_time || 5} min čtení
                      </span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))
          )}
        </div>

        {/* Newsletter Section */}
        <Newsletter />
      </main>
      
      <Footer />

      <NewsForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        article={editingArticle}
        onSubmit={handleSubmit}
      />

      <UrlScrapingDialog
        open={isScrapingDialogOpen}
        onOpenChange={setIsScrapingDialogOpen}
        onScrapingComplete={handleScrapingComplete}
      />
    </div>
  );
};

export default NewsPage;
