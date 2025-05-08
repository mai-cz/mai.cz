
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Book, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GuidesPage = () => {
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
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-8 sm:py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Průvodce světem AI</h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">Objevte fascinující svět umělé inteligence, jejích možností a budoucích směrů vývoje</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {guides.map((guide) => (
              <Card key={guide.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Book size={16} />
                    <span>{guide.category}</span>
                  </div>
                  <CardTitle>{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                    Číst průvodce
                    <ChevronRight size={16} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 sm:p-8 text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Potřebujete více informací?</h2>
            <p className="mb-4 sm:mb-6 text-gray-600">Máme k dispozici specializované průvodce pro různé oblasti využití umělé inteligence.</p>
            <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
              Prozkoumat specializované průvodce
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GuidesPage;
