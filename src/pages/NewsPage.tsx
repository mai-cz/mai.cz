
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Clock, Tag, ChevronRight, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";

const NewsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const news = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      date: "10. května 2025",
      category: "Nové technologie",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      date: "8. května 2025",
      category: "Regulace",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      date: "4. května 2025",
      category: "Výzkum",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80"
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      date: "1. května 2025",
      category: "Životní prostředí",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80"
    },
    {
      id: "5",
      title: "Umělá inteligence revolučně mění zdravotnictví",
      description: "Diagnostické systémy založené na AI dosahují přesnosti převyšující zkušené lékaře při rozpoznávání vzácných onemocnění.",
      date: "28. dubna 2025",
      category: "Zdravotnictví",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-agent-purple/5 via-blue-50/30 to-white">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
          </div>
          <div className="container px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent mb-6">Novinky ze světa AI</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Nejnovější zprávy a trendy z oblasti umělé inteligence, které formují budoucnost technologií.</p>
            </div>
            
            <div className="max-w-lg mx-auto mb-8 md:mb-16">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="search"
                  placeholder="Hledat v novinkách..."
                  className="pl-10 w-full bg-white/80 backdrop-blur-sm border-gray-200 hover:border-agent-purple/50 focus-visible:ring-agent-purple/30"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Featured News */}
        <section className="container px-4 sm:px-6 lg:px-8 py-8 md:py-12 -mt-8 md:-mt-16">
          <Link to={`/news/${featuredNews.id}`} className="block group">
            <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl bg-white/80 backdrop-blur-sm">
              <div className="grid grid-cols-1 lg:grid-cols-5 lg:min-h-[500px]">
                <div className="lg:col-span-3 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/40 to-gray-900/80 mix-blend-multiply z-10" />
                  <img 
                    src={featuredNews.image} 
                    alt={featuredNews.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <Badge className="absolute top-6 left-6 z-20 px-3 py-1 bg-white/90 backdrop-blur-sm text-agent-purple border-0 font-medium">
                    {featuredNews.category}
                  </Badge>
                </div>
                <div className="lg:col-span-2 p-6 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 text-agent-purple" />
                      <span>{featuredNews.date}</span>
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 group-hover:text-agent-purple transition-colors">
                    {featuredNews.title}
                  </h2>
                  <p className="text-gray-600 mb-6 text-lg">{featuredNews.description}</p>
                  <Button className="w-fit group-hover:bg-agent-purple transition-colors flex gap-2 items-center bg-gradient-to-r from-agent-purple to-agent-blue text-white hover:shadow-lg">
                    <span>Přečíst článek</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
        </section>
        
        {/* Latest News */}
        <section className="container px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent mb-4 md:mb-0">Nejnovější zprávy</h2>
            <div className="flex gap-2">
              <Badge className="bg-gray-100 hover:bg-gray-200 text-gray-800 cursor-pointer">Vše</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Nové technologie</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Výzkum</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Regulace</Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredNews.map((item) => (
              <Link to={`/news/${item.id}`} key={item.id} className="group">
                <Card className="h-full overflow-hidden border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm text-agent-purple border-0">
                      {item.category}
                    </Badge>
                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs text-white bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-md">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-agent-purple transition-colors line-clamp-2">{item.title}</h3>
                    <p className="text-gray-600 line-clamp-3 mb-4">{item.description}</p>
                    <div className="flex justify-end">
                      <span className="text-agent-purple/80 group-hover:text-agent-purple font-medium text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                        Přečíst více
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          {/* Newsletter */}
          <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl p-8 md:p-12 shadow-sm border border-blue-100/50">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Buďte informováni</h2>
              <p className="mb-8 text-gray-600">Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky.</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <Input 
                  type="email" 
                  placeholder="Váš e-mail" 
                  className="flex-grow bg-white"
                />
                <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:shadow-lg transition-shadow">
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
