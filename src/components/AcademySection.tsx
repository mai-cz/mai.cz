
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, ArrowRight, BookOpen, Star, Book, Calendar, Clock, ChevronRight } from "lucide-react";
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
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -bottom-40 w-80 h-80 bg-gradient-to-tr from-agent-purple/10 to-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-10 w-60 h-60 bg-gradient-to-bl from-agent-orange/5 to-agent-purple/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-agent-purple/10 text-agent-purple mb-4">
              <GraduationCap className="h-4 w-4" />
              <span className="text-sm font-medium">AI Akademie</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              Vzdělávejte se v oblasti AI
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Získejte praktické dovednosti v oblasti umělé inteligence prostřednictvím našich kurzů a průvodců.
            </p>
          </div>
          <div className="hidden md:block">
            <Link to="/academy" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
              Celá akademie
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Featured content - similar to news layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-10">
          <div className="lg:col-span-8 relative overflow-hidden rounded-xl">
            <Link to={`/academy/${featuredContent.id}`} className="block group">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={featuredContent.image} 
                  alt={featuredContent.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-xl"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                <Badge className="absolute top-4 left-4 z-20 bg-white text-agent-purple border-0">
                  {featuredContent.category}
                </Badge>
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{featuredContent.title}</h3>
                  <p className="hidden sm:block text-white/90 mb-4 line-clamp-2">{featuredContent.description}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6 bg-white/20">
                        <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                          {featuredContent.author.split(' ').map(name => name[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-white/90">{featuredContent.author}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-white/90">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{featuredContent.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-white/90">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{featuredContent.readTime} min čtení</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
          
          <div className="lg:col-span-4">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-500 uppercase text-sm tracking-wider flex items-center">
                <Book className="h-3.5 w-3.5 mr-2" />
                Související materiály
              </h4>
              
              {relatedContent.map((item) => (
                <Link to={`/academy/${item.id}`} key={`related-${item.id}`} className="block group">
                  <div className="flex gap-3 items-start p-3 rounded-lg hover:bg-white transition-colors">
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-md overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h5 className="font-medium text-sm line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h5>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs py-0 px-1.5 font-normal">
                          {item.category}
                        </Badge>
                        <span className="text-xs text-gray-500">{item.date}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
              
              <div className="pt-2">
                <Button variant="outline" asChild className="w-full md:hidden">
                  <Link to="/academy" className="group">
                    <span>Zobrazit celou Akademii</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recent courses grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((index) => {
            const item = {
              id: index + 4,
              title: index === 1 ? "Prompt Engineering" : index === 2 ? "AI pro marketéry" : "Data Science základy",
              description: index === 1 
                ? "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky."
                : index === 2 
                ? "Využití AI nástrojů pro zefektivnění marketingových kampaní a analýz."
                : "Základy práce s daty a jejich analýzy pomocí umělé inteligence.",
              category: index % 2 === 0 ? "Kurz" : "Průvodce",
              image: `https://images.unsplash.com/photo-${1650000000000 + index * 100000}-abcdefghijklm?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80`,
              date: `${index + 15}. dubna 2025`,
              author: index === 1 ? "Jan Novák" : index === 2 ? "Petra Svobodová" : "Tomáš Černý",
              readTime: 5 + index * 2
            };
            
            return (
              <Card key={item.id} className="overflow-hidden border-0 hover:shadow-lg transition-all duration-300 bg-white">
                <Link to={`/academy/${item.id}`} className="group">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img 
                      src={item.image || "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 left-3 z-10 bg-white text-agent-purple border-0">
                      {item.category}
                    </Badge>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-agent-purple transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2 mb-4">{item.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className="bg-agent-purple/10 text-agent-purple text-xs">
                            {item.author.split(' ').map(name => name[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-medium">{item.author}</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-500">{item.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>
        
        {/* Call to action */}
        <div className="mt-12 text-center">
          <Button 
            onClick={() => navigate('/academy')} 
            className="bg-gradient-to-r from-agent-purple to-agent-blue hover:shadow-md transition-shadow flex items-center gap-2 mx-auto"
          >
            <span>Prozkoumat celou Akademii</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
