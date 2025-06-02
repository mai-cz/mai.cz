
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Settings, Table } from "lucide-react";

interface Resource {
  title: string;
  type: "n8n" | "pdf" | "excel" | "template";
  description: string;
  downloadUrl: string;
}

interface AgentResourcesSectionProps {
  resources: Resource[];
}

const AgentResourcesSection = ({ resources }: AgentResourcesSectionProps) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "n8n":
        return <Settings className="h-5 w-5" />;
      case "pdf":
        return <FileText className="h-5 w-5" />;
      case "excel":
        return <Table className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "n8n":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "pdf":
        return "bg-red-100 text-red-700 border-red-200";
      case "excel":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Automatizace & Materiály</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Připravené šablony, workflow a dokumenty pro rychlé nasazení ve vašem byznysu
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <Card key={index} className="border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {getIcon(resource.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
                  <Badge variant="outline" className={getTypeColor(resource.type)}>
                    {resource.type.toUpperCase()}
                  </Badge>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Stáhnout
                </Button>
                <Button variant="ghost" size="sm">
                  Náhled
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Card className="bg-blue-50 border-blue-200 max-w-2xl mx-auto">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Potřebujete vlastní řešení?</h3>
            <p className="text-gray-600 text-sm mb-4">
              Vytvoříme pro vás customizované workflow a automatizace přesně na míru vašim potřebám.
            </p>
            <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
              Konzultace zdarma
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AgentResourcesSection;
