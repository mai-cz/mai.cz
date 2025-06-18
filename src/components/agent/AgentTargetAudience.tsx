import { motion } from "framer-motion";
import { Users, Building, Target } from "lucide-react";
import { Tables } from "@/integrations/supabase/types";

interface AgentTargetAudienceProps {
  agent: Tables<"agents">;
}

const AgentTargetAudience = ({ agent }: AgentTargetAudienceProps) => {
  const getTargetAudience = (agent: Tables<"agents">) => {
    if (agent.target_audience) {
      return agent.target_audience.split(' • ').filter(audience => audience.trim().length > 0);
    }
    return [
      "Malé a střední podniky",
      "Freelanceři a konzultanti",
      "Marketingové agentury",
      "E-commerce obchody"
    ];
  };

  const targetAudience = getTargetAudience(agent);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Pro koho je určen</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Tento agent je navržen speciálně pro následující skupiny uživatelů
            </p>
          </div>

          {/* Target audience grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudience.map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors duration-300">
                  {index % 3 === 0 && <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
                  {index % 3 === 1 && <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
                  {index % 3 === 2 && <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {audience}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-100 dark:border-blue-800">
              <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-4">
                Nevidíte zde svou skupinu?
              </h3>
              <p className="text-blue-700 dark:text-blue-400 mb-6 max-w-2xl mx-auto">
                Naši agenti jsou flexibilní a mohou být přizpůsobeni různým odvětvím a potřebám. 
                Kontaktujte nás pro konzultaci zdarma.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-300">
                  Konzultace zdarma
                </button>
                <button className="border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 px-6 py-3 rounded-xl font-semibold transition-colors duration-300">
                  Prohlédnout další agenty
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentTargetAudience; 