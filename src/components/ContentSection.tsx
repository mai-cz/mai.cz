
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Newspaper, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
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
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-agent-purple/10 to-agent-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-12 -left-12 w-36 h-36 bg-gradient-to-tr from-agent-orange/10 to-agent-red/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 text-agent-purple mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Nejnovější trendy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Novinky & Aktuálně</h2>
          <p className="text-gray-600 text-lg">Objevte nejnovější zprávy ze světa AI a technologií</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {news.map((item, index) => (
            <Link to={`/news/${item.id}`} key={item.id} className="group">
              <Card className="overflow-hidden border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl rounded-xl">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 to-gray-900/70 z-10" />
                  <img 
                    src={getImageUrl(index)} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge 
                    className="absolute top-4 left-4 font-medium z-20 bg-agent-blue hover:bg-agent-blue/90 text-white shadow-md"
                  >
                    {item.category}
                  </Badge>
                  
                  <div className="absolute bottom-4 right-4 z-20">
                    <div className="flex items-center text-xs text-white bg-black/30 px-2 py-1 rounded-full backdrop-blur-md">
                      <Newspaper className="h-3 w-3 mr-1" />
                      <span>{item.readTime} min čtení</span>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-5 sm:p-6 flex-grow">
                  <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 line-clamp-2 group-hover:text-agent-purple transition-colors">{item.title}</h3>
                  <p className="text-gray-600 line-clamp-2 leading-relaxed text-sm sm:text-base">{item.excerpt}</p>
                </CardContent>
                
                <CardFooter className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm text-gray-500">{item.date}</span>
                    <span className="text-agent-purple font-medium text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                      Číst více
                      <ArrowRight className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-14 sm:mt-16 text-center">
          <Link to="/news">
            <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-8 py-6 rounded-xl shadow-md hover:shadow-lg transition-all group">
              <span>Zobrazit všechny novinky</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
