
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
  Mail
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LiveIndicator } from "@/components/LiveIndicator";
import { AIReporter } from "@/components/AIReporter";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

const NewsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const news = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      date: "10. května 2025",
      category: "Nové technologie",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "AI Novinář",
      authorImage: "",
      readTime: 5,
      isLive: true
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      date: "8. května 2025",
      category: "Regulace",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "AI Novinář",
      authorImage: "",
      readTime: 8,
      isLive: true
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      date: "4. května 2025",
      category: "Výzkum",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80",
      author: "AI Novinář",
      authorImage: "",
      readTime: 10,
      isLive: false
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      date: "1. května 2025",
      category: "Životní prostředí",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80",
      author: "AI Novinář",
      authorImage: "",
      readTime: 7,
      isLive: false
    },
    {
      id: "5",
      title: "Umělá inteligence revolučně mění zdravotnictví",
      description: "Diagnostické systémy založené na AI dosahují přesnosti převyšující zkušené lékaře při rozpoznávání vzácných onemocnění.",
      date: "28. dubna 2025",
      category: "Zdravotnictví",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "AI Novinář",
      authorImage: "",
      readTime: 12,
      isLive: true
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

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Chyba",
        description: "Zadejte prosím platnou e-mailovou adresu.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // Save to Supabase
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .insert({ email });
      
      if (error) {
        if (error.code === '23505') {
          // Unique constraint violation (email already exists)
          toast({
            title: "Informace",
            description: "Tento e-mail je již přihlášen k odběru novinek.",
            variant: "default"
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Úspěch!",
          description: "Děkujeme za přihlášení k odběru novinek.",
          variant: "default"
        });
      }
      
      setEmail("");
    } catch (error) {
      console.error("Subscription error:", error);
      toast({
        title: "Chyba",
        description: "Při přihlašování k odběru došlo k chybě. Zkuste to prosím znovu.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {/* Top header with livestream notification */}
        <div className="bg-gradient-to-r from-agent-purple to-agent-blue text-white py-1.5 px-4 sticky top-0 z-30">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-medium">LIVE zpravodajství | Nejnovější události ze světa technologií</span>
            </div>
            <div className="hidden md:flex items-center gap-1 text-white/80 text-xs">
              <Clock className="h-3 w-3" />
              <span>{new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>

        {/* Search bar with AI Reporter */}
        <div className="bg-white border-b border-gray-100 sticky top-[35px] z-20">
          <div className="container mx-auto px-4 sm:px-6 py-3">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex items-center gap-2 shrink-0">
                <Avatar className="h-8 w-8 border-2 border-white shadow-sm">
                  <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" alt="AI Novinář" />
                  <AvatarFallback className="bg-agent-blue/10 text-agent-blue">AI</AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold">AI Novinář</h1>
                  <LiveIndicator variant="with-text" />
                </div>
              </div>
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
        </div>
        
        {/* Featured news - top story */}
        <section className="bg-white py-6">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-display font-bold text-xl text-gray-900">Top zpráva dne</h2>
                <LiveIndicator />
              </div>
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
                    
                    <div className="absolute top-4 left-4 flex gap-2 z-20">
                      <Badge className="bg-white text-agent-purple border-0">
                        {featuredNews.category}
                      </Badge>
                      {featuredNews.isLive && <LiveIndicator />}
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{featuredNews.title}</h3>
                      <p className="hidden sm:block text-white/90 mb-4 line-clamp-2">{featuredNews.description}</p>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 bg-white/20">
                            <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                              AI
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-white/90">AI Novinář</span>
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
                          <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-md overflow-hidden relative">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {item.isLive && (
                              <div className="absolute bottom-1 left-1">
                                <LiveIndicator variant="minimal" />
                              </div>
                            )}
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
        <section className="bg-white py-3 sticky top-[88px] z-10 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Badge className="bg-agent-purple hover:bg-agent-purple cursor-pointer">Vše</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Nové technologie</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Výzkum</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Regulace</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Zdravotnictví</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Životní prostředí</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap">Umělá inteligence</Badge>
            </div>
          </div>
        </section>
        
        {/* News Feed */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <h2 className="font-display font-bold text-2xl text-gray-900">Novinky</h2>
                <LiveIndicator />
              </div>
              <p className="text-gray-500">
                Aktuální informace ze světa technologií a umělé inteligence, 
                <span className="font-medium"> kompletně spravované AI Novinářem</span>
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {filteredNews.map((item) => (
                <Link to={`/news/${item.id}`} key={item.id} className="group block">
                  <Card className="overflow-hidden border-0 hover:shadow-md transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 relative">
                        <div className="aspect-[4/3] md:h-full relative">
                          <img 
                            src={item.image} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                            {item.isLive && <LiveIndicator />}
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-5 md:w-2/3 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-white border border-gray-200 text-agent-purple">
                              {item.category}
                            </Badge>
                            <span className="text-xs text-gray-500">{item.date}</span>
                          </div>
                          <h3 className="text-xl font-bold mb-2 group-hover:text-agent-purple transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 line-clamp-2 mb-4">{item.description}</p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7">
                              <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                              <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                                AI
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <div className="text-xs font-medium flex items-center gap-1">
                                AI Novinář 
                                <Activity className="h-3 w-3 text-agent-blue ml-1" />
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-500">{item.readTime} min čtení</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center">
                            <ChevronRight className="h-5 w-5 text-agent-purple opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* Newsletter */}
        <section className="bg-white py-12">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-lg mx-auto text-center">
              <div className="flex justify-center mb-4">
                <LiveIndicator />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Buďte informováni v reálném čase</h2>
              <p className="mb-6 text-gray-600">
                Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky. 
                Vše spravované naším AI Novinářem 24/7.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    type="email" 
                    placeholder="Váš e-mail" 
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 transition-all"
                  disabled={isLoading}
                >
                  {isLoading ? 
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 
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
