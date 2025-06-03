import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Star, Book, Clock, ChevronRight, ArrowRight, CheckCircle, Award, Users, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { Course, Guide, ExtendedCourse } from "@/types/academy";
import { useToast } from "@/hooks/use-toast";

const AcademySection = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(true);
  const [featuredCourse, setFeaturedCourse] = useState<ExtendedCourse | null>(null);
  const [recommendedCourses, setRecommendedCourses] = useState<ExtendedCourse[]>([]);
  const [studyMaterials, setStudyMaterials] = useState<Guide[]>([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Fetch featured course (first course)
        const { data: featuredData, error: featuredError } = await supabase
          .from('courses')
          .select('*, course_skills(id, course_id, skill, order_index)')
          .order('students', { ascending: false })
          .limit(1)
          .single();
          
        if (featuredError) throw featuredError;
        
        // Process featured course to extract skills
        const processedFeaturedCourse: ExtendedCourse = {
          ...featuredData,
          skills: featuredData.course_skills?.map((skillObj: any) => skillObj.skill) || [],
          modules: [] // Initialize empty modules array
        };
        
        setFeaturedCourse(processedFeaturedCourse);
        
        // Fetch recommended courses (next 2 courses)
        const { data: coursesData, error: coursesError } = await supabase
          .from('courses')
          .select('*, course_skills(id, course_id, skill, order_index)')
          .order('students', { ascending: false })
          .range(1, 2);
          
        if (coursesError) throw coursesError;
        
        // Process recommended courses
        const processedCourses: ExtendedCourse[] = coursesData.map((course: any) => ({
          ...course,
          skills: course.course_skills?.map((skillObj: any) => skillObj.skill) || [],
          modules: [] // Initialize empty modules array
        }));
        
        setRecommendedCourses(processedCourses);
        
        // Fetch study materials (guides)
        const { data: guidesData, error: guidesError } = await supabase
          .from('guides')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3);
          
        if (guidesError) throw guidesError;
        setStudyMaterials(guidesData);
        
      } catch (error) {
        console.error('Error fetching academy data:', error);
        toast({
          title: "Chyba při načítání dat",
          description: "Nepodařilo se načíst data akademie. Zkuste to prosím později.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [toast]);
  
  if (isLoading || !featuredCourse) {
    return (
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
        </div>
      </section>
    );
  }
  
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Subtle background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-agent-purple/5 to-agent-blue/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-tr from-agent-orange/5 to-agent-red/5 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white shadow-sm mb-6 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-agent-purple to-agent-blue flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-black">
            Ovládněte AI dříve, než to bude naopak
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Kurzy a materiály od předních odborníků z praxe. Získejte certifikace a praktické dovednosti pro úspěch v AI éře.
          </p>

          {/* Key benefits */}
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-gray-700">Certifikované kurzy</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-gray-700">Praktické projekty</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-gray-700">Expertní lektoři</span>
            </div>
          </div>
        </div>

        {/* Featured course showcase */}
        <div className="mb-16">
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
              {/* Course image */}
              <div className="lg:col-span-3 relative h-64 lg:h-80">
                <img 
                  src={featuredCourse.image_url} 
                  alt={featuredCourse.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
                
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 cursor-pointer group">
                    <Play className="h-6 w-6 text-white ml-1 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                
                {/* Course badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white text-gray-900 font-medium shadow-sm">
                    Doporučený kurz
                  </Badge>
                </div>
              </div>
              
              {/* Course details */}
              <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 leading-tight">{featuredCourse.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{featuredCourse.description}</p>
                  
                  {/* Course stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center bg-slate-50 rounded-xl p-3">
                      <div className="text-lg font-bold text-gray-900">{featuredCourse.lessons}</div>
                      <div className="text-xs text-gray-500">lekcí</div>
                    </div>
                    <div className="text-center bg-slate-50 rounded-xl p-3">
                      <div className="text-lg font-bold text-gray-900">{featuredCourse.students}+</div>
                      <div className="text-xs text-gray-500">studentů</div>
                    </div>
                  </div>
                  
                  {/* Rating and level */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm font-medium ml-2 text-gray-700">{featuredCourse.rating}/5</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-0">{featuredCourse.level}</Badge>
                  </div>
                </div>
                
                {/* Instructor info */}
                <div className="border-t border-slate-100 pt-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-slate-100">
                      <AvatarFallback className="bg-gradient-to-r from-agent-purple to-agent-blue text-white text-sm font-medium">
                        {featuredCourse.instructor.split(' ').map(name => name[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{featuredCourse.instructor}</p>
                      <p className="text-sm text-gray-500">AI Expert & Lektor</p>
                    </div>
                  </div>
                </div>
                
                {/* CTA button */}
                <Button 
                  onClick={() => navigate(`/akademie/kurz/${featuredCourse.id}`)}
                  variant="gradient"
                  className="w-full group"
                >
                  <span>Začít kurz</span>
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended courses */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Další kurzy</h3>
            <Link to="/akademie" className="text-agent-purple font-medium flex items-center hover:underline group">
              Zobrazit vše
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendedCourses.map((course) => (
              <Card key={course.id} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm bg-white group-hover:bg-agent-blue/10">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <Badge className={`
                      ${course.level === "Začátečník" ? "bg-green-100 text-green-800 border-0" : 
                        course.level === "Středně pokročilý" ? "bg-amber-100 text-amber-800 border-0" :
                        "bg-red-100 text-red-800 border-0"} 
                      `}
                    >
                      {course.level}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{course.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-bold mb-2 line-clamp-2 text-gray-900 transition-colors">{course.title}</h4>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4 transition-colors">{course.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students}+ studentů</span>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline"
                    onClick={() => navigate(`/akademie/kurz/${course.id}`)}
                    className="w-full transition-colors group-hover:bg-agent-blue group-hover:text-white group-hover:border-agent-blue"
                  >
                    Zobrazit kurz
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Study materials */}
        {studyMaterials.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-agent-purple to-agent-blue flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Studijní materiály</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {studyMaterials.map((material) => (
                <Link to={`/guides/${material.id}`} key={material.id} className="group">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:bg-agent-blue/10 transition-all duration-300 h-full">
                    <div className="mb-4">
                      <Badge variant="outline" className="text-xs text-amber-700 border-amber-200 bg-amber-50">
                        {material.category}
                      </Badge>
                    </div>
                    <h4 className="font-bold mb-2 transition-colors line-clamp-2">{material.title}</h4>
                    <p className="text-sm text-gray-600 line-clamp-3">{material.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
        
        {/* Call to action */}
        <div className="text-center">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 mb-6">
              <Award className="h-5 w-5 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">Získejte certifikaci</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Připraveni na budoucnost s AI?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Objevte kompletní nabídku kurzů, průvodců a materiálů. Začněte svou cestu k AI expertize ještě dnes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('/akademie')} 
                variant="gradient"
                className="px-8 py-3 text-base group"
              >
                <span>Prozkoumat Akademii</span>
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline"
                className="px-8 py-3 text-base hover:border-agent-purple hover:text-agent-purple transition-colors"
              >
                Zdarma pro začátečníky
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
