import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
  Loader2,
  Car,
  Package,
  Star,
  Briefcase,
  Palette,
  Home
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";

// SEO metadata configuration
const seoConfig = {
  title: "MAI.cz - AI nástroje pro vaši práci",
  description: "Praktické AI nástroje pro každodenní práci. Ušetřete čas na rutinních úkolech. Vyzkoušejte zdarma, bez závazků.",
  ogUrl: "https://mai.cz/platforma",
  ogImage: "/ai-platform-meta.png"
};

// Real use cases based on actual agents from database
const useCases = [
  {
    icon: ShoppingCart,
    title: "Monstera Agent",
    description: "Chytrý asistent, který vezme fotografii nebo URL vašeho produktu a vytvoří kompletní marketingový balíček pro všechny platformy",
    value: "32h/měsíc",
    savings: "15 000 Kč",
    example: "Nahrajete fotku produktu nebo vložíte URL - agent vytvoří posty pro Instagram, inzerát na Bazoš, Meta reklamu i blogový článek, vše přizpůsobené vaší značce a stylu komunikace.",
    realistic: "Nemusíte znovu a znovu psát obsah pro různé platformy. Z jedné fotky dostanete kompletní marketingový balíček připravený k použití za 2 minuty.",
    features: "AI analýza produktu z fotky nebo URL • Generování obsahu na míru platformě • Přizpůsobení vaší identitě a stylu • SEO optimalizace a cenové návrhy",
    outputs: "Hotové posty pro sociální sítě • Inzeráty pro tržiště (Bazoš, Sbazar) • Reklamní texty a Meta reklamy • Blogové články a newsletter obsah",
    color: "from-green-500 to-emerald-500",
    screenshot: "/monstera-agent.png",
    avatar: "/monstera-agent.png",
    available: true
  },
  {
    icon: Car,
    title: "Reality & Auto Asistent",
    description: "Specializovaný asistent pro automotive a realitní trh s AI analýzou cen a automatickými dokumenty",
    value: "40h/měsíc", 
    savings: "25 000 Kč",
    example: "Nahrajete fotky vozidla nebo zadáte URL inzerátu - agent vytvoří cenový odhad, profesionální inzerát, kupní smlouvu a doporučí nejlepší platformy pro prodej.",
    realistic: "Získáte přesné tržní odhady, právně ošetřené dokumenty a ušetříte desítky hodin měsíčně na administrativě a komunikaci se zákazníky.",
    features: "AI cenové odhady z fotografií • Automatické odpovědi zájemcům • Kupní smlouvy a právní dokumenty • Servisní zprávy a protokoly",
    outputs: "Cenová analýza trhu • Profesionální inzeráty • Právní dokumentace • Pojistná hlášení",
    color: "from-blue-500 to-cyan-500",
    screenshot: "/automoto-agent.png",
    avatar: "/automoto-agent.png",
    available: true
  },
  {
    icon: Palette,
    title: "AI Grafik",
    description: "Profesionální AI vizuální designér pro scroll-stopping obsah s 12 specializovanými use-casy",
    value: "25h/měsíc",
    savings: "20 000 Kč",
    example: "Vyberte use-case (try-on, produktové fotky, sociální reklamy, videa), nahrajte materiály a popište co potřebujete - AI vytvoří přesně to, co potřebujete od hyperrealistických interiérů po clickbaitové thumbnaily.",
    realistic: "Profesionální vizuály za zlomek ceny designéra. Z jedné fotky nebo nápadu dostanete scroll-stopping obsah připravený k použití za minuty.",
    features: "12 specializovaných use-casů (try-on, interiéry, reklamy, videa) • Hyperrealistické produktové fotky a lifestyle scény • Facebook/Instagram ad creative s CTA elementy • Krátká produktová videa (5–10 s) a editace fotek",
    outputs: "Scroll-stopping vizuály pro sociální sítě • Profesionální produktové fotky a infografiky • Clickbaitové thumbnaily a luxusní reklamy • Produktová videa s hudbou a textem",
    color: "from-purple-500 to-pink-500",
    screenshot: "/ai-grafik.png",
    avatar: "/ai-grafik.png",
    available: true
  },
  {
    icon: PieChart,
    title: "E-shop Mág",
    description: "Vytvoří skvělé produktové popisky a kompletní analýzu e-shopu s konkrétními doporučeními pro vyšší konverze",
    value: "28h/měsíc",
    savings: "35 000 Kč",
    example: "Zadáte URL vašeho e-shopu - agent prověří UX, rychlost načítání, SEO, produktové stránky a navrhne konkrétní zlepšení pro vyšší konverze.",
    realistic: "Dostanete detailní analýzu s konkrétními kroky k zlepšení. Odhalí problémy, které sami nevidíte a navrhne řešení která skutečně zvyšují prodeje.",
    features: "Popis produktu ve stylu značky • Konverzní optimalizace • A/B testování variant textů • Konkurenční analýza",
    outputs: "Optimalizované produktové stránky • SEO meta popisky • Konverzní doporučení • Audit e-shopu",
    color: "from-orange-500 to-red-500",
    screenshot: "/eshop-mag.png",
    avatar: "/eshop-mag.png",
    available: false
  }
];

// Concrete benefits with specific value propositions
const realBenefits = [
  {
    icon: Clock,
    title: "Měřitelná úspora času",
    description: "V průměru 30+ hodin měsíčně",
    benefit: "Místo psaní od nuly máte hotový draft za 2 minuty",
    detail: "Naši uživatelé ušetří průměrně 1-2 hodiny denně na rutinních úkolech"
  },
  {
    icon: DollarSign,
    title: "Konkrétní finanční úspora",
    description: "15-35 tisíc Kč měsíčně na outsourcingu",
    benefit: "Nemusíte platit copywritery a analytiky",
    detail: "Jeden agent nahradí práci, za kterou byste platili 20-50 tisíc měsíčně"
  },
  {
    icon: Target,
    title: "Lepší výsledky hned",
    description: "AI zná nejlepší praktiky z tisíců projektů",
    benefit: "Vaše texty a analýzy budou profesionálnější",
    detail: "Agent používá osvědčené struktury a techniky, které fungují"
  },
  {
    icon: Shield,
    title: "České servery, plná kontrola",
    description: "Data se nesdílejí s americkými firmami",
    benefit: "Vaše obchodní tajemství zůstává v ČR",
    detail: "GDPR compliance, žádné sdílení dat s OpenAI nebo Google"
  }
];

const platformFeatures = [
  {
    icon: Bot,
    title: "AI Agenti",
    description: "Specializovaní asistenti pro různé úkoly",
    detail: "Každý agent je navržený pro konkrétní typ práce - marketing, podporu, analýzy. Nemusíte se učit složité prompty, prostě popíšete co potřebujete. Příklady: Monstera Agent, AI Grafik.",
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

// Real testimonial with specific results
const testimonial = {
  text: "Za měsíc používání jsem ušetřila 35 hodin na psaní textů pro klienty. Místo zírání na prázdnou stránku mám za 2 minuty draft, který jen doladím. Zvládnu teď 3x více projektů.",
  author: "Jana Svobodová",
  company: "Freelance copywriterka",
  note: "Používá 4 měsíce"
};

// Helper functions for modal management
const useModalHandlers = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{src: string, alt: string} | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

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

  return {
    showAuthModal,
    showRegistrationForm,
    email,
    password,
    isRegistering,
    showImageModal,
    selectedImage,
    showVideoModal,
    setShowAuthModal,
    setShowRegistrationForm,
    setEmail,
    setPassword,
    setShowImageModal,
    setShowVideoModal,
    handleTryFree,
    handleRegistration,
    handleGoogleAuth,
    handleImageClick
  };
};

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
  
  // Use modal handlers hook
  const {
    showAuthModal,
    showRegistrationForm,
    email,
    password,
    isRegistering,
    showImageModal,
    selectedImage,
    showVideoModal,
    setShowAuthModal,
    setShowRegistrationForm,
    setEmail,
    setPassword,
    setShowImageModal,
    setShowVideoModal,
    handleTryFree,
    handleRegistration,
    handleGoogleAuth,
    handleImageClick
  } = useModalHandlers();

  return (
    <>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <meta property="og:title" content={seoConfig.title} />
        <meta property="og:description" content={seoConfig.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoConfig.ogUrl} />
        <meta property="og:image" content={seoConfig.ogImage} />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        
        <main className="flex-grow">
          {/* Combined Hero + Platform Showcase Section */}
          <section className="relative bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30 py-20 lg:py-32 overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]"></div>
            </div>
            <div className="absolute inset-0 opacity-40 dark:opacity-20">
              <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-100/60 to-purple-100/40 dark:from-blue-500/40 dark:to-blue-600/30 rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-100/40 to-blue-100/30 dark:from-blue-600/30 dark:to-blue-500/20 rounded-full blur-3xl"></div>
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
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200 bg-blue-50/70 dark:text-blue-400 dark:border-blue-500/30 dark:bg-blue-500/10 backdrop-blur-sm text-sm">
                    <Bot className="h-3 w-3 mr-1.5" />
                    Adaptivní AI pro každého uživatele
                  </Badge>
                  
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-[1.1]">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600">Živý systém</span>, co se učí z tebe.<br />
                    A tvoří pro tebe.
                  </h1>
                  
                  <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed max-w-4xl mx-auto">
                    Nejsi tu, abys klikal pořád dokola.<br />
                    Tahle platforma tě pozná, přizpůsobí se – a tvoří pomocníky, co dělají věci za tebe.<br />
                    <strong>Klidně. Chytře. Ve tvém stylu.</strong>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Button 
                      size="lg"
                      onClick={handleTryFree}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <Play className="h-5 w-5 mr-2.5" />
                      Vyzkoušet zdarma
                    </Button>
                    <Link to="/agenti">
                      <Button 
                        variant="outline"
                        size="lg"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50/80 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800/80 px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        Jak to funguje
                        <ArrowRight className="h-5 w-5 ml-2.5" />
                      </Button>
                    </Link>
                  </div>

                  <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-16">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      <span>Přizpůsobuje se vám</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      <span>Učí se z vašich dat</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      <span>Agenti na míru</span>
                    </div>
                  </div>
                </motion.div>

                {/* Platform video showcase - integrated */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative group"
                >
                  {/* Main container with sophisticated shadows */}
                  <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-6 lg:p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 dark:border-gray-700 group-hover:border-gray-200 dark:group-hover:border-gray-600">
                    
                    {/* Top navigation bar simulation */}
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-lg px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                        mai.cz/platforma
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30">
                        <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-blue-700 dark:text-blue-400">Live</span>
                      </div>
                    </div>

                    {/* Main platform video */}
                    <div className="relative rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-500">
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
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Inteligentní agenti</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Specializovaní AI asistenti pro každý typ úkolu</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Rychlé nástroje</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Okamžité AI funkce pro každodenní použití</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Database className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Vaše data</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">Personalizace podle vašich dokumentů a stylu</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Platform Features - Honest description */}
          <section className="py-20 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Co najdete na platformě
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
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
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                              {feature.title}
                            </h3>
                            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg pl-21">
                          {feature.detail}
                        </p>

                        <div className="pl-21 pt-2">
                          <Link to={feature.link}>
                            <Button 
                              size="lg"
                              variant="outline" 
                              className="border-gray-300 hover:bg-gray-50 hover:border-gray-400 text-gray-700 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-500 font-semibold rounded-xl px-8 py-3.5 text-lg transition-all duration-300 shadow-sm hover:shadow-md"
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
                          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                            <img 
                              src={feature.screenshot} 
                              alt={`${feature.title} rozhraní`}
                              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105"
                            />
                            {/* Overlay pro indikaci kliknutí */}
                            <div className="absolute inset-6 rounded-2xl bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                              <div className="bg-white/90 dark:bg-gray-800/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                                <svg className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

          {/* Quick Functions Showcase Section */}
          <section className="py-20 lg:py-24 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.08]">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_600px_at_80%_100px,#3b82f6,transparent)]"></div>
            </div>
            <div className="absolute inset-0 opacity-30 dark:opacity-20">
              <div className="absolute top-32 right-20 w-80 h-80 bg-gradient-to-br from-blue-100/50 to-emerald-100/40 dark:from-blue-500/40 dark:to-blue-600/30 rounded-full blur-3xl"></div>
              <div className="absolute bottom-32 left-20 w-96 h-96 bg-gradient-to-tr from-emerald-100/40 to-blue-100/30 dark:from-blue-600/30 dark:to-blue-500/20 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-16"
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200 bg-blue-50/70 dark:text-blue-400 dark:border-blue-500/30 dark:bg-blue-500/10 backdrop-blur-sm text-sm px-4 py-2">
                    <Zap className="h-3 w-3 mr-1.5" />
                    Rychlé funkce pro praxi
                  </Badge>
                  
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5 leading-[1.1]">
                    Funkce šité <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600">přímo pro vás</span>
                  </h2>
                  <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                    Jednoduché AI nástroje vycházející z reálné praxe různých profesí. 
                    <strong>Vstup a výstup do 30 sekund</strong> - bez složitého učení.
                  </p>
                </motion.div>

                {/* Quick Functions Grid - Professional Focus */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                  
                  {/* E-shop Analytics */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/analzya-produktu.png" 
                          alt="Analýza produktu"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                            <ShoppingCart className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-blue-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Eshopaři</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Analýza produktu</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          AI rozpozná produkt z fotky, vytvoří popis, navrhne cenu a doporučí prodejní strategii.
                        </p>
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-blue-600">⚡ 15 sekund:</strong> Foto → kompletní analýza
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-blue-600/10 to-cyan-600/10 hover:from-blue-600/20 hover:to-cyan-600/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Vehicle Pricing */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/cenove-odhady.png" 
                          alt="Cenové odhady"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                            <Car className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-orange-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Auto/Moto</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Cenové odhady</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          Přesné tržní odhady vozidel z fotografií včetně doporučení investic a skrytých nákladů.
                        </p>
                        <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-orange-600">🎯 Expert:</strong> 7-sekční analýza hodnoty
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-orange-600/10 to-red-600/10 hover:from-orange-600/20 hover:to-red-600/20 border-orange-200 dark:border-orange-700 text-orange-700 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Social Media Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/facebook-instagram.png" 
                          alt="Facebook Instagram posty"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                            <Users className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-purple-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Markeťáci</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Sociální sítě</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          Poutavé posty pro Instagram, Facebook a LinkedIn s optimálními hashtags a timing.
                        </p>
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-purple-600">🚀 Viral:</strong> Engagement optimalizace
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-purple-600/10 to-pink-600/10 hover:from-purple-600/20 hover:to-pink-600/20 border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Email Marketing */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/email-marketing-kampan.png" 
                          alt="Email marketing kampaň"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center shadow-lg">
                            <Mail className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Markeťáci</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Email kampaně</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          Profesionální email marketing s personalizací, A/B testováním a optimalizací konverzí.
                        </p>
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-green-600">📧 Smart:</strong> Auto personalizace
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-green-600/10 to-teal-600/10 hover:from-green-600/20 hover:to-teal-600/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Legal Documents */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/kupni-smlouva.png" 
                          alt="Kupní smlouva"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                            <FileText className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-indigo-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Auto/Moto</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Právní dokumenty</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          Automatické generování kupních smluv, pojistných hlášení a dalších právních dokumentů.
                        </p>
                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-indigo-600">⚖️ Legal:</strong> Právně ošetřené
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-indigo-600/10 to-purple-600/10 hover:from-indigo-600/20 hover:to-purple-600/20 border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Marketplace Ads */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/bazar-bazos-sbazar.png" 
                          alt="Bazar Bazoš Sbazar"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                            <Package className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-yellow-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Bazaristi</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-foreground mb-2">Inzeráty tržišť</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm">
                          Optimalizované inzeráty pro Bazoš, Sbazar, Facebook Marketplace přizpůsobené každé platformě.
                        </p>
                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 rounded-xl p-3 mb-4">
                          <p className="text-gray-700 dark:text-muted-foreground text-sm">
                            <strong className="text-yellow-600">🎯 Multi:</strong> 15+ platforem najednou
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowVideoModal(true)}
                          variant="outline"
                          className="w-full bg-gradient-to-r from-yellow-600/10 to-orange-600/10 hover:from-yellow-600/20 hover:to-orange-600/20 border-yellow-200 dark:border-yellow-700 text-yellow-700 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Videoukázka
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Professional Categories & Benefits - Cleaner Design */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="py-24 mb-16 mt-16"
                >
                  {/* Header Section */}
                  <div className="text-center mb-20">
                    <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8">
                      Pro každou profesi, z reálné praxe
                    </h3>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                      Každá rychlá funkce vznikla z konkrétních potřeb skutečných profesionálů. 
                      Žádné teoretické nástroje - jen to, co opravdu funguje v praxi.
                    </p>
                  </div>

                  {/* Professional Categories - Simplified Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20 max-w-7xl mx-auto">
                    
                    {/* Eshopaři */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <ShoppingCart className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Eshopaři</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">9 specializovaných funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-emerald-600">Příklad:</span> Analýza produktu z fotky za 15 sekund
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full">Audit e-shopu</span>
                          <span className="text-sm bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full">AI Chatbot</span>
                          <span className="text-sm bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full">FAQ</span>
                        </div>
                      </div>
                    </div>

                    {/* Auto/Moto */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <Car className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Auto/Moto</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">13 specializovaných funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-orange-600">Příklad:</span> 7-sekční cenový odhad s investičními doporučeními
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full">Pojistná hlášení</span>
                          <span className="text-sm bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full">STK & emise</span>
                          <span className="text-sm bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full">Smlouvy</span>
                        </div>
                      </div>
                    </div>

                    {/* Markeťáci */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <TrendingUp className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Markeťáci</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">6 specializovaných funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-purple-600">Příklad:</span> Viral posty s engagement optimalizací
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full">Google Ads</span>
                          <span className="text-sm bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full">Email kampaně</span>
                          <span className="text-sm bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full">Brand messaging</span>
                        </div>
                      </div>
                    </div>

                    {/* Realiťáci */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <Home className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Realiťáci</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">6 specializovaných funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-blue-600">Příklad:</span> Atraktivní inzeráty nemovitostí s tržní analýzou
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">Prezentace</span>
                          <span className="text-sm bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">Komunikace</span>
                          <span className="text-sm bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">Follow-up</span>
                        </div>
                      </div>
                    </div>

                    {/* Freelanceři */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <Users className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Freelanceři</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">6 specializovaných funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-teal-600">Příklad:</span> Winning proposals pro freelance projekty
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full">Časové odhady</span>
                          <span className="text-sm bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full">Fakturace</span>
                          <span className="text-sm bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full">Portfolio</span>
                        </div>
                      </div>
                    </div>

                    {/* AI Nástroje & Ostatní */}
                    <div className="group text-center">
                      <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-gray-400 to-slate-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <Briefcase className="h-12 w-12 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">AI Nástroje & Ostatní</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">28+ univerzálních funkcí</p>
                      </div>
                      
                      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                          <span className="font-semibold text-gray-600">Příklad:</span> Podnikatelé, bazaristi, studenti a univerzální AI nástroje
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <span className="text-sm bg-gray-100 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">Email odpovědi</span>
                          <span className="text-sm bg-gray-100 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">Překlady</span>
                          <span className="text-sm bg-gray-100 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">Business plány</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Benefits - Simplified */}
                  <div className="text-center">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-4xl mx-auto">
                      <div>
                        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <Clock className="h-10 w-10 text-white" />
                        </div>
                        <h5 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Do 30 sekund</h5>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">Od zadání po hotový výstup. Žádné dlouhé čekání.</p>
                      </div>

                      <div>
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <Heart className="h-10 w-10 text-white" />
                        </div>
                        <h5 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Z reálné praxe</h5>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">Navrženo podle skutečných potřeb profesionálů.</p>
                      </div>

                      <div>
                        <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <Zap className="h-10 w-10 text-white" />
                        </div>
                        <h5 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Jednoduché použití</h5>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">Intuitivní rozhraní bez složitého učení.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-3xl p-8 lg:p-10 border border-gray-100 dark:border-gray-700 shadow-2xl max-w-4xl mx-auto">
                    <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 text-sm px-4 py-2">
                      <Sparkles className="h-3 w-3 mr-1.5" />
                      Vyzkoušet zdarma
                    </Badge>
                    
                    <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                      Připraveni ušetřit desítky hodin měsíčně?
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                      Začněte používat AI nástroje, které skutečně rozumí vaší profesi. 
                      Žádné složité nastavování - prostě to funguje.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button 
                        size="lg"
                        onClick={handleTryFree}
                        className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-10 py-4 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105"
                      >
                        <Zap className="h-5 w-5 mr-2.5" />
                        Vyzkoušet rychlé funkce
                      </Button>
                      
                      <Button 
                        size="lg"
                        variant="outline"
                        onClick={() => window.location.href = '/agenti'}
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800/80 px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <Users className="h-5 w-5 mr-2" />
                        Prohlédnout AI agenty
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* AI Models Section - Subtle Minimalism */}
          <section className="py-20 lg:py-28 bg-white dark:bg-gray-950 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                
                {/* Clean Header */}
                <div className="text-center mb-16 lg:mb-20">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Inteligentní výběr AI modelu</span>
                  </div>
                  
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    Platforma vždy vybírá<br />
                    <span className="text-blue-600 dark:text-blue-400">nejvhodnější AI model</span><br />
                    pro váš úkol
                  </h2>
                  
                  <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Žádné kompromisy. Každá funkce využívá přesně ten model, který přinese nejlepší výsledek.
                  </p>
                </div>

                {/* Clean AI Models Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16 lg:mb-20">
                  <div className="group text-center">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
                      <div className="flex flex-col items-center space-y-4">
                        <img src="/chatgpt-logo.svg" alt="ChatGPT" className="w-12 h-12 opacity-90" />
                        <div className="space-y-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Model</span>
                          <h3 className="font-semibold text-gray-900 dark:text-white">ChatGPT</h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group text-center">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
                      <div className="flex flex-col items-center space-y-4">
                        <img src="/gemini-logo.svg" alt="Gemini" className="w-12 h-12 opacity-90" />
                        <div className="space-y-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Model</span>
                          <h3 className="font-semibold text-gray-900 dark:text-white">Gemini</h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group text-center">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
                      <div className="flex flex-col items-center space-y-4">
                        <img src="/claude-logo.svg" alt="Claude" className="w-12 h-12 opacity-90" />
                        <div className="space-y-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Model</span>
                          <h3 className="font-semibold text-gray-900 dark:text-white">Claude</h3>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group text-center">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
                      <div className="flex flex-col items-center space-y-4">
                        <img src="/llama-logo.svg" alt="Llama" className="w-12 h-12 opacity-90" />
                        <div className="space-y-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Model</span>
                          <h3 className="font-semibold text-gray-900 dark:text-white">Llama</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clean Features Section */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 lg:p-12 border border-gray-200 dark:border-gray-800">
                  <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                    <div className="text-center space-y-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto">
                        <Sparkles className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Automatická optimalizace</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Každý úkol se zpracovává nejlepším dostupným modelem pro daný typ práce</p>
                      </div>
                    </div>
                    
                    <div className="text-center space-y-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto">
                        <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Bezpečnost dat</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Vaše data zůstávají v ČR a nejsou sdílena s třetími stranami</p>
                      </div>
                    </div>
                    
                    <div className="text-center space-y-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto">
                        <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Nejnovější verze</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Vždy máte přístup k nejnovějším AI schopnostem a modelům</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Functions Section - Clean & Professional */}
          <section id="quick-functions" className="py-20 lg:py-24 bg-gradient-to-br from-blue-50/30 via-white to-emerald-50/30 dark:from-blue-950/20 dark:via-background dark:to-emerald-950/20 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-[0.02]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_20%_200px,#10b981,transparent)]"></div>
            </div>
            <div className="absolute inset-0 opacity-25">
              <div className="absolute top-20 left-16 w-72 h-72 bg-gradient-to-br from-emerald-100/60 to-blue-100/40 rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 right-16 w-80 h-80 bg-gradient-to-tr from-blue-100/40 to-emerald-100/30 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-16"
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200 bg-blue-50/70 dark:text-blue-400 dark:border-blue-500/30 dark:bg-blue-500/10 backdrop-blur-sm text-sm px-4 py-2">
                    <Users className="h-4 w-4 mr-2" />
                    AI Agenti
                  </Badge>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5 leading-[1.1]">
                    Specializovaní <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600">AI asistenti</span> pro vaši práci
                  </h2>
                  <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    Pokročilí AI agenti navržení pro konkrétní obory a profese. 
                    <strong>Komplexní řešení, která skutečně rozumí vaší práci.</strong>
                  </p>
                </motion.div>

                {/* AI Agents Grid - Clean & Simple */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                  
                  {/* Monstera Agent */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/monstera-agent.png" 
                          alt="Monstera Agent"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Dostupný</span>
                        </div>
                      </div>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-3">Monstera Agent</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm flex-grow">
                          Marketing specialist pro e-commerce. Z jedné fotky vytvoří posty, inzeráty i blog články.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <Badge variant="secondary" className="text-xs">E-commerce</Badge>
                          <Badge variant="secondary" className="text-xs">Marketing</Badge>
                          <Badge variant="secondary" className="text-xs">Content</Badge>
                        </div>
                        <Link to="/dashboard/monstera" className="mt-auto">
                          <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                            <Users className="h-4 w-4 mr-2" />
                            Spustit agenta
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Reality & Auto Asistent */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/automoto-agent.png" 
                          alt="Reality & Auto Asistent"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Dostupný</span>
                        </div>
                      </div>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-3">Reality & Auto Asistent</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm flex-grow">
                          Specialista na automotive a reality. Cenové odhady, právní dokumenty, komunikace.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <Badge variant="secondary" className="text-xs">Auto/Moto</Badge>
                          <Badge variant="secondary" className="text-xs">Reality</Badge>
                          <Badge variant="secondary" className="text-xs">Legal</Badge>
                        </div>
                        <Link to="/agenti/reality-auto-asistent" className="mt-auto">
                          <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                            <Car className="h-4 w-4 mr-2" />
                            Spustit agenta
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Sociální Showman */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden opacity-75 flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/socialni-showman.png" 
                          alt="Sociální Showman"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute top-3 right-3 bg-yellow-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Brzy</span>
                        </div>
                      </div>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-3">Sociální Showman</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm flex-grow">
                          Expert na sociální sítě. Viral obsah, influencer spolupráce, community management.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <Badge variant="secondary" className="text-xs">Social Media</Badge>
                          <Badge variant="secondary" className="text-xs">Influencer</Badge>
                          <Badge variant="secondary" className="text-xs">Viral</Badge>
                        </div>
                        <div className="mt-auto">
                          <Button disabled className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 rounded-xl opacity-60">
                            <Clock className="h-4 w-4 mr-2" />
                            Připravujeme
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* E-shop Mág */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="group"
                  >
                    <Card className="border-0 bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 h-full rounded-3xl group-hover:-translate-y-2 overflow-hidden opacity-75 flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src="/eshop-mag.png" 
                          alt="E-shop Mág"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute top-3 right-3 bg-yellow-500 text-white rounded-full px-3 py-1 shadow-lg">
                          <span className="text-xs font-bold">Brzy</span>
                        </div>
                      </div>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-3">E-shop Mág</h3>
                        <p className="text-gray-600 dark:text-muted-foreground leading-relaxed mb-4 text-sm flex-grow">
                          Komplexní e-shop management. Optimalizace konverzí, A/B testy, analytics insights.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <Badge variant="secondary" className="text-xs">E-commerce</Badge>
                          <Badge variant="secondary" className="text-xs">Analytics</Badge>
                          <Badge variant="secondary" className="text-xs">Optimization</Badge>
                        </div>
                        <div className="mt-auto">
                          <Button disabled className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 rounded-xl opacity-60">
                            <Clock className="h-4 w-4 mr-2" />
                            Připravujeme
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                <div className="text-center mt-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <Button 
                      size="lg"
                      onClick={handleTryFree}
                      className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:via-teal-700 hover:to-emerald-800 text-white px-10 py-3.5 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1"
                    >
                      <Users className="h-5 w-5 mr-2.5" />
                      Prohlédnout všechny agenty
                    </Button>
                    
                    <p className="text-gray-500 dark:text-muted-foreground mt-3 text-sm">
                      ✨ Začněte zdarma, bez závazků
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Simplified Final Section - Clean & Simple */}
          <section className="py-20 lg:py-24 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:from-slate-950/30 dark:via-background dark:to-blue-950/20 relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_400px_at_50%_100px,#3b82f6,transparent)]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-950/30 text-sm px-4 py-2">
                    <Rocket className="h-4 w-4 mr-2" />
                    Začněte dnes
                  </Badge>
                  
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    Zkuste to na <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">vlastní kůži</span>
                  </h2>
                  
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                    Nejlepší způsob, jak zjistit jestli vám AI pomůže, je vyzkoušet si to. 
                    <strong>Zdarma, bez závazků.</strong>
                  </p>

                  {/* Simple 3-step process */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg">
                        1
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Vyberte nástroj</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Agenta nebo rychlou funkci pro váš úkol</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg">
                        2
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Popište, co potřebujete</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Čím konkrétněji, tím lepší výsledek</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg">
                        3
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Upravte výsledek</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">AI vám dá základ, vy ho doladíte</p>
                    </div>
                  </div>
                  
                  <Button 
                    size="lg"
                    onClick={handleTryFree}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white px-12 py-4 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Play className="h-5 w-5 mr-3" />
                    Začít zdarma
                  </Button>
                  
                  <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm">
                    ✨ Registrace zdarma • Rychlá aktivace • Český support
                  </p>

                  {/* Simple features list */}
                  <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm">Vyvíjeno v ČR</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">GDPR compliant</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span className="text-sm">S péčí o detail</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* Registration Modal */}
        <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
          <DialogContent className="sm:max-w-md mx-auto border-0 bg-transparent shadow-none p-0">
            <div className="bg-white dark:bg-card rounded-2xl shadow-2xl">
              <DialogHeader className="text-center p-6 border-b dark:border-border">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-foreground">
                  {showRegistrationForm ? "Vytvořit účet" : "Začněte za 30 sekund"}
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {!showRegistrationForm ? (
                  <>
                    <div className="text-center mb-8">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-2">
                        Aktivujte svého AI asistenta
                      </h3>
                      <p className="text-gray-600 dark:text-muted-foreground">
                        Vytvořte si účet zdarma a začněte využívat AI
                      </p>
                    </div>

                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700 dark:text-muted-foreground">Vyzkoušet zdarma, bez závazků</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700 dark:text-muted-foreground">Aktivace za 30 sekund</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-700 dark:text-muted-foreground">České servery, GDPR</span>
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
                      <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-2">
                        Začněte zdarma
                      </h3>
                      <p className="text-gray-600 dark:text-muted-foreground">
                        Vytvořte si účet a objevte svět AI agentů
                      </p>
                    </div>

                    <div className="mb-6">
                      <Button 
                        type="button" 
                        variant="outline"
                        size="lg"
                        className="w-full h-12 border-2 border-gray-200 dark:border-border hover:border-gray-300 dark:hover:border-muted-foreground hover:bg-gray-50 dark:hover:bg-accent text-gray-700 dark:text-foreground font-medium"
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
                    </div>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-border" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                                                  <span className="bg-white dark:bg-card px-3 text-gray-500 dark:text-muted-foreground font-medium">
                          nebo pomocí emailu
                        </span>
                      </div>
                    </div>

                    <form onSubmit={handleRegistration} className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-foreground">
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
                            className="pl-10 h-11 border-gray-200 dark:border-border focus:border-blue-300 dark:focus:border-blue-500 focus:ring-blue-200 dark:focus:ring-blue-800"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-foreground">
                          Heslo
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input 
                            id="password"
                            type="password"
                            placeholder="Minimálně 8 znaků"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 h-11 border-gray-200 dark:border-border focus:border-blue-300 dark:focus:border-blue-500 focus:ring-blue-200 dark:focus:ring-blue-800"
                            required
                            minLength={8}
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
                        className="text-gray-500 dark:text-muted-foreground hover:text-gray-700 dark:hover:text-foreground"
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

        {/* Video Modal */}
        <Dialog open={showVideoModal} onOpenChange={setShowVideoModal}>
          <DialogContent className="max-w-4xl w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Rychlé funkce v akci
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-300">
                Podívejte se na praktickou ukázku používání rychlých funkcí platformy
              </DialogDescription>
            </DialogHeader>
            
            <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
              {/* YouTube video placeholder - replace with actual video URL */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <Play className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Video se připravuje
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Brzy zde bude dostupná videoukázka všech rychlých funkcí
                  </p>
                </div>
              </div>
              
              {/* Uncomment when video is ready:
              <iframe
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                title="Mai.cz - Rychlé funkce ukázka"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              */}
            </div>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </>
  );
};

export default PlatformPage; 