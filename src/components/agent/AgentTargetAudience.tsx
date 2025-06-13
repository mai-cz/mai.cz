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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Users className="h-8 w-8 text-blue-600" />
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pro koho je určen</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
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
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                  {index % 3 === 0 && <Building className="h-8 w-8 text-blue-600" />}
                  {index % 3 === 1 && <Users className="h-8 w-8 text-blue-600" />}
                  {index % 3 === 2 && <Target className="h-8 w-8 text-blue-600" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {audience}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nevidíte se v seznamu?
              </h3>
              <p className="text-gray-600 mb-6">
                Náš agent je flexibilní a může být přizpůsoben různým odvětvím a potřebám. 
                Kontaktujte nás pro konzultaci zdarma.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/kontakt" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-300"
                >
                  Konzultace zdarma
                </a>
                <a 
                  href="/agenti" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl border border-blue-200 hover:bg-blue-50 transition-colors duration-300"
                >
                  Prohlédnout další agenty
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentTargetAudience; 