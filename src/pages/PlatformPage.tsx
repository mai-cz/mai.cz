import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  BarChart3,
  MessageSquare,
  Cog,
  Brain,
  Target,
  Rocket,
  TrendingUp,
  Heart,
  Settings
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

/**
 * Platform overview page with improved flow and coherence
 * - Single strong hero section
 * - Smooth transitions between sections
 * - Better visual hierarchy and consistency
 */
const PlatformPage = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const platformFeatures = [
    {
      icon: Bot,
      title: "AI Agenti",
      description: "Specializovaní asistenti pro různé úkoly",
      detail: "Předkonfigurovaní AI agenti pro marketing, e-commerce, podporu a další oblasti. Každý agent je optimalizován pro specifické úkoly a učí se z vašich preferencí.",
      color: "from-blue-500 to-purple-500",
      link: "/agenti"
    },
    {
      icon: Zap,
      title: "Rychlé funkce",
      description: "Okamžité AI nástroje pro každodenní práci",
      detail: "Jednoduchá řešení pro psaní textu, analýzu dat, generování obsahu a další úkoly. Funkce se přizpůsobují vašemu stylu práce.",
      color: "from-emerald-500 to-teal-500",
      link: "/obsah"
    },
    {
      icon: Database,
      title: "Vlastní data",
      description: "Nahrávejte a využívajte svá data",
      detail: "Možnost nahrát vlastní dokumenty, data a knowledge base pro personalizované AI odpovědi přesně podle vašich potřeb.",
      color: "from-orange-500 to-red-500",
      link: "/dashboard"
    },
    {
      icon: Users,
      title: "Komunita",
      description: "Sdílejte zkušenosti s ostatními",
      detail: "Aktivní komunita uživatelů, sdílení tipů, best practices a vzájemná pomoc. Učte se od nejlepších.",
      color: "from-purple-500 to-pink-500",
      link: "/komunita"
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Ušetříte čas",
      description: "Až 80% časových úspor na rutinních úkolech",
      metric: "80%"
    },
    {
      icon: DollarSign,
      title: "Snížíte náklady",
      description: "Průměrně 50 000 Kč měsíčních úspor",
      metric: "50k Kč"
    },
    {
      icon: BarChart3,
      title: "Zvýšíte produktivitu",
      description: "3x rychlejší plnění úkolů s AI asistencí",
      metric: "3x"
    },
    {
      icon: Shield,
      title: "Bezpečnost",
      description: "GDPR compliance a české servery",
      metric: "100%"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Vyberte agenta",
      description: "Najděte AI agenta pro váš specifický úkol nebo potřebu z naší rozsáhlé knihovny",
      icon: Target
    },
    {
      step: "2", 
      title: "Nastavte parametry",
      description: "Přizpůsobte agenta podle vašich požadavků, dat a preferencí pro optimální výsledky",
      icon: Cog
    },
    {
      step: "3",
      title: "Začněte pracovat",
      description: "Aktivujte agenta a nechte ho pracovat za vás 24/7 s kontinuálním učením",
      icon: Rocket
    }
  ];

  const personalizationFeatures = [
    {
      icon: Brain,
      title: "Učení z preferencí",
      description: "Platforma si pamatuje vaše oblíbené styly, formáty a způsoby práce"
    },
    {
      icon: TrendingUp,
      title: "Adaptivní výkon",
      description: "Agenti se postupně zlepšují a přizpůsobují vašim specifickým potřebám"
    },
    {
      icon: Heart,
      title: "Personalizované návrhy",
      description: "Systém navrhuje nové funkce a agenty na základě vašeho chování"
    },
    {
      icon: Settings,
      title: "Dynamické nastavení",
      description: "Automatické optimalizace parametrů pro maximální efektivitu"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Platforma MAI.cz - AI řešení pro váš byznys</title>
        <meta name="description" content="Objevte AI platformu MAI.cz. Agenti, rychlé funkce, vlastní data a komunita. Automatizujte své procesy a ušetřete čas i peníze." />
        <meta property="og:title" content="Platforma MAI.cz - AI řešení pro váš byznys" />
        <meta property="og:description" content="Objevte AI platformu MAI.cz. Agenti, rychlé funkce, vlastní data a komunita. Automatizujte své procesy a ušetřete čas i peníze." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/platforma" />
        <meta property="og:image" content="/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section - Single strong hero */}
          <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-20 lg:py-28 overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]"></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200 bg-blue-50/70 backdrop-blur-sm text-sm">
                    <Sparkles className="h-3 w-3 mr-1.5" />
                    Inteligentní pracovní prostředí
                  </Badge>
                  
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]">
                    Platforma <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800">MAI.cz</span>
                  </h1>
                  
                  <p className="text-xl lg:text-2xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
                    Revoluční AI ekosystém, který se přizpůsobuje vašemu způsobu práce. 
                    Agenti, kteří rozumí vašim potřebám, a nástroje, které rostou s vámi.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Link to="/agenti">
                      <Button 
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        <Bot className="h-5 w-5 mr-2.5" />
                        Prozkoumat agenty
                      </Button>
                    </Link>
                    <Link to="/obsah#demo">
                      <Button 
                        variant="outline"
                        size="lg"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50/80 px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        Rychlé funkce
                        <ArrowRight className="h-5 w-5 ml-2.5" />
                      </Button>
                    </Link>
                  </div>

                  {/* Trust indicators - more subtle */}
                  <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Zdarma na vyzkoušení</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>GDPR compliant</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>České servery</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Benefits Section - Integrated with subtle background */}
          <section className="py-16 bg-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Proč MAI.cz?
                  </h2>
                  <p className="text-lg text-gray-600">
                    Měřitelné výsledky pro váš byznys
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <Card className="text-center border-0 bg-gradient-to-br from-gray-50/50 to-white shadow-sm hover:shadow-md transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <benefit.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="text-2xl font-bold text-gray-900 mb-2">
                            {benefit.metric}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {benefit.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {benefit.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Platform Features Section - Clean background with subtle separation */}
          <section className="py-16 bg-gradient-to-b from-white to-gray-50/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Co platforma obsahuje
                  </h2>
                  <p className="text-lg text-gray-600">
                    Kompletní ekosystém AI nástrojů
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {platformFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                    >
                      <Card className="h-full border-0 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden bg-white">
                        <CardHeader className="pb-4">
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}>
                              <feature.icon className="h-7 w-7 text-white" />
                            </div>
                            <div>
                              <CardTitle className="text-xl text-gray-900 mb-1">
                                {feature.title}
                              </CardTitle>
                              <p className="text-gray-600">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-gray-700 leading-relaxed mb-6">
                            {feature.detail}
                          </p>
                          <Link to={feature.link}>
                            <Button 
                              variant="outline" 
                              className="w-full border-gray-200 hover:bg-gray-50 text-gray-700 font-medium rounded-lg"
                            >
                              Zjistit více
                              <ArrowRight className={`h-4 w-4 ml-2 transition-transform duration-300 ${hoveredFeature === index ? 'translate-x-1' : ''}`} />
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Personalization Section - Integrated flow */}
          <section className="py-16 bg-gray-50/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <Badge variant="outline" className="mb-4 text-purple-600 border-purple-200 bg-purple-50/70 text-sm">
                    <Brain className="h-3 w-3 mr-1.5" />
                    Živý organismus
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Platforma, která se <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">učí s vámi</span>
                  </h2>
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    MAI.cz není jen nástroj - je to inteligentní partner, který postupem času lépe rozumí vašim potřebám 
                    a přizpůsobuje se vašemu stylu práce pro maximální efektivitu.
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {personalizationFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <Card className="h-full border-0 shadow-sm bg-white hover:shadow-md transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                              <feature.icon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {feature.title}
                              </h3>
                              <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Highlight box - more subtle */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="bg-gradient-to-r from-blue-50/70 via-purple-50/70 to-blue-50/70 rounded-2xl p-8 border border-blue-100/50"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Čím více používáte, tím lépe funguje
                    </h3>
                    <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                      Naše AI neustále analyzuje vaše preference, učí se z vašich rozhodnutí 
                      a optimalizuje procesy pro dosažení přesně těch výsledků, které očekáváte.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* How it works - Clean integration */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Jak to funguje
                  </h2>
                  <p className="text-lg text-gray-600">
                    Tři jednoduché kroky k úspěchu
                  </p>
                </div>

                <div className="space-y-8">
                  {howItWorks.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2, duration: 0.5 }}
                      className="flex items-center gap-6 lg:gap-8"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-3">
                          <step.icon className="h-6 w-6 text-blue-600" />
                          <h3 className="text-xl lg:text-2xl font-semibold text-gray-900">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section - Final call to action */}
          <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Připraveni začít?
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Připojte se k tisícům spokojených uživatelů a transformujte svůj byznys 
                  s AI platformou, která roste s vámi
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Link to="/agenti">
                    <Button 
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <Zap className="h-5 w-5 mr-2.5" />
                      Začít zdarma
                    </Button>
                  </Link>
                  <Link to="/kontakt">
                    <Button 
                      variant="outline"
                      size="lg"
                      className="border-gray-300 text-gray-700 hover:bg-white px-8 py-3.5 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <MessageSquare className="h-5 w-5 mr-2.5" />
                      Kontaktovat tým
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span>Zdarma na vyzkoušení</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span>Bez závazků</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span>Český support</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PlatformPage; 