import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Zap } from "lucide-react";
import { Tables } from "@/integrations/supabase/types";

interface AgentFeaturesProps {
  agent: Tables<"agents">;
}

const AgentFeatures = ({ agent }: AgentFeaturesProps) => {
  const getAgentFeatures = (agent: Tables<"agents">) => {
    if (agent.features) {
      return agent.features.split(' • ').filter(feature => feature.trim().length > 0);
    }
    return [
      "24/7 dostupnost",
      "Instantní odpovědi", 
      "Učení z vašich dat",
      "Integrace s vašími nástroji",
      "Český support",
      "GDPR compliance"
    ];
  };

  const getAgentInputs = (agent: Tables<"agents">) => {
    if (agent.inputs) {
      return agent.inputs.split(' • ').filter(input => input.trim().length > 0);
    }
    return ["Základní informace o produktu/službě"];
  };

  const getAgentOutputs = (agent: Tables<"agents">) => {
    if (agent.outputs) {
      return agent.outputs.split(' • ').filter(output => output.trim().length > 0);
    }
    return ["Připravený obsah pro použití"];
  };

  const agentFeatures = getAgentFeatures(agent);
  const agentInputs = getAgentInputs(agent);
  const agentOutputs = getAgentOutputs(agent);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section intro */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Proč si vybrat tohoto agenta</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Kompletní přehled funkcí, požadavků a výstupů pro maximální transparentnost
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
            {/* What it does */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Co umí</h3>
              </div>
              <div className="space-y-4">
                {agentFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Inputs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">→</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Co potřebuje</h3>
              </div>
              <div className="space-y-4">
                {agentInputs.map((input, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">{index + 1}</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{input}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Outputs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Co vytvoří</h3>
              </div>
              <div className="space-y-4">
                {agentOutputs.map((output, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <Zap className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{output}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Connecting element */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white dark:to-gray-950"></div>
    </section>
  );
};

export default AgentFeatures; 