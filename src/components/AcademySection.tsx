import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Star, Book, Calendar, Clock, ChevronRight, ArrowRight, CheckCircle, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const AcademySection = () => {
  const navigate = useNavigate();
  
  const featuredContent = {
    id: 1,
    title: "Základy umělé inteligence",
    description: "Úvod do AI pro začátečníky - od základních konceptů až po pokročilejší aplikace v praxi.",
    date: "5. května 2025",
    category: "Kurz",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    author: "Pavel Novák",
    readTime: 8,
    students: 1240,
    level: "Začátečník",
    rating: 4.9
  };
  
  const relatedContent = [
    {
      id: 2,
      title: "Generativní AI a její využití",
      description: "Pochopte jak fungují nástroje jako ChatGPT a DALL-E.",
      date: "2. května 2025",
      category: "Průvodce",
      image: "https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "Lucie Svobodová",
      readTime: 5
    },
    {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity podnikání.",
      date: "28. dubna 2025",
      category: "Kurz",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80",
      author: "Martin Dvořák",
      readTime: 12
    },
    {
      id: 4,
      title: "Etika a bezpečnost v AI",
      description: "Důležité aspekty etiky a bezpečnosti při práci s umělou inteligencí.",
      date: "22. dubna 2025",
      category: "Průvodce",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      author: "Jana Černá",
      readTime: 7
    }
  ];
  
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header with clean styling */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 mb-3 border border-slate-100">
            <GraduationCap className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800">
            Rozšiřte své znalosti v oblasti AI
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Získejte certifikované vzdělání v oblasti umělé inteligence od předních odborníků z praxe
          </p>
        </div>

        {/* Compact featured course card - about half the original size */}
        <Card className="mb-6 overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 max-w-2xl mx-auto bg-white">
          <div className="grid grid-cols-3 gap-0">
            <div className="col-span-1 h-36 relative overflow-hidden">
              <img 
                src={featuredContent.image} 
                alt={featuredContent.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
              <div className="absolute top-0 left-0 p-2">
                <Badge className="bg-white/90 text-gray-800 hover:bg-white text-xs">
                  {featuredContent.category}
                </Badge>
              </div>
            </div>
            
            <div className="col-span-2 p-3">
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <GraduationCap className="h-3 w-3 text-gray-600" />
                  <span>{featuredContent.level}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">{featuredContent.rating}</span>
                </div>
              </div>
              
              <h3 className="text-base font-bold mb-1">
                {featuredContent.title}
              </h3>
              
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                {featuredContent.description}
              </p>
              
              <div className="flex items-center gap-3 text-xs mb-3">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-gray-500" />
                  <span className="text-gray-500">8 týdnů</span>
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3 text-gray-500" />
                  <span className="text-gray-500">24 lekcí</span>
                </span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline"
                  onClick={() => navigate(`/academy/${featuredContent.id}`)}
                  size="sm"
                  className="text-xs h-7 px-2 border-gray-200 text-gray-700"
                >
                  Zobrazit kurz
                </Button>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Recommended courses with clean card design */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
                <Book className="h-3.5 w-3.5 text-gray-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">Doporučené kurzy</h3>
            </div>
            <Link to="/academy" className="text-gray-600 font-medium text-sm flex items-center hover:underline">
              Zobrazit vše
              <ChevronRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((index) => {
              const course = {
                id: index + 4,
                title: index === 1 ? "Prompt Engineering" : index === 2 ? "AI pro marketéry" : "Data Science základy",
                description: index === 1 
                  ? "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky."
                  : index === 2 
                  ? "Využití AI nástrojů pro zefektivnění marketingových kampaní a analýz."
                  : "Základy práce s daty a jejich analýzy pomocí umělé inteligence.",
                lessons: 6 + index * 2,
                level: index === 1 ? "Středně pokročilý" : index === 2 ? "Pokročilý" : "Začátečník",
                duration: `${4 + index} týdnů`,
                instructor: index === 1 ? "Jan Novák" : index === 2 ? "Petra Svobodová" : "Tomáš Černý",
                rating: 4.5 + index * 0.1,
                students: 530 + index * 120
              };
              
              return (
                <Card key={course.id} className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white">
                  <div className="bg-white border-b border-gray-100 p-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className="bg-slate-50 border-slate-200 text-gray-700 text-xs" variant="outline">
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium">{course.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="text-base font-bold mb-1 line-clamp-2 text-gray-800">{course.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">{course.description}</p>
                  </div>
                  
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Lekce</span>
                        <span className="text-xs font-medium">{course.lessons} lekcí</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Délka</span>
                        <span className="text-xs font-medium">{course.duration}</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline"
                      onClick={() => navigate(`/academy/${course.id}`)}
                      className="w-full h-7 text-xs border-slate-200 text-gray-700" 
                      size="sm"
                    >
                      Zobrazit detail
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Resources section with clean card styling */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
              <BookOpen className="h-3.5 w-3.5 text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Studijní materiály</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedContent.map((item) => (
              <Link to={`/academy/${item.id}`} key={item.id} className="group">
                <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-2">
                    <Badge variant="outline" className="text-xs border-slate-200 text-gray-700 bg-slate-50">
                      {item.category}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold mb-1 group-hover:text-gray-700 transition-colors">{item.title}</h4>
                  <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.description}</p>
                  <div className="mt-auto pt-2 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" /> 
                      {item.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.readTime} min
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Call to action with clean design */}
        <div className="bg-slate-50 rounded-xl p-5 text-center border border-slate-100">
          <div className="max-w-lg mx-auto">
            <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-white mb-2 border border-gray-100">
              <Award className="h-3 w-3 text-gray-600" />
              <span className="text-xs font-medium text-gray-700">Certifikované vzdělání</span>
            </div>
            <h2 className="text-xl font-bold mb-2 text-gray-800">Začněte svou vzdělávací cestu v oblasti umělé inteligence</h2>
            <p className="mb-4 text-sm text-gray-600">
              Vyberte si z široké nabídky kurzů, průvodců a materiálů připravených předními odborníky v oboru AI.
            </p>
            <Button 
              onClick={() => navigate('/academy')} 
              variant="outline"
              className="mx-auto px-4 flex items-center gap-2 border-slate-200 text-gray-700"
              size="sm"
            >
              <span>Prozkoumat akademii</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
