
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Target, Building, ShoppingCart, Users, BarChart, Plus } from "lucide-react";

const UseCasesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const useCases = [
    {
      id: 1,
      title: "Automatizace customer service pomocí AI chatbotů",
      description: "Implementace AI agenta pro řešení 80% zákaznických dotazů s integrací do CRM systému.",
      category: "customer-service",
      author: "Petr Novák",
      company: "TechCorp s.r.o.",
      roi: "45% snížení nákladů",
      timeToImplement: "3 měsíce",
      tags: ["chatbot", "customer-service", "crm"],
      likes: 23,
      comments: 8
    },
    {
      id: 2,
      title: "AI agent pro automatické zpracování faktur",
      description: "Kompletní automatizace procesu příjmu, kontroly a schválení faktur s 99% přesností.",
      category: "finance",
      author: "Jana Svobodová",
      company: "AccountPro Ltd.",
      roi: "60% úspora času",
      timeToImplement: "6 týdnů",
      tags: ["faktury", "ocr", "workflow"],
      likes: 31,
      comments: 12
    },
    {
      id: 3,
      title: "Prediktivní analýza prodeje s AI agenty",
      description: "Systém pro předpověď prodeje a optimalizaci skladových zásob na základě historických dat.",
      category: "sales",
      author: "Martin Krejčí",
      company: "SalesBoost Inc.",
      roi: "25% růst tržeb",
      timeToImplement: "4 měsíce",
      tags: ["predikce", "prodej", "analytics"],
      likes: 18,
      comments: 5
    }
  ];

  const categories = [
    { id: "all", name: "Všechny", icon: Target },
    { id: "customer-service", name: "Zákaznický servis", icon: Users },
    { id: "finance", name: "Finance", icon: BarChart },
    { id: "sales", name: "Prodej", icon: ShoppingCart },
    { id: "hr", name: "HR", icon: Building }
  ];

  const filteredUseCases = selectedCategory === "all" 
    ? useCases 
    : useCases.filter(useCase => useCase.category === selectedCategory);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Reálné use-casy z praxe
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Přidat use-case
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Sdílejte konkrétní implementace AI agentů ve vašich firmách včetně ROI a praktických zkušeností
          </p>
        </CardHeader>
      </Card>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center gap-2"
            >
              <Icon className="h-4 w-4" />
              {category.name}
            </Button>
          );
        })}
      </div>

      <div className="grid gap-6">
        {filteredUseCases.map((useCase) => (
          <Card key={useCase.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg mb-2">{useCase.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>👤 {useCase.author}</span>
                    <span>🏢 {useCase.company}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-green-800">ROI</p>
                  <p className="text-lg font-bold text-green-900">{useCase.roi}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">Doba implementace</p>
                  <p className="text-lg font-bold text-blue-900">{useCase.timeToImplement}</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-purple-800">Reakce komunity</p>
                  <p className="text-lg font-bold text-purple-900">❤️ {useCase.likes} 💬 {useCase.comments}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {useCase.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">#{tag}</Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Zobrazit detail</Button>
                <Button variant="outline" size="sm">Kontaktovat autora</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UseCasesSection;
