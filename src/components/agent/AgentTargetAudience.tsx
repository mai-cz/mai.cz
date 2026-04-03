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
        color: "bg-gradient-to-br from-blue-500 to-blue-600",
        bgColor: "bg-white/70 dark:bg-white/5",
        stats: "50+ hodin ušetřeno měsíčně"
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
        color: "bg-gradient-to-br from-blue-500 to-blue-600",
        bgColor: "bg-white/70 dark:bg-white/5",
        stats: "40 000 Kč úspora měsíčně"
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
        color: "bg-gradient-to-br from-blue-500 to-blue-600",
        bgColor: "bg-white/70 dark:bg-white/5",
        stats: "12+ hodin týdně"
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
        color: "bg-gradient-to-br from-blue-500 to-blue-600",
        bgColor: "bg-white/70 dark:bg-white/5",
        stats: "Designér za zlomek ceny"
      }
    ];

    return (
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Header - Stripe clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-14"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 sm:mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                <span className="text-sm">👥</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Pro koho je určen</span>
              </div>
              
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
                Kdo využije AI Grafik
              </h2>
              
              <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Od malých e-shopů po marketingové agentury - kdokoli, kdo potřebuje kvalitní vizuály
              </p>
            </motion.div>

            {/* Audiences Grid - Stripe style */}
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {grafikAudiences.map((audience, index) => (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden p-5 rounded-lg bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full -mr-10 -mt-10"></div>
                  
                  {/* Icon and Title */}
                  <div className="flex items-start gap-3 mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-sm">
                      <audience.icon className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-950 dark:text-white mb-1.5">
                        {audience.title}
                      </h3>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        {audience.description}
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2 mb-4 relative z-10">
                    {audience.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-gray-400 dark:bg-gray-600 flex-shrink-0"></div>
                        <span className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-800 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500 dark:text-gray-500 font-normal">Typická úspora:</span>
                      <span className="text-[12px] font-semibold text-gray-700 dark:text-gray-300">{audience.stats}</span>
                    </div>
                  </div>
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


    return (
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Header - Stripe clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-14"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 sm:mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                <span className="text-sm">👥</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Pro koho je určen</span>
              </div>
              
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
                Kdo s námi vytváří obsah
              </h2>
              
              <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Od jednotlivců po větší týmy - všichni ušetří čas a zvýší produktivitu
              </p>
            </motion.div>

            {/* Target Audiences Grid - Stripe style */}
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {monsteraAudiences.map((audience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden p-5 rounded-lg bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full -mr-10 -mt-10"></div>
                  
                  <div className="flex items-start gap-3 mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-sm">
                      <audience.icon className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-950 dark:text-white mb-1.5">
                        {audience.title}
                      </h3>
                      
                      <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        {audience.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 relative z-10">
                    {audience.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-gray-400 dark:bg-gray-600 flex-shrink-0"></div>
                        <span className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-gray-200 dark:border-gray-800 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500 dark:text-gray-500 font-normal">Typická úspora:</span>
                      <span className="text-[12px] font-semibold text-gray-700 dark:text-gray-300">{audience.stats}</span>
                    </div>
                  </div>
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
      <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-800 mb-6 sm:mb-8 shadow-sm">
                <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Pro koho je určen</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Kdo s námi{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  ušetří čas
                </span>
              </h2>
              
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Reality & Auto Asistent je navržen pro profesionály v automobilovém a realitním průmyslu, 
                kteří chtějí automatizovat rutinní úkoly a zlepšit kvalitu služeb.
              </p>
            </motion.div>

            {/* Target Audiences Grid - Spotify style */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {targetAudiences.map((audience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-white dark:bg-gray-950 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-blue-600">
                      <audience.icon className="h-7 w-7 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1.5">
                        {audience.title}
                      </h3>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {audience.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-5">
                    {audience.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-400">Typická úspora:</span>
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{audience.stats}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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
    <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 sm:mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
              <span className="text-sm">👥</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Pro koho je určen</span>
            </div>
            
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
              Pro koho je určen
            </h2>
            
            <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
              Tento agent je ideální pro následující skupiny uživatelů
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
            {targetAudience.map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <Users className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-white">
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
            <div className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-xl p-8 lg:p-10 border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Potřebujete poradit?
                </h3>
                <p className="text-[14px] text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto font-normal">
                  Nejste si jisti, zda je tento agent pro vás? Rádi vám pomůžeme najít to pravé řešení.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => navigate('/kontakt')}
                    className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 px-6 h-10 text-[14px] font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Konzultace zdarma
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/agenti')}
                    className="border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 px-6 h-10 text-[14px] font-medium rounded-lg transition-all duration-200"
                  >
                    Další agenty
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentTargetAudience; 