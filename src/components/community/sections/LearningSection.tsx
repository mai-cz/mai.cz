
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Video, FileText, Users, Clock, Star, Plus } from "lucide-react";

const LearningSection = () => {
  const learningResources = [
    {
      id: 1,
      title: "AI Agents 101: Začátečnický kurz",
      type: "course",
      description: "Kompletní úvod do světa AI agentů - od základních pojmů po první implementaci",
      duration: "6 hodin",
      lessons: 12,
      participants: 234,
      rating: 4.7,
      difficulty: "Začátečník",
      author: "Dr. Pavel Krejčí",
      progress: 0,
      tags: ["základy", "ai-agents", "kurz"]
    },
    {
      id: 2,
      title: "Advanced LangChain Workshop",
      type: "workshop",
      description: "Pokročilé techniky práce s LangChain pro enterprise aplikace",
      duration: "4 hodiny",
      lessons: 8,
      participants: 89,
      rating: 4.9,
      difficulty: "Pokročilý",
      author: "Tomáš AI Expert",
      progress: 25,
      tags: ["langchain", "workshop", "advanced"]
    },
    {
      id: 3,
      title: "ROI měření AI projektů",
      type: "webinar",
      description: "Jak správně měřit návratnost investic do AI automatizace",
      duration: "90 minut",
      lessons: 1,
      participants: 156,
      rating: 4.5,
      difficulty: "Středně pokročilý",
      author: "Jana Finance Manager",
      progress: 100,
      tags: ["roi", "finance", "webinar"]
    }
  ];

  const mentorship = [
    {
      id: 1,
      mentor: "Ing. Petr Svoboda",
      expertise: "Enterprise AI Implementation",
      experience: "8+ let",
      sessions: 127,
      rating: 4.9,
      price: "2500 Kč/hodina",
      availability: "Volný",
      specialties: ["Architektury AI systémů", "Škálování AI řešení", "Team management"]
    },
    {
      id: 2,
      mentor: "Mgr. Anna Nováková",
      expertise: "Business AI Strategy",
      experience: "5+ let",
      sessions: 89,
      rating: 4.8,
      price: "2000 Kč/hodina",
      availability: "Obsazený",
      specialties: ["Business case AI", "Change management", "Stakeholder alignment"]
    }
  ];

  const studyGroups = [
    {
      id: 1,
      name: "AI Beginners Prague",
      members: 23,
      topic: "Základy AI agentů",
      nextMeeting: "15. prosince 18:00",
      location: "Online + Praha",
      description: "Skupina pro začátečníky, kteří se chtějí učit společně"
    },
    {
      id: 2,
      name: "Enterprise AI Implementers",
      members: 15,
      topic: "Enterprise automatizace",
      nextMeeting: "20. prosince 19:00",
      location: "Brno + Online",
      description: "Pokročilá skupina zaměřená na enterprise implementace"
    }
  ];

  const getTypeIcon = (type: string) => {
    const icons = {
      course: Video,
      workshop: Users,
      webinar: FileText
    };
    return icons[type as keyof typeof icons] || BookOpen;
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      "Začátečník": "bg-green-100 text-green-800",
      "Středně pokročilý": "bg-orange-100 text-orange-800",
      "Pokročilý": "bg-red-100 text-red-800"
    };
    return colors[difficulty as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Vzdělávání a mentoring
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Vytvořit skupinu
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Kurzy, workshopy, mentoring a studijní skupiny pro kontinuální rozvoj v AI
          </p>
        </CardHeader>
      </Card>

      {/* Learning Resources */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Video className="h-5 w-5" />
          Vzdělávací obsah
        </h3>
        
        <div className="grid gap-6">
          {learningResources.map((resource) => {
            const TypeIcon = getTypeIcon(resource.type);
            return (
              <Card key={resource.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <TypeIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-1">{resource.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                        <p className="text-xs text-muted-foreground">👤 {resource.author}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{resource.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-gray-50 p-2 rounded text-center">
                      <Clock className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs font-medium">{resource.duration}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded text-center">
                      <BookOpen className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs font-medium">{resource.lessons} lekcí</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded text-center">
                      <Users className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                      <p className="text-xs font-medium">{resource.participants} účastníků</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded text-center">
                      <Badge className={getDifficultyColor(resource.difficulty)} variant="secondary">
                        {resource.difficulty}
                      </Badge>
                    </div>
                  </div>
                  
                  {resource.progress > 0 && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Váš pokrok</span>
                        <span>{resource.progress}%</span>
                      </div>
                      <Progress value={resource.progress} className="h-2" />
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">#{tag}</Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm">
                      {resource.progress > 0 ? "Pokračovat" : "Začít"}
                    </Button>
                    <Button variant="outline" size="sm">Detail</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Mentorship */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Users className="h-5 w-5" />
          Mentoring
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {mentorship.map((mentor) => (
            <Card key={mentor.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-semibold">{mentor.mentor}</h4>
                    <p className="text-sm text-muted-foreground">{mentor.expertise}</p>
                    <p className="text-xs text-muted-foreground">{mentor.experience} • {mentor.sessions} sessions</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-sm">{mentor.rating}</span>
                    </div>
                    <Badge variant={mentor.availability === "Volný" ? "default" : "secondary"}>
                      {mentor.availability}
                    </Badge>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <p className="text-sm font-medium">Specializace:</p>
                  <div className="flex flex-wrap gap-1">
                    {mentor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg">{mentor.price}</span>
                  <Button 
                    size="sm" 
                    disabled={mentor.availability === "Obsazený"}
                  >
                    {mentor.availability === "Volný" ? "Rezervovat" : "Obsazený"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Study Groups */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Users className="h-5 w-5" />
          Studijní skupiny
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {studyGroups.map((group) => (
            <Card key={group.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">{group.name}</h4>
                    <p className="text-sm text-muted-foreground">{group.topic}</p>
                  </div>
                  <Badge variant="outline">{group.members} členů</Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{group.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>📅 Další setkání:</span>
                    <span className="font-medium">{group.nextMeeting}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>📍 Místo:</span>
                    <span className="font-medium">{group.location}</span>
                  </div>
                </div>
                
                <Button size="sm" className="w-full">Připojit se ke skupině</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningSection;
