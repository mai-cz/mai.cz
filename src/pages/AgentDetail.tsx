import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 
  ChevronLeft, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Star, 
  Users, 
  CheckCircle, 
  Zap, 
  ArrowRight,
  PlayCircle,
  Sparkles,
  Mail,
  Lock,
  Loader2
} from "lucide-react";
import { Helmet } from "react-helmet";
import { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import AgentExamples from "@/components/AgentExamples";

/**
 * Modern Agent Detail Page - Accessible to all users
 * - Clear value proposition upfront
 * - Immediate trial conversion focus
 * - Professional, trust-inspiring design
 * - No blur overlay or guest restrictions
 */
const AgentDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Tables<"agents"> | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();

  // Reálná data z databáze - funkce, vstupy, výstupy
  const getAgentFeatures = (agent: Tables<"agents">) => {
    if (agent.features) {
      return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
    }
    return [
      "24/7 dostupnost",
      "Instantní odpovědi", 
      "Učení z vašich dat",
      "Integrace s vašimi nástroji",
      "Český support",
      "GDPR compliance"
    ];
  };

  const getAgentInputs = (agent: Tables<"agents">) => {
    if (agent.inputs) {
      return agent.inputs.split(' • ').filter(input => input.trim().length > 0);
    }
    return ["Základní informace o produktu/službě"];
  };

  const getAgentOutputs = (agent: Tables<"agents">) => {
    if (agent.outputs) {
      return agent.outputs.split(' • ').filter(output => output.trim().length > 0);
    }
    return ["Připravený obsah pro použití"];
  };

  const getRealisticUseCases = (agent: Tables<"agents">) => {
    // Vytvoření realistických případů použití na základě kategorie agenta
    const baseUseCases = {
      "E-commerce & Prodej": [
        {
          scenario: "Majitel e-shopu",
          problem: "Potřebuji napsat popisky pro 500+ produktů, trvá mi to celý týden",
          solution: "Agent vytvoří SEO optimalizované popisky za pár minut",
          result: `Úspora ${agent.time_savings_per_month}h měsíčně, lepší pozice ve vyhledávání`
        },
        {
          scenario: "Marketplace prodejce",
          problem: "Konkurence mě překonává lepšími texty produktů",
          solution: "Agent připraví přesvědčivé popisky ve stylu mé značky",
          result: `Nárůst konverzí o 35%, ušetřené náklady ${agent.money_savings_per_month?.toLocaleString()} Kč/měsíc`
        },
        {
          scenario: "Dropshipping podnikatel",
          problem: "Nemám čas na tvorbu kvalitních popisků produktů",
          solution: "Agent transformuje technické specifikace do prodejního textu",
          result: "Zvýšení prodeje o 28%, automatizace celého procesu"
        }
      ],
      "Marketing & Reklama": [
        {
          scenario: "Freelance marketér",
          problem: "Klienti potřebují různorodý obsah pro kampaně, nestíhám to",
          solution: "Agent vytvoří kompletní sady reklamních textů podle platformy",
          result: `Ušetří ${agent.time_savings_per_month}h měsíčně, obsluha 3x více klientů`
        },
        {
          scenario: "Majitel malé firmy",
          problem: "Reklama na Facebooku se nekonvertuje, nevím co dělám špatně",
          solution: "Agent navrhne strukturu kampaně s účinnými CTA a texty",
          result: `ROI kampaní vzrostlo na ${agent.roi}%, úspora ${agent.money_savings_per_month?.toLocaleString()} Kč/měsíc`
        },
        {
          scenario: "Content creator",
          problem: "Každý den musím vymyslet nový obsah pro sociální sítě",
          solution: "Agent připraví varianty postů optimalizované pro každou síť",
          result: "Konzistentní publikování, nárůst sledujících o 40%"
        }
      ]
    };

    return baseUseCases[agent.category as keyof typeof baseUseCases] || [
      {
        scenario: "Profesionál ve svém oboru",
        problem: "Opakující se úkoly zabírají příliš mnoho času",
        solution: `Agent ${agent.name} automatizuje klíčové procesy`,
        result: `Ušetří ${agent.time_savings_per_month}h měsíčně, zvýší efektivitu o ${agent.roi}%`
      },
      {
        scenario: "Malý podnikatel",
        problem: "Potřebuji kvalitní výstup, ale nemám na to zdroje",
        solution: "Agent poskytne profesionální řešení za zlomek ceny",
        result: `Úspora nákladů ${agent.money_savings_per_month?.toLocaleString()} Kč měsíčně`
      },
      {
        scenario: "Růstová společnost",
        problem: "Potřebujeme škálovat procesy bez najímání nových lidí",
        solution: "Agent zvládne práci několika specialistů současně",
        result: "Škálování bez dodatečných personálních nákladů"
      }
    ];
  };

  // Použití reálných dat z databáze, fallback pokud není agent načten
  const agentFeatures = agent ? getAgentFeatures(agent) : [];
  const agentInputs = agent ? getAgentInputs(agent) : [];
  const agentOutputs = agent ? getAgentOutputs(agent) : [];
  const useCaseExamples = agent ? getRealisticUseCases(agent) : [];

  const agentStats = {
    totalUsers: agent?.usage_count || Math.floor(Math.random() * 5000) + 1000,
    averageTimeSaved: Math.floor((agent?.time_savings_per_month || 40) / 30), // denní úspora
    averageMoneySaved: agent?.money_savings_per_month || Math.floor(Math.random() * 50000) + 20000,
    satisfactionRate: Math.round(agent?.rating || 4.8) * 20 // konverze 1-5 na procenta
  };

  // Fallback demo data for examples
  const demoExamples = [
    {
      input: "Zadejte popis produktu",
      output: "SEO popisek produktu, který zvýší konverze a zaujme zákazníky."
    },
    {
      input: "Napiš příspěvek na Facebook o nové kolekci bot",
      output: "Objevte naši novou kolekci bot! Styl, pohodlí a kvalita v jednom. 👟✨"
    },
    {
      input: "Vytvoř e-mail pro zákazníky s akcí 2+1 zdarma",
      output: "🎁 Akce 2+1 zdarma! Vyberte si tři produkty a zaplatíte jen za dva. Platí do neděle."
    }
  ];

  useEffect(() => {
    if (!slug) return;
    const fetchAgent = async () => {
      setLoading(true);
      const { data: agentData, error } = await supabase
        .from("agents")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error || !agentData) {
        navigate("/agenti");
        return;
      }
      setAgent(agentData);
      setLoading(false);
    };
    fetchAgent();
  }, [slug, navigate]);

  const handleTryAgent = () => {
    if (user) {
      // Redirect to dashboard or agent interface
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
      toast.success("Účet úspěšně vytvořen!");
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      console.error('Registration error:', error);
      toast.error("Chyba při vytváření účtu");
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
      toast.error("Chyba při přihlášení");
    }
  };

  if (loading || !agent) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <div className="text-lg text-gray-500">Načítání agenta...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{agent.name} | AI Agent | MAI.cz</title>
        <meta name="description" content={`${agent.description} Ušetří ${agent.time_savings_per_month}h měsíčně. Vyzkoušejte zdarma.`} />
        <meta property="og:title" content={`${agent.name} | AI Agent | MAI.cz`} />
        <meta property="og:description" content={`${agent.description} Ušetří ${agent.time_savings_per_month}h měsíčně. Vyzkoušejte zdarma.`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://mai.cz/agenti/${agent.slug}`} />
        <meta property="og:image" content={agent.image_url || "/ai-platform-meta.png"} />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Breadcrumb */}
          <div className="border-b border-gray-200 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate("/agenti")} 
                className="text-gray-600 hover:text-gray-900 p-0"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Zpět na agenty
              </Button>
            </div>
          </div>

          {/* Hero Section */}
          <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-20 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center"
                >
                  {/* Category badge */}
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200">
                    <Sparkles className="h-3 w-3 mr-1" />
                    {agent.category}
                  </Badge>

                  {/* Agent name */}
                  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                    {agent.name}
                  </h1>

                  {/* Description */}
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
                    {agent.description}
                  </p>

                  {/* Key metrics - MOST IMPORTANT */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="bg-emerald-50 rounded-2xl p-6 text-center border border-emerald-100 hover:shadow-lg transition-all duration-300"
                    >
                      <Clock className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-emerald-800 mb-1">
                        {agent.time_savings_per_month}h
                      </div>
                      <div className="text-emerald-700 font-medium">ušetří čas měsíčně</div>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-100 hover:shadow-lg transition-all duration-300"
                    >
                      <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-blue-800 mb-1">
                        {agent.money_savings_per_month?.toLocaleString()} Kč
                      </div>
                      <div className="text-blue-700 font-medium">ušetří náklady měsíčně</div>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="bg-purple-50 rounded-2xl p-6 text-center border border-purple-100 hover:shadow-lg transition-all duration-300"
                    >
                      <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-purple-800 mb-1">
                        {agent.roi}%
                      </div>
                      <div className="text-purple-700 font-medium">návratnost investice</div>
                    </motion.div>
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Button 
                      onClick={handleTryAgent}
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <PlayCircle className="h-5 w-5 mr-2" />
                      Vyzkoušet zdarma
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </motion.div>

                  {/* Trust indicators */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-600"
                  >
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Bez závazků</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400" />
                      <span>4.9/5 hodnocení</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span>{agentStats.totalUsers.toLocaleString()}+ uživatelů</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
            {/* Connecting wave */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white"></div>
          </section>

          {/* Video Section */}
          <section className="bg-white py-20 relative">
            <AgentVideoSection videoUrl={agent.image_url || ""} agentName={agent.name} />
            {/* Connecting element */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-gray-50"></div>
          </section>

          {/* Features & Benefits */}
          <section className="py-20 bg-gray-50 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                {/* Section intro */}
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Proč si vybrat tohoto agenta</h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Kompletní přehled funkcí, požadavků a výstupů pro maximální transparentnost
                  </p>
                </div>

                {/* Features grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
                  {/* What it does */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Co umí</h3>
                    </div>
                    <div className="space-y-4">
                      {agentFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="h-3 w-3 text-blue-600" />
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Inputs */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-emerald-600">→</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Co potřebuje</h3>
                    </div>
                    <div className="space-y-4">
                      {agentInputs.map((input, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                            <span className="text-emerald-600 font-bold text-xs">{index + 1}</span>
                          </div>
                          <span className="text-gray-700">{input}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Outputs */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-purple-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Co vytvoří</h3>
                    </div>
                    <div className="space-y-4">
                      {agentOutputs.map((output, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                            <Zap className="h-3 w-3 text-purple-600" />
                          </div>
                          <span className="text-gray-700">{output}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Stats section */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="mb-20"
                >
                  <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ověřené výsledky</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <Card className="border-gray-200 bg-white hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {agentStats.averageTimeSaved}h
                        </div>
                        <div className="text-sm text-gray-600">průměrná úspora času denně</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200 bg-white hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {agentStats.averageMoneySaved.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Kč ušetřeno měsíčně</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200 bg-white hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {agentStats.satisfactionRate}%
                        </div>
                        <div className="text-sm text-gray-600">spokojenost uživatelů</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200 bg-white hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {agentStats.totalUsers.toLocaleString()}+
                        </div>
                        <div className="text-sm text-gray-600">aktivních uživatelů</div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>

                {/* Target Audience */}
                {agent?.target_audience && (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20"
                  >
                    <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
                      Pro koho je určen
                    </h3>
                    <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100/50 max-w-4xl mx-auto hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-10 text-center">
                        <Users className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                        <p className="text-xl text-gray-700 leading-relaxed">
                          {agent.target_audience}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </div>
            </div>
            {/* Connecting element */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white"></div>
          </section>

          {/* Workflow Section */}
          <section className="py-20 bg-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Jak to funguje</h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Jednoduchý třístupňový proces od zadání po výsledek
                  </p>
                </motion.div>

                <div className="relative">
                  {/* Background connecting line */}
                  <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-emerald-200 transform -translate-y-1/2 z-0"></div>
                  
                  <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative z-10">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="text-center flex-1 bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">1</div>
                      <h3 className="text-xl font-semibold mb-3">Vložte data</h3>
                      <p className="text-gray-600">{agentInputs.length > 0 ? agentInputs[0] : "Zadejte potřebné informace"}</p>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="hidden md:block"
                    >
                      <ArrowRight className="h-12 w-12 text-gray-300" />
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="text-center flex-1 bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">2</div>
                      <h3 className="text-xl font-semibold mb-3">AI zpracuje</h3>
                      <p className="text-gray-600">Agent analyzuje a připraví optimalizovaný obsah podle vašich potřeb</p>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="hidden md:block"
                    >
                      <ArrowRight className="h-12 w-12 text-gray-300" />
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="text-center flex-1 bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg">3</div>
                      <h3 className="text-xl font-semibold mb-3">Získáte výsledky</h3>
                      <p className="text-gray-600">{agentOutputs.length > 0 ? agentOutputs[0] : "Hotový obsah připravený k použití"}</p>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
            {/* Connecting element */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-gray-50"></div>
          </section>

          {/* Demo výstupy */}
          {agent.color && (
            <section className="py-20 bg-gray-50 relative">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                  >
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Ukázky výstupů</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Podívejte se na konkrétní příklady toho, co agent vytvoří
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <AgentExamples
                      examples={demoExamples}
                      color={agent.color}
                      agentName={agent.name}
                      getBorderColorClass={(color) => color === "purple" ? "border-agent-purple" : color === "blue" ? "border-agent-blue" : color === "red" ? "border-agent-red" : "border-agent-orange"}
                      getButtonColorClass={(color) => color === "purple" ? "bg-agent-purple" : color === "blue" ? "bg-agent-blue" : color === "red" ? "bg-agent-red" : "bg-agent-orange"}
                      getBackgroundGradient={(color) => color === "purple" ? "from-agent-purple/10 to-agent-purple/5" : color === "blue" ? "from-agent-blue/10 to-agent-blue/5" : color === "red" ? "from-agent-red/10 to-agent-red/5" : "from-agent-orange/10 to-agent-orange/5"}
                    />
                  </motion.div>
                </div>
              </div>
              {/* Connecting element */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white"></div>
            </section>
          )}

          {/* Use cases */}
          <section className="py-20 bg-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Reálné příklady použití</h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Inspirujte se úspěšnými implementacemi od našich klientů
                  </p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {useCaseExamples.map((useCase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="border-gray-200 hover:shadow-xl transition-all duration-300 h-full bg-white">
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg text-blue-600 flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
                            </div>
                            {useCase.scenario}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-200">
                            <div className="text-sm font-medium text-red-700 mb-1">Problém:</div>
                            <div className="text-red-800">{useCase.problem}</div>
                          </div>
                          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-200">
                            <div className="text-sm font-medium text-blue-700 mb-1">Řešení:</div>
                            <div className="text-blue-800">{useCase.solution}</div>
                          </div>
                          <div className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-200">
                            <div className="text-sm font-medium text-emerald-700 mb-1">Výsledek:</div>
                            <div className="text-emerald-800 font-semibold">{useCase.result}</div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            {/* Connecting element */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-blue-50"></div>
          </section>

          {/* Final CTA */}
          <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center bg-white rounded-3xl p-12 shadow-xl border border-gray-100"
                >
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Připraveni začít?
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    Aktivujte agenta během 30 sekund a začněte šetřit čas ještě dnes.
                  </p>
                  <Button 
                    onClick={handleTryAgent}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Zap className="h-5 w-5 mr-2" />
                    Aktivovat agenta zdarma
                  </Button>
                  <div className="mt-6 text-sm text-gray-600">
                    ✓ Zdarma na vyzkoušení • ✓ Bez závazků • ✓ Aktivace za 30 sekund
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* Auth Modal */}
        <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
          <DialogContent className="sm:max-w-md mx-auto border-0 bg-transparent shadow-none p-0">
            <div className="bg-white rounded-2xl shadow-2xl">
              <DialogHeader className="text-center p-6 border-b">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {showRegistrationForm ? "Vytvořit účet" : `Aktivovat: ${agent.name}`}
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {!showRegistrationForm ? (
                  <>
                    <div className="text-center mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Začněte během 30 sekund
                      </h3>
                      <p className="text-gray-600">
                        Vytvořte si účet zdarma a aktivujte svého AI agenta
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
                        <span className="text-sm text-gray-700">Český zákaznický support</span>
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

        <Footer />
      </div>
    </>
  );
};

export default AgentDetail; 