import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
  Loader2
} from "lucide-react";

const AgentGrid = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<string>("");
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();

  // Nové kategorie podle požadavků
  const categories = ["Vše", "📦 Pro e-shopy", "🛍️ Pro bazary a inzeráty", "📣 Pro marketing", "🏠 Pro reality"];
  const [activeCategory, setActiveCategory] = useState("Vše");

  // 10 specifických agentů s barevnými ikonami a rozšířenými benefity
  const agentTasks = [
    {
      id: 1,
      title: "Marketplace Prodejce",
      description: "Komplexní pomocník pro tvorbu a optimalizaci inzerátů pro Bazoš, Sbazar, Facebook Marketplace",
      icon: ShoppingCart,
      iconColor: "from-emerald-500 to-green-600",
      category: "🛍️ Pro bazary a inzeráty",
      target: "Bazaristé, hobby prodejci, výprodejci",
      benefits: [
        "Generátor inzerátu přizpůsobený platformě", 
        "Cenový odhad podle trhu", 
        "Export do připravené podoby",
        "Automatické SEO optimalizace titulků",
        "Návrhy fotografií a prezentace",
        "Analýza konkurenčních inzerátů"
      ],
      timesSaved: "8 hodin/týden",
      roi: "300%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 2,
      title: "E-shop Copy Architect",
      description: "Vygeneruje skvělé produktové popisky a varianty textů přizpůsobené e-shopu i marketplace",
      icon: FileText,
      iconColor: "from-blue-500 to-indigo-600",
      category: "📦 Pro e-shopy",
      target: "Majitelé e-shopů, správci katalogu",
      benefits: [
        "Popis produktu ve stylu značky", 
        "SEO optimalizace", 
        "Překlad do cizích jazyků",
        "A/B testování variant textů",
        "Generování meta popisků",
        "Adaptace pro různé platformy"
      ],
      timesSaved: "12 hodin/týden",
      roi: "450%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 3,
      title: "Reklamní Komando",
      description: "Automatizovaně připraví sadu reklamních textů a návrh struktury kampaní",
      icon: TrendingUp,
      iconColor: "from-orange-500 to-red-600",
      category: "📣 Pro marketing",
      target: "Marketéři, freelance specialisté",
      benefits: [
        "Reklamní texty podle pravidel platformy", 
        "Varianty nadpisů a CTA", 
        "Návrh struktury sestav",
        "Analýza konkurenčních kampaní",
        "Optimalizace pro různé demografie",
        "Tracking pixely a konverze"
      ],
      timesSaved: "15 hodin/týden",
      roi: "600%",
      gradient: "from-blue-600 to-blue-700"
    },
    {
      id: 4,
      title: "Sociální Showman",
      description: "Promění jakýkoli produkt, službu nebo nápad na poutavý obsah pro sociální sítě",
      icon: MessageSquare,
      iconColor: "from-pink-500 to-purple-600",
      category: "📣 Pro marketing",
      target: "Osobní značky, tvůrci, malé e-shopy",
      benefits: [
        "Text + CTA + hashtagy", 
        "Storytelling struktura", 
        "Přizpůsobení dle sítě",
        "Viral hooks a engagement",
        "Optimální časy pro publishing",
        "Návrhy visual contentů"
      ],
      timesSaved: "10 hodin/týden",
      roi: "400%",
      gradient: "from-blue-600 to-blue-700"
    },
    {
      id: 5,
      title: "Reality & Auto Asistent",
      description: "Rychle vytvoří profesionální popis pro inzerci bytu, domu nebo vozidla",
      icon: Home,
      iconColor: "from-amber-500 to-orange-600",
      category: "🏠 Pro reality",
      target: "Realitní makléři, auto prodejci",
      benefits: [
        "Kompletní popis nemovitosti/auta", 
        "Cenové rozpětí podle trhu", 
        "Doporučení vhodné platformy",
        "Vyhotovení 360° prezentace",
        "Právní kontrola inzerátu",
        "Automatické cross-posting"
      ],
      timesSaved: "6 hodin/týden",
      roi: "350%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 6,
      title: "Zákaznický AI Supporter",
      description: "Zvládne odpovědět na časté otázky zákazníků rychle a konzistentně",
      icon: Users,
      iconColor: "from-cyan-500 to-blue-600",
      category: "📦 Pro e-shopy",
      target: "E-shopy, bazarové účty, freelanceri",
      benefits: [
        "Odpovědi v reálném čase", 
        "Vícejazyčnost CZ/SK/EN", 
        "Logování konverzací",
        "Integrace s CRM systémy",
        "Eskalace složitých případů",
        "Analýza spokojenosti zákazníků"
      ],
      timesSaved: "20 hodin/týden",
      roi: "500%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 7,
      title: "Tržní Analytik & Konkurence Radar",
      description: "Skenuje konkurenci, hledá slabiny a navrhuje akční kroky",
      icon: BarChart3,
      iconColor: "from-violet-500 to-purple-600",
      category: "📣 Pro marketing",
      target: "E-shopy, podnikatelé, marketéři",
      benefits: [
        "SWOT analýza konkurenta", 
        "Analýza stylu komunikace", 
        "Návrh diferencující strategie",
        "Monitoring cenových změn",
        "Benchmark výkonnosti",
        "Predikce tržních trendů"
      ],
      timesSaved: "8 hodin/týden",
      roi: "380%",
      gradient: "from-blue-600 to-blue-700"
    },
    {
      id: 8,
      title: "AI Recenzní Architekt",
      description: "Pracuje s recenzemi – vytěží z nich důvěru a zpětnou vazbu",
      icon: Star,
      iconColor: "from-yellow-500 to-orange-600",
      category: "📦 Pro e-shopy",
      target: "E-shopy, freelanceri, support týmy",
      benefits: [
        "Shrnutí nejčastějších chyb/výhod", 
        "Odpovědi na recenze", 
        "Doporučení zlepšení",
        "Sentiment analýza",
        "Automatické kategorizace",
        "Report trendy spokojenosti"
      ],
      timesSaved: "5 hodin/týden",
      roi: "320%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 9,
      title: "Sezónní Plánovač",
      description: "Pomůže připravit plán akcí, slev a komunikace na celý rok",
      icon: Calendar,
      iconColor: "from-teal-500 to-cyan-600",
      category: "📦 Pro e-shopy",
      target: "E-shopy, malé značky, reselleři",
      benefits: [
        "Sezónní kalendář podle českého trhu", 
        "Návrh kampaní a zaměření", 
        "Export do kalendáře",
        "Automatické připomínky",
        "Analýza sezónních trendů",
        "Optimalizace rozpočtu kampaní"
      ],
      timesSaved: "25 hodin/měsíc",
      roi: "550%",
      gradient: "from-slate-600 to-slate-700"
    },
    {
      id: 10,
      title: "AI Výkupář",
      description: "Skenuje Bazoš, Sbazar, Aukro a FB skupiny a hlídá výhodné nabídky",
      icon: Search,
      iconColor: "from-indigo-500 to-blue-600",
      category: "🛍️ Pro bazary a inzeráty",
      target: "Výkupčí, flippery, obchodníci",
      benefits: [
        "Monitoring nových inzerátů", 
        "Predikce prodejní ceny", 
        "Upozornění e-mailem",
        "AI rozpoznávání výhodných nabídek",
        "Kalkulačka profitability",
        "Automatické kontaktování prodejců"
      ],
      timesSaved: "30 hodin/týden",
      roi: "800%",
      gradient: "from-slate-600 to-slate-700"
    }
  ];

  const filteredTasks = activeCategory === "Vše" 
    ? agentTasks 
    : agentTasks.filter(task => task.category === activeCategory);

  const handleActivateAgent = (agentTitle: string) => {
    if (user) {
      // Uživatel je přihlášen - nasměrovat do dashboardu
      navigate('/dashboard/vytvořit-agenta');
    } else {
      // Uživatel není přihlášen - zobrazit modal
      setSelectedAgent(agentTitle);
      setIsAuthModalOpen(true);
      setShowRegistrationForm(false);
      setEmail("");
      setPassword("");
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

  const TaskCard = ({ task, index }: { task: any, index: number }) => (
    <div
      className="group relative bg-white rounded-3xl border border-gray-100 hover:border-gray-200 transition-all duration-700 cursor-pointer overflow-hidden shadow-lg hover:shadow-2xl"
      onMouseEnter={() => setHoveredCard(task.id)}
      onMouseLeave={() => setHoveredCard(null)}
      style={{
        transform: hoveredCard === task.id ? 'translateY(-8px)' : 'translateY(0px)',
        boxShadow: hoveredCard === task.id 
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.05)' 
          : '0 10px 25px -8px rgba(0, 0, 0, 0.08), 0 4px 10px -4px rgba(0, 0, 0, 0.03)',
      }}
    >
      {/* Clean Apple-style header */}
      <div className="p-8 pb-6">
        {/* Simple icon with elegant background */}
        <div className="mb-6">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${task.iconColor} flex items-center justify-center mb-4 transition-all duration-300 shadow-sm group-hover:shadow-md`}>
            <task.icon className="h-7 w-7 text-white" />
          </div>
          
          {/* Title - clean typography */}
          <h3 className="font-semibold text-xl text-gray-900 mb-2 group-hover:text-gray-800 transition-colors leading-tight">
            {task.title}
          </h3>
          
          {/* Subtle category badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-full">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <span className="text-xs font-medium text-gray-600">{task.category.replace(/[📦🛍️📣🏠]/g, '').trim()}</span>
          </div>
        </div>

        {/* User benefits - prominent and clear */}
        <div className="space-y-2 mb-6">
          <div className="text-sm font-medium text-gray-500 mb-3">Co získáte:</div>
          {task.benefits.slice(0, 4).map((benefit: string, idx: number) => (
            <div key={idx} className="flex items-start gap-2">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></div>
              <span className="text-xs text-gray-700 leading-relaxed">{benefit}</span>
            </div>
          ))}
          {task.benefits.length > 4 && (
            <div className="text-xs text-gray-500 font-medium mt-2">
              + {task.benefits.length - 4} dalších funkcí
            </div>
          )}
        </div>

        {/* Value metrics - Apple-style clean presentation */}
        <div className="flex items-center justify-between mb-8 p-4 bg-gray-50 rounded-2xl">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">{task.timesSaved.split('/')[0]}</div>
            <div className="text-xs text-gray-500">ušetří čas</div>
          </div>
          <div className="w-px h-8 bg-gray-200"></div>
          <div className="text-center">
            <div className="text-lg font-semibold text-emerald-600">{task.roi}</div>
            <div className="text-xs text-gray-500">návratnost</div>
          </div>
        </div>

        {/* Clean CTA button */}
        <Button 
          className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-2xl transition-all duration-300 border-0 shadow-md hover:shadow-lg"
          onClick={() => handleActivateAgent(task.title)}
        >
          <span>Aktivovat</span>
          <ArrowRight className={`h-4 w-4 ml-2 transition-transform duration-300 ${hoveredCard === task.id ? 'translate-x-1' : ''}`} />
        </Button>
      </div>

      {/* Subtle hover effect */}
      <div 
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none`}
        style={{
          transform: hoveredCard === task.id ? 'translateX(100%)' : 'translateX(-100%)',
          transition: 'transform 0.7s ease-in-out'
        }}
      ></div>
    </div>
  );

  return (
    <>
      <section className="container px-4 sm:px-6 py-12 sm:py-20">
        {/* Přesvědčivý nadpis sekce */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 mb-8">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-800">Vaši noví digitální zaměstnanci</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
              Práci za vás udělají
            </span>
            <br />
            <span className="bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              AI agenti
            </span>
          </h2>
          
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-medium">
            Každý agent zvládne úkoly, na které byste jinak potřebovali celý tým.<br/>
            <span className="text-emerald-600 font-semibold">Aktivujte je za 30 sekund.</span>
          </p>
        </div>

        {/* Kategorie filtry s premium stylem */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(category => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              className={`rounded-full px-8 py-3 text-sm font-semibold transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:from-gray-800 hover:to-gray-600 shadow-lg" 
                  : "hover:bg-gray-50 border-gray-300 hover:border-gray-400 shadow-sm"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Premium grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredTasks.map((task, index) => (
            <TaskCard key={task.id} task={task} index={index} />
          ))}
        </div>

        {/* Premium CTA sekce */}
        <div className="text-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-12 rounded-3xl border border-gray-700 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-blue-500/30"></div>
          </div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Začněte hned teď
            </h3>
            <p className="text-gray-300 mb-8 max-w-lg mx-auto text-lg">
              Tisíce hodin práce ročně si můžete ušetřit už dnes.<br/>
              <span className="text-blue-400 font-semibold">Zdarma na 14 dní.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-10 py-4 rounded-2xl shadow-2xl transition-all duration-300 text-lg"
                onClick={() => handleActivateAgent("Všechny agenty")}
              >
                Aktivovat agenty zdarma
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="px-10 py-4 rounded-2xl border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500 text-lg"
                onClick={() => navigate('/agenti')}
              >
                Prozkoumat všechny
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Modal s blur overlay */}
      <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden border-0 bg-white rounded-3xl shadow-2xl">
          <div className="relative">
            {/* Header s gradientem */}
            <div className="bg-gradient-to-r from-slate-600 to-slate-700 p-6 text-white">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-center">
                  {showRegistrationForm ? "Vytvořit účet" : `Aktivovat agenta: ${selectedAgent}`}
                </DialogTitle>
              </DialogHeader>
            </div>

            {/* Content - Conditional rendering */}
            <div className="p-8">
              {!showRegistrationForm ? (
                // Intro screen
                <>
                  <div className="text-center mb-8">
                    <Sparkles className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Začněte během 30 sekund
                    </h3>
                    <p className="text-gray-600">
                      Vytvořte si účet zdarma a aktivujte svého prvního AI agenta
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-emerald-500">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm text-gray-700">Vyzkoušet zdarma, bez závazků</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-emerald-500">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm text-gray-700">Aktivace za 30 sekund</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-emerald-500">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm text-gray-700">Český zákaznický support</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <Button 
                      className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold py-4 rounded-2xl text-lg"
                      onClick={() => setShowRegistrationForm(true)}
                    >
                      Vytvořit účet zdarma
                    </Button>
                  </div>
                </>
              ) : (
                // Registration form
                <>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Začněte zdarma
                    </h3>
                    <p className="text-gray-600">
                      Vytvořte si účet a objevte svět AI agentů
                    </p>
                  </div>

                  {/* Google Sign-up Button */}
                  <div className="mb-6">
                    <Button 
                      type="button" 
                      variant="outline"
                      size="lg"
                      className="w-full h-12 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium shadow-sm"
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

                  {/* Divider */}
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

                  {/* Email/Password Form */}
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
                          className="pl-10 h-11 border-gray-200 focus:border-purple-300 focus:ring-purple-200"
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
                          className="pl-10 h-11 border-gray-200 focus:border-purple-300 focus:ring-purple-200"
                          required
                          minLength={6}
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        Heslo musí mít alespoň 6 znaků
                      </p>
                    </div>
                    
                    <Button 
                      type="submit" 
                      size="lg"
                      className="w-full h-11 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white shadow-lg font-medium mt-6"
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

                  {/* Back button */}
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
    </>
  );
};

export default AgentGrid;
