import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { FileText, Newspaper, GraduationCap, BookOpen, Wrench, Lightbulb, ArrowRight, Calendar, Clock, ExternalLink, Play, Download, Users, Search, Sparkles, Filter, Video } from "lucide-react";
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

// AI Tools data
interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  useCase: string;
  url: string;
  isPaid: boolean;
  rating: number;
  imageUrl?: string;
}

const aiTools: AITool[] = [
  // Text & Language
  { id: "1", name: "ChatGPT", description: "Pokročilý jazykový model pro konverzace a tvorbu textu", category: "Text", useCase: "Psaní", url: "https://chat.openai.com", isPaid: true, rating: 4.8 },
  { id: "2", name: "Claude", description: "AI asistent od Anthropic pro analýzu a tvorbu obsahu", category: "Text", useCase: "Analýza", url: "https://claude.ai", isPaid: true, rating: 4.7 },
  { id: "3", name: "Gemini", description: "Google AI pro multimodální úkoly", category: "Text", useCase: "Výzkum", url: "https://gemini.google.com", isPaid: false, rating: 4.6 },
  { id: "4", name: "Grammarly", description: "AI asistent pro kontrolu gramatiky a stylu", category: "Text", useCase: "Editace", url: "https://grammarly.com", isPaid: true, rating: 4.5 },
  
  // Image & Design
  { id: "5", name: "Midjourney", description: "Generování obrázků z textových popisů", category: "Obrázky", useCase: "Kreativita", url: "https://midjourney.com", isPaid: true, rating: 4.9 },
  { id: "6", name: "DALL-E 3", description: "OpenAI nástroj pro tvorbu obrázků", category: "Obrázky", useCase: "Kreativita", url: "https://openai.com/dall-e-3", isPaid: true, rating: 4.7 },
  { id: "7", name: "Canva AI", description: "AI funkce pro grafický design", category: "Design", useCase: "Marketing", url: "https://canva.com", isPaid: false, rating: 4.6 },
  { id: "8", name: "Figma AI", description: "AI asistent pro UX/UI design", category: "Design", useCase: "Prototyping", url: "https://figma.com", isPaid: false, rating: 4.5 },
  
  // Video & Audio
  { id: "9", name: "Runway ML", description: "AI nástroje pro video editaci a generování", category: "Video", useCase: "Tvorba obsahu", url: "https://runwayml.com", isPaid: true, rating: 4.8 },
  { id: "10", name: "ElevenLabs", description: "Realistické hlasové klonování a TTS", category: "Audio", useCase: "Dabbing", url: "https://elevenlabs.io", isPaid: true, rating: 4.7 },
  { id: "11", name: "Murf AI", description: "AI hlasový generátor pro prezentace", category: "Audio", useCase: "Prezentace", url: "https://murf.ai", isPaid: true, rating: 4.4 },
  { id: "12", name: "Luma AI", description: "3D zachytávání a generování videí", category: "Video", useCase: "3D modelování", url: "https://lumalabs.ai", isPaid: false, rating: 4.6 },
  
  // Code & Development
  { id: "13", name: "GitHub Copilot", description: "AI asistent pro programování", category: "Kód", useCase: "Vývoj", url: "https://github.com/copilot", isPaid: true, rating: 4.8 },
  { id: "14", name: "Cursor", description: "AI-first code editor", category: "Kód", useCase: "Vývoj", url: "https://cursor.sh", isPaid: true, rating: 4.7 },
  { id: "15", name: "v0", description: "AI nástroj pro generování UI komponent", category: "Kód", useCase: "Frontend", url: "https://v0.dev", isPaid: false, rating: 4.5 },
  { id: "16", name: "Replit AI", description: "AI asistent pro online coding", category: "Kód", useCase: "Učení", url: "https://replit.com", isPaid: false, rating: 4.4 },
  
  // Productivity & Business
  { id: "17", name: "Notion AI", description: "AI funkce pro produktivitu a organizaci", category: "Produktivita", useCase: "Organizace", url: "https://notion.so", isPaid: true, rating: 4.6 },
  { id: "18", name: "Jasper", description: "AI copywriting pro marketing", category: "Text", useCase: "Marketing", url: "https://jasper.ai", isPaid: true, rating: 4.5 },
  { id: "19", name: "Copy.ai", description: "AI asistent pro tvorbu marketingového obsahu", category: "Text", useCase: "Marketing", url: "https://copy.ai", isPaid: true, rating: 4.4 },
  { id: "20", name: "Otter.ai", description: "AI přepis a poznámky z meetingů", category: "Audio", useCase: "Meetingy", url: "https://otter.ai", isPaid: false, rating: 4.5 },
  
  // AI Agents & Platforms
  { id: "21", name: "LangChain", description: "Framework pro vývoj AI aplikací", category: "Platformy", useCase: "Vývoj", url: "https://langchain.com", isPaid: false, rating: 4.7 },
  { id: "22", name: "AutoGPT", description: "Autonomní AI agent pro složité úkoly", category: "Agenti", useCase: "Automatizace", url: "https://autogpt.net", isPaid: false, rating: 4.3 },
  { id: "23", name: "LangFlow", description: "Vizuální nástroj pro tvorbu AI workflow", category: "Platformy", useCase: "No-code", url: "https://langflow.org", isPaid: false, rating: 4.4 },
  { id: "24", name: "Zapier AI", description: "AI automatizace pro business procesy", category: "Automatizace", useCase: "Business", url: "https://zapier.com/ai", isPaid: true, rating: 4.6 }
];

const ContentPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("novinky");
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);
  
  // AI Tools filtering
  const [selectedCategory, setSelectedCategory] = useState<string>("Vše");
  const [selectedUseCase, setSelectedUseCase] = useState<string>("Vše");

  // Helper funkce pro skloňování
  const getCountLabel = (count: number, singular: string, few: string, many: string) => {
    if (count === 1) return singular;
    if (count >= 2 && count <= 4) return few;
    return many;
  };

  // Get unique categories and use cases for filtering
  const categories = ["Vše", ...Array.from(new Set(aiTools.map(tool => tool.category)))];
  const useCases = ["Vše", ...Array.from(new Set(aiTools.map(tool => tool.useCase)))];

  // Filter AI tools
  const filteredTools = aiTools.filter(tool => {
    const matchesSearch = searchTerm === "" || 
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Vše" || tool.category === selectedCategory;
    const matchesUseCase = selectedUseCase === "Vše" || tool.useCase === selectedUseCase;
    
    return matchesSearch && matchesCategory && matchesUseCase;
  });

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
      id: "nastroje",
      title: "Nástroje", 
      description: "Přehled nejlepších AI nástrojů",
      icon: <Wrench className="h-5 w-5" />,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      count: `${aiTools.length}`,
      countLabel: getCountLabel(aiTools.length, "nástroj", "nástroje", "nástrojů")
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

  // Get category color
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Text": "bg-blue-100 text-blue-800 border-blue-200",
      "Obrázky": "bg-purple-100 text-purple-800 border-purple-200",
      "Design": "bg-pink-100 text-pink-800 border-pink-200",
      "Video": "bg-green-100 text-green-800 border-green-200",
      "Audio": "bg-yellow-100 text-yellow-800 border-yellow-200",
      "Kód": "bg-gray-100 text-gray-800 border-gray-200",
      "Produktivita": "bg-indigo-100 text-indigo-800 border-indigo-200",
      "Platformy": "bg-cyan-100 text-cyan-800 border-cyan-200",
      "Agenti": "bg-orange-100 text-orange-800 border-orange-200",
      "Automatizace": "bg-red-100 text-red-800 border-red-200"
    };
    return colors[category] || "bg-gray-100 text-gray-800 border-gray-200";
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
                          {category.count} {category.countLabel}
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

              {/* AI Nástroje Content */}
              <TabsContent value="nastroje" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Nástroje</h2>
                    <p className="text-gray-600">Kompletní přehled nejlepších AI nástrojů pro všechny účely</p>
                  </div>
                </div>

                {/* Filtrace a hledání */}
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Hledat nástroje..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                        />
                      </div>
                    </div>
                    
                    {/* Category Filter */}
                    <div className="flex gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600 font-medium">Kategorie:</span>
                      </div>
                      {categories.map(category => (
                        <Button
                          key={category}
                          variant={selectedCategory === category ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory(category)}
                          className="text-xs"
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                    
                    {/* Use Case Filter */}
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-sm text-gray-600 font-medium">Účel:</span>
                      {useCases.map(useCase => (
                        <Button
                          key={useCase}
                          variant={selectedUseCase === useCase ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedUseCase(useCase)}
                          className="text-xs"
                        >
                          {useCase}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Tools Grid */}
                {filteredTools.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Wrench className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné nástroje nenalezeny</h3>
                    <p className="text-gray-600">Zkuste upravit filtry nebo vyhledávací výraz</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTools.map((tool) => (
                      <a
                        key={tool.id}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <Card className="overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                          <CardHeader className="p-6">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                                  <Wrench className="h-6 w-6 text-gray-600" />
                                </div>
                                <div>
                                  <CardTitle className="text-lg group-hover:text-gray-700 transition-colors duration-300 leading-tight flex items-center gap-2">
                                    {tool.name}
                                    <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                                  </CardTitle>
                                  <div className="flex items-center gap-2 mt-1">
                                    <div className="flex items-center gap-1">
                                      <span className="text-yellow-500">⭐</span>
                                      <span className="text-sm text-gray-600 font-medium">{tool.rating}</span>
                                    </div>
                                    {tool.isPaid && (
                                      <Badge variant="outline" className="text-xs">
                                        Placený
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <CardDescription className="text-gray-600 leading-relaxed mb-4">
                              {tool.description}
                            </CardDescription>
                            
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge className={`text-xs ${getCategoryColor(tool.category)}`}>
                                {tool.category}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {tool.useCase}
                              </Badge>
                            </div>
                          </CardHeader>
                        </Card>
                      </a>
                    ))}
                  </div>
                )}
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
