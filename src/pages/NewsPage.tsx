
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

const NewsPage = () => {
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
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky ze světa AI</h1>
            <p className="text-xl text-gray-600">Nejnovější zprávy a trendy z oblasti umělé inteligence</p>
          </div>
          
          {/* Featured News */}
          <Link to={`/news/${featuredNews.id}`} className="block mb-12 group">
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-1 relative overflow-hidden h-72 lg:h-auto">
                  <img 
                    src={featuredNews.image} 
                    alt={featuredNews.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                    {featuredNews.category}
                  </div>
                </div>
                <div className="lg:col-span-2 p-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredNews.date}</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4 group-hover:text-agent-purple transition-colors">{featuredNews.title}</h2>
                  <p className="text-gray-600 mb-6">{featuredNews.description}</p>
                  <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 group-hover:translate-x-1 transition-transform">
                    Číst celý článek
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
          
          <h2 className="text-2xl font-bold mb-6">Nejnovější zprávy</h2>
          
          {/* Latest News */}
          <div className="space-y-6 mb-12">
            {latestNews.map((item) => (
              <div key={item.id}>
                <Link to={`/news/${item.id}`} className="group">
                  <div className="flex flex-col md:flex-row md:items-center gap-6 py-4">
                    <div className="md:w-1/4 relative h-56 md:h-40 rounded-lg overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="md:w-3/4">
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                        <span className="bg-gray-100 px-3 py-1 rounded-full">{item.category}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {item.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-agent-purple transition-colors">{item.title}</h3>
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      <Button variant="ghost" className="text-agent-purple p-0 flex items-center group-hover:translate-x-1 transition-transform">
                        Číst více
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Link>
                <Separator />
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-8 shadow-inner text-center">
            <h2 className="text-2xl font-bold mb-4">Buďte informováni</h2>
            <p className="mb-6 text-gray-600">Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Váš e-mail" 
                className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm" 
              />
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                Přihlásit se
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;
