
import React from "react";
import { Button } from "@/components/ui/button";

const AgentCtaSection = () => {
  return (
    <div className="mt-12 p-6 sm:p-8 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-3">Připraveni začít s tímto agentem?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-agent-purple hover:bg-agent-purple/90 font-medium py-2.5 px-6 sm:px-8 text-base">
            Vyzkoušet agenta
          </Button>
          <Button variant="outline" className="font-medium py-2.5 px-6 sm:px-8 text-base">
            Zobrazit další agenty
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AgentCtaSection;
