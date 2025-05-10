
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MessageSquare, ArrowRight } from "lucide-react";

interface AgentExamplesProps {
  examples: Array<{
    input: string;
    output: string;
  }>;
  color: string;
  agentName: string; // Add agentName prop
  getBorderColorClass: (color: string) => string;
  getButtonColorClass: (color: string) => string;
  getBackgroundGradient: (color: string) => string;
}

const AgentExamples: React.FC<AgentExamplesProps> = ({ 
  examples, 
  color, 
  agentName, // Add to destructuring
  getBorderColorClass, 
  getButtonColorClass,
  getBackgroundGradient 
}) => {
  const [activeExample, setActiveExample] = useState(0);

  return (
    <div>
      <Tabs 
        defaultValue="example-0" 
        className="w-full"
        onValueChange={(value) => setActiveExample(parseInt(value.split('-')[1]))}
      >
        <TabsList className="grid grid-cols-3 mb-6">
          {examples.map((_, index) => (
            <TabsTrigger 
              key={index} 
              value={`example-${index}`} 
              className="text-sm"
            >
              Příklad {index + 1}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {examples.map((example, index) => (
          <TabsContent key={index} value={`example-${index}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className={`border ${getBorderColorClass(color)}`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 w-8 h-8 rounded-full ${getButtonColorClass(color)} flex items-center justify-center flex-shrink-0`}>
                      <MessageSquare className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2">Váš dotaz:</h4>
                      <div className={`p-3 rounded-lg bg-gradient-to-b ${getBackgroundGradient(color)}`}>
                        <p className="text-gray-700">{example.input}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className={`border ${getBorderColorClass(color)}`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 w-8 h-8 rounded-full bg-white border ${getBorderColorClass(color)} flex items-center justify-center flex-shrink-0`}>
                      <ArrowRight className={`h-4 w-4 ${color === "purple" ? "text-agent-purple" : color === "blue" ? "text-agent-blue" : color === "red" ? "text-agent-red" : "text-agent-orange"}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2">Odpověď {agentName}:</h4>
                      <div className="p-3 rounded-lg bg-white border border-gray-100">
                        <p className="text-gray-700">{example.output}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default AgentExamples;
