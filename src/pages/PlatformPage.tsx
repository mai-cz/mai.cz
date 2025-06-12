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
  Globe,
  Cpu,
  BarChart3,
  MessageSquare,
  Cog,
  Brain,
  Target,
  Rocket
} from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

/**
 * Platform overview page - explains what MAI.cz is and how it works
 * - Clear explanation of platform features
 * - Focus on AI agents, quick functions, custom data, community
 * - Professional, trust-inspiring design
 */
const PlatformPage = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const platformFeatures = [
    {
      icon: Bot,
      title: "AI Agenti",
      description: "Specializovaní asistenti pro různé úkoly",
      detail: "Předkonfigurovaní AI agenti pro marketing, e-commerce, podporu a další oblasti. Každý agent je optimalizován pro specifické úkoly.",
      color: "from-blue-500 to-purple-500",
      link: "/agenti"
    },
    {
      icon: Zap,
      title: "Rychlé funkce",
      description: "Okamžité AI nástroje pro každodenní práci",
      detail: "Jednoduchá řešení pro psaní textu, analýzu dat, generování obsahu a další úkoly bez složitého nastavení.",
      color: "from-emerald-500 to-teal-500",
      link: "/obsah"
    },
    {
      icon: Database,
      title: "Vlastní data",
      description: "Nahrávejte a využívajte svá data",
      detail: "Možnost nahrát vlastní dokumenty, data a knowledge base pro personalizované AI odpovědi.",
      color: "from-orange-500 to-red-500",
      link: "/dashboard"
    },
    {
      icon: Users,
      title: "Komunita",
      description: "Sdílejte zkušenosti s ostatními",
      detail: "Aktivní komunita uživatelů, sdílení tipů, best practices a vzájemná pomoc.",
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
      description: "Najděte AI agenta pro váš specifický úkol nebo potřebu",
      icon: Target
    },
    {
      step: "2", 
      title: "Nastavte parametry",
      description: "Přizpůsobte agenta podle vašich požadavků a dat",
      icon: Cog
    },
    {
      step: "3",
      title: "Začněte pracovat",
      description: "Aktivujte agenta a nechte ho pracovat za vás 24/7",
      icon: Rocket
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
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Pracovní OS nové éry
                  </Badge>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                    Platforma <span className="text-blue-600">MAI.cz</span>
                  </h1>
                  
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    Komplexní AI řešení pro váš byznys. Agenti, kteří myslí a jednají jako vy, 
                    rychlé funkce pro každodenní práci a komunita profesionálů.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Link to="/agenti">
                      <Button 
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl"
                      >
                        <Bot className="h-5 w-5 mr-2" />
                        Prozkoumat agenty
                      </Button>
                    </Link>
                    <Link to="/obsah">
                      <Button 
                        variant="outline"
                        size="lg"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-2xl"
                      >
                        Rychlé funkce
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Key Benefits */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Proč MAI.cz?
                  </h2>
                  <p className="text-xl text-gray-600">
                    Měřitelné výsledky pro váš byznys
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <Card className="text-center border-gray-200 hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <benefit.icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="text-3xl font-bold text-gray-900 mb-2">
                            {benefit.metric}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {benefit.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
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

          {/* Platform Features */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Co platforma obsahuje
                  </h2>
                  <p className="text-xl text-gray-600">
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
                      <Card className="h-full border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden">
                        <CardHeader className="pb-4">
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}>
                              <feature.icon className="h-8 w-8 text-white" />
                            </div>
                            <div>
                              <CardTitle className="text-xl text-gray-900">
                                {feature.title}
                              </CardTitle>
                              <p className="text-gray-600">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-700 leading-relaxed mb-6">
                            {feature.detail}
                          </p>
                          <Link to={feature.link}>
                            <Button 
                              variant="outline" 
                              className="w-full border-gray-300 hover:bg-gray-50"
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

          {/* How it works */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Jak to funguje
                  </h2>
                  <p className="text-xl text-gray-600">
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
                      className="flex items-center gap-6"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-4 mb-2">
                          <step.icon className="h-6 w-6 text-blue-600" />
                          <h3 className="text-xl font-semibold text-gray-900">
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

          {/* CTA Section */}
          <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Připraveni začít?
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Připojte se k tisícům spokojených uživatelů a transformujte svůj byznys s AI
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/agenti">
                    <Button 
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl"
                    >
                      <Zap className="h-5 w-5 mr-2" />
                      Začít zdarma
                    </Button>
                  </Link>
                  <Link to="/kontakt">
                    <Button 
                      variant="outline"
                      size="lg"
                      className="border-gray-300 text-gray-700 hover:bg-white px-8 py-4 text-lg font-semibold rounded-2xl"
                    >
                      <MessageSquare className="h-5 w-5 mr-2" />
                      Kontaktovat tým
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Zdarma na vyzkoušení</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Bez závazků</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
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