
import { articles } from "@/data/articles";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const ContentSection = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container">
        <h2 className="text-3xl font-bold mb-2">Learn & Explore</h2>
        <p className="text-gray-600 mb-10">Tutorials and insights to help you get the most out of AI agents</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 to-gray-900/60" />
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <Badge 
                  className={`absolute top-4 left-4 ${
                    article.category === "Tutorial" 
                      ? "bg-agent-purple hover:bg-agent-purple/90" 
                      : "bg-agent-blue hover:bg-agent-blue/90"
                  }`}
                >
                  {article.category}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 line-clamp-3">{article.excerpt}</p>
              </CardContent>
              
              <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <FileText className="h-4 w-4 mr-1" />
                  <span>{article.readTime} min read</span>
                </div>
                <span className="text-sm text-gray-500">{article.date}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <Button className="bg-gray-800 hover:bg-gray-700">View All Articles</Button>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
