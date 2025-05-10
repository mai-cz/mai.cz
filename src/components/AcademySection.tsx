
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, ArrowRight, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AcademySection = () => {
  const navigate = useNavigate();
  
  const featuredCourses = [
    {
      id: 1,
      title: "Základy umělé inteligence",
      description: "Úvod do AI pro úplné začátečníky.",
      level: "Začátečník",
    },
    {
      id: 2,
      title: "Prompt Engineering",
      description: "Jak efektivně komunikovat s jazykovými modely.",
      level: "Středně pokročilý",
    },
    {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity podnikání.",
      level: "Pokročilý",
    }
  ];
  
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50/30">
      <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-agent-purple/10 text-agent-purple mb-4">
              <GraduationCap className="h-4 w-4" />
              <span className="text-sm font-medium">AI Akademie</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Vzdělávejte se v oblasti AI</h2>
            <p className="text-gray-600 max-w-2xl">
              Získejte znalosti potřebné k využití plného potenciálu umělé inteligence prostřednictvím našich specializovaných kurzů.
            </p>
          </div>
          <div className="mt-6 lg:mt-0">
            <Button 
              onClick={() => navigate('/academy')} 
              variant="outline"
              className="flex items-center gap-2 text-agent-purple hover:bg-agent-purple/5"
            >
              <span>Zobrazit všechny kurzy</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <Card key={course.id} className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <BookOpen className="h-4 w-4 text-agent-purple" />
                  <span>{course.level}</span>
                </div>
                <CardTitle className="text-xl font-semibold">{course.title}</CardTitle>
                <CardDescription className="text-gray-500">{course.description}</CardDescription>
              </CardHeader>
              <CardFooter className="pt-2">
                <Button 
                  onClick={() => navigate(`/academy/${course.id}`)}
                  variant="ghost"
                  className="w-full justify-between text-agent-purple hover:bg-agent-purple/5"
                >
                  <span>Zobrazit kurz</span>
                  <ArrowRight className="h-4 w-4" />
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
