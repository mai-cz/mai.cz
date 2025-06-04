import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { FileText, Newspaper, GraduationCap, BookOpen, Video, Lightbulb, ArrowRight, Calendar, Clock, ExternalLink, Play, Download, Users, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type NewsArticle = Tables<"news_articles">;
type Course = Tables<"courses">;
type Tutorial = Tables<"tutorials">;

const ContentPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("novinky");
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper funkce pro skloňování
  const getCountLabel = (count: number, singular: string, few: string, many: string) => {
    if (count === 1) return singular;
    if (count >= 2 && count <= 4) return few;
    return many;
  };

  // Kategorie obsahu
  const contentCategories = [
    {
      id: "novinky",
      title: "Novinky",
      description: "Nejnovější zprávy ze světa AI",
      icon: <Newspaper className="h-5 w-5" />,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      count: `${newsArticles.length}`,
      countLabel: getCountLabel(newsArticles.length, "článek", "články", "článků")
    },
    {
      id: "akademie", 
      title: "Akademie",
      description: "Kurzy a vzdělávací materiály",
      icon: <GraduationCap className="h-5 w-5" />,
      color: "blue",
      gradient: "from-blue-500 to-cyan-600",
      count: `${courses.length}`,
      countLabel: getCountLabel(courses.length, "kurz", "kurzy", "kurzů")
    },
    {
      id: "tutorialy",
      title: "AI v Akci",
      description: "Praktické návody krok za krokem",
      icon: <BookOpen className="h-5 w-5" />,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      count: `${tutorials.length}`,
      countLabel: getCountLabel(tutorials.length, "tutoriál", "tutoriály", "tutoriálů"),
      comingSoon: tutorials.length === 0
    },
    {
      id: "webinare",
      title: "Webináře", 
      description: "Live vzdělávací obsahy",
      icon: <Video className="h-5 w-5" />,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      count: "0",
      countLabel: "webinářů",
      comingSoon: true
    }
  ];

  // Načítání dat ze Supabase
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Načítání novinek
        const { data: newsData, error: newsError } = await supabase
          .from("news_articles")
          .select("*")
          .order("published_at", { ascending: false })
          .limit(20);

        if (newsError) {
          console.error("Error fetching news:", newsError);
        } else {
          setNewsArticles(newsData || []);
        }

        // Načítání kurzů
        const { data: coursesData, error: coursesError } = await supabase
          .from("courses")
          .select("*")
          .order("created_at", { ascending: false });

        if (coursesError) {
          console.error("Error fetching courses:", coursesError);
        } else {
          setCourses(coursesData || []);
        }

        // Načítání tutoriálů
        const { data: tutorialsData, error: tutorialsError } = await supabase
          .from("tutorials")
          .select("*")
          .order("created_at", { ascending: false });

        if (tutorialsError) {
          console.error("Error fetching tutorials:", tutorialsError);
        } else {
          setTutorials(tutorialsData || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredNews = newsArticles.filter(article =>
    searchTerm === "" || 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (article.excerpt && article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (article.category && article.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredCourses = courses.filter(course =>
    searchTerm === "" ||
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTutorials = tutorials.filter(tutorial =>
    searchTerm === "" ||
    tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  return (
    <>
      <Helmet>
        <title>Obsah - MAI.cz</title>
        <meta name="description" content="Nejnovější obsah ze světa AI - novinky, kurzy a vzdělávací materiály pro práci s AI agenty." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        
        <main className="flex-grow">
          {/* Content Tabs */}
          <div className="container mx-auto px-6 py-12 max-w-6xl">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Navigation */}
              <div className="mb-12">
                <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-transparent p-2 w-full">
                  {contentCategories.map((category) => (
                    <TabsTrigger 
                      key={category.id}
                      value={category.id}
                      disabled={category.comingSoon}
                      className={`
                        group relative flex flex-col items-center gap-3 py-6 px-6 min-h-[100px] 
                        rounded-xl border-0 shadow-lg overflow-hidden transition-all duration-300
                        disabled:opacity-50 disabled:cursor-not-allowed
                        ${activeTab === category.id 
                          ? `bg-gradient-to-br ${category.gradient} text-white transform scale-105 shadow-xl` 
                          : 'bg-white text-gray-700 hover:shadow-xl hover:transform hover:scale-102'
                        }
                      `}
                    >
                      {/* Background overlay for inactive state */}
                      <div className={`
                        absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300
                        ${activeTab === category.id ? 'opacity-100' : ''}
                      `} />
                      
                      <div className={`
                        relative z-10 flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300
                        ${activeTab === category.id 
                          ? 'bg-white/20 text-white' 
                          : `bg-gradient-to-br ${category.gradient} text-white`
                        }
                      `}>
                        {category.icon}
                      </div>
                      
                      <div className="relative z-10 text-center">
                        <h3 className={`font-semibold text-sm mb-1 ${
                          activeTab === category.id ? 'text-white' : 'text-gray-900'
                        }`}>
                          {category.title}
                        </h3>
                        <p className={`text-xs mb-2 ${
                          activeTab === category.id ? 'text-white/80' : 'text-gray-500'
                        }`}>
                          {category.description}
                        </p>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${
                            activeTab === category.id 
                              ? 'bg-white/20 text-white border-white/30' 
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {category.count} {category.comingSoon ? 'webinářů' : category.countLabel}
                        </Badge>
                      </div>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Novinky Content */}
              <TabsContent value="novinky" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Nejnovější články</h2>
                    <p className="text-gray-600">Buďte v obraze s nejnovějšími trendy v AI</p>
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
                
                {loading ? (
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
                ) : filteredNews.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Newspaper className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné novinky nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNews.map((article, index) => (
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
                          </div>
                          
                          <CardHeader className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <Badge className="text-xs bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                                {article.category || "Technologie"}
                              </Badge>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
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
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Akademie Content */}
              <TabsContent value="akademie" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné kurzy</h2>
                    <p className="text-gray-600">Rozviňte své dovednosti s našimi odbornými kurzy</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search for Courses */}
                    <div className="w-full sm:w-80">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Hledat v kurzech..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                        />
                      </div>
                    </div>
                    <Button variant="outline" size="lg" asChild className="rounded-lg hover:bg-gray-50 transition-all duration-300 whitespace-nowrap">
                      <Link to="/akademie">
                        Všechny kurzy
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
                
                {loading ? (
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
                ) : filteredCourses.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <GraduationCap className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné kurzy nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map((course, index) => (
                      <Link key={course.id} to={`/akademie/kurz/${course.id}`} className="block">
                        <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                          <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                            <img 
                              src={course.image_url}
                              alt={course.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&w=600";
                              }}
                            />
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                                  <Play className="h-6 w-6 text-gray-700 ml-0.5" />
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <CardHeader className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="secondary" className="text-xs">
                                {course.level}
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="h-3 w-3" />
                                {course.duration}
                              </div>
                            </div>
                            
                            <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                              {course.title}
                            </CardTitle>
                            <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                              {course.description}
                            </CardDescription>
                            
                            <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  <span className="font-medium">{course.students}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-yellow-500">⭐</span>
                                  <span className="font-medium">{course.rating}</span>
                                </div>
                              </div>
                              <div className="text-sm text-gray-600 font-medium">
                                {course.instructor}
                              </div>
                            </div>
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* AI v Akci Content */}
              <TabsContent value="tutorialy" className="space-y-8">
                {tutorials.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">AI v Akci přichází brzy</h3>
                    <p className="text-gray-600 mb-8">Pracujeme na praktických návodech krok za krokem</p>
                    <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                      {[
                        { icon: Video, text: "Video návody" },
                        { icon: Download, text: "Downloadable zdroje" },
                        { icon: FileText, text: "Praktické příklady" }
                      ].map((item, index) => (
                        <div key={index} className="flex flex-col items-center gap-3 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <item.icon className="h-5 w-5 text-gray-500" />
                          </div>
                          <span className="text-sm text-gray-600 text-center">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné AI v Akci</h2>
                        <p className="text-gray-600">Praktické návody pro rychlé osvojení</p>
                      </div>
                      <div className="w-full sm:w-80">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="Hledat v AI v Akci..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {loading ? (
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
                    ) : filteredTutorials.length === 0 ? (
                      <div className="text-center py-16">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <BookOpen className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné AI v Akci nenalezeny</h3>
                        <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTutorials.map((tutorial, index) => (
                          <Link key={tutorial.id} to={`/tutorialy/${tutorial.id}`} className="block">
                            <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                              <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                                <img 
                                  src={tutorial.image_url}
                                  alt={tutorial.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=600";
                                  }}
                                />
                              </div>
                              
                              <CardHeader className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                  <Badge variant="secondary" className="text-xs">
                                    {tutorial.category}
                                  </Badge>
                                  <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <Clock className="h-3 w-3" />
                                    {tutorial.duration}
                                  </div>
                                </div>
                                
                                <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                                  {tutorial.title}
                                </CardTitle>
                                <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                                  {tutorial.description}
                                </CardDescription>
                              </CardHeader>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </TabsContent>

              <TabsContent value="webinare" className="space-y-8">
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Video className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Webináře přicházejí brzy</h3>
                  <p className="text-gray-600 mb-8">Připravujeme live vzdělávací obsahy s experty</p>
                  <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                    {[
                      { icon: Users, text: "Live diskuse" },
                      { icon: Lightbulb, text: "Q&A sekce" },
                      { icon: Calendar, text: "Expert hosté" }
                    ].map((item, index) => (
                      <div key={index} className="flex flex-col items-center gap-3 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <item.icon className="h-5 w-5 text-gray-500" />
                        </div>
                        <span className="text-sm text-gray-600 text-center">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ContentPage; 