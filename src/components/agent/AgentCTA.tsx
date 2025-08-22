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
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white via-purple-50/30 to-pink-100/40 dark:from-gray-900 dark:via-purple-950/20 dark:to-pink-900/30 rounded-3xl p-12 text-center backdrop-blur-xl border border-purple-200/30 dark:border-purple-800/30 shadow-2xl"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <PlayCircle className="h-10 w-10 text-white" />
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Připraveni začít vytvářet s {agent.name}?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Vyzkoušejte si našeho AI agenta zdarma a přesvědčte se o jeho schopnostech na vlastní kůži. 
              Bez závazků, bez skrytých poplatků. Stačí kliknout a začít.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button 
                onClick={onTryAgent}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-5 text-xl font-semibold rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                <PlayCircle className="h-6 w-6 mr-3" />
                Začít vytvářet teď
                <ArrowRight className="h-6 w-6 ml-3" />
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-blue-300/50 text-blue-700 hover:bg-blue-50 dark:border-blue-600/50 dark:text-blue-300 dark:hover:bg-blue-900/20 px-10 py-5 text-xl font-semibold rounded-2xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-1"
                onClick={() => window.location.href = '/kontakt'}
              >
                <MessageCircle className="h-6 w-6 mr-3" />
                Konzultace zdarma
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-base text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-sm"></div>
                <span className="font-medium">Bez závazků</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-sm"></div>
                <span className="font-medium">Okamžité spuštění</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-sm"></div>
                <span className="font-medium">Český support</span>
              </div>
            </div>

            {/* Contact info */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Máte otázky? Rádi vám pomůžeme!
              </p>
              <div className="flex items-center justify-center text-sm">
                <a 
                  href="mailto:agent@mai.cz" 
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  agent@mai.cz
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentCTA; 