
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Clock, Tag, ChevronRight, Search, Bookmark, Share2, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NewsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const news = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      date: "10. května 2025",
      category: "Nové technologie",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "Jan Novák",
      authorImage: "",
      readTime: 5
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      date: "8. května 2025",
      category: "Regulace",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "Petra Svobodová",
      authorImage: "",
      readTime: 8
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      date: "4. května 2025",
      category: "Výzkum",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80",
      author: "Martin Dvořák",
      authorImage: "",
      readTime: 10
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      date: "1. května 2025",
      category: "Životní prostředí",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80",
      author: "Lucie Nováková",
      authorImage: "",
      readTime: 7
    },
    {
      id: "5",
      title: "Umělá inteligence revolučně mění zdravotnictví",
      description: "Diagnostické systémy založené na AI dosahují přesnosti převyšující zkušené lékaře při rozpoznávání vzácných onemocnění.",
      date: "28. dubna 2025",
      category: "Zdravotnictví",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "Tomáš Černý",
      authorImage: "",
      readTime: 12
    }
  ];
  
  const featuredNews = news[0];
  const latestNews = news.slice(1);
  
  const filteredNews = searchQuery 
    ? latestNews.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : latestNews;
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {/* Top header with search */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
            <h1 className="font-display font-bold text-2xl text-gray-900">Novinky</h1>
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="search"
                placeholder="Hledat v novinkách..."
                className="pl-10 w-full border-gray-300 focus:border-agent-purple focus-visible:ring-agent-purple/30"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        {/* Featured news - top story */}
        <section className="bg-white py-6">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-gray-900">Top zpráva dne</h2>
              <Link to="/news" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
                Všechny zprávy
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <Link to={`/news/${featuredNews.id}`} className="block group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 relative overflow-hidden rounded-xl">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img 
                      src={featuredNews.image} 
                      alt={featuredNews.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-xl"
                    />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                    <Badge className="absolute top-4 left-4 z-20 bg-white text-agent-purple border-0">
                      {featuredNews.category}
                    </Badge>
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{featuredNews.title}</h3>
                      <p className="hidden sm:block text-white/90 mb-4 line-clamp-2">{featuredNews.description}</p>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 bg-white/20">
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                              {featuredNews.author.split(' ').map(name => name[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-white/90">{featuredNews.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-white/90">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{featuredNews.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-white/90">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{featuredNews.readTime} min čtení</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-500 uppercase text-sm tracking-wider flex items-center">
                      <Tag className="h-3.5 w-3.5 mr-2" />
                      Související zprávy
                    </h4>
                    
                    {latestNews.slice(0, 3).map((item) => (
                      <Link to={`/news/${item.id}`} key={`related-${item.id}`} className="block group">
                        <div className="flex gap-3 items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-md overflow-hidden">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h5 className="font-medium text-sm line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h5>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">{item.date}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                    
                    <div className="pt-2">
                      <Button variant="outline" asChild className="w-full">
                        <Link to="/news" className="group">
                          <span>Všechny zprávy</span>
                          <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
        
        {/* Categories bar */}
        <section className="bg-white border-y border-gray-200 py-3 sticky top-[57px] z-10">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Badge className="bg-agent-purple hover:bg-agent-purple cursor-pointer">Vše</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Nové technologie</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Výzkum</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Regulace</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Zdravotnictví</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Životní prostředí</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Umělá inteligence</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Kybernetická bezpečnost</Badge>
            </div>
          </div>
        </section>
        
        {/* Main news grid */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">Nejnovější zprávy</h2>
              <p className="text-gray-500">Aktuální informace ze světa technologií a umělé inteligence</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredNews.map((item) => (
                <Link to={`/news/${item.id}`} key={item.id} className="group">
                  <Card className="h-full overflow-hidden border-0 hover:shadow-lg transition-shadow duration-300">
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <Badge className="absolute top-4 left-4 z-10 bg-white text-agent-purple border-0">
                        {item.category}
                      </Badge>
                    </div>
                    <CardContent className="p-5 sm:p-6">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-agent-purple transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-3 mb-4">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                              {item.author.split(' ').map(name => name[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-xs font-medium">{item.author}</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{item.date}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Bookmark className="h-4 w-4 text-gray-500" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Share2 className="h-4 w-4 text-gray-500" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            
            {/* Ad or Promotion Section */}
            <div className="bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 rounded-2xl p-8 md:p-10 mb-12">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Odborný seminář o AI</h2>
                <p className="mb-6 text-gray-600">Přihlaste se na náš odborný webinář o využití umělé inteligence v podnikání. Už 22. května 2025.</p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:shadow-md transition-shadow flex gap-2 items-center">
                    <span>Registrovat se</span>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button variant="outline">Více informací</Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Newsletter */}
        <section className="bg-white border-t border-gray-200 py-12">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Buďte informováni</h2>
              <p className="mb-8 text-gray-600">Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky.</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <Input 
                  type="email" 
                  placeholder="Váš e-mail" 
                  className="flex-grow"
                />
                <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:shadow-md transition-shadow">
                  Přihlásit se k odběru
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;
