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
            className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Připraveni začít s {agent.name}?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Vyzkoušejte si našeho agenta zdarma a přesvědčte se o jeho schopnostech na vlastní kůži. 
              Žádné závazky, žádné skryté poplatky.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={onTryAgent}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <PlayCircle className="h-5 w-5 mr-2" />
                Vyzkoušet zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-blue-200 dark:border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
                onClick={() => window.location.href = '/kontakt'}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Konzultace zdarma
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
                <span>Bez závazků</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
                <span>Okamžité spuštění</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
                <span>Český support</span>
              </div>
            </div>

            {/* Contact info */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Máte otázky? Rádi vám pomůžeme!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
                <a 
                  href="mailto:agent@mai.cz" 
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  agent@mai.cz
                </a>
                <a 
                  href="tel:+420771110568" 
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
                >
                  <Phone className="h-4 w-4" />
                  +420 771 110 568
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