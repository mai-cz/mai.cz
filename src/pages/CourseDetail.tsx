
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  Lock, 
  BookOpen, 
  Clock, 
  Trophy, 
  Star,
  Award 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Course, CourseLesson, CourseModule, CourseSkill } from "@/types/academy";
import { CourseDetailSkeleton } from "@/components/academy/CourseDetailSkeleton";

interface ExtendedCourseModule extends CourseModule {
  lessons: CourseLesson[];
}

interface ExtendedCourse extends Omit<Course, 'skills'> {
  modules: ExtendedCourseModule[];
  skills: CourseSkill[];
}

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [course, setCourse] = useState<ExtendedCourse | null>(null);
  const [userProgress, setUserProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<{title: string, description: string, icon: JSX.Element}[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        setLoadingProgress(10);
        const { data } = await supabase.auth.getSession();
        setIsAuthenticated(!!data.session);
        
        setLoadingProgress(20);
        // Fetch the course data
        if (id) {
          const { data: courseData, error: courseError } = await supabase
            .from('courses')
            .select('*')
            .eq('id', id)
            .single();
            
          if (courseError) throw courseError;
          
          setLoadingProgress(40);
          // Fetch course skills
          const { data: skillsData, error: skillsError } = await supabase
            .from('course_skills')
            .select('*')
            .eq('course_id', id)
            .order('order_index');
            
          if (skillsError) throw skillsError;
          
          setLoadingProgress(60);
          // Fetch course modules
          const { data: modulesData, error: modulesError } = await supabase
            .from('course_modules')
            .select('*')
            .eq('course_id', id)
            .order('order_index');
            
          if (modulesError) throw modulesError;
          
          setLoadingProgress(75);
          // Fetch all lessons for this course's modules
          const extendedModules: ExtendedCourseModule[] = [];
          
          for (const module of modulesData) {
            const { data: lessonsData, error: lessonsError } = await supabase
              .from('course_lessons')
              .select('*')
              .eq('module_id', module.id)
              .order('order_index');
              
            if (lessonsError) throw lessonsError;
            
            extendedModules.push({
              ...module,
              lessons: lessonsData
            });
            
            setLoadingProgress(loadingProgress => Math.min(loadingProgress + 5, 90));
          }
          
          // Combine all data into extended course object
          const extendedCourse: ExtendedCourse = {
            ...courseData,
            skills: skillsData,
            modules: extendedModules
          };
          
          setCourse(extendedCourse);
          
          setLoadingProgress(95);
          // If user is authenticated, calculate progress and achievements
          if (data.session) {
            // Mock progress data - in a real app, fetch from DB
            // First 3 lessons of the first module are completed
            const firstModuleLessons = extendedModules[0]?.lessons || [];
            const completedLessonIds = firstModuleLessons
              .slice(0, Math.min(3, firstModuleLessons.length))
              .map(lesson => lesson.id);
              
            setCompletedLessons(completedLessonIds);
            
            // Count total lessons
            const totalLessons = extendedModules.reduce(
              (sum, module) => sum + module.lessons.length, 
              0
            );
            
            // Calculate progress percentage
            const progressPercentage = Math.round((completedLessonIds.length / totalLessons) * 100);
            setUserProgress(progressPercentage);
            
            // Add mock achievements
            setAchievements([
              {
                title: "První krok",
                description: "Dokončili jste první lekci",
                icon: <CheckCircle className="h-6 w-6 text-green-500" />
              },
              {
                title: "Na dobré cestě",
                description: "Dokončili jste 25% kurzu",
                icon: <Star className="h-6 w-6 text-yellow-500" />
              }
            ]);
          }
        }
        setLoadingProgress(100);
      } catch (error) {
        console.error("Error fetching course:", error);
        toast({
          title: "Chyba při načítání kurzu",
          description: "Nepodařilo se načíst data kurzu. Zkuste to prosím později.",
          variant: "destructive",
        });
        navigate("/academy");
      } finally {
        // Small delay to show completed progress bar before removing loading state
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
      }
    };

    checkAuth();
  }, [id, navigate, toast]);

  // Listen for auth changes
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      data?.subscription?.unsubscribe();
    };
  }, []);

  const handleLessonClick = (lessonId: string) => {
    // In a real app, you would update the user's progress in the database
    // For now, just toggle the lesson completion status
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
    
    // Recalculate progress
    if (course) {
      const totalLessons = course.modules.reduce(
        (sum, module) => sum + module.lessons.length, 
        0
      );
      const newProgress = Math.round(((completedLessons.length + 1) / totalLessons) * 100);
      setUserProgress(newProgress);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <div className="mb-4">
              <Progress value={loadingProgress} className="h-1" />
              <p className="text-center text-sm text-gray-500 mt-2">Načítání kurzu ({loadingProgress}%)</p>
            </div>
            <CourseDetailSkeleton />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container">
          {course && (
            <>
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-agent-purple">{course.level}</Badge>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock size={14} /> {course.duration}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <BookOpen size={14} /> {course.lessons} lekcí
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                <p className="text-lg text-gray-600">{course.description}</p>
              </div>

              {isAuthenticated ? (
                // Content for authenticated users
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Main course content */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Progress section */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Váš pokrok</CardTitle>
                        <CardDescription>Sledujte svůj postup kurzem</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Dokončeno</span>
                            <span className="font-medium">{userProgress}%</span>
                          </div>
                          <Progress value={userProgress} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Course modules and lessons */}
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold">Obsah kurzu</h2>
                      <div className="space-y-6">
                        {course.modules.map((module) => (
                          <div key={module.id} className="space-y-4">
                            <h3 className="text-xl font-semibold">{module.title}</h3>
                            {module.description && (
                              <p className="text-gray-600">{module.description}</p>
                            )}
                            
                            <div className="space-y-3">
                              {module.lessons.map((lesson) => (
                                <Card 
                                  key={lesson.id} 
                                  className={`border-l-4 ${completedLessons.includes(lesson.id) ? 'border-l-green-500' : 'border-l-gray-200'}`}
                                >
                                  <CardContent className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500">
                                        {lesson.order_index + 1}
                                      </div>
                                      <div>
                                        <h3 className="font-medium">{lesson.title}</h3>
                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                          <Clock size={12} /> {lesson.duration_minutes} min
                                        </p>
                                      </div>
                                    </div>
                                    {completedLessons.includes(lesson.id) ? (
                                      <CheckCircle className="h-5 w-5 text-green-500" />
                                    ) : (
                                      <Button 
                                        size="sm"
                                        onClick={() => handleLessonClick(lesson.id)}
                                      >
                                        Zahájit
                                      </Button>
                                    )}
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Achievements card */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-yellow-500" /> Úspěchy
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            {achievement.icon}
                            <div>
                              <h4 className="font-medium">{achievement.title}</h4>
                              <p className="text-sm text-gray-500">{achievement.description}</p>
                            </div>
                          </div>
                        ))}
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg opacity-40">
                          <Award className="h-6 w-6 text-agent-purple" />
                          <div>
                            <h4 className="font-medium">Expert v oboru</h4>
                            <p className="text-sm text-gray-500">Dokončete celý kurz</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Course info card */}
                    <Card>
                      <CardHeader>
                        <CardTitle>O kurzu</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Co se naučíte:</h4>
                          <ul className="space-y-1">
                            {course.skills.map((skillItem) => (
                              <li key={skillItem.id} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-agent-purple flex-shrink-0" />
                                <span className="text-sm">{skillItem.skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="pt-3 border-t border-gray-100">
                          <p className="text-sm font-medium">Lektor: {course.instructor}</p>
                          <p className="text-sm text-gray-500">Expertní znalosti v oblasti AI</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Next steps card */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Další kroky</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button className="w-full bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                          Pokračovat v kurzu
                        </Button>
                        <Button variant="outline" className="w-full">
                          Stáhnout materiály
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ) : (
                // Locked content for non-authenticated users
                <Card className="border-none shadow-xl bg-gradient-to-r from-gray-50 to-gray-100 p-8 text-center max-w-2xl mx-auto">
                  <CardContent className="flex flex-col items-center py-12">
                    <div className="w-20 h-20 bg-agent-purple/10 rounded-full flex items-center justify-center mb-6">
                      <Lock className="h-10 w-10 text-agent-purple" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Obsah pouze pro registrované uživatele</h2>
                    <p className="text-gray-600 mb-8 max-w-md">
                      Tento kurz je dostupný pouze pro registrované uživatele. Zaregistrujte se zdarma a získejte přístup ke všem kurzům.
                    </p>
                    <div className="space-x-4">
                      <Button 
                        onClick={() => navigate("/registrace")}
                        className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 px-6"
                      >
                        Registrovat se zdarma
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => navigate("/prihlaseni")}
                        className="border-purple-200 hover:border-agent-purple/50 hover:bg-agent-purple/5"
                      >
                        Přihlásit se
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CourseDetail;
