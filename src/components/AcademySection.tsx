
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Star, Book, Calendar, Clock, ChevronRight, ArrowRight, CheckCircle, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { Course, Guide } from "@/types/academy";
import { useToast } from "@/hooks/use-toast";

const AcademySection = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(true);
  const [featuredCourse, setFeaturedCourse] = useState<Course | null>(null);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [studyMaterials, setStudyMaterials] = useState<Guide[]>([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Fetch featured course (first course)
        const { data: featuredData, error: featuredError } = await supabase
          .from('courses')
          .select('*, course_skills(skill)')
          .order('students', { ascending: false })
          .limit(1)
          .single();
          
        if (featuredError) throw featuredError;
        
        // Process featured course to extract skills
        const featuredWithSkills = { 
          ...featuredData, 
          skills: featuredData.course_skills?.map((skillObj: any) => skillObj.skill) || [] 
        };
        delete featuredWithSkills.course_skills;
        setFeaturedCourse(featuredWithSkills);
        
        // Fetch recommended courses (next 3 courses)
        const { data: coursesData, error: coursesError } = await supabase
          .from('courses')
          .select('*, course_skills(skill)')
          .order('students', { ascending: false })
          .range(1, 3);
          
        if (coursesError) throw coursesError;
        
        // Process recommended courses
        const processedCourses = coursesData.map((course) => {
          const courseCopy = { ...course };
          courseCopy.skills = course.course_skills?.map((skillObj: any) => skillObj.skill) || [];
          delete courseCopy.course_skills;
          return courseCopy;
        });
        
        setRecommendedCourses(processedCourses);
        
        // Fetch study materials (guides)
        const { data: guidesData, error: guidesError } = await supabase
          .from('guides')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(4);
          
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
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
        </div>
      </section>
    );
  }
  
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header with clean styling */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
            <GraduationCap className="h-4 w-4 text-agent-purple" />
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-800">
            Rozšiřte své znalosti v oblasti AI
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Získejte certifikované vzdělání v oblasti umělé inteligence od předních odborníků z praxe
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Certifikované kurzy</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Praktické dovednosti</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-agent-purple" />
              <span className="text-gray-700">Expertní lektoři</span>
            </div>
          </div>
        </div>

        {/* Featured course with clean card design */}
        <div className="mb-10 rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            <div className="md:col-span-3 h-48 md:h-64">
              <div className="relative h-full">
                <img 
                  src={featuredCourse.image_url} 
                  alt={featuredCourse.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center p-6">
                  <div className="text-white max-w-lg">
                    <Badge className="mb-2 bg-white text-gray-800 hover:bg-gray-100">
                      Kurz
                    </Badge>
                    <h3 className="text-xl md:text-2xl font-bold mb-1">{featuredCourse.title}</h3>
                    <p className="text-white/90 mb-3 text-sm hidden sm:block line-clamp-2">{featuredCourse.description}</p>
                    <div className="hidden sm:flex items-center gap-4 mb-3">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <Avatar key={i} className="border-2 border-white w-6 h-6">
                            <AvatarFallback className="bg-gray-200 text-gray-700 text-xs">
                              {String.fromCharCode(64 + i)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-xs text-white/90">Přidejte se k {featuredCourse.students}+ studentům</span>
                    </div>
                    <Button 
                      onClick={() => navigate(`/academy/${featuredCourse.id}`)}
                      className="bg-white text-gray-800 hover:bg-gray-100 text-sm py-1 px-3 h-auto"
                    >
                      Zobrazit kurz
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 p-4 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm font-medium ml-1 text-gray-700">{featuredCourse.rating}/5</span>
                  </div>
                  <Badge variant="outline" className="font-medium text-xs bg-green-50 text-green-700 border-green-200">{featuredCourse.level}</Badge>
                </div>
                
                <div className="space-y-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-agent-purple" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Délka kurzu</p>
                      <p className="font-medium text-sm">{featuredCourse.duration}, {featuredCourse.lessons} lekcí</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                      <BookOpen className="h-4 w-4 text-agent-purple" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Obsah kurzu</p>
                      <p className="font-medium text-sm">Video lekce, materiály, kvízy</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8 border border-gray-100">
                      <AvatarFallback className="bg-slate-100 text-gray-700 text-xs">
                        {featuredCourse.instructor.split(' ').map(name => name[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-xs">Lektor: {featuredCourse.instructor}</p>
                      <p className="text-xs text-gray-500">AI Expert</p>
                    </div>
                  </div>
                  <Link to={`/academy/${featuredCourse.id}`} className="text-agent-purple text-xs font-medium flex items-center hover:underline">
                    Více informací
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended courses with clean card design */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                <Book className="h-4 w-4 text-agent-purple" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Doporučené kurzy</h3>
            </div>
            <Link to="/academy" className="text-agent-purple font-medium text-sm flex items-center hover:underline">
              Zobrazit vše
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white">
                <div className="bg-white border-b border-gray-100 p-4">
                  <div className="flex justify-between items-start mb-4">
                    <Badge className={`
                      ${course.level === "Začátečník" ? "bg-green-50 border-green-200 text-green-700" : 
                        course.level === "Středně pokročilý" ? "bg-amber-50 border-amber-200 text-amber-700" :
                        "bg-red-50 border-red-200 text-red-700"} 
                      `}
                    >
                      {course.level}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{course.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2 text-gray-800">{course.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">{course.description}</p>
                </div>
                
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500">Lekce</span>
                      <span className="font-medium">{course.lessons} lekcí</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500">Délka</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500">Lektor</span>
                      <span className="font-medium line-clamp-1">{course.instructor}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500">Studenti</span>
                      <span className="font-medium">{course.students}+</span>
                    </div>
                  </div>
                  
                  <Button 
                    variant="gradient"
                    onClick={() => navigate(`/academy/${course.id}`)}
                    className="w-full"
                  >
                    Zobrazit detail kurzu
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Resources section with clean card styling */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-agent-purple" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Studijní materiály</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {studyMaterials.map((material) => (
              <Link to={`/guides/${material.id}`} key={material.id} className="group">
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-3">
                    <Badge variant="outline" className="text-xs text-amber-700 border-amber-200 bg-amber-50">
                      {material.category}
                    </Badge>
                  </div>
                  <h4 className="font-bold mb-2 group-hover:text-agent-purple transition-colors">{material.title}</h4>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{material.description}</p>
                  <div className="mt-auto pt-2 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" /> 
                      {new Date(material.created_at).toLocaleDateString('cs-CZ', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {Math.floor(Math.random() * 10) + 5} min
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Call to action with clean design */}
        <div className="bg-slate-50 rounded-xl p-6 text-center border border-slate-100">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-3 border border-gray-100">
              <Award className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">Certifikované vzdělání</span>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gray-800">Začněte svou vzdělávací cestu v oblasti umělé inteligence</h2>
            <p className="mb-6 text-gray-600">
              Vyberte si z široké nabídky kurzů, průvodců a materiálů připravených předními odborníky v oboru AI.
            </p>
            <Button 
              onClick={() => navigate('/academy')} 
              variant="gradient"
              className="mx-auto px-6 flex items-center gap-2"
            >
              <span>Prozkoumat celou Akademii</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
