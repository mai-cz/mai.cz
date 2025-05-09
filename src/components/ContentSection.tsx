
import { articles } from "@/data/articles";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

const ContentSection = () => {
  // Sample news data from NewsPage.tsx
  const news = [
    {
      id: "1",
      title: "OpenAI představil novou verzi GPT-5",
      description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
      date: "10. května 2025",
      category: "Nové technologie",
      readTime: 5,
      excerpt: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti."
    },
    {
      id: "2",
      title: "Česko zavádí regulační rámec pro umělou inteligenci",
      description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
      date: "8. května 2025",
      category: "Regulace",
      readTime: 8,
      excerpt: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů."
    },
    {
      id: "3",
      title: "Průlom v oblasti kvantového strojového učení",
      description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
      date: "4. května 2025",
      category: "Výzkum",
      readTime: 10,
      excerpt: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence."
    },
    {
      id: "4",
      title: "AI pomáhá v boji s klimatickou změnou",
      description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
      date: "1. května 2025",
      category: "Životní prostředí",
      readTime: 7,
      excerpt: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení."
    }
  ];

  // Helper function to get image URL based on index
  const getImageUrl = (index: number) => {
    const images = [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3"
    ];
    return images[index % images.length];
  };

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky & Aktuálně</h2>
          <p className="text-gray-600 text-lg">Nejnovější zprávy ze světa AI a technologií</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {news.map((item, index) => (
            <Link to={`/news/${item.id}`} key={item.id}>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col">
                <div className="aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 to-gray-900/70 z-10" />
                  <img 
                    src={getImageUrl(index)} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge 
                    className="absolute top-4 left-4 font-medium z-20 bg-agent-blue hover:bg-agent-blue/90"
                  >
                    {item.category}
                  </Badge>
                </div>
                
                <CardContent className="p-4 sm:p-6 flex-grow">
                  <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h3>
                  <p className="text-gray-600 line-clamp-3 leading-relaxed text-sm sm:text-base">{item.excerpt}</p>
                </CardContent>
                
                <CardFooter className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Newspaper className="h-4 w-4 mr-1" />
                    <span>{item.readTime} min čtení</span>
                  </div>
                  <span className="text-sm text-gray-500">{item.date}</span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-10 sm:mt-14 text-center">
          <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-6 sm:px-8">
            <Link to="/news" className="text-white no-underline">Zobrazit všechny novinky</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
