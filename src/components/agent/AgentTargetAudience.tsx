import { Tables } from "@/integrations/supabase/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  ArrowRight, 
  Car,
  Wrench,
  Building2,
  Home,
  MessageCircle,
  TrendingUp,
  CheckCircle,
  Star,
  Clock,
  ShoppingCart,
  Megaphone,
  Video
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface AgentTargetAudienceProps {
  agent: Tables<"agents">;
}

const AgentTargetAudience = ({ agent }: AgentTargetAudienceProps) => {
  const navigate = useNavigate();

  // Specialized UI for AI Grafik
  if (agent.slug === 'ai-grafik') {
    const grafikAudiences = [
      {
        title: "E-shopy a e-commerce",
        description: "Majitelé online obchodů, kteří potřebují kvalitní produktové fotky a reklamní vizuály pro zvýšení konverzí.",
        icon: ShoppingCart,
        benefits: [
          "Hyperrealistické produktové fotky",
          "Lifestyle scény pro lepší prezentaci",
          "Reklamní bannery a infografiky",
          "Variace produktů v různých prostředích"
        ],
        color: "from-purple-500 to-pink-500",
        bgColor: "bg-purple-50 dark:bg-purple-900/20",
        stats: "25+ hodin ušetřeno měsíčně"
      },
      {
        title: "Marketéři a agentury",
        description: "Profesionálové v marketingu, kteří tvoří reklamní kampaně a potřebují rychle produkovat kvalitní vizuály.",
        icon: Megaphone,
        benefits: [
          "Scroll-stopping reklamy pro sociální sítě",
          "Konzistentní brand vizuály",
          "A/B testování variant designu",
          "Rychlé prototypování kampaní"
        ],
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        stats: "20 000 Kč úspora měsíčně"
      },
      {
        title: "Obsahoví tvůrci",
        description: "YouTubeři, blogeři a influenceři, kteří potřebují poutavé thumbnaily a vizuální obsah pro své kanály.",
        icon: Video,
        benefits: [
          "Clickbaitové thumbnaily pro YouTube",
          "Grafiky pro sociální sítě",
          "Branded vizuály pro osobní brand",
          "Krátká produktová videa"
        ],
        color: "from-red-500 to-orange-500",
        bgColor: "bg-red-50 dark:bg-red-900/20",
        stats: "15+ hodin týdně"
      },
      {
        title: "Malé a střední firmy",
        description: "Společnosti bez vlastního designérského týmu, které potřebují profesionální vizuály s omezeným rozpočtem.",
        icon: Building2,
        benefits: [
          "Profesionální prezentační materiály",
          "Reklamní letáky a bannery",
          "Úspora za externí designéry",
          "Rychlé vizuální komunikace"
        ],
        color: "from-green-500 to-emerald-500",
        bgColor: "bg-green-50 dark:bg-green-900/20",
        stats: "Designér za zlomek ceny"
      }
    ];

    return (
      <section className="py-20 bg-white dark:bg-gray-950">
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
                <Users className="h-4 w-4 mr-2" />
                Pro koho je určen
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Kdo využije{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  AI Grafik
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Od malých e-shopů po marketingové agentury - kdokoli, kdo potřebuje kvalitní vizuály rychle a efektivně.
              </p>
            </motion.div>

            {/* Audiences Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {grafikAudiences.map((audience, index) => (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={cn(
                    "p-8 rounded-3xl border border-gray-100 dark:border-gray-800",
                    audience.bgColor
                  )}
                >
                  {/* Icon and Title */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br flex-shrink-0",
                      audience.color
                    )}>
                      <audience.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {audience.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {audience.description}
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6">
                    {audience.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Typická úspora:</span>
                      <span className="font-bold text-purple-600 dark:text-purple-400">{audience.stats}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-3xl p-8 border border-purple-100 dark:border-purple-900/30">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Připraveni začít vytvářet?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                  Vyzkoušejte AI Grafik zdarma a přesvědčte se, jak rychle dokáže změnit vaši vizuální komunikaci.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => navigate('/dashboard/agent/ai-grafik')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
                  >
                    <Video className="h-5 w-5 mr-2" />
                    Začít vytvářet
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  
                  <Button 
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('/agenti')}
                    className="border-purple-200 text-purple-600 hover:bg-purple-50 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950/20 px-8 py-4 text-lg font-semibold transition-all duration-300"
                  >
                    Prohlédnout další agenty
                  </Button>
                </div>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
                  ✓ Zdarma vyzkoušení • ✓ Bez registrace • ✓ Okamžité výsledky
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Specialized UI for Monstera Agent
  if (agent.slug === 'monstera') {
    const monsteraAudiences = [
      {
        title: "E-commerce podnikatelé",
        description: "Majitelé e-shopů a online obchodů, kteří potřebují rychle vytvářet kvalitní obsah pro různé prodejní kanály.",
        icon: ShoppingCart,
        benefits: [
          "Automatické produktové popisy",
          "Inzeráty pro Bazoš a Sbazar",
          "Posty pro sociální sítě",
          "SEO optimalizované texty"
        ],
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        stats: "Ušetří 32+ hodin měsíčně"
      },
      {
        title: "Freelanceři a agentury",
        description: "Samostatní podnikatelé a marketingové agentury, kteří tvoří obsah pro klienty a potřebují rychlé řešení.",
        icon: Users,
        benefits: [
          "Obsah pro více klientů najednou",
          "Konzistentní kvalita výstupů",
          "Rychlé prototypy kampaní",
          "Úspora času na research"
        ],
        color: "from-purple-500 to-pink-500",
        bgColor: "bg-purple-50 dark:bg-purple-900/20",
        stats: "3x více projektů za měsíc"
      },
      {
        title: "Malé a střední firmy",
        description: "Společnosti, které nemají vlastní marketingové oddělení a potřebují kvalitní obsah s omezeným rozpočtem.",
        icon: Building2,
        benefits: [
          "Profesionální komunikace",
          "Úspora za externí dodavatele",
          "Rychlé reakce na trendy",
          "Konzistentní brand messaging"
        ],
        color: "from-green-500 to-emerald-500",
        bgColor: "bg-green-50 dark:bg-green-900/20",
        stats: "15 000 Kč úspora měsíčně"
      },
      {
        title: "Influenceři a tvůrci obsahu",
        description: "Lidé, kteří pravidelně vytváří obsah pro sociální sítě a potřebují inspiraci a konzistentní výstupy.",
        icon: Star,
        benefits: [
          "Denní nápady na obsah",
          "Optimalizace pro engagement",
          "Trendy hashtags a timing",
          "Cross-platform adaptace"
        ],
        color: "from-pink-500 to-red-500",
        bgColor: "bg-pink-50 dark:bg-pink-900/20",
        stats: "40% vyšší engagement"
      }
    ];

    const testimonials = [
      {
        name: "Jana Svobodová",
        role: "Freelance copywriterka",
        text: "Za měsíc používání jsem ušetřila 35 hodin na psaní textů pro klienty. Místo zírání na prázdnou stránku mám za 2 minuty draft.",
        rating: 5
      },
      {
        name: "Martin Novák",
        role: "Majitel e-shopu s obuví",
        text: "Monstera mi pomáhá vytvářet obsah pro Instagram i produktové stránky. Konverze se zvýšily o 25% během prvního měsíce.",
        rating: 5
      },
      {
        name: "Tereza Krásná",
        role: "Digitální agentura, Praha",
        text: "Náš tým teď zvládne 3x více projektů. Monstera je jako další copywriter, který nikdy neunává a má skvělé nápady.",
        rating: 5
      }
    ];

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
                <Users className="h-4 w-4 mr-2" />
                Pro koho je určen
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Kdo s námi{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  vytváří obsah
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Monstera Agent je navržen pro každého, kdo potřebuje rychle vytvářet kvalitní marketingový obsah. 
                Od jednotlivců po větší týmy - všichni ušetří čas a zvýší produktivitu.
              </p>
            </motion.div>

            {/* Target Audiences Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-20">
              {monsteraAudiences.map((audience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${audience.bgColor}`}>
                          <audience.icon className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                            {audience.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            {audience.description}
                          </p>

                          <div className="space-y-3 mb-6">
                            {audience.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 dark:text-green-400 flex-shrink-0" />
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700">
                              <TrendingUp className="h-4 w-4 mr-1" />
                              {audience.stats}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
                Zkušenosti našich uživatelů
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full bg-white dark:bg-gray-800 border-gray-200/50 dark:border-gray-700/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed">
                          "{testimonial.text}"
                        </p>
                        
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {testimonial.role}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 text-white">
                <CardContent className="p-8 lg:p-12">
                  <h3 className="text-3xl font-bold mb-4">Připraveni začít tvořit obsah chytřeji?</h3>
                  <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                    Připojte se k stovkám spokojených uživatelů, kteří už využívají sílu AI pro svůj marketing. 
                    Začněte ušetřit čas a vytvářet lepší obsah už dnes.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={() => navigate('/dashboard/monstera')}
                      className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-3"
                    >
                      Spustit Monstera Agent
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                    
                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={() => navigate('/kontakt')}
                      className="border-white text-white hover:bg-white/10 font-semibold px-8 py-3"
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Konzultace zdarma
                    </Button>
                  </div>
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
    const targetAudiences = [
      {
        title: "Autobazary a autoprodejny",
        description: "Majitelé a zaměstnanci autoprodejny, kteří potřebují rychle odpovídat na dotazy zákazníků a vytvářet profesionální inzeráty.",
        icon: Car,
        benefits: [
          "Rychlé odpovědi na dotazy o vozidlech",
          "Profesionální inzeráty za minuty",
          "AI cenové odhady pro nákup i prodej",
          "Automatické kupní smlouvy"
        ],
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        stats: "Ušetří 35+ hodin měsíčně"
      },
      {
        title: "Autoservisy a mechanici",
        description: "Autoservisy, které chtějí zlepšit komunikaci se zákazníky a zefektivnit administrativu.",
        icon: Wrench,
        benefits: [
          "Servisní zprávy a protokoly",
          "Komunikace s majiteli vozidel",
          "STK a emisní dokumentace",
          "Pojistná hlášení nehod"
        ],
        color: "from-orange-500 to-red-500",
        bgColor: "bg-orange-50 dark:bg-orange-900/20",
        stats: "95% spokojenost zákazníků"
      },
      {
        title: "Realitní makléři",
        description: "Realitní kanceláře a makléři, kteří chtějí automatizovat komunikaci a vytvářet kvalitní inzeráty nemovitostí.",
        icon: Home,
        benefits: [
          "Automatické odpovědi klientům",
          "Profesionální popisy nemovitostí",
          "Tržní analýzy a odhady cen",
          "Follow-up komunikace"
        ],
        color: "from-green-500 to-emerald-500",
        bgColor: "bg-green-50 dark:bg-green-900/20",
        stats: "25% nárůst konverzí"
      },
      {
        title: "Firemní flotily",
        description: "Firmy s vlastní flotilou vozidel, které potřebují spravovat dokumentaci a servisní záležitosti.",
        icon: Building2,
        benefits: [
          "Správa flotily vozidel",
          "Servisní plánování",
          "Pojistná administrativa",
          "Kontrola nákladů"
        ],
        color: "from-purple-500 to-pink-500",
        bgColor: "bg-purple-50 dark:bg-purple-900/20",
        stats: "40% úspora času"
      }
    ];

    const testimonials = [
      {
        name: "Pavel Novák",
        role: "Majitel autoprodejny, Praha",
        text: "Dříve jsem trávil hodiny odpovídáním na dotazy. Teď stačí zkopírovat dotaz a mám hotovou odpověď za 30 sekund.",
        rating: 5
      },
      {
        name: "Marie Svobodová",
        role: "Realitní makléřka, Brno",
        text: "AI mi pomáhá vytvářet tak kvalitní popisy nemovitostí, že se prodávají o 30% rychleji než dříve.",
        rating: 5
      },
      {
        name: "Tomáš Dvořák",
        role: "Autoservis TomCar, Ostrava",
        text: "Konečně mám čas na opravy místo psaní zpráv. Dokumentace se vytvoří sama a zákazníci jsou spokojení.",
        rating: 5
      }
    ];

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
                <Users className="h-4 w-4 mr-2" />
                Pro koho je určen
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Kdo s námi{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ušetří čas
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Reality & Auto Asistent je navržen pro profesionály v automobilovém a realitním průmyslu, 
                kteří chtějí automatizovat rutinní úkoly a zlepšit kvalitu služeb.
              </p>
            </motion.div>

            {/* Target Audiences Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-20">
              {targetAudiences.map((audience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${audience.bgColor}`}>
                          <audience.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                            {audience.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            {audience.description}
                          </p>

                          <div className="space-y-3 mb-6">
                            {audience.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 dark:text-green-400 flex-shrink-0" />
                                <span className="text-gray-600 dark:text-gray-300 text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700">
                              <TrendingUp className="h-4 w-4 mr-1" />
                              {audience.stats}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
                Zkušenosti našich uživatelů
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full bg-white dark:bg-gray-800 border-gray-200/50 dark:border-gray-700/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed">
                          "{testimonial.text}"
                        </p>
                        
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {testimonial.role}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
                <CardContent className="p-8 lg:p-12">
                  <h3 className="text-3xl font-bold mb-4">Jste připraveni začít ušetřit čas?</h3>
                  <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                    Připojte se k stovkám spokojených profesionálů z automobilového a realitního průmyslu. 
                    Začněte používat AI už dnes.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={() => navigate('/dashboard/rychle-funkce?kategorie=auto-moto')}
                      className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3"
                    >
                      Vyzkoušet zdarma
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                    
                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={() => navigate('/kontakt')}
                      className="border-white text-white hover:bg-white/10 font-semibold px-8 py-3"
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Konzultace zdarma
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Default implementation for other agents
  const getTargetAudience = (agent: Tables<"agents">) => {
    if (agent.target_audience) {
      return agent.target_audience.split(' • ').filter(audience => audience.trim().length > 0);
    }
    return [
      "Podnikatelé a freelanceři",
      "Marketingové týmy",
      "Obsahové tvůrce",
      "E-commerce správce"
    ];
  };

  const targetAudience = getTargetAudience(agent);

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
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
              Pro koho je určen
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Tento agent je ideální pro následující skupiny uživatelů
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {targetAudience.map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                      {audience}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Potřebujete poradit?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Nejste si jisti, zda je tento agent pro vás? Rádi vám pomůžeme najít to pravé řešení.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/kontakt')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Konzultace zdarma
                </Button>
                
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/agenti')}
                  className="border-blue-300 text-blue-600 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/20 px-8 py-3"
                >
                  Prohlédnout další agenty
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentTargetAudience; 