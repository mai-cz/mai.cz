
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BriefcaseBusiness, Activity } from "lucide-react";
import { motion } from "framer-motion";

interface AgentInfoCardsProps {
  purpose: string;
  audience: string;
  workflow: string;
  colorClass: string;
  backgroundGradient: string;
  iconColorClass: string;
}

const AgentInfoCards = ({ 
  purpose, 
  audience, 
  workflow, 
  colorClass, 
  backgroundGradient, 
  iconColorClass 
}: AgentInfoCardsProps) => {
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.1,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      }
    })
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      <motion.div 
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={0}
      >
        <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300 group hover:-translate-y-1`}>
          <div className={`h-2 w-full ${backgroundGradient}`}></div>
          <CardContent className="p-6 pt-8 flex flex-col items-center text-center relative">
            <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md`}>
              <Activity className={`h-6 w-6 ${iconColorClass} transition-transform duration-300`} />
            </div>
            {/* Subtle gradient overlay */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-gray-100/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <h3 className="text-lg font-semibold mb-2 relative z-10">K čemu slouží</h3>
            <p className="text-gray-600 relative z-10 group-hover:text-gray-700 transition-colors duration-300">{purpose}</p>
          </CardContent>
        </Card>
      </motion.div>
      
      <motion.div 
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
      >
        <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300 group hover:-translate-y-1`}>
          <div className={`h-2 w-full ${backgroundGradient}`}></div>
          <CardContent className="p-6 pt-8 flex flex-col items-center text-center relative">
            <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md`}>
              <Users className={`h-6 w-6 ${iconColorClass} transition-transform duration-300`} />
            </div>
            {/* Subtle gradient overlay */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-gray-100/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <h3 className="text-lg font-semibold mb-2 relative z-10">Pro koho je určen</h3>
            <p className="text-gray-600 relative z-10 group-hover:text-gray-700 transition-colors duration-300">{audience}</p>
          </CardContent>
        </Card>
      </motion.div>
      
      <motion.div 
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={2}
      >
        <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300 group hover:-translate-y-1`}>
          <div className={`h-2 w-full ${backgroundGradient}`}></div>
          <CardContent className="p-6 pt-8 flex flex-col items-center text-center relative">
            <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md`}>
              <BriefcaseBusiness className={`h-6 w-6 ${iconColorClass} transition-transform duration-300`} />
            </div>
            {/* Subtle gradient overlay */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-gray-100/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <h3 className="text-lg font-semibold mb-2 relative z-10">Jak funguje</h3>
            <p className="text-gray-600 relative z-10 group-hover:text-gray-700 transition-colors duration-300">{workflow}</p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AgentInfoCards;
