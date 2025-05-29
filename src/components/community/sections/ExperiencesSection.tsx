
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, Star, ThumbsUp, MessageSquare, Plus } from "lucide-react";

const ExperiencesSection = () => {
  const experiences = [
    {
      id: 1,
      title: "Jak jsme snížili chybovost o 90% pomocí AI validace",
      author: "Tomáš Dvořák",
      position: "AI Lead",
      company: "DataFlow s.r.o.",
      content: "Po půl roce používání AI agentů pro validaci dat jsme dosáhli neuvěřitelných výsledků. Klíčové bylo správné nastavení pravidel a postupná optimalizace...",
      category: "success-story",
      difficulty: "Pokročilý",
      readTime: "5 min",
      likes: 42,
      comments: 15,
      rating: 4.8,
      tags: ["validace", "data-quality", "ai-automation"]
    },
    {
      id: 2,
      title: "Časté chyby při implementaci AI agentů a jak se jim vyhnout",
      author: "Markéta Nová",
      position: "Senior Developer",
      company: "TechSolutions Ltd.",
      content: "Za 3 roky implementace AI řešení jsem narazila na řadu překážek. Zde jsou nejčastější chyby a praktické tipy, jak je předejít...",
      category: "lessons-learned",
      difficulty: "Začátečník",
      readTime: "8 min",
      likes: 67,
      comments: 23,
      rating: 4.9,
      tags: ["best-practices", "troubleshooting", "implementation"]
    },
    {
      id: 3,
      title: "ROI kalkulace pro AI projekty - template a real-world data",
      author: "Pavel Svoboda",
      position: "CTO",
      company: "InnovateTech",
      content: "Sdílím náš interní template pro kalkulaci ROI AI projektů včetně reálných čísel z posledních 12 měsíců. Transparentně o nákladech i výnosech...",
      category: "financial",
      difficulty: "Středně pokročilý",
      readTime: "12 min",
      likes: 89,
      comments: 31,
      rating: 4.7,
      tags: ["roi", "finance", "business-case"]
    }
  ];

  const getCategoryBadge = (category: string) => {
    const styles = {
      "success-story": "bg-green-100 text-green-800",
      "lessons-learned": "bg-orange-100 text-orange-800",
      "financial": "bg-blue-100 text-blue-800"
    };
    
    const labels = {
      "success-story": "Success Story",
      "lessons-learned": "Poučení",
      "financial": "Finance"
    };
    
    return (
      <Badge className={styles[category as keyof typeof styles]}>
        {labels[category as keyof typeof labels]}
      </Badge>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      "Začátečník": "text-green-600",
      "Středně pokročilý": "text-orange-600",
      "Pokročilý": "text-red-600"
    };
    return colors[difficulty as keyof typeof colors] || "text-gray-600";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Sdílení zkušeností a know-how
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Sdílet zkušenost
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Praktické zkušenosti, poučení z chyb, success stories a detailní návody od zkušených praktiků
          </p>
        </CardHeader>
      </Card>

      <div className="grid gap-6">
        {experiences.map((experience) => (
          <Card key={experience.id} className="hover:shadow-lg transition-all duration-200">
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{experience.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${experience.author}`} />
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{experience.author}</h3>
                    <p className="text-sm text-muted-foreground">{experience.position} • {experience.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{experience.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                {getCategoryBadge(experience.category)}
                <Badge variant="outline" className={getDifficultyColor(experience.difficulty)}>
                  {experience.difficulty}
                </Badge>
                <Badge variant="outline">📖 {experience.readTime}</Badge>
              </div>
              
              <CardTitle className="text-xl mb-2">{experience.title}</CardTitle>
            </CardHeader>
            
            <CardContent>
              <p className="text-muted-foreground mb-4">{experience.content}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {experience.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">#{tag}</Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{experience.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    <span>{experience.comments}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Číst celé</Button>
                  <Button variant="outline" size="sm">
                    <ThumbsUp className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExperiencesSection;
