
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Book, ChevronRight } from "lucide-react";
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12 bg-white">
        <div className="container">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Akademie</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Vzdělávejte se v oblasti umělé inteligence prostřednictvím našich kurzů, návodů a průvodců</p>
          </div>
          
          <Tabs defaultValue="courses" className="mb-12">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-slate-50 border border-slate-100">
              <TabsTrigger value="courses" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none">Kurzy</TabsTrigger>
              <TabsTrigger value="tutorials" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none">Návody</TabsTrigger>
              <TabsTrigger value="guides" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none">Průvodce</TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none">Zdroje</TabsTrigger>
            </TabsList>
            
            <TabsContent value="courses">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="border border-slate-100 shadow-sm hover:shadow-md transition-shadow bg-white">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <GraduationCap size={16} />
                        <span>{course.level}</span>
                      </div>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0 pb-3">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{course.duration}</span>
                        <span>{course.lessons} lekcí</span>
                      </div>
                    </CardContent>
                    <CardFooter>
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
                  <Card key={tutorial.id} className="border border-slate-100 shadow-sm hover:shadow-md transition-shadow bg-white">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <span>{tutorial.category}</span>
                        <span>•</span>
                        <span>{tutorial.duration}</span>
                      </div>
                      <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{tutorial.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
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
                  <Card key={guide.id} className="border border-slate-100 shadow-sm hover:shadow-md transition-shadow bg-white">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Book size={16} />
                        <span>{guide.category}</span>
                      </div>
                      <CardTitle className="text-lg">{guide.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{guide.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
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
                  <Card key={resource.id} className="border border-slate-100 shadow-sm hover:shadow-md transition-shadow bg-white">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <span>{resource.type}</span>
                      </div>
                      <CardTitle className="text-lg">{resource.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{resource.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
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
