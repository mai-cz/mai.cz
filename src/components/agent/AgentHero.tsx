import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  Coins, 
  TrendingUp, 
  Star, 
  Users, 
  CheckCircle, 
  PlayCircle,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Tables } from "@/integrations/supabase/types";

interface AgentHeroProps {
  agent: Tables<"agents">;
  onTryAgent: () => void;
  totalUsers?: number | null;
}

const AgentHero = ({ agent, onTryAgent, totalUsers }: AgentHeroProps) => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900 py-16 sm:py-20 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Category badge - Spotify style */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">{agent.category}</span>
            </div>

            {/* Agent avatar for specific agents - Spotify style */}
            {(agent.slug === 'monstera' || agent.slug === 'reality-auto-asistent' || agent.slug === 'socialni-showman' || agent.slug === 'eshop-copy-architect' || agent.slug === 'ai-grafik') && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src={
                      agent.slug === 'monstera' ? "/monstera-agent.png" :
                      agent.slug === 'reality-auto-asistent' ? "/automoto-agent.png" :
                      agent.slug === 'socialni-showman' ? "/socialni-showman.png" :
                      agent.slug === 'eshop-copy-architect' ? "/eshop-mag.png" :
                      agent.slug === 'ai-grafik' ? "/ai-grafik.png" :
                      "/monstera-agent.png"
                    }
                    alt={agent.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            )}

            {/* Agent name - Spotify typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
              {agent.name}
            </h1>

            {/* Description - Clean & readable */}
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 leading-relaxed max-w-3xl mx-auto">
              {agent.description}
            </p>

            {/* Key metrics - Spotify clean cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
              {agent.time_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                    {agent.time_savings_per_month}h
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">ušetří čas měsíčně</div>
                </motion.div>
              )}
              {agent.money_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <Coins className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                    {agent.money_savings_per_month.toLocaleString()} Kč
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">ušetří náklady měsíčně</div>
                </motion.div>
              )}
              {agent.roi && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                    {agent.roi}%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">návratnost investice</div>
                </motion.div>
              )}
            </div>

            {/* CTA Button - Spotify style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                onClick={onTryAgent}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 h-14 text-base font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105"
              >
                <PlayCircle className="h-5 w-5 mr-2" />
                Vyzkoušet zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>

            {/* Trust indicators - Spotify clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-sm text-gray-600 dark:text-gray-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="font-medium">Registrace zdarma</span>
              </div>
              {agent.rating && (
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400" />
                  <span className="font-medium">{agent.rating}/5 hodnocení</span>
                </div>
              )}
              {totalUsers && (
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">{totalUsers.toLocaleString()}+ uživatelů</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentHero; 