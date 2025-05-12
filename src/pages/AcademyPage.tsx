import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Book, ChevronRight, Clock, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";

const AcademyPage = () => {
  const navigate = useNavigate();
  
  const courses = [
    {
      id: 1,
      title: "Základy umělé inteligence",
      description: "Úvod do AI pro úplné začátečníky. Naučíte se základní koncepty a terminologii.",
      level: "Začátečník",
      duration: "4 týdny",
      lessons: 12
    },
    {
      id: 2,
      title: "Prompt Engineering",
      description: "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky.",
      level: "Středně pokročilý",
      duration: "3 týdny",
      lessons: 9
    },
    {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity a ziskovosti vašeho podnikání.",
      level: "Pokročilý",
      duration: "6 týdnů",
      lessons: 18
    }
  ];
  
  const tutorials = [
    {
      id: 1,
      title: "Jak vytvořit vlastního chatbota",
      description: "Krok za krokem k vytvoření personalizovaného AI asistenta.",
      category: "Praktické návody",
      duration: "45 minut"
    },
    {
      id: 2,
      title: "Efektivní využití GPT modelů",
      description: "Tipy a triky pro maximální využití jazykových modelů.",
      category: "Optimalizace",
      duration: "30 minut"
    },
    {
      id: 3,
      title: "Generování a úprava obrázků pomocí AI",
      description: "Jak vytvářet a upravovat vizuální obsah pomocí moderních AI nástrojů.",
      category: "Kreativita",
      duration: "60 minut"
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
    <div className="min-h-screen flex flex-col relative">
      {/* Add decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-amber-500/10 to-agent-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-gradient-to-r from-agent-blue/5 to-agent-purple/5 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>
      
      <Navbar />
      <main className="flex-grow py-16 bg-white relative z-10">
        <div className="container">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
              <GraduationCap className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">Vzdělávání</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Akademie</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vzdělávejte se v oblasti umělé inteligence prostřednictvím našich kurzů, návodů a průvodců
            </p>
          </div>
          
          <Tabs defaultValue="courses" className="mb-16">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-4 w-auto min-w-[600px] p-2 bg-slate-50/80 backdrop-blur-sm">
                <TabsTrigger value="courses" className="relative overflow-hidden transition-all">
                  <span className="relative z-10">Kurzy</span>
                </TabsTrigger>
                <TabsTrigger value="tutorials" className="relative overflow-hidden transition-all">
                  <span className="relative z-10">Návody</span>
                </TabsTrigger>
                <TabsTrigger value="guides" className="relative overflow-hidden transition-all">
                  <span className="relative z-10">Průvodce</span>
                </TabsTrigger>
                <TabsTrigger value="resources" className="relative overflow-hidden transition-all">
                  <span className="relative z-10">Zdroje</span>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="courses">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map((course) => (
                  <Card key={course.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-agent-purple to-agent-blue"></div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <GraduationCap size={14} className="text-agent-purple" />
                        </div>
                        <span>{course.level}</span>
                      </div>
                      <CardTitle className="group-hover:text-agent-purple transition-colors">{course.title}</CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-agent-purple" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3 text-agent-purple" />
                          {course.lessons} lekcí
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        variant="gradient"
                        className="w-full group-hover:shadow-md transition-shadow"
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tutorials.map((tutorial) => (
                  <Card key={tutorial.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 to-agent-orange"></div>
                    <CardHeader>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                        <span>{tutorial.category}</span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1 text-agent-orange" />
                          {tutorial.duration}
                        </span>
                      </div>
                      <CardTitle className="group-hover:text-agent-orange transition-colors">{tutorial.title}</CardTitle>
                      <CardDescription>{tutorial.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button variant="gradient" className="w-full bg-gradient-to-r from-amber-500 to-agent-orange group-hover:shadow-md transition-shadow flex items-center justify-center gap-2">
                        Zobrazit návod
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="guides">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {guides.map((guide) => (
                  <Card key={guide.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-agent-blue"></div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                          <Book size={14} className="text-agent-blue" />
                        </div>
                        <span>{guide.category}</span>
                      </div>
                      <CardTitle className="group-hover:text-agent-blue transition-colors">{guide.title}</CardTitle>
                      <CardDescription>{guide.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button variant="gradient" className="w-full bg-gradient-to-r from-blue-500 to-agent-blue group-hover:shadow-md transition-shadow flex items-center justify-center gap-2">
                        Číst průvodce
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="bg-slate-50 rounded-lg p-8 text-center mt-12 border border-slate-100">
                <h2 className="text-2xl font-bold mb-4">Potřebujete více informací?</h2>
                <p className="mb-6 text-gray-600">Máme k dispozici specializované průvodce pro různé oblasti využití umělé inteligence.</p>
                <Button variant="gradient" size="lg">
                  Prozkoumat specializované průvodce
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="resources">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resources.map((resource) => (
                  <Card key={resource.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-agent-purple to-indigo-500"></div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <div className="px-2 py-0.5 bg-slate-100 rounded-full text-xs">
                          {resource.type}
                        </div>
                      </div>
                      <CardTitle className="group-hover:text-indigo-600 transition-colors">{resource.title}</CardTitle>
                      <CardDescription>{resource.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button 
                        variant="gradient" 
                        className="w-full bg-gradient-to-r from-agent-purple to-indigo-500 group-hover:shadow-md transition-shadow flex items-center justify-center gap-2" 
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
          
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-br from-agent-purple to-agent-blue bg-clip-text text-transparent">Chcete personalizované vzdělávání?</h2>
            <p className="mb-8 text-gray-600 text-lg max-w-2xl mx-auto">
              Nabízíme individuální konzultace a workshopy přizpůsobené vašim potřebám.
            </p>
            <Button 
              variant="gradient"
              size="lg"
              onClick={() => navigate('/contact')}
              className="px-8"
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
