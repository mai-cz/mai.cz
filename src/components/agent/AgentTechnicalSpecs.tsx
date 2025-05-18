
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface AgentTechnicalSpecsProps {
  tokens: number;
  maxOutputTokens: number;
  latency: string;
  modelVersion: string;
  responses: string;
  dataRetention: string;
  pricingModel: string;
  creator: string;
}

const AgentTechnicalSpecs = ({ 
  tokens, 
  maxOutputTokens, 
  latency, 
  modelVersion, 
  responses, 
  dataRetention, 
  pricingModel, 
  creator 
}: AgentTechnicalSpecsProps) => {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Technické specifikace</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Maximální kontext</span>
            <span className="font-medium">{tokens.toLocaleString()} tokenů</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Max. výstupní tokeny</span>
            <span className="font-medium">{maxOutputTokens.toLocaleString()} tokenů</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Latence</span>
            <span className="font-medium">{latency}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Verze modelu</span>
            <span className="font-medium">{modelVersion}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Typ odpovědí</span>
            <span className="font-medium">{responses}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Uchování dat</span>
            <span className="font-medium">{dataRetention}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Cenový model</span>
            <span className="font-medium">{pricingModel}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">Tvůrce</span>
            <span className="font-medium">{creator}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgentTechnicalSpecs;
