
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Building } from "lucide-react";

interface UseCase {
  company: string;
  useCase: string;
  roi: string;
  timeSaved: string;
  description: string;
}

interface AgentUseCasesSectionProps {
  useCases: UseCase[];
}

const AgentUseCasesSection = ({ useCases }: AgentUseCasesSectionProps) => {
  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Reálné výsledky v byznysu</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Konkrétní případy úspěšného nasazení a jejich dopad na firemní výsledky
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {useCases.map((useCase, index) => (
          <Card key={index} className="border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Building className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-600">{useCase.company}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.useCase}</h3>
                <p className="text-gray-600 text-sm">{useCase.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">ROI</span>
                  </div>
                  <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                    {useCase.roi}
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">Úspora času</span>
                  </div>
                  <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                    {useCase.timeSaved}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AgentUseCasesSection;
