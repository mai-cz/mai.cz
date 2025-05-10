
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
    <section className="py-16 bg-gradient-to-b from-white to-blue-50/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -bottom-40 w-80 h-80 bg-gradient-to-tr from-agent-purple/10 to-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-10 w-60 h-60 bg-gradient-to-bl from-agent-orange/5 to-agent-purple/10 rounded-full blur-3xl"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9IjAuMiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]" style={{
          opacity: 0.1
        }}></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-4">
              <GraduationCap className="h-4 w-4" />
              <span className="text-sm font-medium">AI Akademie</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Vzdělávejte se v oblasti AI</h2>
            <p className="text-gray-600 md:text-lg max-w-2xl">
              Získejte znalosti a dovednosti potřebné k využití plného potenciálu umělé inteligence prostřednictvím našich specializovaných kurzů.
            </p>
          </div>
          <div className="mt-6 lg:mt-0">
            <Button 
              onClick={() => navigate('/academy')} 
              variant="outline"
              className="flex items-center gap-2 border border-purple-200 hover:border-agent-purple/80 hover:bg-agent-purple/5 text-agent-purple font-medium rounded-lg px-5 py-6"
            >
              <span>Zobrazit všechny kurzy</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <Card key={course.id} className="hover:shadow-md transition-all border border-gray-100">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <BookOpen className="h-4 w-4 text-agent-purple" />
                  <span>{course.level}</span>
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button 
                  onClick={() => navigate(`/academy/${course.id}`)}
                  variant="ghost"
                  className="w-full justify-between text-agent-purple hover:bg-agent-purple/5 hover:text-agent-purple/90"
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
