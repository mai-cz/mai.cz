
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Newspaper, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const NewsPage = () => {
  const news = [
    {
      id: 1,
      title: "OpenAI představil novou verzi GPT-5",
      description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      date: "10. května 2025",
      category: "Nové technologie"
    },
    {
      id: 2,
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      date: "8. května 2025",
      category: "Regulace"
    },
    {
      id: 3,
      title: "Průlom v oblasti kvantového strojového učení",
      description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      date: "4. května 2025",
      category: "Výzkum"
    },
    {
      id: 4,
      title: "AI pomáhá v boji s klimatickou změnou",
      description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      date: "1. května 2025",
      category: "Životní prostředí"
    },
    {
      id: 5,
      title: "Umělá inteligence revolučně mění zdravotnictví",
      description: "Diagnostické systémy založené na AI dosahují přesnosti převyšující zkušené lékaře při rozpoznávání vzácných onemocnění.",
      date: "28. dubna 2025",
      category: "Zdravotnictví"
    }
  ];
  
  const featuredNews = news[0];
  const latestNews = news.slice(1);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky ze světa AI</h1>
            <p className="text-xl text-gray-600">Nejnovější zprávy a trendy z oblasti umělé inteligence</p>
          </div>
          
          {/* Featured News */}
          <Card className="mb-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3">
              <div className="lg:col-span-1 bg-gray-100 min-h-[300px] flex items-center justify-center">
                <Newspaper size={64} className="text-gray-400" />
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <span>{featuredNews.category}</span>
                  <span>•</span>
                  <span>{featuredNews.date}</span>
                </div>
                <h2 className="text-3xl font-bold mb-4">{featuredNews.title}</h2>
                <p className="text-gray-600 mb-6">{featuredNews.description}</p>
                <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                  Číst celý článek
                </Button>
              </div>
            </div>
          </Card>
          
          <h2 className="text-2xl font-bold mb-6">Nejnovější zprávy</h2>
          
          {/* Latest News */}
          <div className="space-y-6 mb-12">
            {latestNews.map((item) => (
              <div key={item.id}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <Button variant="outline" className="flex items-center gap-2 shrink-0">
                    Číst více
                    <ChevronRight size={16} />
                  </Button>
                </div>
                <Separator />
              </div>
            ))}
          </div>
          
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Buďte informováni</h2>
            <p className="mb-6 text-gray-600">Přihlaste se k odběru našeho zpravodaje a dostávejte nejnovější zprávy přímo do své e-mailové schránky.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Váš e-mail" 
                className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm" 
              />
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                Přihlásit se
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPage;
