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
  Star,
  Camera,
  Video,
  Edit,
  Eye,
  Palette,
  Megaphone,
  BarChart3,
  Target,
  Sparkles,
  Play
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface AgentFeaturesProps {
  agent: Tables<"agents">;
}

const AgentFeatures = ({ agent }: AgentFeaturesProps) => {
  const navigate = useNavigate();

  // Specialized UI for AI Grafik
  if (agent.slug === 'ai-grafik') {
    const grafikFunctions = [
      {
        id: 'product-photos',
        title: 'Produktové fotky',
        description: 'Z jedné fotky vytvoří hyperrealistické produktové fotky v různých prostředích a scénách. Lifestyle fotky pro e-shopy.',
        icon: Camera,
        image: '/ai-chatbot.png',
        badge: 'AI Expert',
        tier: 'top',
        roiScore: 10,
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: 'social-ads',
        title: 'Sociální reklamy',
        description: 'Scroll-stopping reklamy pro Facebook, Instagram a LinkedIn s CTA elementy a profesionálním designem.',
        icon: Megaphone,
        image: '/ai-chatbot.png',
        badge: 'Marketing',
        tier: 'top',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: 'video-content',
        title: 'Produktová videa',
        description: 'Krátká produktová videa (5-10s) s hudbou a textem pro sociální sítě a prezentace.',
        icon: Video,
        image: '/ai-chatbot.png',
        badge: 'Video',
        tier: 'high',
        color: 'from-red-500 to-orange-500'
      },
      {
        id: 'photo-editing',
        title: 'Editace fotek',
        description: 'Odstranění pozadí, retuše, úpravy barev a přidání CTA prvků. Profesionální editace jedním kliknutím.',
        icon: Edit,
        image: '/ai-chatbot.png',
        badge: 'Editace',
        tier: 'high',
        color: 'from-green-500 to-emerald-500'
      },
      {
        id: 'infographics',
        title: 'Infografiky',
        description: 'Přehledné infografiky a bannery pro prezentace, web a tiskové materiály s vaším brandingem.',
        icon: BarChart3,
        image: '/ai-chatbot.png',
        badge: 'Design',
        tier: 'medium',
        color: 'from-indigo-500 to-purple-500'
      },
      {
        id: 'thumbnails',
        title: 'Clickbaitové thumbnaily',
        description: 'Poutavé náhledové obrázky pro YouTube, blogy a sociální sítě s vysokou click-through rate.',
        icon: Eye,
        image: '/ai-chatbot.png',
        badge: 'Thumbnail',
        tier: 'medium',
        color: 'from-orange-500 to-red-500'
      }
    ];

    const handleTryFunction = () => {
      navigate(`/dashboard/agent/ai-grafik`);
    };

    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-purple-950/30">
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
              <Badge variant="outline" className="mb-6 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800 px-4 py-2">
                <Palette className="h-4 w-4 mr-2" />
                Vizuální Design Specialista
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Od nápadu k{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  vizuálům
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                AI Grafik vytvoří profesionální vizuály z jedné fotky nebo popisu. 
                Produktové fotky, reklamy, videa i infografiky - vše v barvách vaší značky.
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
              <div className="text-center p-6 bg-white/50 dark:bg-white/5 rounded-2xl border border-purple-100 dark:border-purple-900/30">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Ultra rychlé</h3>
                <p className="text-gray-600 dark:text-gray-300">Vizuály připravené za minuty, ne hodiny</p>
              </div>
              
              <div className="text-center p-6 bg-white/50 dark:bg-white/5 rounded-2xl border border-purple-100 dark:border-purple-900/30">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">12 use-casů</h3>
                <p className="text-gray-600 dark:text-gray-300">Specializované nástroje pro každou potřebu</p>
              </div>
              
              <div className="text-center p-6 bg-white/50 dark:bg-white/5 rounded-2xl border border-purple-100 dark:border-purple-900/30">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Profesionální</h3>
                <p className="text-gray-600 dark:text-gray-300">Kvalita na úrovni designérských studií</p>
              </div>
            </motion.div>

            {/* Functions Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {grafikFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                  onClick={handleTryFunction}
                >
                  <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 border-0 bg-white/70 dark:bg-white/5 backdrop-blur-sm">
                    <CardContent className="p-8">
                      {/* Badge and Tier Indicator */}
                      <div className="flex items-center justify-between mb-6">
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "text-xs font-semibold px-3 py-1",
                            func.tier === 'top' && "border-green-200 text-green-700 dark:border-green-800 dark:text-green-400 bg-green-50 dark:bg-green-900/20",
                            func.tier === 'high' && "border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20",
                            func.tier === 'medium' && "border-orange-200 text-orange-700 dark:border-orange-800 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20"
                          )}
                        >
                          {func.badge}
                        </Badge>
                        {func.roiScore && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{func.roiScore}</span>
                          </div>
                        )}
                      </div>

                      {/* Icon */}
                      <div className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br",
                        func.color
                      )}>
                        <func.icon className="h-8 w-8 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {func.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                        {func.description}
                      </p>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold group-hover:gap-3 transition-all">
                        <span>Vyzkoušet</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Button 
                size="lg" 
                onClick={handleTryFunction}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
              >
                <Play className="h-5 w-5 mr-2" />
                Začít vytvářet vizuály
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                Zdarma • Bez registrace • Okamžité výsledky
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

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