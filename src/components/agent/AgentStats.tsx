import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Users, 
  Star,
  Car,
  Shield,
  Calculator,
  CheckCircle,
  Zap,
  Target,
  Award
} from "lucide-react";
import { motion } from "framer-motion";

interface AgentStatsProps {
  agentStats?: {
    totalUsers?: number | null;
    averageMoneySaved?: number | null;
    averageTimeSaved?: number | null;
    averageRating?: number | null;
  } | null;
  agent?: any;
}

const AgentStats = ({ agentStats, agent }: AgentStatsProps) => {
  // Specialized UI for Monstera Agent
  if (agent?.slug === 'monstera') {
    const monsteraStats = [
      {
        icon: Clock,
        title: '32+ hodin',
        subtitle: 'ušetříte měsíčně',
        description: 'Z jedné fotky vytvoříte obsah pro všechny platformy najednou',
        color: 'from-green-500 to-emerald-500',
        bgColor: 'bg-green-50 dark:bg-green-900/20',
        iconColor: 'text-green-600 dark:text-green-400'
      },
      {
        icon: DollarSign,
        title: '15 000 Kč',
        subtitle: 'měsíční úspora',
        description: 'Nemusíte platit copywritery a grafiky pro různé platformy',
        color: 'from-emerald-500 to-green-500',
        bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
        iconColor: 'text-emerald-600 dark:text-emerald-400'
      },
      {
        icon: TrendingUp,
        title: '300% ROI',
        subtitle: 'návratnost za rok',
        description: 'Investice se vrátí už po třech měsících používání',
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        iconColor: 'text-blue-600 dark:text-blue-400'
      },
      {
        icon: Zap,
        title: '< 2 minuty',
        subtitle: 'na kompletní obsah',
        description: 'Od nahrání fotky po hotový marketingový balíček',
        color: 'from-yellow-500 to-orange-500',
        bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
        iconColor: 'text-yellow-600 dark:text-yellow-400'
      },
    ];

    const achievements = [
      {
        icon: CheckCircle,
        title: 'Podporuje 15+ platforem',
        description: 'Instagram, Facebook, Bazoš, Sbazar, LinkedIn a další'
      },
      {
        icon: Shield,
        title: 'GDPR Compliant',
        description: 'Vaše data zůstávají v České republice'
      },
      {
        icon: Zap,
        title: 'AI automatizace',
        description: 'Šetří čas a zajišťuje konzistentní kvalitu'
      }
    ];

    return (
      <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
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
                <span className="text-sm">📊</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Ověřené výsledky</span>
              </div>
              
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
                Prokazatelné úspory
              </h2>
              
              <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Efektivní AI nástroj pro automatizaci marketingového obsahu
              </p>
            </motion.div>

            {/* Main Stats Grid - Stripe style */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
              {monsteraStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full group hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg shadow-sm">
                    <CardContent className="p-5">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-sm`}>
                        <stat.icon className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1">
                        {stat.title}
                      </h3>
                      
                      <p className="text-[12px] font-medium text-gray-600 dark:text-gray-400 mb-2">
                        {stat.subtitle}
                      </p>
                      
                      <p className="text-[12px] text-gray-500 dark:text-gray-500 leading-relaxed font-normal">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Achievements - Stripe style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-xl p-8 lg:p-10 border border-gray-200 dark:border-gray-800 shadow-sm"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full -mr-16 -mt-16"></div>
              <div className="text-center mb-10 relative z-10">
                <h3 className="text-2xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Proč si vybrat Monstera Agent
                </h3>
                <p className="text-[14px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-normal">
                  Nejen že ušetříte čas a peníze, ale získáte i kvalitní a konzistentní marketing
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 relative z-10">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3 shadow-sm">
                      <achievement.icon className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <h4 className="text-sm font-semibold text-gray-950 dark:text-white mb-1.5">
                      {achievement.title}
                    </h4>
                    <p className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                      {achievement.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    );
  }

  // Specialized UI for Reality & Auto Asistent
  if (agent?.slug === 'reality-auto-asistent') {
    const automotiveStats = [
      {
        icon: Clock,
        title: '40+ hodin',
        subtitle: 'ušetříte měsíčně',
        description: 'Automatizace rutinních úkolů ve vašem autoprodeji',
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        iconColor: 'text-blue-600 dark:text-blue-400'
      },
      {
        icon: DollarSign,
        title: '25% nárůst',
        subtitle: 'konverze zákazníků',
        description: 'Rychlé a profesionální odpovědi zvyšují prodeje',
        color: 'from-green-500 to-emerald-500',
        bgColor: 'bg-green-50 dark:bg-green-900/20',
        iconColor: 'text-green-600 dark:text-green-400'
      },
      {
        icon: Target,
        title: '95% přesnost',
        subtitle: 'cenových odhadů',
        description: 'AI analýza poskytuje přesné tržní odhady',
        color: 'from-purple-500 to-pink-500',
        bgColor: 'bg-purple-50 dark:bg-purple-900/20',
        iconColor: 'text-purple-600 dark:text-purple-400'
      },
      {
        icon: Shield,
        title: '100% právní',
        subtitle: 'dokumentace',
        description: 'Smlouvy a dokumenty podle platné legislativy',
        color: 'from-indigo-500 to-blue-500',
        bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
        iconColor: 'text-indigo-600 dark:text-indigo-400'
      },
      {
        icon: Zap,
        title: '< 30 sekund',
        subtitle: 'na odpověď',
        description: 'Okamžité odpovědi na dotazy zákazníků',
        color: 'from-yellow-500 to-orange-500',
        bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
        iconColor: 'text-yellow-600 dark:text-yellow-400'
      }
    ];

    const achievements = [
      {
        icon: CheckCircle,
        title: 'Komplexní řešení',
        description: 'Pro autobazary, autoservisy a realitní kanceláře'
      },
      {
        icon: Shield,
        title: 'GDPR Compliant',
        description: 'Plně v souladu s ochranou osobních údajů'
      },
      {
        icon: Zap,
        title: 'AI automatizace',
        description: 'Rychlé a přesné odpovědi pro vaše zákazníky'
      }
    ];

    return (
      <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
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
                <span className="text-sm">📊</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Ověřené výsledky</span>
              </div>
              
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
                Prokazatelné výsledky
              </h2>
              
              <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Efektivní AI asistent pro automobilový a realitní průmysl
              </p>
            </motion.div>

            {/* Main Stats Grid - Stripe style */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
              {automotiveStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full group hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg shadow-sm">
                    <CardContent className="p-5">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-sm">
                        <stat.icon className="h-5 w-5 text-white dark:text-gray-900" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-1">
                        {stat.title}
                      </h3>
                      
                      <p className="text-[12px] font-medium text-gray-600 dark:text-gray-400 mb-2">
                        {stat.subtitle}
                      </p>
                      
                      <p className="text-[12px] text-gray-500 dark:text-gray-500 leading-relaxed font-normal">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Achievements - Stripe style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-950 dark:to-gray-900/30 rounded-xl p-8 lg:p-10 border border-gray-200 dark:border-gray-800 shadow-sm"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16"></div>
              <div className="text-center mb-10 relative z-10">
                <h3 className="text-2xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Ocenění a certifikace
                </h3>
                <p className="text-[14px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-normal">
                  Uznání odborné veřejnosti a spokojenost uživatelů
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 relative z-10">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3 shadow-sm">
                      <achievement.icon className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <h4 className="text-sm font-semibold text-gray-950 dark:text-white mb-1.5">
                      {achievement.title}
                    </h4>
                    <p className="text-[12px] text-gray-600 dark:text-gray-400 font-normal">
                      {achievement.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Default implementation for other agents
  const hasRealData = agentStats && (
    agentStats.totalUsers || 
    agentStats.averageMoneySaved || 
    agentStats.averageTimeSaved || 
    agentStats.averageRating
  );

  const sectionTitle = hasRealData ? "Ověřené výsledky" : "Očekávané benefity";
  const sectionDescription = hasRealData 
    ? "Reálná data od našich uživatelů - žádné odhady, jen ověřené výsledky"
    : "Na základě analýzy podobných nástrojů a očekávaných úspor";

  // Default stats when no real data is available
  const defaultStats = [
    {
      icon: Clock,
      value: "32h",
      label: "ušetřeno měsíčně",
      description: "Automatizace rutinních úkolů"
    },
    {
      icon: DollarSign,
      value: "15 000 Kč",
      label: "měsíční úspora",
      description: "Zvýšená efektivita práce"
    },
    {
      icon: TrendingUp,
      value: "300%",
      label: "ROI za rok",
      description: "Návratnost investice"
    },
    {
      icon: CheckCircle,
      value: "Konzistentní",
      label: "kvalita",
      description: "Stejná úroveň výstupů pokaždé"
    }
  ];

  // Real stats when data is available
  const realStats = [
    ...(agentStats?.averageTimeSaved ? [{
      icon: Clock,
      value: `${agentStats.averageTimeSaved}h`,
      label: "ušetřeno denně",
      description: "Průměrná denní úspora času"
    }] : []),
    ...(agentStats?.averageMoneySaved ? [{
      icon: DollarSign,
      value: new Intl.NumberFormat('cs-CZ').format(agentStats.averageMoneySaved) + " Kč",
      label: "měsíční úspora",
      description: "Průměrná měsíční úspora"
    }] : []),
    ...(agentStats?.totalUsers ? [{
      icon: Users,
      value: agentStats.totalUsers >= 500 ? '500+' : agentStats.totalUsers.toString(),
      label: "aktivních uživatelů",
      description: "Lidé, kteří agent používají"
    }] : []),
    ...(agentStats?.averageRating ? [{
      icon: Star,
      value: `${agentStats.averageRating}/5`,
      label: "průměrné hodnocení",
      description: "Spokojenost uživatelů"
    }] : [])
  ];

  const statsToShow = hasRealData ? realStats : defaultStats;

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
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
              <span className="text-sm">📊</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">{sectionTitle}</span>
            </div>
            
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.2]">
              {sectionTitle}
            </h2>
            
            <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
              {sectionDescription}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {statsToShow.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full bg-white dark:bg-gray-950 hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <stat.icon className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    
                    <div className="text-xl font-bold text-gray-950 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    
                    <div className="text-[12px] font-medium text-gray-600 dark:text-gray-400 mb-2">
                      {stat.label}
                    </div>
                    
                    <p className="text-[12px] text-gray-500 dark:text-gray-500 font-normal">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentStats; 