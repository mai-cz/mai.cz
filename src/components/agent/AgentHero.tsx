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
import InteractiveGrid from "@/components/InteractiveGrid";

interface AgentHeroProps {
  agent: Tables<"agents">;
  onTryAgent: () => void;
  totalUsers?: number | null;
}

const AgentHero = ({ agent, onTryAgent, totalUsers }: AgentHeroProps) => {
  return (
    <section className="bg-transparent py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <InteractiveGrid />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Category badge - Stripe style */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-6 sm:mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
              <span className="text-sm">{agent.category === 'Marketing & E-commerce' ? '📈' : agent.category === 'AI nástroje' ? '🎨' : '🤖'}</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">{agent.category}</span>
            </div>

            {/* Agent avatar for specific agents - Stripe style */}
            {(agent.slug === 'monstera' || agent.slug === 'reality-auto-asistent' || agent.slug === 'socialni-showman' || agent.slug === 'eshop-copy-architect' || agent.slug === 'ai-grafik') && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-xl overflow-hidden shadow-lg border-2 border-white dark:border-gray-800">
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

            {/* Agent name - Stripe typography */}
            <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em] leading-[1.1]">
              {agent.name}
            </h1>

            {/* Description - Clean & readable */}
            <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 leading-relaxed max-w-2xl mx-auto font-normal">
              {agent.description}
            </p>

            {/* Key metrics - Stripe subtle cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-2xl mx-auto">
              {agent.time_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-4 text-center shadow-sm border border-gray-200 dark:border-gray-800"
                >
                  <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-emerald-500/15 to-green-500/15 rounded-full -mr-6 -mt-6"></div>
                  <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-2 relative z-10" />
                  <div className="text-2xl font-bold text-gray-950 dark:text-white mb-1 relative z-10">
                    {agent.time_savings_per_month}h
                  </div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-400 font-medium relative z-10">ušetří čas měsíčně</div>
                </motion.div>
              )}
              {agent.money_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-4 text-center shadow-sm border border-gray-200 dark:border-gray-800"
                >
                  <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-blue-500/15 to-cyan-500/15 rounded-full -mr-6 -mt-6"></div>
                  <div className="text-[10px] font-medium text-blue-600 dark:text-blue-400 mb-2 relative z-10">Kč</div>
                  <div className="text-2xl font-bold text-gray-950 dark:text-white mb-1 relative z-10">
                    {agent.money_savings_per_month.toLocaleString()},-
                  </div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-400 font-medium relative z-10">ušetří náklady měsíčně</div>
                </motion.div>
              )}
              {agent.roi && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30 rounded-lg p-4 text-center shadow-sm border border-gray-200 dark:border-gray-800"
                >
                  <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-purple-500/15 to-pink-500/15 rounded-full -mr-6 -mt-6"></div>
                  <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400 mx-auto mb-2 relative z-10" />
                  <div className="text-2xl font-bold text-gray-950 dark:text-white mb-1 relative z-10">
                    {agent.roi}%
                  </div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-400 font-medium relative z-10">návratnost investice</div>
                </motion.div>
              )}
            </div>

            {/* CTA Button - Stripe style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                onClick={onTryAgent}
                size="lg"
                className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 px-8 h-11 text-[14px] font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <PlayCircle className="h-4 w-4 mr-2" />
                Vyzkoušet zdarma
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>

            {/* Trust indicators - Stripe clean */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-[12px] text-gray-500 dark:text-gray-500"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                <span className="font-normal">Registrace zdarma</span>
              </div>
              {agent.rating && (
                <div className="flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600 fill-gray-400 dark:fill-gray-600" />
                  <span className="font-normal">{agent.rating}/5 hodnocení</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-gray-400 dark:text-gray-600" />
                <span className="font-normal">500+ uživatelů</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentHero; 