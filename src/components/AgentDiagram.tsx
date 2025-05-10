
import React from 'react';
import { ChevronRight } from "lucide-react";

interface AgentDiagramProps {
  examples: Array<{
    input: string;
    output: string;
  }>;
  color: string;
  getButtonColorClass: (color: string) => string;
  getBorderColorClass: (color: string) => string;
}

const AgentDiagram: React.FC<AgentDiagramProps> = ({ 
  examples, 
  color, 
  getButtonColorClass,
  getBorderColorClass 
}) => {
  // Use the first example for the diagram
  const example = examples[0];

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
        {/* Input */}
        <div className={`p-4 rounded-xl border ${getBorderColorClass(color)} bg-white shadow-sm w-full md:w-2/5`}>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">Vstup</h3>
          <p className="text-sm md:text-base">{example.input}</p>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center py-2 md:py-0">
          <div className={`w-10 h-10 rounded-full ${getButtonColorClass(color)} flex items-center justify-center shadow-sm`}>
            <ChevronRight className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* Output */}
        <div className={`p-4 rounded-xl border ${getBorderColorClass(color)} bg-white shadow-sm w-full md:w-3/5`}>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">Výstup</h3>
          <p className="text-sm md:text-base">{example.output}</p>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">Agent zpracuje váš požadavek a vrátí optimalizovanou odpověď na základě jeho specializace.</p>
      </div>
    </div>
  );
};

export default AgentDiagram;
