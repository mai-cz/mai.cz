
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AgentCapabilitiesSectionProps {
  capabilities: string[];
  useCases: string[];
  languages: string[];
  colorButtonClass: string;
}

const AgentCapabilitiesSection = ({ capabilities, useCases, languages, colorButtonClass }: AgentCapabilitiesSectionProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Schopnosti</h3>
          <ul className="space-y-2">
            {capabilities.map((capability, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${colorButtonClass}`}></div>
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Případy použití</h3>
          <ul className="space-y-2">
            {useCases.map((useCase, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${colorButtonClass}`}></div>
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Podporované jazyky</h3>
          <div className="flex flex-wrap gap-2">
            {languages.map((language, index) => (
              <Badge key={index} variant="secondary">{language}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AgentCapabilitiesSection;
