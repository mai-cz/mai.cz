
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Lightbulb } from "lucide-react";

interface AgentDescriptionSectionProps {
  examples: Array<{
    input: string;
    output: string;
  }>;
  capabilities: string[];
}

const AgentDescriptionSection = ({ examples, capabilities }: AgentDescriptionSectionProps) => {
  const example = examples[0];

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Jak to funguje</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Jednoduchý princip vstup → zpracování → výstup s maximální přesností a rychlostí
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* Input */}
        <Card className="border-blue-100 bg-blue-50/30">
          <CardContent className="p-6">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Vstup</h3>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-100">
              <p className="text-gray-700 text-sm">{example.input}</p>
            </div>
          </CardContent>
        </Card>

        {/* Arrow */}
        <div className="flex items-center justify-center">
          <ArrowRight className="h-8 w-8 text-gray-400" />
        </div>

        {/* Output */}
        <Card className="border-green-100 bg-green-50/30">
          <CardContent className="p-6">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Výstup</h3>
            </div>
            <div className="bg-white p-4 rounded-lg border border-green-100">
              <p className="text-gray-700 text-sm">{example.output}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Capabilities */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <Lightbulb className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Klíčové schopnosti</h3>
            <p className="text-gray-600">Co všechno agent zvládne</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {capabilities.map((capability, index) => (
              <div key={index} className="text-center">
                <div className="bg-white p-3 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <span className="text-sm font-medium text-gray-700">{capability}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default AgentDescriptionSection;
