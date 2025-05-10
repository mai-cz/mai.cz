
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BriefcaseBusiness, Activity } from "lucide-react";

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
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300`}>
        <div className={`h-2 w-full ${backgroundGradient}`}></div>
        <CardContent className="p-6 pt-8 flex flex-col items-center text-center">
          <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4`}>
            <Activity className={`h-6 w-6 ${iconColorClass}`} />
          </div>
          <h3 className="text-lg font-semibold mb-2">K čemu slouží</h3>
          <p className="text-gray-600">{purpose}</p>
        </CardContent>
      </Card>
      
      <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300`}>
        <div className={`h-2 w-full ${backgroundGradient}`}></div>
        <CardContent className="p-6 pt-8 flex flex-col items-center text-center">
          <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4`}>
            <Users className={`h-6 w-6 ${iconColorClass}`} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Pro koho je určen</h3>
          <p className="text-gray-600">{audience}</p>
        </CardContent>
      </Card>
      
      <Card className={`overflow-hidden ${colorClass} border-0 shadow-md hover:shadow-lg transition-all duration-300`}>
        <div className={`h-2 w-full ${backgroundGradient}`}></div>
        <CardContent className="p-6 pt-8 flex flex-col items-center text-center">
          <div className={`w-12 h-12 rounded-full ${backgroundGradient} flex items-center justify-center mb-4`}>
            <BriefcaseBusiness className={`h-6 w-6 ${iconColorClass}`} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Jak funguje</h3>
          <p className="text-gray-600">{workflow}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AgentInfoCards;
