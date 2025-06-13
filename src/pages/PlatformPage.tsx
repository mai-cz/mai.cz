import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 
  Zap, 
  Bot, 
  Database, 
  Users, 
  ArrowRight, 
  CheckCircle, 
  Sparkles,
  Clock,
  DollarSign,
  Shield,
  Target,
  Rocket,
  Play,
  FileText,
  ShoppingCart,
  Headset,
  PieChart,
  Quote,
  ChevronRight,
  TrendingUp,
  MessageSquare,
  Heart,
  Globe,
  Mail,
  Lock,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";

/**
 * Honest Platform page - realistic for a startup
 * - No fake metrics or user counts
 * - Real value AI can provide
 * - Honest about being new but capable
 * - Focus on genuine benefits and transparency
 */
const PlatformPage = () => {
  const [hoveredUseCase, setHoveredUseCase] = useState<number | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{src: string, alt: string} | null>(null);
  
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  // Realistic use cases - what AI can actually do
  const useCases = [
    {
      icon: Headset,
      title: "Automatizace zákaznické podpory",
      description: "AI agent odpovídá na časté dotazy a směruje složitější případy k vám",
      value: "Rychlejší odpovědi",
      savings: "Více času na důležité",
      example: "Agent zodpoví základní otázky o produktech, cenách, dodání. Složité případy předá vám s kontextem.",
      realistic: "Zvládne 60-80% běžných dotazů, ušetří vám několik hodin týdně",
      color: "from-blue-500 to-cyan-500",
      screenshot: "/meta-img-agents.png"
    },
    {
      icon: FileText,
      title: "Tvorba obsahu",
      description: "Rychlé generování textů, které můžete upravit podle potřeby",
      value: "Rychlejší draft",
      savings: "Žádné prázdné stránky",
      example: "Agent vytvoří první verzi článku, popisu produktu nebo příspěvku. Vy ji pak upravíte do finální podoby.",
      realistic: "Výrazně zrychlí přípravu prvotních verzí textů, inspire vás novými nápady",
      color: "from-purple-500 to-pink-500",
      screenshot: "/ai-platform-meta.png"
    },
    {
      icon: PieChart,
      title: "Analýza a zpracování dat",
      description: "Rychlé insights z vašich dat v přehledné formě",
      value: "Lepší přehled",
      savings: "Snadnější rozhodování",
      example: "Nahrajete data o prodejích, agent vytvoří grafy a najde trendy, které jste neviděli.",
      realistic: "Ušetří hodiny manuálního zpracování dat, pomůže najít skryté vzory",
      color: "from-emerald-500 to-teal-500",
      screenshot: "/meta-img-agents.png"
    },
    {
      icon: ShoppingCart,
      title: "E-commerce podpora",
      description: "Pomoc s texty produktů, kategorizací a základními analýzami",
      value: "Konzistentní obsah",
      savings: "Méně rutiny",
      example: "Agent pomůže přepsat technické specifikace do prodejních textů a kategorizovat produkty.",
      realistic: "Zlepší kvalitu produktových popisů, ušetří čas při správě katalogu",
      color: "from-orange-500 to-red-500",
      screenshot: "/ai-platform-meta.png"
    }
  ];

  // Honest benefits
  const realBenefits = [
    {
      icon: Clock,
      title: "Úspora času",
      description: "Automatizace rutinních úkolů",
      benefit: "Zvládnete více za stejný čas",
      detail: "AI vezme na sebe opakující se práci"
    },
    {
      icon: DollarSign,
      title: "Efektivnější práce",
      description: "Rychlejší tvorba obsahu a analýzy",
      benefit: "Méně prokrastinace",
      detail: "Vždy máte kde začít"
    },
    {
      icon: Target,
      title: "Lepší kvalita",
      description: "AI jako váš spolupracovník",
      benefit: "Nové nápady a perspektivy",
      detail: "Inspirace když nevíte jak dál"
    },
    {
      icon: Shield,
      title: "Bezpečnost dat",
      description: "České servery, GDPR",
      benefit: "Vaše data zůstávají vaše",
      detail: "Zpracování v ČR podle místních pravidel"
    }
  ];

  const platformFeatures = [
    {
      icon: Bot,
      title: "AI Agenti",
      description: "Specializovaní asistenti pro různé úkoly",
      detail: "Každý agent je navržený pro konkrétní typ práce - marketing, podporu, analýzy. Nemusíte se učit složité prompty, prostě popíšete co potřebujete.",
      color: "from-blue-500 to-purple-500",
      link: "/agenti",
      screenshot: "/platforma-agenti.png"
    },
    {
      icon: Zap,
      title: "Rychlé funkce",
      description: "Jednoduché nástroje pro každodenní práci",
      detail: "Překlad, sumarizace, přepis textu, tvorba obsahu. Bez složitého nastavování - zadáte požadavek, dostanete výsledek.",
      color: "from-emerald-500 to-teal-500",
      link: "/obsah",
      screenshot: "/platforma-rychle-funkce.png"
    },
    {
      icon: Database,
      title: "Vlastní data",
      description: "Nahrajte dokumenty pro personalizaci",
      detail: "Agent se naučí z vašich materiálů a bude odpovídat ve vašem stylu. Postupně si vybudujete vlastní knowledge base.",
      color: "from-orange-500 to-red-500",
      link: "/dashboard",
      screenshot: "/platforma-moje-data.png"
    },
    {
      icon: Users,
      title: "Rozvíjející se komunita",
      description: "Sdílení zkušeností s AI",
      detail: "Začínáme malou komunitou lidí, kteří zkoušejí AI v práci. Sdílíme tipy, co funguje a co ne.",
      color: "from-purple-500 to-pink-500",
      link: "/komunita",
      screenshot: "/platforma-komunita.png"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Vyberte nástroj",
      description: "Agenta nebo rychlou funkci pro váš úkol",
      icon: Target,
      screenshot: "/meta-img-agents.png"
    },
    {
      step: "2", 
      title: "Popíšte co potřebujete",
      description: "Čím konkrétněji, tím lepší výsledek",
      icon: MessageSquare,
      screenshot: "/ai-platform-meta.png"
    },
    {
      step: "3",
      title: "Upravte výsledek",
      description: "AI vám dá základ, vy ho doladíte",
      icon: Rocket,
      screenshot: "/meta-img-agents.png"
    }
  ];

  // Honest testimonial from early user
  const testimonial = {
    text: "Pomáhá mi hlavně s prvními verzemi textů. Místo zírání na prázdnou stránku mám za chvíli draft, který můžu upravit. Ušetří to frustraci a čas.",
    author: "Jana Svobodová",
    company: "Freelance copywriterka",
    note: "Beta testerka"
  };

  // Handle registration modal
  const handleTryFree = () => {
    if (user) {
      navigate('/dashboard/vytvořit-agenta');
    } else {
      setShowAuthModal(true);
      setShowRegistrationForm(false);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setShowAuthModal(false);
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
      setShowAuthModal(false);
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Google auth error:', error);
    }
  };

  const handleImageClick = (imageSrc: string, imageAlt: string) => {
    setSelectedImage({ src: imageSrc, alt: imageAlt });
    setShowImageModal(true);
  };

  return (
    <>
      <Helmet>
        <title>MAI.cz - AI nástroje pro vaši práci</title>
        <meta name="description" content="Praktické AI nástroje pro každodenní práci. Ušetřete čas na rutinních úkolech. Vyzkoušejte zdarma, bez závazků." />
        <meta property="og:title" content="MAI.cz - AI nástroje pro vaši práci" />
        <meta property="og:description" content="Praktické AI nástroje pro každodenní práci. Ušetřete čas na rutinních úkolech. Vyzkoušejte zdarma, bez závazků." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/platforma" />
        <meta property="og:image" content="/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Combined Hero + Platform Showcase Section */}
          <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-20 lg:py-32 overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]"></div>
            </div>
            <div className="absolute inset-0 opacity-40">
              <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-100/60 to-purple-100/40 rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-100/40 to-blue-100/30 rounded-full blur-3xl"></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-7xl mx-auto">
                
                {/* Hero content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-16"
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200 bg-blue-50/70 backdrop-blur-sm text-sm">
                    <Bot className="h-3 w-3 mr-1.5" />
                    Adaptivní AI pro každého uživatele
                  </Badge>
                  
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]">
                    Operační systém, který <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800">myslí, tvoří a pracuje</span> jako vy
                  </h1>
                  
                  <p className="text-xl lg:text-2xl text-gray-600 mb-10 leading-relaxed max-w-4xl mx-auto">
                    Platforma se <strong>přizpůsobuje vašemu stylu</strong>, učí se z vašich dat a vytváří 
                    <strong> AI agenty na míru</strong> podle toho, kdo jste a co potřebujete. 
                    <strong>Vaše digitální já, které nikdy nespí.</strong>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Button 
                      size="lg"
                      onClick={handleTryFree}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <Play className="h-5 w-5 mr-2.5" />
                      Vyzkoušet zdarma
                    </Button>
                    <Link to="/agenti">
                      <Button 
                        variant="outline"
                        size="lg"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50/80 px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        Jak to funguje
                        <ArrowRight className="h-5 w-5 ml-2.5" />
                      </Button>
                    </Link>
                  </div>

                  <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-16">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Přizpůsobuje se vám</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Učí se z vašich dat</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Agenti na míru</span>
                    </div>
                  </div>
                </motion.div>

                {/* Platform image showcase - integrated */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative group cursor-pointer"
                  onClick={() => handleImageClick('/platforma-agenti.png', 'MAI.cz platforma - AI agenti rozhraní')}
                >
                  {/* Main container with sophisticated shadows */}
                  <div className="relative bg-white rounded-3xl p-6 lg:p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 group-hover:border-gray-200">
                    
                    {/* Top navigation bar simulation */}
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-lg px-4 py-2 text-sm text-gray-500">
                        mai.cz/platforma
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-blue-700">Live</span>
                      </div>
                    </div>

                    {/* Main platform image */}
                    <div className="relative rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-500">
                      <img 
                        src="/platforma-agenti.png" 
                        alt="MAI.cz platforma - AI agenti rozhraní"
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      
                      {/* Hover overlay with zoom indication */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <div className="bg-white/95 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg">
                          <div className="flex items-center gap-2 text-gray-700">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                            <span className="text-sm font-medium">Zobrazit detail</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating elements for visual interest */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    
                    <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                      <Rocket className="h-5 w-5 text-white" />
                    </div>
                  </div>

                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10 blur-xl"></div>
                </motion.div>

                {/* Feature highlights below image */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="grid md:grid-cols-3 gap-8 mt-16"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Inteligentní agenti</h3>
                    <p className="text-gray-600 leading-relaxed">Specializovaní AI asistenti pro každý typ úkolu</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Rychlé nástroje</h3>
                    <p className="text-gray-600 leading-relaxed">Okamžité AI funkce pro každodenní použití</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Database className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Vaše data</h3>
                    <p className="text-gray-600 leading-relaxed">Personalizace podle vašich dokumentů a stylu</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Platform Features - Honest description */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Co najdete na platformě
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Jednoduché nástroje pro práci s AI, které se postupně rozšiřují
                  </p>
                </div>

                <div className="space-y-20">
                  {platformFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center`}
                    >
                      {/* Content */}
                      <div className="flex-1 space-y-8">
                        <div className="flex items-center gap-5">
                          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg`}>
                            <feature.icon className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                              {feature.title}
                            </h3>
                            <p className="text-xl text-gray-600 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 leading-relaxed text-lg pl-21">
                          {feature.detail}
                        </p>

                        <div className="pl-21 pt-2">
                          <Link to={feature.link}>
                            <Button 
                              size="lg"
                              variant="outline" 
                              className="border-gray-300 hover:bg-gray-50 hover:border-gray-400 text-gray-700 font-semibold rounded-xl px-8 py-3.5 text-lg transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                              Prozkoumat
                              <ArrowRight className={`h-5 w-5 ml-3 transition-transform duration-300 ${hoveredFeature === index ? 'translate-x-1' : ''}`} />
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Screenshot */}
                      <div className="flex-1">
                        <div className="relative group cursor-pointer" onClick={() => handleImageClick(feature.screenshot, `${feature.title} rozhraní`)}>
                          <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl p-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                            <img 
                              src={feature.screenshot} 
                              alt={`${feature.title} rozhraní`}
                              className="w-full h-72 object-cover rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105"
                            />
                            {/* Overlay pro indikaci kliknutí */}
                            <div className="absolute inset-6 rounded-2xl bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                              <div className="bg-white/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                                <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                            <Sparkles className="h-5 w-5 text-white" />
                          </div>
                          
                          {/* Subtle floating effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Honest Benefits Section */}
          <section className="py-20 bg-gradient-to-b from-gray-50/30 to-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Proč zkusit MAI.cz
                  </h2>
                  <p className="text-lg text-gray-600">
                    Praktické výhody AI v každodenní práci
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  {realBenefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <Card className="text-center border-0 bg-gradient-to-br from-gray-50/50 to-white shadow-sm hover:shadow-md transition-all duration-300 h-full">
                        <CardContent className="p-6">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <benefit.icon className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {benefit.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            {benefit.description}
                          </p>
                          <p className="text-blue-600 font-medium text-sm mb-2">
                            {benefit.benefit}
                          </p>
                          <p className="text-xs text-gray-500 italic">
                            {benefit.detail}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Honest testimonial */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="bg-gradient-to-r from-blue-50/70 via-purple-50/70 to-blue-50/70 rounded-2xl p-8 border border-blue-100/50"
                >
                  <div className="text-center max-w-4xl mx-auto">
                    <Quote className="h-8 w-8 text-blue-500 mx-auto mb-4" />
                    <blockquote className="text-xl text-gray-700 mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-center">
                        <div className="font-semibold text-gray-900">{testimonial.author}</div>
                        <div className="text-sm text-gray-600">{testimonial.company}</div>
                        <div className="text-xs text-blue-600 mt-1">{testimonial.note}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Realistic Use Cases */}
          <section id="use-cases" className="py-20 bg-gradient-to-b from-gray-50/30 to-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <Badge variant="outline" className="mb-6 text-emerald-600 border-emerald-200 bg-emerald-50/70 text-sm px-4 py-2">
                    <Target className="h-4 w-4 mr-2" />
                    Praktické použití
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                    Jak vám AI může pomoci
                  </h2>
                  <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                    Konkrétní způsoby, jak AI zjednodušuje každodenní práci
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {useCases.map((useCase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      onMouseEnter={() => setHoveredUseCase(index)}
                      onMouseLeave={() => setHoveredUseCase(null)}
                      className="group"
                    >
                      <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden bg-white rounded-xl">
                        {/* Clean screenshot section */}
                        <div className="relative h-44 bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden">
                          <img 
                            src={useCase.screenshot} 
                            alt={`${useCase.title} ukázka`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-r ${useCase.color} flex items-center justify-center shadow-sm`}>
                            <useCase.icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        
                        <CardContent className="p-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-3">
                            {useCase.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {useCase.description}
                          </p>

                          {/* Realistic example */}
                          <div className="bg-blue-50 rounded-lg p-4 mb-4">
                            <p className="text-sm text-gray-700 leading-relaxed">
                              <span className="font-medium text-blue-900">Jak to funguje:</span> {useCase.example}
                            </p>
                          </div>

                          {/* Realistic expectation */}
                          <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                            <p className="text-sm text-emerald-800 leading-relaxed">
                              <span className="font-medium">Realita:</span> {useCase.realistic}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Badge variant="outline" className="text-emerald-700 border-emerald-200 bg-emerald-50">
                                {useCase.value}
                              </Badge>
                              <Badge variant="outline" className="text-blue-700 border-blue-200 bg-blue-50">
                                {useCase.savings}
                              </Badge>
                            </div>
                            <Link to="/agenti">
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg"
                              >
                                Vyzkoušet
                                <ArrowRight className={`h-4 w-4 ml-2 transition-transform duration-300 ${hoveredUseCase === index ? 'translate-x-1' : ''}`} />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div className="text-center mt-16">
                  <Button 
                    size="lg"
                    onClick={handleTryFree}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-4 text-xl font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Play className="h-6 w-6 mr-3" />
                    Prozkoumat všechny nástroje
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* How it works - Simple and honest */}
          <section className="py-16 bg-gradient-to-b from-gray-50/30 to-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Jak na to
                  </h2>
                  <p className="text-lg text-gray-600">
                    Jednoduché kroky k prvním výsledkům
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {howItWorks.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2, duration: 0.5 }}
                      className="text-center"
                    >
                      <div className="relative mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto shadow-lg">
                          {step.step}
                        </div>
                        {index < howItWorks.length - 1 && (
                          <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-200 -z-10"></div>
                        )}
                      </div>
                      
                      <div className="mb-4">
                        <step.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl p-3">
                        <img 
                          src={step.screenshot} 
                          alt={`Krok ${step.step}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Honest Final CTA */}
          <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Zkuste to na vlastní kůži
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Nejlepší způsob, jak zjistit jestli vám AI pomůže, je vyzkoušet si to. 
                  <strong>Zdarma, bez závazků, bez kreditní karty.</strong>
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button 
                    size="lg"
                    onClick={handleTryFree}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <Play className="h-5 w-5 mr-2.5" />
                    Začít zdarma
                  </Button>
                  <Link to="/kontakt">
                    <Button 
                      variant="outline"
                      size="lg"
                      className="border-gray-300 text-gray-700 hover:bg-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <MessageSquare className="h-5 w-5 mr-2.5" />
                      Máte otázky?
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-emerald-500" />
                    <span>Vyvíjeno v ČR</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-emerald-500" />
                    <span>GDPR</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Heart className="h-4 w-4 text-emerald-500" />
                    <span>S péčí o detail</span>
                  </div>
                </div>

                {/* Honest disclaimer */}
                <div className="mt-12 p-6 bg-white/50 rounded-2xl border border-gray-200">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <strong>Upřímně:</strong> AI není kouzelná hůlka. Je to mocný nástroj, který vám pomůže rychleji připravit první verze textů, analýz nebo odpovědí. 
                    Finální kvalita závisí na tom, jak dobře popíšete co potřebujete a jak výsledek upravíte. 
                    Ale může vám ušetřit spoustu času a frustrace. 🚀
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Registration Modal */}
        <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
          <DialogContent className="sm:max-w-md mx-auto border-0 bg-transparent shadow-none p-0">
            <div className="bg-white rounded-2xl shadow-2xl">
              <DialogHeader className="text-center p-6 border-b">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {showRegistrationForm ? "Vytvořit účet" : "Začněte za 30 sekund"}
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {!showRegistrationForm ? (
                  <>
                    <div className="text-center mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Aktivujte svého AI asistenta
                      </h3>
                      <p className="text-gray-600">
                        Vytvořte si účet zdarma a začněte využívat AI
                      </p>
                    </div>

                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700">Vyzkoušet zdarma, bez závazků</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700">Aktivace za 30 sekund</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700">České servery, GDPR</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-4 rounded-2xl text-lg"
                        onClick={() => setShowRegistrationForm(true)}
                      >
                        Vytvořit účet zdarma
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Začněte zdarma
                      </h3>
                      <p className="text-gray-600">
                        Vytvořte si účet a objevte svět AI agentů
                      </p>
                    </div>

                    <div className="mb-6">
                      <Button 
                        type="button" 
                        variant="outline"
                        size="lg"
                        className="w-full h-12 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium"
                        onClick={handleGoogleAuth}
                        disabled={isRegistering}
                      >
                        <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Registrovat se přes Google
                      </Button>
                    </div>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="bg-white px-3 text-gray-500 font-medium">
                          nebo pomocí emailu
                        </span>
                      </div>
                    </div>

                    <form onSubmit={handleRegistration} className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">
                          Emailová adresa
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input 
                            id="email"
                            type="email"
                            placeholder="vas@email.cz"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10 h-11 border-gray-200 focus:border-blue-300 focus:ring-blue-200"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">
                          Heslo
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input 
                            id="password"
                            type="password"
                            placeholder="Minimálně 6 znaků"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 h-11 border-gray-200 focus:border-blue-300 focus:ring-blue-200"
                            required
                            minLength={6}
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        size="lg"
                        className="w-full h-11 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg font-medium mt-6"
                        disabled={isRegistering}
                      >
                        {isRegistering ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Vytváří se účet...
                          </>
                        ) : (
                          "Vytvořit účet"
                        )}
                      </Button>
                    </form>

                    <div className="text-center mt-6">
                      <Button 
                        variant="ghost"
                        className="text-gray-500 hover:text-gray-700"
                        onClick={() => setShowRegistrationForm(false)}
                      >
                        ← Zpět
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Image Modal */}
        <Dialog open={showImageModal} onOpenChange={setShowImageModal}>
          <DialogContent className="max-w-[95vw] w-full h-[95vh] p-0 border-0 bg-transparent shadow-none">
            <div className="relative h-full overflow-hidden">
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors duration-300"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {selectedImage && (
                <div className="h-full flex items-center justify-center p-4">
                  <img 
                    src={selectedImage.src} 
                    alt={selectedImage.alt}
                    className="max-h-full max-w-full object-contain shadow-2xl"
                  />
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </>
  );
};

export default PlatformPage; 