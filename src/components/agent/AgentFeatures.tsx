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
        image: '/ai-grafik.png',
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
        image: '/ai-grafik.png',
        badge: 'Marketing',
        tier: 'top',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: 'video-content',
        title: 'Produktová videa',
        description: 'Krátká produktová videa (5-10s) s hudbou a textem pro sociální sítě a prezentace.',
        icon: Video,
        image: '/ai-grafik.png',
        badge: 'Video',
        tier: 'high',
        color: 'from-red-500 to-orange-500'
      },
      {
        id: 'photo-editing',
        title: 'Editace fotek',
        description: 'Odstranění pozadí, retuše, úpravy barev a přidání CTA prvků. Profesionální editace jedním kliknutím.',
        icon: Edit,
        image: '/ai-grafik.png',
        badge: 'Editace',
        tier: 'high',
        color: 'from-green-500 to-emerald-500'
      },
      {
        id: 'infographics',
        title: 'Infografiky',
        description: 'Přehledné infografiky a bannery pro prezentace, web a tiskové materiály s vaším brandingem.',
        icon: BarChart3,
        image: '/ai-grafik.png',
        badge: 'Design',
        tier: 'medium',
        color: 'from-indigo-500 to-purple-500'
      },
      {
        id: 'thumbnails',
        title: 'Clickbaitové thumbnaily',
        description: 'Poutavé náhledové obrázky pro YouTube, blogy a sociální sítě s vysokou click-through rate.',
        icon: Eye,
        image: '/ai-grafik.png',
        badge: 'Thumbnail',
        tier: 'medium',
        color: 'from-orange-500 to-red-500'
      }
    ];

    const handleTryFunction = (functionId?: string) => {
      if (functionId === 'product-photos') {
        // Redirect to new product photo quick function
        navigate('/dashboard/rychle-funkce?kategorie=ai-tools&openFunction=product-photo');
      } else {
        // Default to AI Grafik agent for other functions
        navigate(`/dashboard/agent/ai-grafik`);
      }
    };

    return (
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header - Spotify clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                <Palette className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Vizuální Design Specialista</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Od nápadu k{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  vizuálům
                </span>
              </h2>
              
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                AI Grafik vytvoří profesionální vizuály z jedné fotky nebo popisu. 
                Produktové fotky, reklamy, videa i infografiky - vše v barvách vaší značky.
              </p>
            </motion.div>

            {/* Key Benefits - Spotify clean cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20"
            >
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ultra rychlé</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Vizuály připravené za minuty, ne hodiny</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">12 use-casů</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Specializované nástroje pro každou potřebu</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Profesionální</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Kvalita na úrovni designérských studií</p>
              </div>
            </motion.div>

            {/* Functions Grid - Spotify style */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {grafikFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                  onClick={() => handleTryFunction(func.id)}
                >
                  <Card className="h-full transition-all duration-200 hover:shadow-lg border-0 bg-white dark:bg-gray-900 rounded-2xl shadow-md">
                    <CardContent className="p-6">
                      {/* Badge and ROI - Spotify clean */}
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
                          {func.badge}
                        </span>
                        {func.roiScore && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{func.roiScore}</span>
                          </div>
                        )}
                      </div>

                      {/* Icon - Spotify blue */}
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-blue-600">
                        <func.icon className="h-7 w-7 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {func.title}
                      </h3>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                        {func.description}
                      </p>

                      {/* CTA - Spotify style */}
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Vyzkoušet</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>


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
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header - Spotify clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Marketing & Content Specialista</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Od fotky k{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  marketingu
                </span>
              </h2>
              
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Monstera Agent vezme fotografii nebo URL vašeho produktu a vytvoří kompletní marketingový balíček. 
                Posty pro sociální sítě, inzeráty pro tržiště i reklamní texty - vše přizpůsobené vaší značce.
              </p>
            </motion.div>

            {/* Key Benefits - Spotify clean cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20"
            >
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ušetřete 32+ hodin měsíčně</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Z jedné fotky dostanete obsah pro všechny platformy najednou.</p>
              </div>

              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Úspora 15 000 Kč měsíčně</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nemusíte platit copywritery a grafiky pro různé platformy.</p>
              </div>

              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Konzistentní značka</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI se naučí váš styl a bude ho dodržovat na všech platformách.</p>
              </div>
            </motion.div>

            {/* Functions Grid - Spotify style */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {monsteraFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="cursor-pointer"
                  onClick={handleTryFunction}
                >
                  <Card className="h-full overflow-hidden group hover:shadow-lg transition-all duration-200 border-0 bg-white dark:bg-gray-900 rounded-2xl shadow-md">
                    <CardContent className="p-0">
                      {/* Badge and ROI - Spotify clean */}
                      <div className="flex items-center justify-between p-4 pb-0">
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
                          {func.badge}
                        </span>
                        {func.roiScore && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{func.roiScore}</span>
                          </div>
                        )}
                      </div>

                      {/* Icon - Spotify blue */}
                      <div className="px-4 pt-3 pb-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-blue-600">
                          <func.icon className="h-7 w-7 text-white" />
                        </div>

                        {/* Content */}
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {func.title}
                        </h3>
                        
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                          {func.description}
                        </p>

                        {/* CTA - Spotify style */}
                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:gap-3 transition-all">
                          <span>Vyzkoušet</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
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
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header - Spotify clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                <Car className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Auto & Moto Specialista</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Kompletní řešení pro{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  automotive
                </span>
              </h2>
              
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Profesionální AI nástroje, které pokrývají celý životní cyklus vozidla - od prodeje přes servis až po administrativu. 
                Ušetřete hodiny práce denně a zvyšte kvalitu vašich služeb.
              </p>
            </motion.div>

            {/* Key Benefits - Spotify clean cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20"
            >
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ušetříte 40+ hodin měsíčně</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Automatizace rutinních úkolů vám vrátí čas na důležité obchodní aktivity.</p>
              </div>

              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Zvýšíte tržby o 25%</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Profesionální komunikace a rychlé odpovědi zvyšují konverzi zákazníků.</p>
              </div>

              <div className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Spokojenější zákazníci</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Rychlé a odborné odpovědi budují důvěru a zlepšují hodnocení.</p>
              </div>
            </motion.div>

            {/* Functions Grid - Spotify style */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {autoMotoFunctions.map((func, index) => (
                <motion.div
                  key={func.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="cursor-pointer"
                  onClick={() => handleTryFunction(func.id)}
                >
                  <Card className="h-full overflow-hidden group hover:shadow-lg transition-all duration-200 border-0 bg-white dark:bg-gray-900 rounded-2xl shadow-md">
                    <CardContent className="p-0">
                      {/* Badge and ROI - Spotify clean */}
                      <div className="flex items-center justify-between p-4 pb-0">
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
                          {func.badge}
                        </span>
                        {func.roiScore && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{func.roiScore}</span>
                          </div>
                        )}
                      </div>

                      {/* Icon - Spotify blue */}
                      <div className="px-4 pt-3 pb-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-blue-600">
                          <func.icon className="h-7 w-7 text-white" />
                        </div>

                        {/* Content */}
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {func.title}
                        </h3>
                        
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                          {func.description}
                        </p>

                        {/* CTA - Spotify style */}
                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:gap-3 transition-all">
                          <span>Vyzkoušet</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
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