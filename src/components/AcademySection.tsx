
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, ArrowRight, BookOpen, Star, Book } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AcademySection = () => {
  const navigate = useNavigate();
  
  const featuredContent = [
    {
      id: 1,
      title: "Základy umělé inteligence",
      description: "Úvod do AI pro úplné začátečníky.",
      level: "Začátečník",
      rating: 4.9,
      students: 1240,
      imageUrl: "bg-gradient-to-br from-blue-50 to-purple-100",
      type: "course"
    },
    {
      id: 2,
      title: "Generativní AI a její využití",
      description: "Pochopte jak fungují nástroje jako ChatGPT a DALL-E.",
      level: "Středně pokročilý",
      rating: 4.8,
      students: 920,
      imageUrl: "bg-gradient-to-br from-purple-50 to-indigo-100",
      type: "guide"
    },
    {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity podnikání.",
      level: "Pokročilý",
      rating: 4.7,
      students: 720,
      imageUrl: "bg-gradient-to-br from-indigo-50 to-blue-100",
      type: "course"
    }
  ];
  
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50/50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -bottom-40 w-80 h-80 bg-gradient-to-tr from-agent-purple/10 to-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-10 w-60 h-60 bg-gradient-to-bl from-agent-orange/5 to-agent-purple/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-agent-purple/10 text-agent-purple mb-4 animate-pulse-subtle">
              <GraduationCap className="h-4 w-4" />
              <span className="text-sm font-medium">AI Akademie a Průvodce</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              Proměňte svou budoucnost s AI
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Získejte praktické dovednosti v oblasti umělé inteligence prostřednictvím našich kurzů a průvodců, které vám otevřou dveře k novým příležitostem.
            </p>
          </div>
          <div className="mt-6 lg:mt-0">
            <Button 
              onClick={() => navigate('/academy')} 
              className="bg-agent-purple hover:bg-agent-purple/90 text-white flex items-center gap-2"
            >
              <span>Prozkoumat akademii</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredContent.map((item) => (
            <Card key={item.id} className="border-0 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover:translate-y-[-4px] bg-white">
              <div className={`h-3 w-full ${item.imageUrl}`}></div>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-2">
                    {item.type === "course" ? (
                      <BookOpen className="h-4 w-4 text-agent-purple" />
                    ) : (
                      <Book className="h-4 w-4 text-agent-purple" />
                    )}
                    <span>{item.level}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-xl font-semibold">{item.title}</CardTitle>
                <CardDescription className="text-gray-500">{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="pb-0 pt-2">
                <div className="text-sm text-gray-500">
                  {item.students} {item.type === "course" ? "studentů" : "čtenářů"} již {item.type === "course" ? "zapsáno" : "přečetlo"}
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <Button 
                  onClick={() => navigate(`/academy/${item.id}`)}
                  variant="ghost"
                  className="w-full justify-between text-agent-purple hover:bg-agent-purple/5 group"
                >
                  <span>{item.type === "course" ? "Zobrazit kurz" : "Číst průvodce"}</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
