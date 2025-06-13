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
    <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Category badge */}
            <Badge variant="outline" className="mb-6 text-blue-600 border-blue-200">
              <Sparkles className="h-3 w-3 mr-1" />
              {agent.category}
            </Badge>

            {/* Agent name */}
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              {agent.name}
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              {agent.description}
            </p>

            {/* Key metrics - Only show if data exists */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {agent.time_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-emerald-50 rounded-2xl p-6 text-center border border-emerald-100 hover:shadow-lg transition-all duration-300"
                >
                  <Clock className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-emerald-800 mb-1">
                    {agent.time_savings_per_month}h
                  </div>
                  <div className="text-emerald-700 font-medium">ušetří čas měsíčně</div>
                </motion.div>
              )}
              {agent.money_savings_per_month && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-100 hover:shadow-lg transition-all duration-300"
                >
                  <Coins className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-blue-800 mb-1">
                    {agent.money_savings_per_month.toLocaleString()} Kč
                  </div>
                  <div className="text-blue-700 font-medium">ušetří náklady měsíčně</div>
                </motion.div>
              )}
              {agent.roi && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-purple-50 rounded-2xl p-6 text-center border border-purple-100 hover:shadow-lg transition-all duration-300"
                >
                  <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-purple-800 mb-1">
                    {agent.roi}%
                  </div>
                  <div className="text-purple-700 font-medium">návratnost investice</div>
                </motion.div>
              )}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                onClick={onTryAgent}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <PlayCircle className="h-5 w-5 mr-2" />
                Vyzkoušet zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-600"
            >
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Bez závazků</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400" />
                <span>4.9/5 hodnocení</span>
              </div>
              {totalUsers && (
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-blue-500" />
                  <span>{totalUsers.toLocaleString()}+ uživatelů</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* Connecting wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white"></div>
    </section>
  );
};

export default AgentHero; 