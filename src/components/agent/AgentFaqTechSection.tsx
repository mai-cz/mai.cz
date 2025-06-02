
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Settings } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface TechnicalSpecs {
  tokens: number;
  maxOutputTokens: number;
  latency: string;
  modelVersion: string;
  responses: string;
  dataRetention: string;
  pricingModel: string;
  creator: string;
}

interface AgentFaqTechSectionProps {
  faq: FaqItem[];
  technicalSpecs: TechnicalSpecs;
}

const AgentFaqTechSection = ({ faq, technicalSpecs }: AgentFaqTechSectionProps) => {
  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Časté dotazy & Technické detaily</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Vše co potřebujete vědět o fungování a technických parametrech agenta
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <Tabs defaultValue="faq" className="w-full">
            <TabsList className="grid grid-cols-2 w-full mb-8">
              <TabsTrigger value="faq" className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                Časté dotazy
              </TabsTrigger>
              <TabsTrigger value="technical" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Technické parametry
              </TabsTrigger>
            </TabsList>

            <TabsContent value="faq">
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left hover:text-blue-600">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="technical">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Maximální kontext</span>
                    <span className="font-medium">{technicalSpecs.tokens.toLocaleString()} tokenů</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Max. výstupní tokeny</span>
                    <span className="font-medium">{technicalSpecs.maxOutputTokens.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Latence</span>
                    <span className="font-medium">{technicalSpecs.latency}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Verze modelu</span>
                    <span className="font-medium">{technicalSpecs.modelVersion}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Typ odpovědí</span>
                    <span className="font-medium text-sm">{technicalSpecs.responses}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Uchování dat</span>
                    <span className="font-medium">{technicalSpecs.dataRetention}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Cenový model</span>
                    <span className="font-medium">{technicalSpecs.pricingModel}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-gray-600">Tvůrce</span>
                    <span className="font-medium">{technicalSpecs.creator}</span>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
};

export default AgentFaqTechSection;
