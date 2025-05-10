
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
    <section className="py-16 bg-gray-50 relative overflow-hidden">
      {/* Subtle educational pattern background */}
      <div className="absolute inset-0 -z-10 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMxLjIgMCAyLjIuOCAyLjYgMmg3LjhjMS4yIDAgMi4yLjggMi42IDJoMTBjMS4yIDAgMi4yLjggMi42IDJ2MTBjMCAxLjItLjggMi4yLTIgMi42djEwYzAgMS4yLS44IDIuMi0yIDIuNnYxMGMwIDEuMi0uOCAyLjItMiAyLjZINDZjLTEuMiAwLTIuMi0uOC0yLjYtMnYtLjRoLTEwYy0xLjIgMC0yLjItLjgtMi42LTJ2LS40aC0xMGMtMS4yIDAtMi4yLS44LTIuNi0ydi0uNEgxMGMtMS4yIDAtMi4yLS44LTIuNi0ydi0uNEgwVjI2aDcuNHYtLjVjMC0xLjIuOC0yLjIgMi0yLjZoNy44Yy40LTEuMiAxLjQtMiAyLjYtMmgyOC40YzEuMiAwIDIuMi44IDIuNiAyaDdBMi42IDIuNiAwIDAgMSA2MSAyNnYxMGMwIDEuMi0uOCAyLjItMiAyLjZ2MTBjMCAxLjItLjggMi4yLTIgMi42SDQ3YzAtMS4yLS44LTIuMi0yLTIuNkgzNWMtMS4yIDAtMi4yLS44LTIuNi0ySDIyLjRjLTEuMiAwLTIuMi0uOC0yLjYtMkgxMi40Yy0xLjIgMC0yLjItLjgtMi42LTJIMGMwLjQtMS4yIDEuNC0yIDIuNi0yaC43VjMyaDcuOGMuNC0xLjIgMS40LTIgMi42LTJoN2MuNC0xLjIgMS40LTIgMi42LTJoNy44Yy40LTEuMiAxLjQtMiAyLjYtMmgyLjh6bTEwIDM2YzEuMiAwIDIuMi44IDIuNiAyaDEwYzAtMS4yLjgtMi4yIDItMi42aDEwVjQzLjRoLTEwYzAtMS4yLS44LTIuMi0yLTIuNmgtNC44YzAtMS4yLS44LTIuMi0yLTIuNkgzNi44Yy0uNC0xLjItMS40LTItMi42LTJoLTQuOGMtLjQtMS4yLTEuNC0yLTIuNi0ySDE3YzAgMS4yLS44IDIuMi0yIDIuNkgwendNMCAzM3YxMGgxMGMwLTEuMi44LTIuMiAyLTIuNmg3LjhjLjQtMS4yIDEuNC0yIDIuNi0yaDcuOGMuNC0xLjIgMS40LTIgMi42LTJoNy44Yy40LTEuMiAxLjQtMiAyLjYtMmgyLjhoNC44YzEuMiAwIDIuMi44IDIuNiAyaDkuNHYtMy40SDQ5VjMzSDB6IiBmaWxsPSIjMDAwIiBmaWxsLXJ1bGU9Im5vbnplcm8iLz48L2c+PC9zdmc+')]"></div>
      </div>
      
      <div className="container mx-auto px-4">
        {/* Section header with more authoritative styling */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-agent-purple/10 text-agent-purple mb-4">
            <GraduationCap className="h-4 w-4" />
            <span className="text-sm font-medium">AI Akademie</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
            Rozšiřte své znalosti v oblasti AI
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Získejte certifikované vzdělání v oblasti umělé inteligence od předních odborníků z praxe
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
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

        {/* Featured course with credentials and social proof */}
        <div className="mb-14 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            <div className="md:col-span-3 h-full">
              <div className="relative h-full">
                <img 
                  src={featuredContent.image} 
                  alt={featuredContent.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center p-6 md:p-10">
                  <div className="text-white max-w-lg">
                    <Badge className="mb-4 bg-agent-purple border-0 hover:bg-agent-purple/90">{featuredContent.category}</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{featuredContent.title}</h3>
                    <p className="text-white/80 mb-6 hidden md:block">{featuredContent.description}</p>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <Avatar key={i} className="border-2 border-white w-8 h-8">
                            <AvatarFallback className="bg-agent-purple/20 text-agent-purple text-xs">
                              {String.fromCharCode(64 + i)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-sm text-white/90">Přidejte se k {featuredContent.students}+ studentům</span>
                    </div>
                    <Button 
                      onClick={() => navigate(`/academy/${featuredContent.id}`)}
                      className="bg-agent-purple hover:bg-agent-purple/90 text-white"
                    >
                      Zobrazit kurz
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1 text-gray-700">{featuredContent.rating}/5</span>
                  </div>
                  <Badge variant="outline" className="font-medium">{featuredContent.level}</Badge>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-purple/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-agent-purple" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Délka kurzu</p>
                      <p className="font-medium">8 týdnů, 24 lekcí</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-purple/10 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-agent-purple" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Obsah kurzu</p>
                      <p className="font-medium">Video lekce, materiály, kvízy, projekty</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-purple/10 flex items-center justify-center">
                      <Award className="h-5 w-5 text-agent-purple" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Po dokončení</p>
                      <p className="font-medium">Certifikát potvrzující znalosti</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-10 w-10 border border-gray-100">
                      <AvatarFallback className="bg-agent-purple/10 text-agent-purple">
                        {featuredContent.author.split(' ').map(name => name[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">Lektor: {featuredContent.author}</p>
                      <p className="text-xs text-gray-500">AI Expert, 10+ let zkušeností</p>
                    </div>
                  </div>
                  <Link to={`/academy/${featuredContent.id}`} className="text-agent-purple text-sm font-medium flex items-center hover:underline">
                    Více informací
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended courses with academic style cards */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-agent-purple/10 flex items-center justify-center">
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
                <Card key={course.id} className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-white">
                  <div className="border-b border-gray-100 p-4">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className={`
                        ${index === 1 ? "bg-amber-100 text-amber-700" : 
                          index === 2 ? "bg-red-100 text-red-700" :
                          "bg-green-100 text-green-700"} 
                        border-0`}
                      >
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium">{course.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{course.title}</h3>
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
                      variant="outline" 
                      onClick={() => navigate(`/academy/${course.id}`)}
                      className="w-full border-agent-purple text-agent-purple hover:bg-agent-purple/5"
                    >
                      Zobrazit detail kurzu
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Resources section styled as academic resources */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-agent-purple/10 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-agent-purple" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Studijní materiály</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedContent.map((item) => (
              <Link to={`/academy/${item.id}`} key={item.id} className="group">
                <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-3">
                    <Badge variant="outline" className={`text-xs ${item.category === "Průvodce" ? "text-amber-600 border-amber-200 bg-amber-50" : "text-blue-600 border-blue-200 bg-blue-50"}`}>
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
        
        {/* Call to action styled as an academic enrollment */}
        <div className="bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 rounded-xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-4">
              <Award className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-agent-purple">Certifikované vzdělání</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">Začněte svou vzdělávací cestu v oblasti umělé inteligence</h2>
            <p className="mb-8 text-gray-600">
              Vyberte si z široké nabídky kurzů, průvodců a materiálů připravených předními odborníky v oboru AI.
            </p>
            <Button 
              onClick={() => navigate('/academy')} 
              className="bg-gradient-to-r from-agent-purple to-agent-blue hover:shadow-md transition-shadow flex items-center gap-2 text-white mx-auto px-6"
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
