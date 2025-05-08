
import { articles } from "@/data/articles";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

const ContentSection = () => {
  // Pomocná funkce pro získání image URL podle indexu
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Učte se & Objevujte</h2>
          <p className="text-gray-600 text-lg">Návody a poznatky, které vám pomohou co nejlépe využít AI agenty</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {articles.map((article, index) => (
            <Link to={`/news/${article.id}`} key={article.id}>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col">
                <div className="aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 to-gray-900/70 z-10" />
                  <img 
                    src={getImageUrl(index)} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge 
                    className={`absolute top-4 left-4 font-medium z-20 ${
                      article.category === "Tutorial" 
                        ? "bg-agent-purple hover:bg-agent-purple/90" 
                        : "bg-agent-blue hover:bg-agent-blue/90"
                    }`}
                  >
                    {article.category === "Tutorial" ? "Návod" : "Článek"}
                  </Badge>
                </div>
                
                <CardContent className="p-4 sm:p-6 flex-grow">
                  <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 line-clamp-2 group-hover:text-agent-purple transition-colors">{article.title}</h3>
                  <p className="text-gray-600 line-clamp-3 leading-relaxed text-sm sm:text-base">{article.excerpt}</p>
                </CardContent>
                
                <CardFooter className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <FileText className="h-4 w-4 mr-1" />
                    <span>{article.readTime} min čtení</span>
                  </div>
                  <span className="text-sm text-gray-500">{article.date}</span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-10 sm:mt-14 text-center">
          <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-6 sm:px-8">
            Zobrazit všechny články
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
