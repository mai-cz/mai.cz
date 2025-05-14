import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Book, ChevronRight, Star, Award, BookOpen, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const AcademyPage = () => {
  const navigate = useNavigate();
  
  const courses = [
    {
      id: 1,
      title: "Základy umělé inteligence",
      description: "Úvod do AI pro úplné začátečníky. Naučíte se základní koncepty a terminologii.",
      level: "Začátečník",
      duration: "4 týdny",
      lessons: 12,
      rating: 4.8,
      students: 1240,
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      instructor: "Pavel Novák",
      skills: ["Porozumění AI modelům", "Základy strojového učení", "Praktické využití AI nástrojů"]
    },
    {
      id: 2,
      title: "Prompt Engineering",
      description: "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky.",
      level: "Středně pokročilý",
      duration: "3 týdny",
      lessons: 9,
      rating: 4.9,
      students: 850,
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      instructor: "Jana Černá",
      skills: ["Tvorba efektivních promptů", "Optimalizace výstupů AI", "Řešení komplexních úkolů"]
    },
    {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity a ziskovosti vašeho podnikání.",
      level: "Pokročilý",
      duration: "6 týdnů",
      lessons: 18,
      rating: 4.7,
      students: 620,
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80",
      instructor: "Martin Dvořák",
      skills: ["Analýza dat pomocí AI", "Automatizace procesů", "Strategické rozhodování"]
    }
  ];
  
  const tutorials = [
    {
      id: 1,
      title: "Jak vytvořit vlastního chatbota",
      description: "Krok za krokem k vytvoření personalizovaného AI asistenta.",
      category: "Praktické návody",
      duration: "45 minut",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: 2,
      title: "Efektivní využití GPT modelů",
      description: "Tipy a triky pro maximální využití jazykových modelů.",
      category: "Optimalizace",
      duration: "30 minut",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: 3,
      title: "Generování a úprava obrázků pomocí AI",
      description: "Jak vytvářet a upravovat vizuální obsah pomocí moderních AI nástrojů.",
      category: "Kreativita",
      duration: "60 minut",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    }
  ];
  
  const guides = [
    {
      id: 1,
      title: "Umělá inteligence pro začátečníky",
      description: "Základní přehled o umělé inteligenci a jak funguje v každodenním životě.",
      category: "Základy AI"
    },
    {
      id: 2,
      title: "Generativní AI a její využití",
      description: "Pochopte jak fungují nástroje jako ChatGPT, Midjourney a DALL-E.",
      category: "Generativní AI"
    },
    {
      id: 3,
      title: "Jak vybrat správného AI agenta",
      description: "Průvodce výběrem ideálního AI asistenta pro vaše specifické potřeby.",
      category: "Výběr asistenta"
    },
    {
      id: 4,
      title: "Etika a bezpečnost v AI",
      description: "Důležité aspekty etiky a bezpečnosti při práci s umělou inteligencí.",
      category: "Etika AI"
    },
    {
      id: 5,
      title: "Budoucnost AI a lidstva",
      description: "Jak se bude vyvíjet vztah mezi člověkem a umělou inteligencí v následujících desetiletích.",
      category: "Futurismus"
    }
  ];
  
  const resources = [
    {
      id: 1,
      title: "Knihovna AI modelů",
      description: "Katalog předtrénovaných modelů pro různé úlohy a aplikace.",
      type: "Databáze"
    },
    {
      id: 2,
      title: "AI terminologie",
      description: "Slovník pojmů z oblasti umělé inteligence a strojového učení.",
      type: "Slovník"
    },
    {
      id: 3,
      title: "Etický kodex pro AI",
      description: "Principy a směrnice pro etické využívání umělé inteligence.",
      type: "Dokument"
    }
  ];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 bg-white">
        <div className="container max-w-7xl">
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
              <GraduationCap className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">AI Akademie</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Akademie</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Vzdělávejte se v oblasti umělé inteligence prostřednictvím našich kurzů, návodů a průvodců</p>
            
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
          
          <Tabs defaultValue="courses" className="mb-16">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-slate-50 border border-slate-100 rounded-lg overflow-hidden">
              <TabsTrigger value="courses" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <GraduationCap className="h-4 w-4 mr-2" />
                Kurzy
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <BookOpen className="h-4 w-4 mr-2" />
                Návody
              </TabsTrigger>
              <TabsTrigger value="guides" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <Book className="h-4 w-4 mr-2" />
                Průvodce
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <Award className="h-4 w-4 mr-2" />
                Zdroje
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="courses">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {courses.map((course) => (
                  <Card key={course.id} className="overflow-hidden border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                    <div className="w-full">
                      <AspectRatio ratio={16/9} className="bg-muted">
                        <img 
                          src={course.image} 
                          alt={course.title} 
                          className="w-full h-full object-cover"
                        />
                      </AspectRatio>
                    </div>
                    
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={`
                          ${course.level === "Začátečník" ? "bg-green-50 text-green-700 border-green-200" : 
                            course.level === "Středně pokročilý" ? "bg-blue-50 text-blue-700 border-blue-200" :
                            "bg-purple-50 text-purple-700 border-purple-200"}`}
                        >
                          {course.level}
                        </Badge>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                          <span className="text-xs font-medium">{course.rating}</span>
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                      <CardDescription className="mt-2">{course.description}</CardDescription>
                    </CardHeader>
                    
                    <CardContent className="pt-0 pb-3 flex-grow">
                      <div className="space-y-4">
                        <div className="text-sm">
                          <p className="text-gray-500 mb-2">Co se v kurzu naučíte:</p>
                          <ul className="space-y-1">
                            {course.skills.map((skill, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3.5 w-3.5 text-agent-purple flex-shrink-0" />
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-gray-500">Lektor</p>
                            <p className="text-sm font-medium">{course.instructor}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Délka</p>
                            <p className="text-sm font-medium">{course.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Lekcí</p>
                            <p className="text-sm font-medium">{course.lessons}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Studentů</p>
                            <p className="text-sm font-medium">{course.students}+</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="pt-2 pb-5">
                      <Button 
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white"
                        onClick={() => navigate(`/academy/${course.id}`)}
                      >
                        Zobrazit kurz
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="tutorials">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tutorials.map((tutorial) => (
                  <Card key={tutorial.id} className="overflow-hidden border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                    <div className="w-full">
                      <AspectRatio ratio={16/9} className="bg-muted">
                        <img 
                          src={tutorial.image} 
                          alt={tutorial.title} 
                          className="w-full h-full object-cover"
                        />
                      </AspectRatio>
                    </div>
                    
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Badge variant="outline" className="text-amber-700 bg-amber-50 border-amber-200">{tutorial.category}</Badge>
                        <span>•</span>
                        <span>{tutorial.duration}</span>
                      </div>
                      <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{tutorial.description}</CardDescription>
                    </CardHeader>
                    
                    <CardFooter className="mt-auto">
                      <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2">
                        Zobrazit návod
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="guides">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide) => (
                  <Card key={guide.id} className="border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Book size={16} />
                        <span>{guide.category}</span>
                      </div>
                      <CardTitle className="text-lg">{guide.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{guide.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="mt-auto">
                      <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2">
                        Číst průvodce
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center mt-8 border border-slate-100">
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Potřebujete více informací?</h2>
                <p className="mb-4 sm:mb-6 text-gray-600">Máme k dispozici specializované průvodce pro různé oblasti využití umělé inteligence.</p>
                <Button className="bg-slate-800 hover:bg-slate-700 text-white">
                  Prozkoumat specializované průvodce
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="resources">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((resource) => (
                  <Card key={resource.id} className="border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <span>{resource.type}</span>
                      </div>
                      <CardTitle className="text-lg">{resource.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{resource.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="mt-auto">
                      <Button 
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2"
                        onClick={() => navigate(`/academy/resource/${resource.id}`)}
                      >
                        Prozkoumat zdroj
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="bg-slate-50 rounded-lg p-8 text-center border border-slate-100">
            <h2 className="text-2xl font-bold mb-4">Chcete personalizované vzdělávání?</h2>
            <p className="mb-6 text-gray-600">Nabízíme individuální konzultace a workshopy přizpůsobené vašim potřebám.</p>
            <Button 
              className="bg-slate-800 hover:bg-slate-700 text-white"
              onClick={() => navigate('/contact')}
            >
              Zjistit více
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AcademyPage;
