import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { 
  Zap, 
  MessageSquare, 
  BarChart3, 
  ShoppingCart, 
  FileText, 
  Mail, 
  Star,
  Users, 
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Calendar,
  Search,
  Home,
  TrendingUp,
  Package,
  Clock,
  DollarSign,
  Sparkles,
  X,
  Lock,
  Loader2,
  PlayCircle,
  Image,
  Video,
  Languages,
  Presentation,
  Palette,
  Youtube,
  Newspaper,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Megaphone,
  Brain,
  Mic,
  Car,
  Target,
  Play
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const AgentGrid = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();

  // Featured agents with clean, professional data structure
  const featuredAgents = [
    {
      id: 5,
      name: "AI Grafik",
      description: "Profesionální AI vizuální designér pro scroll-stopping obsah s 12 specializovanými use-casy. Vytváří hyperrealistické produktové fotky, sociální reklamy, krátká videa a pokročilé editace pro maximální engagement.",
      category: "AI nástroje",
      slug: "ai-grafik",
      features: [
        "12 specializovaných use-casů (try-on, interiéry, reklamy, videa)",
        "Hyperrealistické produktové fotky a lifestyle scény",
        "Facebook/Instagram ad creative s CTA elementy",
        "Krátká produktová videa (5–10 s) a editace fotek"
      ],
      outputs: [
        "Scroll-stopping vizuály pro sociální sítě",
        "Profesionální produktové fotky a infografiky",
        "Clickbaitové thumbnaily a luxusní reklamy",
        "Produktová videa s hudbou a textem"
      ],
      timeSavingsPerMonth: 50,
      moneySavingsPerMonth: 40000,
      roi: 760,
      icon: Palette,
      avatar: "/ai-grafik.png",
      rating: 4.8
    },
    {
      id: 1,
      name: "Monstera Agent",
      description: "Chytrý asistent, který vezme fotografii nebo URL vašeho produktu či služby a vytvoří na míru obsah, příspěvky, posty a reklamy pro různé platformy - sociální sítě, inzertní portály, tržiště i blogové články.",
      category: "Marketing, prodej a e-commerce",
      slug: "monstera",
      features: [
        "AI analýza produktu z fotky nebo URL",
        "Generování obsahu na míru platformě",
        "Přizpůsobení vaší identitě a stylu",
        "SEO optimalizace a cenové návrhy"
      ],
      outputs: [
        "Hotové posty pro sociální sítě",
        "Inzeráty pro tržiště (Bazoš, Sbazar)",
        "Reklamní texty a Meta reklamy",
        "Blogové články a newsletter obsah"
      ],
      timeSavingsPerMonth: 32,
      moneySavingsPerMonth: 15000,
      roi: 300,
      icon: ShoppingCart,
      avatar: "/monstera-agent.png",
      rating: 4.9
    },
    {
      id: 2,
      name: "Reality & Auto Asistent",
      description: "Rychle vytvoří profesionální popis pro inzerci bytu, domu nebo vozidla s cenovou analýzou trhu",
      category: "reality",
      slug: "reality-auto-asistent",
      features: [
        "Kompletní popis nemovitosti/auta",
        "Cenové rozpětí podle trhu",
        "Právní kontrola inzerátu"
      ],
      outputs: [
        "Profesionální inzerát",
        "Cenová analýza trhu",
        "Doporučení platformy"
      ],
      timeSavingsPerMonth: 24,
      moneySavingsPerMonth: 18000,
      roi: 350,
      icon: Home,
      avatar: "/automoto-agent.png",
      rating: 4.6
    },
    {
      id: 3,
      name: "Sociální showman",
      description: "Promění jakýkoli produkt, službu nebo nápad na poutavý obsah pro sociální sítě s maximálním engagement potenciálem",
      category: "marketing",
      slug: "socialni-showman",
      features: [
        "Storytelling struktura",
        "Viral hooks a engagement",
        "Optimální časy pro publishing"
      ],
      outputs: [
        "Připravené posty s CTA a hashtagy",
        "Návrhy visual contentů",
        "Časový plán publikování"
      ],
      timeSavingsPerMonth: 40,
      moneySavingsPerMonth: 25000,
      roi: 400,
      icon: MessageSquare,
      avatar: "/socialni-showman.png",
      rating: 4.8
    },
    {
      id: 4,
      name: "E-shop Mág",
      description: "Vygeneruje skvělé produktové popisky a kompletní analýzu vašeho e-shopu s doporučeními pro zvýšení konverzí",
      category: "e-commerce",
      slug: "eshop-copy-architect",
      features: [
        "Popis produktu ve stylu značky",
        "Konverzní optimalizace",
        "A/B testování variant textů"
      ],
      outputs: [
        "Optimalizované produktové stránky",
        "SEO meta popisky",
        "Konverzní doporučení"
      ],
      timeSavingsPerMonth: 25,
      moneySavingsPerMonth: 35000,
      roi: 450,
      icon: FileText,
      avatar: "/eshop-mag.png",
      rating: 4.7
    }
  ];

  // Quick functions data with real illustrations
  const quickFunctions = [
    {
      id: 'analzya-produktu',
      title: 'Analýza produktu',
      description: 'AI rozpozná produkt z fotky, vytvoří popis, navrhne cenu a doporučí prodejní strategii.',
      icon: <ShoppingCart className="h-4 w-4" />,
      badge: 'Eshopaři',
      image: '/analzya-produktu.png',
      category: 'E-commerce',
      time: '15 sekund',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'cenove-odhady',
      title: 'Cenové odhady',
      description: 'Přesné tržní odhady vozidel z fotografií včetně doporučení investic a skrytých nákladů.',
      icon: <Car className="h-4 w-4" />,
      badge: 'Auto/Moto',
      image: '/cenove-odhady.png',
      category: 'Automotive',
      time: '20 sekund',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'facebook-instagram',
      title: 'Sociální sítě',
      description: 'Poutavé posty pro Instagram, Facebook a LinkedIn s optimálními hashtags a timing.',
      icon: <Users className="h-4 w-4" />,
      badge: 'Markeťáci',
      image: '/facebook-instagram.png',
      category: 'Social Media',
      time: '25 sekund',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'email-marketing-kampan',
      title: 'Email kampaně',
      description: 'Profesionální email marketing s personalizací, A/B testováním a optimalizací konverzí.',
      icon: <Mail className="h-4 w-4" />,
      badge: 'Markeťáci',
      image: '/email-marketing-kampan.png',
      category: 'Email Marketing',
      time: '30 sekund',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      id: 'kupni-smlouva',
      title: 'Právní dokumenty',
      description: 'Automatické generování kupních smluv, pojistných hlášení a dalších právních dokumentů.',
      icon: <FileText className="h-4 w-4" />,
      badge: 'Auto/Moto',
      image: '/kupni-smlouva.png',
      category: 'Legal',
      time: '15 sekund',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      id: 'bazar-bazos-sbazar',
      title: 'Inzeráty tržišť',
      description: 'Optimalizované inzeráty pro Bazoš, Sbazar, Facebook Marketplace přizpůsobené každé platformě.',
      icon: <Package className="h-4 w-4" />,
      badge: 'Bazaristi',
      image: '/bazar-bazos-sbazar.png',
      category: 'Marketplace',
      time: '20 sekund',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'google-ads',
      title: 'Google reklamy',
      description: 'Kompletní PPC kampaně včetně klíčových slov, textů reklam a cílení audiencí.',
      icon: <Target className="h-4 w-4" />,
      badge: 'Markeťáci',
      image: '/google-ads.png',
      category: 'PPC',
      time: '25 sekund',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'brand-messaging',
      title: 'Brand messaging',
      description: 'Konzistentní komunikace značky napříč všemi kanály s jednotným tónem a stylem.',
      icon: <Star className="h-4 w-4" />,
      badge: 'Markeťáci',
      image: '/brand-messaging.png',
      category: 'Branding',
      time: '30 sekund',
      gradient: 'from-emerald-500 to-blue-500'
    }
  ];

  const handleTryAgent = () => {
    if (user) {
      navigate('/dashboard/vytvořit-agenta');
    } else {
      setIsAuthModalOpen(true);
      setShowRegistrationForm(false);
    }
  };

  const handleTryQuickFunction = (functionId: string) => {
    if (user) {
      navigate('/dashboard/rychle-funkce');
    } else {
      setIsAuthModalOpen(true);
      setShowRegistrationForm(false);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setIsAuthModalOpen(false);
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithOAuth("google");
      setIsAuthModalOpen(false);
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Google auth error:', error);
    }
  };

  // Get category emoji
  const getCategoryEmoji = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'marketing': '📈',
      'e-commerce': '🛒',
      'bazary': '🛍️',
      'support': '🎧',
      'analytics': '📊',
      'reality': '🏠',
    };
    return categoryMap[category] || '🤖';
  };

  const AgentSection = ({ agent, index }: { agent: any; index: number }) => {
    const isEven = index % 2 === 0;
    
    return (
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className={`py-12 sm:py-16 md:py-20 ${isEven ? 'bg-white dark:bg-gray-950' : 'bg-gray-50 dark:bg-gray-900'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Content */}
              <div className={!isEven ? 'lg:col-start-2' : ''}>
                <div className="flex items-center gap-3 mb-5">
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border-0 px-3 py-1 text-xs font-medium rounded-full">
                    {getCategoryEmoji(agent.category)} {agent.category}
                  </Badge>
                  {agent.rating && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{agent.rating}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
                  {agent.avatar && (
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                      <img 
                        src={agent.avatar}
                        alt={agent.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {agent.name}
                  </h2>
                </div>
                
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 leading-relaxed">
                  {agent.description}
                </p>

                {/* Features and outputs */}
                <div className="mb-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Klíčové funkce</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                        {agent.features.slice(0, 3).map((feature: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Výstupy</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                        {agent.outputs.slice(0, 3).map((output: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="h-1.5 w-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                            <span>{output}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Value metrics - Spotify cards style */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-gray-50 dark:bg-gray-800/30 rounded-2xl p-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                    <Clock className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                      {agent.timeSavingsPerMonth}h
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">měsíčně</div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-800/30 rounded-2xl p-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2 block">Kč</span>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                      {agent.moneySavingsPerMonth.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">úspora</div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-800/30 rounded-2xl p-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                    <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                      {agent.roi}%
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">ROI</div>
                  </div>
                </div>

                {/* CTA - Spotify style buttons */}
                <div className="flex flex-col sm:flex-row gap-3 items-stretch">
                  <Button 
                    size="lg" 
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full h-12 sm:h-14 px-6 sm:px-8 font-semibold shadow-sm hover:shadow-md transition-all text-sm sm:text-base whitespace-nowrap"
                    onClick={handleTryAgent}
                  >
                    <PlayCircle className="h-4 sm:h-5 w-4 sm:w-5 mr-2" />
                    Vyzkoušet zdarma
                  </Button>
                  <Link to={`/agenti/${agent.slug}`} className="sm:flex-1">
                    <Button variant="outline" size="lg" className="w-full h-12 sm:h-14 rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-semibold transition-colors text-sm sm:text-base">
                      Více detailů
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Visual placeholder / Video preview - Mobile optimized */}
              <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                {agent.name === "AI Grafik" ? (
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                    <div className="relative w-full max-w-[240px] sm:max-w-[260px] md:max-w-[280px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-black" style={{ aspectRatio: '9/16', maxHeight: '450px' }}>
                      <iframe
                        src="https://www.youtube.com/embed/sByiQBl3Ty8?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                        title="AI Grafik - Demo ukázka 1"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="relative w-full max-w-[240px] sm:max-w-[260px] md:max-w-[280px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-black" style={{ aspectRatio: '9/16', maxHeight: '450px' }}>
                      <iframe
                        src="https://www.youtube.com/embed/sgCfPJVixuY?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                        title="AI Grafik - Demo ukázka 2"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : agent.name === "Monstera Agent" ? (
                  <div className="relative max-w-3xl mx-auto rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-black">
                    <div className="relative aspect-video">
                      <iframe
                        src="https://www.youtube.com/embed/iYorPBnI9KU?start=147&autoplay=0&rel=0&modestbranding=1"
                        title="Monstera Agent - Demo ukázka"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800/50 dark:to-gray-700/50 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                    {agent.avatar ? (
                      <div className="text-center p-6">
                        <img 
                          src={agent.avatar} 
                          alt={`${agent.name} avatar`} 
                          className="w-full h-full object-contain mx-auto"
                        />
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-7xl mb-3 opacity-80">{getCategoryEmoji(agent.category)}</div>
                        <div className="text-gray-600 dark:text-gray-400 font-medium text-sm">Demo ukázka</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    );
  };

  return (
    <>
      {/* Header section - proporcionálnější */}
      <section className="container px-6 sm:px-8 py-12 sm:py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">Vaši noví digitální zaměstnanci</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            <span className="text-gray-900 dark:text-white">
              Práci za vás udělají
            </span>
            <br />
            <span className="text-blue-600 dark:text-blue-400">
              AI agenti
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Každý agent zvládne úkoly, na které byste jinak potřebovali celý tým<br/>
            <span className="font-semibold">Vyzkoušejte zdarma, bez závazků</span>
          </p>
          
          {/* Target audience - kompaktnější */}
          <div className="mt-12">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Lightbulb className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Ideální pro
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              <Button 
                variant="outline" 
                className="rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-medium transition-all h-9 px-5 text-sm"
              >
                E-shop majitele
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-medium transition-all h-9 px-5 text-sm"
              >
                Bazaristy
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-medium transition-all h-9 px-5 text-sm"
              >
                Marketéry
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-medium transition-all h-9 px-5 text-sm"
              >
                Realitní makléře
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-medium transition-all h-9 px-5 text-sm"
              >
                Podnikatele
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured agents */}
      {featuredAgents.map((agent, index) => (
        <AgentSection key={agent.id} agent={agent} index={index} />
      ))}

      {/* CTA Section - Spotify style */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
              Zkuste na vlastní kůži
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
              Nejlepší způsob, jak zjistit jestli vám AI pomůže, je vyzkoušet si to<br/>
              <span className="font-semibold">Zdarma, bez závazků, bez kreditní karty</span>
            </p>
            
            {/* Video preview platformy - Spotify style */}
            <div className="max-w-2xl mx-auto mb-10">
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                <video 
                  src="/preview-fast.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ aspectRatio: '16/9' }}
                >
                  {/* Fallback pro prohlížeče, které nepodporují video */}
                  <img 
                    src="/platform-dashboard.png" 
                    alt="MAI.cz platforma - Dashboard rozhraní"
                    className="w-full h-auto object-cover"
                  />
                </video>
                
                {/* Hover overlay s play indikací */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Play className="h-5 w-5" />
                      <span className="text-sm font-medium">Sledujte ukázku</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button 
                size="lg"
                onClick={handleTryAgent}
                className="bg-blue-600 hover:bg-blue-700 text-white h-14 px-10 text-base font-semibold rounded-full shadow-sm hover:shadow-md transition-all"
              >
                <PlayCircle className="h-5 w-5 mr-2" />
                Začít zdarma
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/agenti')}
                className="border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 h-14 px-10 text-base font-semibold rounded-full transition-all"
              >
                Prozkoumat všechny agenty
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-medium">30 sekund na aktivaci</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-medium">Český zákaznický support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-medium">Bez skrytých poplatků</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Functions Section - Spotify style */}
      <section className="py-24 bg-white dark:bg-gray-950">

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          {/* Section header - kompaktní */}
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wide">
              <Zap className="h-3.5 w-3.5 mr-2" />
              Rychlé funkce pro praxi
            </Badge>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-[1.1] tracking-tight">
              Funkce šité <span className="text-blue-600 dark:text-blue-400">přímo pro vás</span>
            </h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto mb-10">
              Jednoduché AI nástroje vycházející z reálné praxe různých profesí
              <br/><strong className="text-gray-900 dark:text-white">Vstup a výstup do 30 sekund</strong> – bez složitého učení
            </p>

            {/* Process steps - kompaktní */}
            <div className="flex items-center justify-center gap-4 text-xs text-gray-600 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">1</span>
                <span>Klikni</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600" />
              <span className="flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">2</span>
                <span>Vyplň</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600" />
              <span className="flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">3</span>
                <span>Stáhni</span>
              </span>
            </div>
          </div>

          {/* Quick Functions Grid - Mobile optimized */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 max-w-7xl mx-auto mb-16">
            {quickFunctions.map((func, index) => (
              <motion.div
                key={func.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                className="group"
              >
                <Card 
                  className="border-0 bg-white dark:bg-gray-900 shadow-md hover:shadow-lg transition-shadow duration-200 h-full rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer"
                  onClick={() => handleTryQuickFunction(func.id)}
                >
                  <div className="relative h-32 sm:h-36 overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img 
                      src={func.image} 
                      alt={func.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    <div className="absolute bottom-2 sm:bottom-2.5 left-2 sm:left-2.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
                        <div className="text-white text-xs sm:text-sm">{func.icon}</div>
                      </div>
                    </div>
                    <div className="absolute top-2 sm:top-2.5 right-2 sm:right-2.5 bg-gray-900/75 backdrop-blur-sm text-white rounded-full px-2 py-0.5">
                      <span className="text-[10px] sm:text-xs font-medium">{func.badge}</span>
                    </div>
                  </div>
                  <CardContent className="p-3 sm:p-4">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1.5 line-clamp-1">{func.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-2.5 sm:mb-3 line-clamp-2">
                      {func.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] sm:text-xs">
                      <span className="text-gray-500 dark:text-gray-500 font-medium truncate mr-2">{func.category}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold whitespace-nowrap">⚡ {func.time}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Professional Categories - Spotify style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-10 lg:p-12 mb-20 max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                Pro různé profese, z reálné praxe
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
                Každá rychlá funkce vznikla z konkrétních potřeb skutečných profesionálů
                <br/>Žádné teoretické nástroje – jen to, co opravdu funguje v praxi
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div className="text-center group">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                  <ShoppingCart className="h-7 w-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-base mb-2">Eshopaři</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Analýza produktů, popisy, SEO</p>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3.5 text-left">
                  <p className="text-xs text-gray-700 dark:text-gray-300">
                    <strong>⚡ Příklad:</strong> Foto produktu → kompletní analýza za 15 sekund
                  </p>
                </div>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                  <Car className="h-7 w-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-base mb-2">Auto/Moto</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Odhady, smlouvy, dokumenty</p>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3.5 text-left">
                  <p className="text-xs text-gray-700 dark:text-gray-300">
                    <strong>🎯 Příklad:</strong> 7-sekční cenový odhad s investičními radami
                  </p>
                </div>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-base mb-2">Markeťáci</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Kampaně, obsah, analytics</p>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3.5 text-left">
                  <p className="text-xs text-gray-700 dark:text-gray-300">
                    <strong>🚀 Příklad:</strong> Viral posty s engagement optimalizací
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-3xl mx-auto">
                <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wide">
                  <Sparkles className="h-3 w-3 mr-1.5" />
                  Vstup a výstup do 30 sekund
                </Badge>
                
                <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                  Připraveni ušetřit hodiny práce?
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed max-w-xl mx-auto mb-8">
                  Začněte používat AI nástroje, které skutečně rozumí vaší profesi
                  <br/>Žádné složité nastavování – prostě to funguje
                </p>

                <Button 
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 text-sm font-semibold rounded-full shadow-sm hover:shadow-md transition-all"
                  onClick={() => handleTryQuickFunction('all')}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  {user ? "Otevřít rychlé funkce" : "Vyzkoušet rychlé funkce"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clean Auth Modal */}
      <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
        <DialogContent className="sm:max-w-md border-0 bg-white dark:bg-card rounded-2xl shadow-xl p-0">
          <div className="p-6">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-foreground">
                Začněte zdarma
              </DialogTitle>
              <p className="text-gray-600 dark:text-muted-foreground mt-2">
                Vytvořte si účet a aktivujte svého prvního AI agenta
              </p>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-6">
                {/* Benefits */}
                <div className="space-y-3">
                  {[
                    "Vyzkoušet zdarma, bez závazků", 
                    "Aktivace za 30 sekund",
                    "Český zákaznický support"
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
                      <span className="text-sm text-gray-700 dark:text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl"
                  onClick={() => setShowRegistrationForm(true)}
                >
                  Vytvořit účet zdarma
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Google Sign-up */}
                <Button 
                  type="button" 
                  variant="outline"
                  className="w-full h-11 border-2 border-blue-200 dark:border-border hover:border-blue-300 dark:hover:border-muted-foreground hover:bg-blue-50 dark:hover:bg-accent shadow-md hover:shadow-lg transition-all duration-200"
                  onClick={handleGoogleAuth}
                  disabled={isRegistering}
                >
                  <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Pokračovat s Google
                </Button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-border" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                                          <span className="bg-white dark:bg-card px-3 text-gray-500 dark:text-muted-foreground">nebo pomocí emailu</span>
                  </div>
                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleRegistration} className="space-y-4">
                  <div>
                    <Input 
                      type="email"
                      placeholder="Váš email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11"
                      required
                    />
                  </div>
                  
                  <div>
                    <Input 
                      type="password"
                      placeholder="Heslo (min. 8 znaků)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-11"
                      required
                      minLength={8}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    disabled={isRegistering}
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Vytváří se...
                      </>
                    ) : (
                      "Vytvořit účet"
                    )}
                  </Button>
                </form>

                {/* Back button */}
                <div className="text-center">
                  <Button 
                    variant="ghost"
                    className="text-gray-500 dark:text-muted-foreground hover:text-gray-700 dark:hover:text-foreground"
                    onClick={() => setShowRegistrationForm(false)}
                  >
                    ← Zpět
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AgentGrid;
