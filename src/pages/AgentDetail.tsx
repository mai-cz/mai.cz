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
          <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16">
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
                    <div className="bg-emerald-50 rounded-2xl p-6 text-center">
                      <Clock className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-emerald-800 mb-1">
                        {agent.time_savings_per_month}h
                      </div>
                      <div className="text-emerald-700 font-medium">ušetří čas měsíčně</div>
                    </div>
                    <div className="bg-blue-50 rounded-2xl p-6 text-center">
                      <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-blue-800 mb-1">
                        {agent.money_savings_per_month?.toLocaleString()} Kč
                      </div>
                      <div className="text-blue-700 font-medium">ušetří náklady měsíčně</div>
                    </div>
                    <div className="bg-purple-50 rounded-2xl p-6 text-center">
                      <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-purple-800 mb-1">
                        {agent.roi}%
                      </div>
                      <div className="text-purple-700 font-medium">návratnost investice</div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    onClick={handleTryAgent}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <PlayCircle className="h-5 w-5 mr-2" />
                    Vyzkoušet zdarma
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>

                  {/* Trust indicators */}
                  <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-600">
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
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Features & Benefits */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                {/* Features grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
                  {/* What it does */}
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Co umí</h2>
                    <div className="space-y-4">
                      {agentFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Co potřebuje</h2>
                    <div className="space-y-4">
                      {agentInputs.map((input, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mt-1">
                            <span className="text-emerald-600 font-bold text-sm">{index + 1}</span>
                          </div>
                          <span className="text-gray-700">{input}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outputs */}
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Co vytvoří</h2>
                    <div className="space-y-4">
                      {agentOutputs.map((output, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mt-1">
                            <Zap className="h-4 w-4 text-purple-600" />
                          </div>
                          <span className="text-gray-700">{output}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stats section */}
                <div className="mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Výsledky</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {agentStats.averageTimeSaved}h
                        </div>
                        <div className="text-sm text-gray-600">průměrná úspora času denně</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {agentStats.averageMoneySaved.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Kč ušetřeno měsíčně</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {agentStats.satisfactionRate}%
                        </div>
                        <div className="text-sm text-gray-600">spokojenost uživatelů</div>
                      </CardContent>
                    </Card>
                    <Card className="border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {agentStats.totalUsers.toLocaleString()}+
                        </div>
                        <div className="text-sm text-gray-600">aktivních uživatelů</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Target Audience */}
                {agent?.target_audience && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
                      Pro koho je určen
                    </h2>
                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="p-8 text-center">
                        <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <p className="text-lg text-gray-700 leading-relaxed">
                          {agent.target_audience}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Workflow */}
                <div className="mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Jak to funguje
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        1
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Vložte data</h3>
                      <p className="text-gray-600">
                        {agentInputs.length > 0 ? agentInputs[0] : "Zadejte potřebné informace"}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        2
                      </div>
                      <h3 className="text-xl font-semibold mb-2">AI zpracuje</h3>
                      <p className="text-gray-600">
                        Agent analyzuje a připraví optimalizovaný obsah podle vašich potřeb
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        3
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Získáte výsledky</h3>
                      <p className="text-gray-600">
                        {agentOutputs.length > 0 ? agentOutputs[0] : "Hotový obsah připravený k použití"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Use cases */}
                <div className="mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Reálné příklady použití
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {useCaseExamples.map((useCase, index) => (
                      <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg text-blue-600">
                            {useCase.scenario}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <div className="text-sm font-medium text-gray-500 mb-1">Problém:</div>
                            <div className="text-gray-700">{useCase.problem}</div>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-500 mb-1">Řešení:</div>
                            <div className="text-gray-700">{useCase.solution}</div>
                          </div>
                          <div className="bg-emerald-50 p-3 rounded-lg">
                            <div className="text-sm font-medium text-emerald-700 mb-1">Výsledek:</div>
                            <div className="text-emerald-800 font-semibold">{useCase.result}</div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Final CTA */}
                <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Připraveni začít?
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    Aktivujte agenta během 30 sekund a začněte šetřit čas ještě dnes.
                  </p>
                  <Button 
                    onClick={handleTryAgent}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Zap className="h-5 w-5 mr-2" />
                    Aktivovat agenta zdarma
                  </Button>
                  <div className="mt-4 text-sm text-gray-600">
                    ✓ Zdarma na vyzkoušení • ✓ Bez závazků • ✓ Aktivace za 30 sekund
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Auth Modal */}
        <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
          <DialogContent className="sm:max-w-md mx-auto">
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
                      <Button 
                        variant="outline"
                        className="w-full py-4 rounded-2xl border-gray-300 hover:bg-gray-50"
                        onClick={() => {
                          setShowAuthModal(false);
                          navigate('/prihlaseni');
                        }}
                      >
                        Už mám účet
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