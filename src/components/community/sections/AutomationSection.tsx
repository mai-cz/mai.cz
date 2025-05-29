
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Zap, Code, Download, GitBranch, Star, Plus } from "lucide-react";

const AutomationSection = () => {
  const automationTemplates = [
    {
      id: 1,
      title: "Email Marketing Automation Agent",
      description: "Kompletní AI agent pro automatizaci email kampaní s personalizací obsahu",
      category: "marketing",
      complexity: "Středně pokročilý",
      downloads: 1247,
      rating: 4.6,
      language: "Python",
      framework: "LangChain",
      estimatedTime: "2-3 hodiny",
      features: ["Personalizace obsahu", "A/B testing", "Analytics dashboard"],
      author: "Marketing Automation Team",
      tags: ["email", "marketing", "personalization"]
    },
    {
      id: 2,
      title: "Document Processing Pipeline",
      description: "Automatizované zpracování dokumentů s OCR, klasifikací a extrakcí dat",
      category: "document-processing",
      complexity: "Pokročilý",
      downloads: 892,
      rating: 4.8,
      language: "Python",
      framework: "OpenAI API",
      estimatedTime: "4-6 hodin",
      features: ["OCR extraction", "Document classification", "Data validation"],
      author: "DocuFlow Solutions",
      tags: ["ocr", "documents", "extraction"]
    },
    {
      id: 3,
      title: "Customer Support Bot Template",
      description: "Začínáte s AI podporou? Tento template vám pomůže rychle nastartovat",
      category: "customer-support",
      complexity: "Začátečník",
      downloads: 2156,
      rating: 4.4,
      language: "JavaScript",
      framework: "Botpress",
      estimatedTime: "1-2 hodiny",
      features: ["FAQ automation", "Ticket routing", "Sentiment analysis"],
      author: "SupportAI Community",
      tags: ["chatbot", "support", "faq"]
    }
  ];

  const workflows = [
    {
      id: 1,
      title: "Lead Qualification Workflow",
      description: "Automatické hodnocení a kategorizace leads z různých zdrojů",
      steps: 5,
      completedSteps: 5,
      author: "Sales Automation Pro",
      category: "sales"
    },
    {
      id: 2,
      title: "Invoice Processing Pipeline",
      description: "Od příjmu faktury po zaúčtování - kompletně automatizováno",
      steps: 8,
      completedSteps: 6,
      author: "FinanceFlow Team",
      category: "finance"
    },
    {
      id: 3,
      title: "Content Moderation System",
      description: "AI moderace obsahu pro sociální sítě a komunity",
      steps: 4,
      completedSteps: 4,
      author: "ContentGuard AI",
      category: "content"
    }
  ];

  const getComplexityColor = (complexity: string) => {
    const colors = {
      "Začátečník": "bg-green-100 text-green-800",
      "Středně pokročilý": "bg-orange-100 text-orange-800",
      "Pokročilý": "bg-red-100 text-red-800"
    };
    return colors[complexity as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Automatizační šablony a workflows
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Přidat šablonu
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Hotové kódové šablony, workflows a návody pro rychlou implementaci AI automatizace
          </p>
        </CardHeader>
      </Card>

      {/* Templates Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Code className="h-5 w-5" />
          Kódové šablony
        </h3>
        
        <div className="grid gap-6">
          {automationTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg mb-2">{template.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>👤 {template.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{template.rating}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">Složitost</p>
                    <Badge className={getComplexityColor(template.complexity)}>
                      {template.complexity}
                    </Badge>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">Jazyk</p>
                    <p className="font-semibold">{template.language}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">Framework</p>
                    <p className="font-semibold">{template.framework}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">Čas setup</p>
                    <p className="font-semibold">{template.estimatedTime}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Klíčové funkce:</p>
                  <div className="flex flex-wrap gap-2">
                    {template.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        ✓ {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">#{tag}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      <span>{template.downloads.toLocaleString()} stažení</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <GitBranch className="h-4 w-4 mr-2" />
                      Zobrazit kód
                    </Button>
                    <Button size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Stáhnout
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Workflows Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <GitBranch className="h-5 w-5" />
          Workflow návody
        </h3>
        
        <div className="grid gap-4">
          {workflows.map((workflow) => (
            <Card key={workflow.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold">{workflow.title}</h4>
                    <p className="text-sm text-muted-foreground">{workflow.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">by {workflow.author}</p>
                  </div>
                  <Badge variant="outline">{workflow.category}</Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Pokrok implementace</span>
                    <span>{workflow.completedSteps}/{workflow.steps} kroků</span>
                  </div>
                  <Progress value={(workflow.completedSteps / workflow.steps) * 100} className="h-2" />
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-muted-foreground">
                    {workflow.completedSteps === workflow.steps ? "✅ Kompletní návod" : "🔄 V přípravě"}
                  </span>
                  <Button variant="outline" size="sm">
                    Zobrazit kroky
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AutomationSection;
