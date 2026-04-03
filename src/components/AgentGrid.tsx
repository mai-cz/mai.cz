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

  // Featured agents with video demos - premium presentation
  const featuredAgents = [
    {
      id: 5,
      name: "AI Grafik",
      description: "Profesionální AI vizuální designér pro scroll-stopping obsah. Vytváří hyperrealistické produktové fotky, sociální reklamy a krátká videa.",
      category: "AI nástroje",
      slug: "ai-grafik",
      videoUrl: "https://www.youtube.com/embed/q8iy2YO6pnc?autoplay=0&rel=0&modestbranding=1",
      videoShort: "https://www.youtube.com/embed/sByiQBl3Ty8?autoplay=0&rel=0&modestbranding=1&playsinline=1",
      timeSavingsPerMonth: 50,
      moneySavingsPerMonth: 40,
      roi: 760,
      icon: Palette,
      avatar: "/ai-grafik.png",
      rating: 4.8
    },
    {
      id: 1,
      name: "Monstera Agent",
      description: "Chytrý asistent, který vezme fotografii nebo URL vašeho produktu a vytvoří na míru obsah pro různé platformy.",
      category: "Marketing & E-commerce",
      slug: "monstera",
      videoUrl: "https://www.youtube.com/embed/iYorPBnI9KU?start=147&autoplay=0&rel=0&modestbranding=1",
      timeSavingsPerMonth: 32,
      moneySavingsPerMonth: 15,
      roi: 300,
      icon: ShoppingCart,
      avatar: "/monstera-agent.png",
      rating: 4.9
    },
    {
      id: 6,
      name: "AI Webař",
      description: "Vytvoří kompletní webové stránky, landing pages a e-shopy s moderním designem a optimalizací pro konverze.",
      category: "Web Development",
      slug: "ai-webare",
      timeSavingsPerMonth: 60,
      moneySavingsPerMonth: 50,
      roi: 850,
      icon: Brain,
      avatar: "/ai-webare.png",
      rating: 4.9
    },
    {
      id: 7,
      name: "AI Analytik",
      description: "Analyzuje data z vašeho byznysu a poskytuje actionable insights pro lepší rozhodování a růst.",
      category: "Analytics & Data",
      slug: "ai-analytik",
      timeSavingsPerMonth: 45,
      moneySavingsPerMonth: 35,
      roi: 650,
      icon: BarChart3,
      avatar: "/ai-analytik.png",
      rating: 4.7
    },
    {
      id: 8,
      name: "AI Sales",
      description: "Automatizuje prodejní proces od prvního kontaktu po uzavření obchodu s personalizovanou komunikací.",
      category: "Sales & CRM",
      slug: "ai-sales",
      timeSavingsPerMonth: 55,
      moneySavingsPerMonth: 45,
      roi: 720,
      icon: TrendingUp,
      avatar: "/ai-sales.png",
      rating: 4.8
    },
    {
      id: 9,
      name: "AI Leads",
      description: "Vyhledává a kvalifikuje potenciální zákazníky s AI-powered lead generation a scoring systémem.",
      category: "Lead Generation",
      slug: "ai-leads",
      timeSavingsPerMonth: 40,
      moneySavingsPerMonth: 30,
      roi: 580,
      icon: Target,
      avatar: "/ai-leads.png",
      rating: 4.6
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

  const AgentCard = ({ agent, index }: { agent: any; index: number }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.4, 
          delay: index * 0.08, 
          ease: [0.21, 0.47, 0.32, 0.98]
        }}
        viewport={{ once: true, margin: "-50px" }}
        className="group"
      >
        <div className="relative overflow-hidden border border-gray-200 dark:border-gray-800 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-lg transition-all duration-300 rounded-xl">
          {/* Subtle decorative element */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-12 -mt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Video Preview - compact */}
          <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 overflow-hidden">
            {agent.name === "AI Grafik" ? (
              <div className="flex h-full gap-0.5">
                <div className="flex-1 bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/sByiQBl3Ty8?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                    title={`${agent.name} - Demo 1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="flex-1 bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/q8iy2YO6pnc?autoplay=0&rel=0&modestbranding=1&playsinline=1"
                    title={`${agent.name} - Demo 2`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : agent.videoUrl ? (
              <iframe
                src={agent.videoShort || agent.videoUrl}
                title={`${agent.name} - Demo`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="flex items-center justify-center p-10">
                <div className="w-32 h-32 text-gray-300 dark:text-gray-700">
                  {agent.category === 'Web Development' ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="40" y="50" width="120" height="90" rx="8" stroke="currentColor" strokeWidth="2.5" />
                      <line x1="40" y1="70" x2="160" y2="70" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="52" cy="60" r="3" fill="currentColor" />
                      <circle cx="62" cy="60" r="3" fill="currentColor" />
                      <circle cx="72" cy="60" r="3" fill="currentColor" />
                      <rect x="55" y="85" width="90" height="8" rx="4" fill="currentColor" opacity="0.3" />
                      <rect x="55" y="100" width="70" height="8" rx="4" fill="currentColor" opacity="0.3" />
                      <rect x="55" y="115" width="80" height="8" rx="4" fill="currentColor" opacity="0.3" />
                    </svg>
                  ) : agent.category === 'Analytics & Data' ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="50" y="120" width="22" height="45" rx="4" fill="currentColor" opacity="0.3" />
                      <rect x="80" y="90" width="22" height="75" rx="4" fill="currentColor" opacity="0.5" />
                      <rect x="110" y="70" width="22" height="95" rx="4" fill="currentColor" opacity="0.7" />
                      <rect x="140" y="50" width="22" height="115" rx="4" fill="currentColor" />
                      <path d="M 61 120 L 91 90 L 121 70 L 151 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="61" cy="120" r="5" fill="currentColor" />
                      <circle cx="91" cy="90" r="5" fill="currentColor" />
                      <circle cx="121" cy="70" r="5" fill="currentColor" />
                      <circle cx="151" cy="50" r="5" fill="currentColor" />
                    </svg>
                  ) : agent.category === 'Sales & CRM' ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="70" r="28" stroke="currentColor" strokeWidth="2.5" />
                      <path d="M 68 98 Q 68 115 85 115 L 115 115 Q 132 115 132 98" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="90" cy="65" r="4" fill="currentColor" />
                      <circle cx="110" cy="65" r="4" fill="currentColor" />
                      <path d="M 88 80 Q 100 85 112 80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <rect x="50" y="125" width="100" height="50" rx="8" stroke="currentColor" strokeWidth="2.5" />
                      <line x1="70" y1="142" x2="130" y2="142" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="70" y1="158" x2="110" y2="158" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  ) : agent.category === 'Lead Generation' ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="100" cy="100" r="10" fill="currentColor" />
                      <line x1="100" y1="40" x2="100" y2="25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="160" y1="100" x2="175" y2="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="100" y1="160" x2="100" y2="175" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="40" y1="100" x2="25" y2="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="80" r="35" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="88" cy="75" r="4" fill="currentColor" />
                      <circle cx="112" cy="75" r="4" fill="currentColor" />
                      <path d="M 85 90 Q 100 95 115 90" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <rect x="70" y="120" width="60" height="50" rx="8" stroke="currentColor" strokeWidth="2.5" />
                      <line x1="100" y1="115" x2="100" y2="120" stroke="currentColor" strokeWidth="2.5" />
                      <line x1="70" y1="135" x2="50" y2="145" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="130" y1="135" x2="150" y2="145" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Content - visual and clean */}
          <div className="p-5 relative z-10">
            {/* Header with badge */}
            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-3">
                <span className="text-sm">{getCategoryEmoji(agent.category)}</span>
                <span className="text-[11px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">{agent.category}</span>
              </div>
              
              <h3 className="text-base font-semibold text-gray-950 dark:text-white tracking-tight mb-2">
                {agent.name}
              </h3>
              
              <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                {agent.description}
              </p>
            </div>

            {/* Value metrics - subtle with accent elements */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-2 border border-gray-200 dark:border-gray-800">
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-full -mr-4 -mt-4"></div>
                <Clock className="h-3 w-3 text-emerald-600 dark:text-emerald-400 mb-1 relative z-10" />
                <div className="text-sm font-bold text-gray-950 dark:text-white tracking-tight relative z-10">
                  {agent.timeSavingsPerMonth}h
                </div>
              </div>
              <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-2 border border-gray-200 dark:border-gray-800">
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full -mr-4 -mt-4"></div>
                <div className="text-[10px] font-medium text-blue-600 dark:text-blue-400 mb-1 relative z-10">Kč</div>
                <div className="text-sm font-bold text-gray-950 dark:text-white tracking-tight relative z-10">
                  {(agent.moneySavingsPerMonth * 1000).toLocaleString('cs-CZ')},-
                </div>
              </div>
              <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-2 border border-gray-200 dark:border-gray-800">
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full -mr-4 -mt-4"></div>
                <TrendingUp className="h-3 w-3 text-purple-600 dark:text-purple-400 mb-1 relative z-10" />
                <div className="text-sm font-bold text-gray-950 dark:text-white tracking-tight relative z-10">
                  {agent.roi}%
                </div>
              </div>
            </div>

            {/* CTA - gradient buttons */}
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 rounded-lg h-9 px-3 font-semibold shadow-md hover:shadow-lg transition-all duration-200 text-[13px] flex-1"
                onClick={handleTryAgent}
              >
                <PlayCircle className="h-3.5 w-3.5 mr-1.5" />
                Vyzkoušet
              </Button>
              <Link to={`/agenti/${agent.slug}`}>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-9 px-3 rounded-lg text-[13px] font-medium border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-200"
                >
                  Detaily
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {/* Header section - premium */}
      <section className="container px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.25rem] font-semibold mb-2 leading-[1.2] tracking-[-0.03em] text-gray-950 dark:text-white">
            Práci za vás udělají AI zaměstnanci
          </h2>
          
          <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 leading-normal font-normal">
            Každý agent zvládne úkoly, na které byste jinak potřebovali celý tým
          </p>
        </motion.div>

        {/* Featured agents - Full Width Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {featuredAgents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>

      </section>

      {/* Premium CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent relative overflow-hidden">
        {/* Subtle gradient orbs for depth */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/4 dark:bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/4 dark:bg-indigo-500/8 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 mb-6 text-[12px] text-gray-700 dark:text-gray-300">
              <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
              <span className="font-medium">Začněte během 30 sekund</span>
            </div>
            
            <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.25rem] font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.03em] leading-[1.2]">
              Vyzkoušejte na vlastní kůži
            </h2>
            <p className="text-sm sm:text-[15px] text-gray-600 dark:text-gray-400 mb-8 leading-normal font-normal">
              Zdarma, bez závazků, bez kreditní karty
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center mb-8">
              <Button 
                size="lg"
                onClick={handleTryAgent}
                className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 px-5 text-sm font-medium rounded-md shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <span className="flex items-center justify-center">
                  Začít zdarma
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/agenti')}
                className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 h-10 px-5 text-sm font-normal rounded-md transition-all duration-200"
              >
                Prozkoumat agenty
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-5 text-[12px] text-gray-500 dark:text-gray-500">
              {[
                { text: "30 sekund na aktivaci" },
                { text: "Český support" },
                { text: "Bez skrytých poplatků" }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.1 }}
                  viewport={{ once: true }}
                  className="font-normal"
                >
                  {item.text}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Functions Section - dočasně skryto */}
      <section className="hidden py-16 sm:py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Section header - kompaktní */}
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 mb-5">
              <Zap className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-blue-900 dark:text-blue-100">Rychlé funkce pro praxi</span>
            </div>
            
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight tracking-tight">
              Funkce šité <span className="text-blue-600 dark:text-blue-400">přímo pro vás</span>
            </h2>
            
            <p className="text-[0.9375rem] sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Jednoduché AI nástroje z reálné praxe. Vstup a výstup do 30 sekund.
            </p>
          </div>

          {/* Quick Functions Grid - kompaktnější */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-6xl mx-auto mb-10">
            {quickFunctions.map((func, index) => (
              <motion.div
                key={func.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                className="group"
              >
                <Card 
                  className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 transition-all duration-300 h-full rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => handleTryQuickFunction(func.id)}
                >
                  <div className="relative h-28 overflow-hidden bg-gray-100 dark:bg-gray-900">
                    <img 
                      src={func.image} 
                      alt={func.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    <div className="absolute bottom-2 left-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
                        <div className="text-white text-xs">{func.icon}</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-900 dark:text-white rounded-full px-2 py-0.5">
                      <span className="text-[10px] font-medium">{func.badge}</span>
                    </div>
                  </div>
                  <CardContent className="p-3.5">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1.5 line-clamp-1">{func.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-2.5 line-clamp-2">
                      {func.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500 dark:text-gray-500 font-medium truncate mr-2">{func.category}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold whitespace-nowrap">⚡ {func.time}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA - kompaktní */}
          <div className="text-center">
            <Button 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-7 text-sm font-semibold rounded-full shadow-sm hover:shadow-md transition-all"
              onClick={() => handleTryQuickFunction('all')}
            >
              <Zap className="h-4 w-4 mr-2" />
              {user ? "Otevřít rychlé funkce" : "Vyzkoušet rychlé funkce"}
            </Button>
          </div>
        </div>
      </section>

      {/* Clean Auth Modal */}
      <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
        <DialogContent className="sm:max-w-md border border-gray-200/30 dark:border-gray-800/30 bg-white dark:bg-gray-950 rounded-2xl shadow-xl p-0">
          <div className="p-8">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-xl font-medium text-gray-900 dark:text-white">
                Začněte zdarma
              </DialogTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Vytvořte si účet a aktivujte svého prvního AI agenta
              </p>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-4">
                {/* Benefits */}
                <div className="space-y-2">
                  {[
                    "Vyzkoušet zdarma, bez závazků", 
                    "Aktivace za 30 sekund",
                    "Český zákaznický support"
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                      <span className="text-[13px] text-gray-600 dark:text-gray-400 font-normal">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium h-10 text-sm rounded-md shadow-sm hover:shadow-md transition-all duration-200"
                  onClick={() => setShowRegistrationForm(true)}
                >
                  Vytvořit účet zdarma
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Google Sign-up */}
                <Button 
                  type="button" 
                  variant="outline"
                  className="w-full h-10 text-sm border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 font-normal transition-all duration-300"
                  onClick={handleGoogleAuth}
                  disabled={isRegistering}
                >
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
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
                  <div className="relative flex justify-center text-[13px]">
                    <span className="bg-white dark:bg-gray-950 px-3 text-gray-500 dark:text-gray-500">nebo pomocí emailu</span>
                  </div>
                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleRegistration} className="space-y-3">
                  <div>
                    <Input 
                      type="email"
                      placeholder="Váš email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-10 text-sm rounded-lg border-gray-300 dark:border-gray-700"
                      required
                    />
                  </div>
                  
                  <div>
                    <Input 
                      type="password"
                      placeholder="Heslo (min. 8 znaků)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-10 text-sm rounded-lg border-gray-300 dark:border-gray-700"
                      required
                      minLength={8}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-10 text-sm bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-md font-medium shadow-sm hover:shadow-md transition-all duration-200"
                    disabled={isRegistering}
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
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
                    className="text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-normal text-sm"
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
