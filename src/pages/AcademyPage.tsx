
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Book, ChevronRight, Bot, Sparkles, Code, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";

const AcademyPage = () => {
  const navigate = useNavigate();
  
  const courses = [
    {
      id: 1,
      title: "AI nástroje pro začátečníky",
      description: "Úvod do práce s AI nástroji pro úplné začátečníky. Naučíte se používat základní AI aplikace.",
      level: "Začátečník",
      duration: "4 týdny",
      lessons: 12
    },
    {
      id: 2,
      title: "Prompt Engineering",
      description: "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky z AI nástrojů.",
      level: "Středně pokročilý",
      duration: "3 týdny",
      lessons: 9
    },
    {
      id: 3,
      title: "AI nástroje v podnikání",
      description: "Implementace AI nástrojů pro zvýšení efektivity a ziskovosti vašeho podnikání.",
      level: "Pokročilý",
      duration: "6 týdnů",
      lessons: 18
    }
  ];
  
  const tutorials = [
    {
      id: 1,
      title: "Práce s ChatGPT",
      description: "Krok za krokem k efektivnímu využití ChatGPT pro každodenní úkoly.",
      category: "AI nástroje",
      duration: "45 minut"
    },
    {
      id: 2,
      title: "Základy Midjourney",
      description: "Jak vytvářet úžasné vizuály pomocí Midjourney - nástroje pro AI generování obrazů.",
      category: "Generativní AI",
      duration: "30 minut"
    },
    {
      id: 3,
      title: "Automatizace pomocí AI nástrojů",
      description: "Jak propojit různé AI nástroje a automatizovat rutinní činnosti.",
      category: "Produktivita",
      duration: "60 minut"
    }
  ];
  
  const guides = [
    {
      id: 1,
      title: "AI nástroje pro začátečníky",
      description: "Základní přehled dostupných AI nástrojů a jejich využití v každodenním životě.",
      category: "Základy AI"
    },
    {
      id: 2,
      title: "Generativní AI nástroje",
      description: "Přehled populárních nástrojů jako ChatGPT, Midjourney a DALL-E a jejich využití.",
      category: "Generativní AI"
    },
    {
      id: 3,
      title: "Jak vybrat správný AI nástroj",
      description: "Průvodce výběrem ideálních AI nástrojů pro vaše specifické potřeby.",
      category: "Výběr nástrojů"
    },
    {
      id: 4,
      title: "Etika a bezpečnost při práci s AI nástroji",
      description: "Důležité aspekty etiky a bezpečnosti při práci s umělou inteligencí.",
      category: "Etika AI"
    },
    {
      id: 5,
      title: "Budoucnost AI nástrojů",
      description: "Jak se budou vyvíjet AI nástroje v následujících letech a jak se na to připravit.",
      category: "Futurismus"
    }
  ];
  
  const resources = [
    {
      id: 1,
      title: "Katalog AI nástrojů",
      description: "Kompletní přehled dostupných AI nástrojů podle kategorií a případů použití.",
      type: "Databáze"
    },
    {
      id: 2,
      title: "AI nástroje - terminologie",
      description: "Slovník pojmů z oblasti AI nástrojů a aplikací umělé inteligence.",
      type: "Slovník"
    },
    {
      id: 3,
      title: "Bezpečnost práce s AI nástroji",
      description: "Principy a směrnice pro bezpečné využívání AI nástrojů v praxi.",
      type: "Dokument"
    }
  ];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12 bg-white">
        <div className="container">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Nástroje</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Vzdělávejte se v oblasti práce s AI nástroji prostřednictvím našich kurzů, návodů a průvodců</p>
          </div>
          
          <Tabs defaultValue="courses" className="mb-12">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="courses">Kurzy</TabsTrigger>
              <TabsTrigger value="tutorials">Návody</TabsTrigger>
              <TabsTrigger value="guides">Průvodce</TabsTrigger>
              <TabsTrigger value="resources">Zdroje</TabsTrigger>
            </TabsList>
            
            <TabsContent value="courses">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <GraduationCap size={16} />
                        <span>{course.level}</span>
                      </div>
                      <CardTitle>{course.title}</CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between text-sm">
                        <span>{course.duration}</span>
                        <span>{course.lessons} lekcí</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        variant="gradient"
                        className="w-full"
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
                  <Card key={tutorial.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <span>{tutorial.category}</span>
                        <span>•</span>
                        <span>{tutorial.duration}</span>
                      </div>
                      <CardTitle>{tutorial.title}</CardTitle>
                      <CardDescription>{tutorial.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button variant="gradient" className="w-full flex items-center justify-center gap-2">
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
                  <Card key={guide.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Book size={16} />
                        <span>{guide.category}</span>
                      </div>
                      <CardTitle>{guide.title}</CardTitle>
                      <CardDescription>{guide.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button variant="gradient" className="w-full flex items-center justify-center gap-2">
                        Číst průvodce
                        <ChevronRight size={16} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center mt-8 border border-slate-100">
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Potřebujete více informací o AI nástrojích?</h2>
                <p className="mb-4 sm:mb-6 text-gray-600">Máme k dispozici specializované průvodce pro různé oblasti využití AI nástrojů.</p>
                <Button variant="gradient">
                  Prozkoumat specializované průvodce
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="resources">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((resource) => (
                  <Card key={resource.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <span>{resource.type}</span>
                      </div>
                      <CardTitle>{resource.title}</CardTitle>
                      <CardDescription>{resource.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button 
                        variant="gradient" 
                        className="w-full flex items-center justify-center gap-2" 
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
            <h2 className="text-2xl font-bold mb-4">Chcete se naučit efektivně pracovat s AI nástroji?</h2>
            <p className="mb-6 text-gray-600">Nabízíme individuální konzultace a workshopy zaměřené na práci s AI nástroji přizpůsobené vašim potřebám.</p>
            <Button 
              variant="gradient"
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
