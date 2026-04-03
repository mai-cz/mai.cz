import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, MessageCircle, Phone } from "lucide-react";
import { Tables } from "@/integrations/supabase/types";

interface AgentCTAProps {
  agent: Tables<"agents">;
  onTryAgent: () => void;
}

const AgentCTA = ({ agent, onTryAgent }: AgentCTAProps) => {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-50 dark:to-white rounded-2xl p-10 sm:p-12 text-center shadow-xl border border-gray-800 dark:border-gray-200"
          >
            {/* Decorative gradient circles */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full -ml-16 -mt-16"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full -mr-16 -mb-16"></div>
            
            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm mb-5 border border-white/20 dark:border-gray-900/20">
                <span className="text-sm">✨</span>
                <span className="text-[12px] font-medium text-white dark:text-gray-900 tracking-[-0.01em]">Začněte během 30 sekund</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-semibold text-white dark:text-gray-900 mb-4 leading-tight tracking-[-0.02em]">
                Připraveni začít s {agent.name}?
              </h2>
              <p className="text-[14px] sm:text-[15px] text-gray-300 dark:text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed font-normal">
                Zaregistrujte se zdarma a začněte využívat AI agenta pro automatizaci vašich úkolů
              </p>

              {/* Primary CTA - Stripe style */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                <Button 
                  onClick={onTryAgent}
                  size="lg"
                  className="bg-white hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-900 dark:text-white px-8 h-11 text-[14px] font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-200"
                >
                  <PlayCircle className="h-4 w-4 mr-2" />
                  Začít zdarma
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                
                <Button 
                  variant="outline"
                  size="lg"
                  className="bg-white/10 dark:bg-gray-900/10 hover:bg-white/20 dark:hover:bg-gray-900/20 backdrop-blur-sm border-2 border-white/30 dark:border-gray-900/30 hover:border-white/50 dark:hover:border-gray-900/50 text-white dark:text-gray-900 px-8 h-11 text-[14px] font-semibold rounded-xl transition-all duration-200"
                  onClick={() => window.location.href = '/kontakt'}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Konzultace
                </Button>
              </div>

              {/* Trust indicators - Stripe clean */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-[12px] text-gray-300 dark:text-gray-600">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
                  <span className="font-normal">Registrace zdarma</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
                  <span className="font-normal">Rychlá aktivace</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
                  <span className="font-normal">Český support</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentCTA; 