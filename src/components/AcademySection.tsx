
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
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
    description: "Úvod do AI pro začátečníky - od základních konceptů až po pokročilejší aplikace v praxi. Naučte se všechny potřebné základy.",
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
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header with clean styling */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
            <GraduationCap className="h-4 w-4 text-agent-purple" />
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-800">
            Rozšiřte své znalosti v oblasti AI
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Získejte certifikované vzdělání v oblasti umělé inteligence od předních odborníků z praxe
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Certifikované kurzy</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Praktické dovednosti</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Expertní lektoři</span>
            </div>
          </div>
        </div>

        {/* Updated featured course with dynamic styling like news cards */}
        <div className="mb-10 overflow-hidden rounded-xl group relative transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-agent-purple/30 to-agent-blue/20 opacity-0 group-hover:opacity-100 transform transition-opacity pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-xl shadow-sm border border-slate-100">
            <div className="h-52 md:h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-agent-purple/80 to-agent-blue/70 opacity-75 z-10"></div>
              <img 
                src={featuredContent.image} 
                alt={featuredContent.title} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-0 left-0 p-4 z-20">
                <Badge className="bg-white/90 text-gray-800 hover:bg-white">
                  {featuredContent.category}
                </Badge>
              </div>
              
              <div className="absolute inset-x-0 bottom-0 p-6 z-20 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1 bg-white rounded-full">
                    <Avatar className="w-8 h-8 border-2 border-white">
                      <AvatarFallback className="bg-agent-purple text-white text-xs">
                        {featuredContent.author.split(' ').map(name => name[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <p className="text-white/90 text-sm">{featuredContent.author}</p>
                    <p className="text-white/70 text-xs">AI Expert</p>
                  </div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">
                  {featuredContent.title}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-white/90 text-sm">{featuredContent.rating}/5</span>
                  <span className="ml-2 text-xs text-white/80 px-2 py-0.5 rounded-full bg-white/20">
                    {featuredContent.students}+ studentů
                  </span>
                </div>
                
                <p className="text-white/80 mb-4 text-sm line-clamp-2 max-w-md">
                  {featuredContent.description}
                </p>
                
                <Button 
                  onClick={() => navigate(`/academy/${featuredContent.id}`)}
                  className="bg-white text-gray-800 hover:bg-white/90"
                >
                  Zobrazit kurz
                </Button>
              </div>
            </div>
            
            <div className="bg-white p-6">
              <div className="bg-gradient-to-br from-agent-purple/5 to-agent-blue/5 rounded-lg p-5 mb-5">
                <h4 className="font-bold text-gray-800 mb-3">Co se v kurzu naučíte:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm">Základní principy a terminologie umělé inteligence</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm">Praktické využití AI nástrojů v různých odvětvích</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm">Základy prompt engineeringu a práce s jazykovými modely</p>
                  </li>
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Délka kurzu</p>
                    <p className="font-medium">8 týdnů</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Počet lekcí</p>
                    <p className="font-medium">24 lekcí</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="font-medium text-xs bg-green-50 text-green-700 border-green-200">
                  {featuredContent.level}
                </Badge>
                <Link to={`/academy/${featuredContent.id}`} className="text-agent-purple text-sm font-medium flex items-center hover:underline">
                  Více informací
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended courses with clean card design */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                <Book className="h-4 w-4 text-agent-purple" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Doporučené kurzy</h3>
            </div>
            <Link to="/academy" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
              Zobrazit vše
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <div className="bg-white border-b border-gray-100 p-4">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className={`
                        ${index === 1 ? "bg-amber-50 border-amber-200 text-amber-700" : 
                          index === 2 ? "bg-red-50 border-red-200 text-red-700" :
                          "bg-green-50 border-green-200 text-green-700"} 
                        `}
                      >
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium">{course.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2 text-gray-800">{course.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">{course.description}</p>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Lekce</span>
                        <span className="font-medium">{course.lessons} lekcí</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Délka</span>
                        <span className="font-medium">{course.duration}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Lektor</span>
                        <span className="font-medium line-clamp-1">{course.instructor}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Studenti</span>
                        <span className="font-medium">{course.students}+</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="gradient"
                      onClick={() => navigate(`/academy/${course.id}`)}
                      className="w-full"
                    >
                      Zobrazit detail kurzu
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Resources section with clean card styling */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-agent-purple" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Studijní materiály</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedContent.map((item) => (
              <Link to={`/academy/${item.id}`} key={item.id} className="group">
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-3">
                    <Badge variant="outline" className={`text-xs ${item.category === "Průvodce" 
                      ? "text-amber-700 border-amber-200 bg-amber-50" 
                      : "text-blue-700 border-blue-200 bg-blue-50"}`}
                    >
                      {item.category}
                    </Badge>
                  </div>
                  <h4 className="font-bold mb-2 group-hover:text-agent-purple transition-colors">{item.title}</h4>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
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
        <div className="bg-slate-50 rounded-xl p-6 text-center border border-slate-100">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-3 border border-gray-100">
              <Award className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">Certifikované vzdělání</span>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gray-800">Začněte svou vzdělávací cestu v oblasti umělé inteligence</h2>
            <p className="mb-6 text-gray-600">
              Vyberte si z široké nabídky kurzů, průvodců a materiálů připravených předními odborníky v oboru AI.
            </p>
            <Button 
              onClick={() => navigate('/academy')} 
              variant="gradient"
              className="mx-auto px-6 flex items-center gap-2"
            >
              <span>Prozkoumat celou Akademii</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
