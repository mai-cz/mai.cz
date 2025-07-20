import { Tables } from "@/integrations/supabase/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  ArrowRight, 
  Brain,
  Car,
  Calculator,
  MessageCircle,
  FileText,
  Shield,
  Wrench,
  Calendar,
  Zap,
  Clock,
  DollarSign,
  Users,
  TrendingUp,
  ShoppingCart,
  Star
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface AgentFeaturesProps {
  agent: Tables<"agents">;
}

const AgentFeatures = ({ agent }: AgentFeaturesProps) => {
  const navigate = useNavigate();

  // Specialized UI for Monstera Agent
  if (agent.slug === 'monstera') {
    const monsteraFunctions = [
      {
        id: 'product-analysis',
        title: 'AI analýza produktů',
        description: 'Nahrajte fotku nebo URL produktu a AI vytvoří kompletní analýzu s doporučením platforem a cenovou strategií.',
        icon: Brain,
        image: '/analzya-produktu.png',
        badge: 'AI Expert',
        tier: 'top',
        roiScore: 10,
        color: 'from-green-500 to-emerald-500'
      },
      {
        id: 'content-generation',
        title: 'Generování obsahu',
        description: 'Z jedné fotky vytvoří posty pro Instagram, inzerát na Bazoš, Meta reklamu i blogový článek - vše ve vašem stylu.',
        icon: MessageCircle,
        image: '/facebook-instagram.png',
        badge: 'Kreativní',
        tier: 'top',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: 'marketplace-ads',
        title: 'Inzeráty pro tržiště',
        description: 'Automaticky vytvoří optimalizované inzeráty pro Bazoš, Sbazar, Facebook Marketplace a další platformy.',
        icon: ShoppingCart,
        image: '/bazar-bazos-sbazar.png',
        badge: 'Marketplace',
        tier: 'high',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: 'social-media',
        title: 'Sociální sítě',
        description: 'Připraví poutavé posty pro Instagram, Facebook, LinkedIn s hashtagy a optimálním časováním.',
        icon: Users,
        image: '/email-marketing-kampan.png',
        badge: 'Social',
        tier: 'high',
        color: 'from-pink-500 to-red-500'
      },
      {
        id: 'seo-optimization',
        title: 'SEO optimalizace',
        description: 'Všechen obsah je automaticky optimalizován pro vyhledávače s relevantními klíčovými slovy.',
        icon: TrendingUp,
        image: '/google-ads.png',
        badge: 'SEO',
        tier: 'medium',
        color: 'from-orange-500 to-yellow-500'
      },
      {
        id: 'brand-consistency',
        title: 'Konzistence značky',
        description: 'AI se naučí váš styl komunikace a zajistí konzistentní prezentaci napříč všemi platformami.',
        icon: Star,
        image: '/brand-messaging.png',
        badge: 'Branding',
        tier: 'high',
        color: 'from-indigo-500 to-purple-500'
      }
    ];

    const handleTryFunction = (functionId: string) => {
      navigate(`/dashboard/monstera`);
    };

    return (
      <section className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-6 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                Marketing & Content Specialista
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Od fotky k{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  marketingu
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Monstera Agent vezme fotografii nebo URL vašeho produktu a vytvoří kompletní marketingový balíček. 
                Posty pro sociální sítě, inzeráty pro tržiště i reklamní texty - vše přizpůsobené vaší značce.
              </p>
            </motion.div>

            {/* Key Benefits */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8 mb-20"
            >
              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-green-200/50 dark:border-green-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Ušetřete 32+ hodin měsíčně</h3>
                <p className="text-gray-600 dark:text-gray-300">Z jedné fotky dostanete obsah pro všechny platformy najednou.</p>
              </Card>

              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-emerald-200/50 dark:border-emerald-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Úspora 15 000 Kč měsíčně</h3>
                <p className="text-gray-600 dark:text-gray-300">Nemusíte platit copywritery a grafiky pro různé platformy.</p>
              </Card>

              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-purple-200/50 dark:border-purple-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Konzistentní značka</h3>
                <p className="text-gray-600 dark:text-gray-300">AI se naučí váš styl a bude ho dodržovat na všech platformách.</p>
              </Card>
            </motion.div>

            {/* Functions Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {monsteraFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={func.image} 
                          alt={func.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Tier badge */}
                        <div className="absolute top-4 left-4">
                          <Badge className={`${
                            func.tier === 'top' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                            func.tier === 'high' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            'bg-gradient-to-r from-gray-500 to-gray-600'
                          } text-white border-0 px-3 py-1`}>
                            {func.badge}
                          </Badge>
                        </div>

                        {/* ROI Score */}
                        {func.roiScore && (
                          <div className="absolute top-4 right-4">
                            <div className="bg-white/90 dark:bg-gray-800/90 rounded-full px-3 py-1 flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="text-sm font-bold text-gray-900 dark:text-white">ROI {func.roiScore}/10</span>
                            </div>
                          </div>
                        )}

                        {/* Icon */}
                        <div className="absolute bottom-4 left-4">
                          <div className={`w-12 h-12 bg-gradient-to-r ${func.color} rounded-xl flex items-center justify-center shadow-lg`}>
                            <func.icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                          {func.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {func.description}
                        </p>

                        <Button 
                          onClick={() => handleTryFunction(func.id)}
                          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          Vyzkoušet zdarma
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 text-white p-8">
                <CardContent className="space-y-6">
                  <Zap className="h-16 w-16 mx-auto text-yellow-300" />
                  <h3 className="text-2xl font-bold">Připraveni na marketing autopilot?</h3>
                  <p className="text-green-100 max-w-2xl mx-auto">
                    Nahrajte jednu fotku a získejte kompletní marketingový balíček za minuty. 
                    Žádné plánování, žádné psaní od nuly - prostě to funguje.
                  </p>
                  <Button 
                    size="lg"
                    onClick={() => navigate('/dashboard/monstera')}
                    className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-3"
                  >
                    Spustit Monstera Agent
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Specialized UI for Reality & Auto Asistent
  if (agent.slug === 'reality-auto-asistent') {
    const autoMotoFunctions = [
      {
        id: 'pricing-estimation',
        title: 'Cenové odhady',
        description: 'AI analýza ceny a stavu vozidla z fotografií, URL nebo popisu. Kompletní hloubková analýza trhu.',
        icon: Brain,
        image: '/cenove-odhady.png',
        badge: 'AI Expert',
        tier: 'top',
        roiScore: 10,
        color: 'from-purple-500 to-blue-500'
      },
      {
        id: 'vehicle-listing',
        title: 'Inzeráty vozidel',
        description: 'Profesionální inzeráty pro prodej aut, motorek a užitkových vozidel s AI analýzou fotek.',
        icon: Car,
        image: '/inzeraty-vozidel.png',
        badge: 'AI auto-expert',
        tier: 'high',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: 'buyer-inquiry-response',
        title: 'Automatické odpovědi zájemcům',
        description: 'Ultra-rychlé automatické odpovědi na jakékoli dotazy zájemců. Jen zkopírujte dotaz a máte hotovo.',
        icon: MessageCircle,
        image: '/odpovedi-zajemcum.png',
        badge: 'Automatické',
        tier: 'top',
        color: 'from-green-500 to-emerald-500'
      },
      {
        id: 'legal-contracts',
        title: 'Kupní smlouvy',
        description: 'Generuje kupní smlouvy, předávací protokoly a další právní dokumenty pro auto/moto obchod.',
        icon: FileText,
        image: '/kupni-smlouva.png',
        badge: 'Právní',
        tier: 'high',
        color: 'from-orange-500 to-red-500'
      },
      {
        id: 'insurance-claims',
        title: 'Pojistná hlášení',
        description: 'Kompletní pojistné hlášení, euroformulář a dokumentace k dopravní nehodě podle požadavků pojišťoven.',
        icon: Shield,
        image: '/pojistna-hlaseni.png',
        badge: 'Pojištění',
        tier: 'high',
        color: 'from-indigo-500 to-purple-500'
      },
      {
        id: 'finance-offers',
        title: 'Financování a leasing',
        description: 'Generuje nabídky financování, leasingové smlouvy a kalkulace splátek pro zákazníky.',
        icon: Calculator,
        image: '/financovani-leasingu.png',
        badge: 'Finance',
        tier: 'high',
        color: 'from-teal-500 to-blue-500'
      },
      {
        id: 'service-reports',
        title: 'Servisní zprávy',
        description: 'Kompletní servisní dokumentaci, protokoly a zárukové listy pro autoservisy a mechaniky.',
        icon: Wrench,
        image: '/servisni-zpravy.png',
        badge: 'Servis',
        tier: 'high',
        color: 'from-gray-500 to-slate-500'
      },
      {
        id: 'safety-inspections',
        title: 'STK a emise protokoly',
        description: 'Generuje protokoly pro technické kontroly, emisní kontroly a bezpečnostní prohlídky.',
        icon: CheckCircle,
        image: '/stk-emise.png',
        badge: 'Technické',
        tier: 'medium',
        color: 'from-lime-500 to-green-500'
      }
    ];

    const handleTryFunction = (functionId: string) => {
      navigate(`/dashboard/rychle-funkce?kategorie=auto-moto&funkce=${functionId}`);
    };

    return (
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-6 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800 px-4 py-2">
                <Car className="h-4 w-4 mr-2" />
                Auto & Moto Specialista
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Kompletní řešení pro{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  automotive
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Profesionální AI nástroje, které pokrývají celý životní cyklus vozidla - od prodeje přes servis až po administrativu. 
                Ušetřete hodiny práce denně a zvyšte kvalitu vašich služeb.
              </p>
            </motion.div>

            {/* Key Benefits */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8 mb-20"
            >
              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-blue-200/50 dark:border-blue-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Ušetříte 40+ hodin měsíčně</h3>
                <p className="text-gray-600 dark:text-gray-300">Automatizace rutinních úkolů vám vrátí čas na důležité obchodní aktivity.</p>
              </Card>

              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-green-200/50 dark:border-green-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Zvýšíte tržby o 25%</h3>
                <p className="text-gray-600 dark:text-gray-300">Profesionální komunikace a rychlé odpovědi zvyšují konverzi zákazníků.</p>
              </Card>

              <Card className="text-center p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-purple-200/50 dark:border-purple-800/50">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Spokojenější zákazníci</h3>
                <p className="text-gray-600 dark:text-gray-300">Rychlé a odborné odpovědi budují důvěru a zlepšují hodnocení.</p>
              </Card>
            </motion.div>

            {/* Functions Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {autoMotoFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={func.image} 
                          alt={func.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Tier badge */}
                        <div className="absolute top-4 left-4">
                          <Badge className={`${
                            func.tier === 'top' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                            func.tier === 'high' ? 'bg-gradient-to-r from-blue-500 to-purple-500' :
                            'bg-gradient-to-r from-gray-500 to-gray-600'
                          } text-white border-0 px-3 py-1`}>
                            {func.badge}
                          </Badge>
                        </div>

                        {/* ROI Score */}
                        {func.roiScore && (
                          <div className="absolute top-4 right-4">
                            <div className="bg-white/90 dark:bg-gray-800/90 rounded-full px-3 py-1 flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="text-sm font-bold text-gray-900 dark:text-white">ROI {func.roiScore}/10</span>
                            </div>
                          </div>
                        )}

                        {/* Icon */}
                        <div className="absolute bottom-4 left-4">
                          <div className={`w-12 h-12 bg-gradient-to-r ${func.color} rounded-xl flex items-center justify-center shadow-lg`}>
                            <func.icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {func.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {func.description}
                        </p>

                        <Button 
                          onClick={() => handleTryFunction(func.id)}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          Vyzkoušet zdarma
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white p-8">
                <CardContent className="space-y-6">
                  <Zap className="h-16 w-16 mx-auto text-yellow-300" />
                  <h3 className="text-2xl font-bold">Připraveni začít?</h3>
                  <p className="text-blue-100 max-w-2xl mx-auto">
                    Všechny funkce máte k dispozici okamžitě. Žádné nastavování, žádné komplikace. 
                    Prostě vyberte funkci a začněte ušetřit čas už dnes.
                  </p>
                  <Button 
                    size="lg"
                    onClick={() => navigate('/dashboard/rychle-funkce?kategorie=auto-moto')}
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3"
                  >
                    Prozkoumat všechny funkce
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Default implementation for other agents
  const getAgentFeatures = (agent: Tables<"agents">) => {
    if (agent.features) {
      return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
    }
    return [
      "24/7 dostupnost",
      "Instantní odpovědi", 
      "Učení z vašich dat"
    ];
  };

  const getAgentInputs = (agent: Tables<"agents">) => {
    if (agent.inputs) {
      return agent.inputs.split(' • ').filter(input => input.trim().length > 0);
    }
    return ["Text", "Soubory", "Odkazy"];
  };

  const getAgentOutputs = (agent: Tables<"agents">) => {
    if (agent.outputs) {
      return agent.outputs.split(' • ').filter(output => output.trim().length > 0);
    }
    return ["Připravený obsah pro použití"];
  };

  const features = getAgentFeatures(agent);
  const inputs = getAgentInputs(agent);
  const outputs = getAgentOutputs(agent);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Jak vám pomůže
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Kompletní přehled funkcí a možností vašeho AI asistenta
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Co umí */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-blue-200/50 dark:border-blue-800/50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Co umí</h3>
                  <ul className="space-y-4">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Co potřebuje */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-orange-200/50 dark:border-orange-800/50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6">
                    <ArrowRight className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Co potřebuje</h3>
                  <ul className="space-y-4">
                    {inputs.map((input, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-orange-400 dark:bg-orange-400 rounded-full flex-shrink-0 mt-2.5"></div>
                        <span className="text-gray-600 dark:text-gray-300">{input}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Co vytvoří */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200/50 dark:border-purple-800/50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Co vytvoří</h3>
                  <ul className="space-y-4">
                    {outputs.map((output, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-purple-400 dark:bg-purple-400 rounded-full flex-shrink-0 mt-2.5"></div>
                        <span className="text-gray-600 dark:text-gray-300">{output}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentFeatures; 