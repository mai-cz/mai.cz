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
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";

const NewsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-blue-50/10 to-purple-50/10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
      </div>

      <Navbar />

      <main className="flex-grow relative z-10">
        {/* Top header with livestream notification */}
        <div className="bg-gradient-to-r from-agent-purple to-agent-blue text-white py-1.5 px-4 sticky top-0 z-30">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-medium">Nejnovější události ze světa technologií</span>
            </div>
            <div className="hidden md:flex items-center gap-1 text-white/80 text-xs">
              <Clock className="h-3 w-3" />
              <span>{new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>

        {/* Search bar with AI Reporter */}
        <div className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-[35px] z-20">
          <div className="container mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Hledat v novinkách..."
                  className="pl-10 w-full border-gray-200 focus:border-agent-purple focus-visible:ring-agent-purple/30"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <AIReporter />
            </div>
          </div>
        </div>
        
        {/* Featured news - top story */}
        <section className="bg-white/80 backdrop-blur-sm py-4 border-b border-gray-100 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
                <span className="bg-agent-red/10 h-5 w-1.5 rounded-sm"></span>
                Top zpráva dne
              </h2>
              <Link to="/news" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
                Všechny zprávy
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
              <div className="lg:col-span-8 relative overflow-hidden rounded-xl">
                <Link to={`/news/${featuredNews.id}`} className="block group">
                  <div className="aspect-[16/9] relative overflow-hidden rounded-xl shadow-md">
                    <img 
                      src={featuredNews.image} 
                      alt={featuredNews.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/70"></div>
                    
                    <div className="absolute top-3 left-3 flex gap-2 z-20">
                      <Badge className="bg-white text-agent-purple border-0 shadow-sm">
                        {featuredNews.category}
                      </Badge>
                      {featuredNews.isLive && (
                        <Badge className="bg-agent-red text-white border-0 animate-pulse flex items-center gap-1 shadow-sm">
                          <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                          LIVE
                        </Badge>
                      )}
                    </div>
                    
                    <div className="absolute bottom-3 left-3 right-3 z-10">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5 group-hover:text-agent-blue/90 transition-colors">{featuredNews.title}</h3>
                      <p className="hidden sm:block text-white/90 mb-3 line-clamp-2 text-sm">{featuredNews.description}</p>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-1.5 text-white/90 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                          <Avatar className="h-4 w-4 bg-white/20">
                            <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[10px]">
                              AI
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">AI Novinář</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-white/90 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                          <Clock className="h-3 w-3" />
                          <span className="text-xs">{featuredNews.readTime} min</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              
              <div className="lg:col-span-4">
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-500 uppercase text-xs flex items-center border-b border-gray-100 pb-1.5">
                    <Tag className="h-3.5 w-3.5 mr-1.5" />
                    Související zprávy
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-2">
                    {latestNews.slice(0, 3).map((item) => (
                      <Link to={`/news/${item.id}`} key={`related-${item.id}`} className="block group">
                        <div className="flex gap-2 items-start p-2 rounded-lg bg-white/50 hover:bg-white transition-colors border border-gray-100 shadow-sm">
                          <div className="flex-shrink-0 w-14 h-14 bg-gray-100 rounded-md overflow-hidden relative">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {item.isLive && (
                              <div className="absolute bottom-0 left-0 right-0 bg-agent-red py-[1px] text-[8px] text-white text-center font-medium">
                                LIVE
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-xs line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h5>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">{item.date.split(" ")[0]}.</span>
                              <span className="text-xs text-gray-500 flex items-center">
                                <Clock className="h-2.5 w-2.5 mr-0.5" />
                                {item.readTime}m
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  
                  <div className="pt-1">
                    <Button variant="outline" asChild className="w-full h-8 text-sm bg-white">
                      <Link to="/news" className="group">
                        <span>Všechny zprávy</span>
                        <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Categories bar */}
        <section className="bg-white/90 backdrop-blur-sm py-2 sticky top-[88px] z-10 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Badge className="bg-gradient-to-r from-agent-purple to-agent-blue text-white hover:opacity-90 cursor-pointer shadow-sm">Vše</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Nové technologie</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Výzkum</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Regulace</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Zdravotnictví</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Životní prostředí</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 whitespace-nowrap border-0 bg-white/80 shadow-sm">Umělá inteligence</Badge>
            </div>
          </div>
        </section>
        
        {/* News Feed */}
        <section className="py-6">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="mb-6">
              <h2 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">
                <span className="bg-gradient-to-b from-agent-purple to-agent-blue h-6 w-1.5 rounded-sm"></span>
                Novinky
              </h2>
              <p className="text-gray-500 max-w-2xl">
                Aktuální informace ze světa technologií a umělé inteligence, 
                <span className="font-medium"> kompletně spravované AI Novinářem</span>
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-7xl mx-auto">
              {filteredNews.map((item) => (
                <Link to={`/news/${item.id}`} key={item.id} className="group block h-full">
                  <Card className="overflow-hidden border-0 hover:shadow-md transition-shadow duration-300 h-full shadow-sm bg-white/80 backdrop-blur-sm">
                    <div className="flex flex-col h-full">
                      <div className="relative">
                        <div className="aspect-video relative">
                          <img 
                            src={item.image} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        </div>
                        <div className="absolute top-2 left-2 flex gap-1.5 flex-wrap">
                          <Badge className="bg-white border border-gray-100 text-agent-purple shadow-sm text-xs">
                            {item.category}
                          </Badge>
                          {item.isLive && (
                            <Badge className="bg-agent-red text-white border-0 animate-pulse flex items-center gap-1 shadow-sm text-xs">
                              <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0">
                          <div className="px-3 py-2">
                            <h3 className="text-white text-sm font-bold line-clamp-1 group-hover:text-agent-blue/90 transition-colors">
                              {item.title}
                            </h3>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-3 flex flex-col flex-grow">
                        <p className="text-gray-600 text-xs line-clamp-2 mb-3">{item.description}</p>
                        
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
                          <div className="flex items-center gap-1.5">
                            <Avatar className="h-5 w-5">
                              <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3" />
                              <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[10px]">
                                AI
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <div className="text-[10px] font-medium flex items-center gap-0.5">
                                AI Novinář 
                                <Activity className="h-2.5 w-2.5 text-agent-blue ml-0.5" />
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center text-[10px] text-gray-500 gap-2">
                            <span>{item.date.split(" ")[0]}.</span>
                            <span className="flex items-center"><Clock className="h-2.5 w-2.5 mr-0.5" />{item.readTime}m</span>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            
            {/* Extra row for larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 max-w-7xl mx-auto">
              {/* Horizontal card 1 */}
              <Card className="overflow-hidden border-0 shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-md transition-all duration-300">
                <Link to="/news/special-report" className="block group">
                  <div className="flex h-full">
                    <div className="w-1/3 relative overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3" 
                        alt="Speciální reportáž o kybernetické bezpečnosti" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                    </div>
                    <div className="w-2/3 p-3">
                      <div className="mb-1 flex items-center gap-1.5">
                        <Badge className="bg-agent-orange/90 text-white border-0 shadow-sm text-xs">Speciální reportáž</Badge>
                        <Badge className="bg-agent-red text-white border-0 animate-pulse flex items-center gap-1 shadow-sm text-xs">
                          <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                          LIVE
                        </Badge>
                      </div>
                      <h3 className="font-bold text-sm mb-1 line-clamp-1 group-hover:text-agent-purple transition-colors">
                        Globální kybernetická hrozba: Co potřebujete vědět
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 mb-1.5">
                        Analýza rostoucích kybernetických hrozeb a jak se mohou firmy i jednotlivci chránit.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Avatar className="h-4 w-4">
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[8px]">AI</AvatarFallback>
                          </Avatar>
                          <span className="text-[10px] text-gray-500">AI Novinář</span>
                        </div>
                        <span className="text-[10px] text-gray-500 flex items-center"><Clock className="h-2.5 w-2.5 mr-0.5" />15m</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
              
              {/* Horizontal card 2 */}
              <Card className="overflow-hidden border-0 shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-md transition-all duration-300">
                <Link to="/news/ai-event" className="block group">
                  <div className="flex h-full">
                    <div className="w-1/3 relative overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1591453089816-0fbb971b454c?ixlib=rb-4.0.3" 
                        alt="AI summit Praha" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                    </div>
                    <div className="w-2/3 p-3">
                      <div className="mb-1">
                        <Badge className="bg-agent-blue/90 text-white border-0 shadow-sm text-xs">Událost</Badge>
                      </div>
                      <h3 className="font-bold text-sm mb-1 line-clamp-1 group-hover:text-agent-purple transition-colors">
                        AI Summit Praha 2025: Největší technologická konference
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 mb-1.5">
                        Přední světoví odborníci se setkají v Praze, aby diskutovali o budoucnosti umělé inteligence.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Avatar className="h-4 w-4">
                            <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-[8px]">AI</AvatarFallback>
                          </Avatar>
                          <span className="text-[10px] text-gray-500">AI Novinář</span>
                        </div>
                        <span className="text-[10px] text-gray-500 flex items-center"><Clock className="h-2.5 w-2.5 mr-0.5" />9m</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            </div>
            
            <div className="mt-6 text-center">
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white px-6 py-2 group shadow-md">
                <span>Načíst další novinky</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Newsletter */}
        <section className="bg-white/80 backdrop-blur-sm py-8 border-t border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-40 h-40 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-lg mx-auto text-center">
              <div className="flex justify-center mb-3">
                <LiveIndicator />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-3">Buďte informováni v reálném čase</h2>
              <p className="mb-4 text-gray-600 text-sm">
                Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky. 
                Vše spravované naším AI Novinářem 24/7.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    type="email" 
                    placeholder="Váš e-mail" 
                    className="pl-10 border-gray-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 transition-all shadow-md"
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
