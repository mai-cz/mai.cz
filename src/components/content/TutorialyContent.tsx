import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Video, Download, FileText, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type Tutorial = Tables<"tutorials">;

const TutorialyContent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  // Načítání dat ze Supabase
  useEffect(() => {
    const fetchTutorials = async () => {
      setLoading(true);
      try {
        const { data: tutorialsData, error: tutorialsError } = await supabase
          .from("tutorials")
          .select("*")
          .order("created_at", { ascending: false });

        if (tutorialsError) {
          console.error("Error fetching tutorials:", tutorialsError);
        } else {
          setTutorials(tutorialsData || []);
        }
      } catch (error) {
        console.error("Error fetching tutorials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTutorials();
  }, []);

  const filteredTutorials = tutorials.filter(tutorial =>
    searchTerm === "" ||
    tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutorial.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {tutorials.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">AI v Akci přichází brzy</h3>
          <p className="text-gray-600 mb-8">Pracujeme na praktických návodech krok za krokem</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { icon: Video, text: "Video návody" },
              { icon: Download, text: "Downloadable zdroje" },
              { icon: FileText, text: "Praktické příklady" }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-3 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-gray-500" />
                </div>
                <span className="text-sm text-gray-600 text-center">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné AI v Akci</h2>
              <p className="text-gray-600">Praktické návody pro rychlé osvojení</p>
            </div>
            <div className="w-full sm:w-80">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Hledat v AI v Akci..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
                />
              </div>
            </div>
          </div>
          
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden rounded-lg animate-pulse">
                  <div className="aspect-[16/10] bg-gray-200"></div>
                  <CardHeader className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-6 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : filteredTutorials.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné AI v Akci nenalezeny</h3>
              <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial, index) => (
                <Link key={tutorial.id} to={`/tutorialy/${tutorial.id}`} className="block">
                  <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                    <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                      <img 
                        src={tutorial.image_url}
                        alt={tutorial.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&w=600";
                        }}
                      />
                    </div>
                    
                    <CardHeader className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {tutorial.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="h-3 w-3" />
                          {tutorial.duration}
                        </div>
                      </div>
                      
                      <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                        {tutorial.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                        {tutorial.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TutorialyContent; 