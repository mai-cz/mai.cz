import { motion } from "framer-motion";
import { Clock, Coins, Star, Users } from "lucide-react";

interface AgentStatsProps {
  agentStats?: {
    totalUsers?: number | null;
    averageMoneySaved?: number | null;
    averageTimeSaved?: number | null;
    averageRating?: number | null;
  } | null;
}

const AgentStats = ({ agentStats }: AgentStatsProps) => {
  const hasRealData = agentStats && (
    agentStats.totalUsers || 
    agentStats.averageMoneySaved || 
    agentStats.averageTimeSaved || 
    agentStats.averageRating
  );

  const sectionTitle = hasRealData ? "Ověřené výsledky" : "Očekávané benefity";

  const statsData = hasRealData ? [
    {
      icon: Clock,
      value: agentStats.averageTimeSaved ? `${agentStats.averageTimeSaved}h` : null,
      label: "průměrná úspora času",
      color: "emerald",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      textColor: "text-emerald-800 dark:text-emerald-300"
    },
    {
      icon: Coins,
      value: agentStats.averageMoneySaved ? `${agentStats.averageMoneySaved.toLocaleString()} Kč` : null,
      label: "průměrná úspora nákladů",
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
      textColor: "text-blue-800 dark:text-blue-300"
    },
    {
      icon: Star,
      value: agentStats.averageRating ? `${agentStats.averageRating}/5` : null,
      label: "průměrné hodnocení",
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
      textColor: "text-blue-800 dark:text-blue-300"
    },
    {
      icon: Users,
      value: agentStats.totalUsers ? `${agentStats.totalUsers.toLocaleString()}+` : null,
      label: "spokojených uživatelů",
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
      textColor: "text-blue-800 dark:text-blue-300"
    }
  ].filter(stat => stat.value) : [
    {
      icon: Clock,
      value: "Úspora času",
      label: "efektivnější workflow",
      color: "emerald",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      textColor: "text-emerald-800 dark:text-emerald-300"
    },
    {
      icon: Coins,
      value: "Snížení nákladů",
      label: "optimalizace procesů",
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
      textColor: "text-blue-800 dark:text-blue-300"
    },
    {
      icon: Star,
      value: "Vyšší kvalita",
      label: "konzistentní výsledky",
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-600 dark:text-blue-400",
      textColor: "text-blue-800 dark:text-blue-300"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{sectionTitle}</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {hasRealData 
                ? "Skutečné výsledky od našich uživatelů" 
                : "Benefity, které můžete očekávat od tohoto agenta"
              }
            </p>
          </div>

          {/* Stats grid */}
          <div className="flex flex-wrap justify-center gap-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${stat.bgColor} rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 min-w-[280px] flex-1 max-w-[320px]`}
              >
                <div className={`w-16 h-16 ${stat.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white dark:border-gray-800 shadow-sm`}>
                  <stat.icon className={`h-8 w-8 ${stat.iconColor}`} />
                </div>
                <div className={`text-3xl font-bold ${stat.textColor} mb-2`}>
                  {stat.value}
                </div>
                <div className={`${stat.iconColor} font-medium`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentStats; 