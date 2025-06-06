import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Clock, Users, Star, Play, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";

type Course = Tables<"courses">;

const AkademieContent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  // Načítání dat ze Supabase
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const { data: coursesData, error: coursesError } = await supabase
          .from("courses")
          .select("*")
          .order("created_at", { ascending: false });

        if (coursesError) {
          console.error("Error fetching courses:", coursesError);
        } else {
          setCourses(coursesData || []);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course =>
    searchTerm === "" ||
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dostupné kurzy</h2>
          <p className="text-gray-600">Rozviňte své dovednosti s našimi odbornými kurzy</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search for Courses */}
          <div className="w-full sm:w-80">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Hledat v kurzech..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 border-gray-300 rounded-lg focus:border-gray-400 focus:ring-gray-400"
              />
            </div>
          </div>
          <Button variant="outline" size="lg" asChild className="rounded-lg hover:bg-gray-50 transition-all duration-300 whitespace-nowrap">
            <Link to="/akademie">
              Všechny kurzy
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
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
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Žádné kurzy nenalezeny</h3>
          <p className="text-gray-600">Zkuste upravit vyhledávací výraz nebo se vraťte později</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <Link key={course.id} to={`/akademie/kurz/${course.id}`} className="block">
              <Card className="group overflow-hidden rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden">
                  <img 
                    src={course.image_url}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&w=600";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="h-6 w-6 text-gray-700 ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {course.level}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg line-clamp-2 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-gray-600 leading-relaxed mt-2">
                    {course.description}
                  </CardDescription>
                  
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span className="font-medium">{course.students}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">⭐</span>
                        <span className="font-medium">{course.rating}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 font-medium">
                      {course.instructor}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AkademieContent; 