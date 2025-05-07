
import { articles } from "@/data/articles";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const ContentSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">Učte se & Objevujte</h2>
          <p className="text-gray-600 text-lg">Návody a poznatky, které vám pomohou co nejlépe využít AI agenty</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
              <div className="aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 to-gray-900/70" />
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <Badge 
                  className={`absolute top-4 left-4 font-medium ${
                    article.category === "Tutorial" 
                      ? "bg-agent-purple hover:bg-agent-purple/90" 
                      : "bg-agent-blue hover:bg-agent-blue/90"
                  }`}
                >
                  {article.category === "Tutorial" ? "Návod" : "Článek"}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-3 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 line-clamp-3 leading-relaxed">{article.excerpt}</p>
              </CardContent>
              
              <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <FileText className="h-4 w-4 mr-1" />
                  <span>{article.readTime} min čtení</span>
                </div>
                <span className="text-sm text-gray-500">{article.date}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-14 text-center">
          <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white font-medium px-8">
            Zobrazit všechny články
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
