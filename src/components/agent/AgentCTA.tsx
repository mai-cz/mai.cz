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
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-gray-50/50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-3xl p-10 sm:p-12 md:p-16 text-center shadow-lg relative overflow-hidden"
          >
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 sm:mb-6 leading-tight tracking-tight">
                Připraveni začít vytvářet s {agent.name}?
              </h2>
              <p className="text-lg sm:text-xl text-blue-50 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
                Zaregistrujte se zdarma a začněte využívat AI agenta pro automatizaci vašich úkolů. 
                Stačí kliknout a začít.
              </p>

              {/* Primary CTA - Spotify style */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <Button 
                  onClick={onTryAgent}
                  size="lg"
                  className="bg-white hover:bg-gray-50 text-blue-600 px-10 h-14 text-base font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Začít vytvářet teď
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                
                <Button 
                  variant="outline"
                  size="lg"
                  className="bg-transparent hover:bg-white/10 border-2 border-white/30 hover:border-white/50 text-white px-10 h-14 text-base font-semibold rounded-full transition-all duration-200"
                  onClick={() => window.location.href = '/kontakt'}
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Konzultace zdarma
                </Button>
              </div>

              {/* Trust indicators - Clean white */}
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm sm:text-base text-blue-50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="font-medium">Registrace zdarma</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="font-medium">Rychlá aktivace</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="font-medium">Český support</span>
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