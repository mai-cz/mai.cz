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
  Mic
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
      avatar: "/monstera-agent-ilustrace.png",
      rating: 4.9
    },
    {
      id: 2,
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
      rating: 4.8
    },
    {
      id: 3,
      name: "E-shop Copy Architect",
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
      rating: 4.7
    },
    {
      id: 4,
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
      rating: 4.6
    }
  ];

  // Quick functions data
  const quickFunctions = [
    {
      id: 'email',
      title: 'Email odpověď',
      description: 'Nemáte čas odpovídat na emaily? Napíšeme za vás.',
      icon: <Mail className="h-4 w-4" />,
      badge: '⚡ Nejrychlejší'
    },
    {
      id: 'linkedin-post',
      title: 'LinkedIn příspěvek',
      description: 'Chcete vybudovat personal brand? Vytvoříme příspěvek.',
      icon: <Linkedin className="h-4 w-4" />,
      badge: '💼 Byznys'
    },
    {
      id: 'ad-image-generator',
      title: 'AI Reklamní obrázky',
      description: 'Potřebujete vizuály k reklamě? Vygenerujeme je.',
      icon: <Image className="h-4 w-4" />,
      badge: '🎨 AI Design'
    },
    {
      id: 'video-transcription',
      title: 'Video → Text',
      description: 'Máte hodiny videa k přepsání? Uděláme to za vás.',
      icon: <Video className="h-4 w-4" />,
      badge: '🎬 Transkripce'
    },
    {
      id: 'product',
      title: 'Popis produktu',
      description: 'Nevíte jak popsat produkt v e-shopu? My ano.',
      icon: <ShoppingCart className="h-4 w-4" />,
      badge: '💰 Prodej'
    },
    {
      id: 'instagram',
      title: 'Instagram obsah',
      description: 'Chcete růst na Instagramu? Vytvoříme post i stories.',
      icon: <Instagram className="h-4 w-4" />,
      badge: '📸 Social'
    },
    {
      id: 'facebook',
      title: 'Facebook post',
      description: 'Potřebujete poutavý Facebook post? Vytvoříme ho.',
      icon: <Facebook className="h-4 w-4" />,
      badge: '👥 Reach'
    },
    {
      id: 'ads',
      title: 'Reklamní kampaň',
      description: 'Sestavíme celou PPC kampaň včetně textů a cílení.',
      icon: <Megaphone className="h-4 w-4" />,
      badge: '📊 PPC'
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
        className={`py-16 ${isEven ? 'bg-white dark:bg-gray-950' : 'bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-blue-950/20 dark:via-gray-900 dark:to-blue-950/30'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Content */}
              <div className={!isEven ? 'lg:col-start-2' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-muted text-gray-700 dark:text-muted-foreground px-3 py-1">
                    {getCategoryEmoji(agent.category)} {agent.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-muted-foreground">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{agent.rating}</span>
                  </div>
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-foreground mb-4 leading-tight">
                  {agent.name}
                </h2>
                
                <p className="text-lg text-gray-600 dark:text-muted-foreground mb-6 leading-relaxed">
                  {agent.description}
                </p>

                {/* Features and outputs */}
                <div className="mb-8 space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-foreground mb-3">Klíčové funkce</h4>
                      <ul className="text-sm text-gray-600 dark:text-muted-foreground space-y-2">
                        {agent.features.map((feature: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-foreground mb-3">Co získáte</h4>
                      <ul className="text-sm text-gray-600 dark:text-muted-foreground space-y-2">
                        {agent.outputs.map((output: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="h-2 w-2 bg-blue-400 dark:bg-blue-400 rounded-full flex-shrink-0 mt-2"></div>
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Value metrics */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200/50 dark:border-emerald-700/50">
                    <Clock className="h-6 w-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                    <div className="text-xl font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                      {agent.timeSavingsPerMonth}h
                    </div>
                    <div className="text-xs text-emerald-600 dark:text-emerald-400">ušetří měsíčně</div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-200/50 dark:border-blue-700/50">
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400 mx-auto mb-2 block">Kč</span>
                    <div className="text-xl font-bold text-blue-800 dark:text-blue-300 mb-1">
                      {agent.moneySavingsPerMonth.toLocaleString()}
                    </div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">úspora měsíčně</div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-200/50 dark:border-blue-700/50">
                    <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                    <div className="text-xl font-bold text-blue-800 dark:text-blue-300 mb-1">
                      {agent.roi}%
                    </div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">ROI</div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white"
                    onClick={handleTryAgent}
                  >
                    <PlayCircle className="h-5 w-5 mr-2" />
                    Vyzkoušet zdarma
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Link to={`/agenti/${agent.slug}`} className="flex-1">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="w-full border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 dark:border-border dark:text-foreground dark:hover:bg-accent dark:hover:text-accent-foreground"
                    >
                      Detail agenta
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Visual placeholder */}
              <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-muted/30 dark:to-muted/50 rounded-3xl flex items-center justify-center shadow-lg border border-gray-200 dark:border-border/50 overflow-hidden">
                  {agent.avatar ? (
                    <div className="text-center p-4">
                      <img 
                        src={agent.avatar} 
                        alt={`${agent.name} avatar`} 
                        className="w-full h-full object-contain mx-auto scale-75"
                      />
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="text-6xl mb-4">🤖</div>
                      <div className="text-gray-500 dark:text-muted-foreground font-medium">Demo ukázka</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    );
  };

  return (
    <>
      {/* Header section */}
      <section className="container px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-950/30 dark:to-blue-950/30 border border-emerald-200/50 dark:border-emerald-700/50 mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Vaši noví digitální zaměstnanci</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-foreground dark:via-muted-foreground dark:to-foreground bg-clip-text text-transparent">
              Práci za vás udělají
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">
              AI agenti
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Každý agent zvládne úkoly, na které byste jinak potřebovali celý tým.<br/>
            <span className="font-medium">Vyzkoušejte zdarma, bez závazků.</span>
          </p>
          
          {/* Target audience section elegantly integrated */}
          <div className="mt-12">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Lightbulb className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-gray-500 dark:text-muted-foreground">
                Ideální pro
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              <Button 
                variant="outline" 
                className="rounded-full border border-emerald-200 dark:border-emerald-700/50 bg-white/80 dark:bg-background/80 backdrop-blur-sm hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-emerald-950/30 dark:hover:border-emerald-600 font-medium text-gray-700 dark:text-foreground transition-all duration-300 shadow-sm hover:shadow-md text-sm px-5 py-2"
              >
                E-shop majitele
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border border-blue-200 dark:border-blue-700/50 bg-white/80 dark:bg-background/80 backdrop-blur-sm hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-950/30 dark:hover:border-blue-600 font-medium text-gray-700 dark:text-foreground transition-all duration-300 shadow-sm hover:shadow-md text-sm px-5 py-2"
              >
                Bazaristy
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border border-purple-200 dark:border-purple-700/50 bg-white/80 dark:bg-background/80 backdrop-blur-sm hover:bg-purple-50 hover:border-purple-300 dark:hover:bg-purple-950/30 dark:hover:border-purple-600 font-medium text-gray-700 dark:text-foreground transition-all duration-300 shadow-sm hover:shadow-md text-sm px-5 py-2"
              >
                Marketéry
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border border-orange-200 dark:border-orange-700/50 bg-white/80 dark:bg-background/80 backdrop-blur-sm hover:bg-orange-50 hover:border-orange-300 dark:hover:bg-orange-950/30 dark:hover:border-orange-600 font-medium text-gray-700 dark:text-foreground transition-all duration-300 shadow-sm hover:shadow-md text-sm px-5 py-2"
              >
                Realitní makléře
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full border border-cyan-200 dark:border-cyan-700/50 bg-white/80 dark:bg-background/80 backdrop-blur-sm hover:bg-cyan-50 hover:border-cyan-300 dark:hover:bg-cyan-950/30 dark:hover:border-cyan-600 font-medium text-gray-700 dark:text-foreground transition-all duration-300 shadow-sm hover:shadow-md text-sm px-5 py-2"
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

      {/* Clean CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50/30 dark:from-blue-950/20 dark:to-blue-900/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-foreground mb-4">
              Zkuste na vlastní kůži
            </h2>
            <p className="text-lg text-gray-600 dark:text-muted-foreground mb-8 leading-relaxed">
              Nejlepší způsob, jak zjistit jestli vám AI pomůže, je vyzkoušet si to.<br/>
              <span className="font-semibold">Zdarma, bez závazků, bez kreditní karty.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                size="lg"
                onClick={handleTryAgent}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white px-8 py-4 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <PlayCircle className="h-5 w-5 mr-2" />
                Začít zdarma
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/agenti')}
                className="border-gray-300 text-gray-700 hover:bg-white dark:border-border dark:text-foreground dark:hover:bg-accent dark:hover:text-accent-foreground px-8 py-4 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                Prozkoumat všechny agenty
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 dark:text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                <span>30 sekund na aktivaci</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                <span>Český zákaznický support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                <span>Bez skrytých poplatků</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Functions Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:from-slate-950/30 dark:via-background dark:to-blue-950/20 relative overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-100/60 to-emerald-100/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-emerald-100/40 to-cyan-100/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/80 dark:bg-muted/90 backdrop-blur-sm shadow-lg mb-8 border border-slate-200 dark:border-border">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 flex items-center justify-center">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-muted-foreground">Rychlé AI funkce v platformě</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-foreground dark:to-muted-foreground bg-clip-text text-transparent">
                Okamžitě dostupné
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-transparent">
                AI nástroje
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
              Kromě komplexních agentů nabízíme také rychlé AI funkce pro okamžité použití.<br/>
              <span className="font-medium">Jednoduchý vstup, okamžitý výstup.</span>
            </p>

            {/* Process steps */}
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-muted-foreground mb-12">
              <span className="flex items-center gap-2">
                                  <span className="w-6 h-6 bg-cyan-100 dark:bg-cyan-900/50 rounded-full flex items-center justify-center text-xs font-bold text-cyan-700 dark:text-cyan-300">1</span>
                <span className="font-medium">Klikni na nástroj</span>
              </span>
              <ArrowRight className="w-4 h-4 text-gray-300" />
                              <span className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-300">2</span>
                  <span className="font-medium">Vyplň formulář</span>
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300 dark:text-muted-foreground" />
              <span className="flex items-center gap-2">
                                  <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300">3</span>
                <span className="font-medium">Stáhni výsledek</span>
              </span>
            </div>
          </div>

          {/* Quick Functions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
            {quickFunctions.map((func) => (
              <Card 
                key={func.id} 
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-border hover:border-cyan-300 dark:hover:border-cyan-600 bg-white/80 dark:bg-card/80 backdrop-blur-sm"
                onClick={() => handleTryQuickFunction(func.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-md">
                      {func.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-foreground group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors duration-300">
                          {func.title}
                        </h3>
                        <Badge variant="secondary" className="text-xs bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-700">
                          {func.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-muted-foreground leading-relaxed">
                        {func.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-cyan-50 to-emerald-50 dark:from-cyan-950/30 dark:to-emerald-950/30 border-cyan-200 dark:border-cyan-700 shadow-lg">
              <CardContent className="p-8">
                                  <h3 className="text-2xl font-bold text-gray-900 dark:text-foreground mb-4">
                  Přístup ke všem nástrojům
                </h3>
                <p className="text-gray-600 dark:text-muted-foreground mb-6 leading-relaxed">
                  Zaregistrujte se a získejte okamžitý přístup ke všem rychlým funkcím včetně pokročilých možností a historie generování.
                </p>
                <Button 
                  className="bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white shadow-md"
                  onClick={() => handleTryQuickFunction('all')}
                >
                  {user ? "Otevřít rychlé funkce" : "Vyzkoušet zdarma"}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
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
