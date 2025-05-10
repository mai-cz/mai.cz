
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

interface CourseData {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
  lessons: number;
}

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const courseId = Number(id);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [course, setCourse] = useState<CourseData | null>(null);
  const [userProgress, setUserProgress] = useState(0);
  const [achievements, setAchievements] = useState<{title: string, description: string, icon: JSX.Element}[]>([]);

  // Mock data for course
  const courseData: Record<number, CourseData> = {
    1: {
      id: 1,
      title: "Základy umělé inteligence",
      description: "Úvod do AI pro úplné začátečníky. Naučíte se základní koncepty a terminologii.",
      level: "Začátečník",
      duration: "4 týdny",
      lessons: 12
    },
    2: {
      id: 2,
      title: "Prompt Engineering",
      description: "Jak efektivně komunikovat s jazykovými modely a získat nejlepší výsledky.",
      level: "Středně pokročilý",
      duration: "3 týdny",
      lessons: 9
    },
    3: {
      id: 3,
      title: "AI v podnikání",
      description: "Implementace AI řešení pro zvýšení efektivity a ziskovosti vašeho podnikání.",
      level: "Pokročilý",
      duration: "6 týdnů",
      lessons: 18
    }
  };

  // Mock lessons data
  const lessons = [
    { id: 1, title: "Úvod do umělé inteligence", duration: "20 min", isCompleted: true },
    { id: 2, title: "Historie AI", duration: "30 min", isCompleted: true },
    { id: 3, title: "Základní terminologie", duration: "25 min", isCompleted: true },
    { id: 4, title: "Typy učení", duration: "40 min", isCompleted: false },
    { id: 5, title: "Neuronové sítě", duration: "45 min", isCompleted: false },
    { id: 6, title: "Jazykové modely", duration: "35 min", isCompleted: false },
    { id: 7, title: "Computer vision", duration: "40 min", isCompleted: false },
    { id: 8, title: "Praktické použití AI", duration: "60 min", isCompleted: false },
    { id: 9, title: "Etika v AI", duration: "30 min", isCompleted: false },
    { id: 10, title: "Budoucnost AI", duration: "25 min", isCompleted: false },
    { id: 11, title: "AI a bezpečnost", duration: "35 min", isCompleted: false },
    { id: 12, title: "Závěrečný projekt", duration: "90 min", isCompleted: false }
  ];

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        const { data } = await supabase.auth.getSession();
        setIsAuthenticated(!!data.session);
        
        // If user is authenticated, calculate progress and achievements
        if (data.session) {
          // In a real app, fetch progress from DB
          const completedCount = lessons.filter(lesson => lesson.isCompleted).length;
          const progressPercentage = Math.round((completedCount / lessons.length) * 100);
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

        // Set course data
        if (courseData[courseId]) {
          setCourse(courseData[courseId]);
        } else {
          navigate("/academy");
        }
      } catch (error) {
        console.error("Error checking auth status:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [courseId, navigate]);

  // Listen for auth changes
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      data?.subscription?.unsubscribe();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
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

                    {/* Course roadmap */}
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold">Obsah kurzu</h2>
                      <div className="space-y-4">
                        {lessons.map((lesson, index) => (
                          <Card key={lesson.id} className={`border-l-4 ${lesson.isCompleted ? 'border-l-green-500' : 'border-l-gray-200'}`}>
                            <CardContent className="p-4 flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500">
                                  {index + 1}
                                </div>
                                <div>
                                  <h3 className="font-medium">{lesson.title}</h3>
                                  <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <Clock size={12} /> {lesson.duration}
                                  </p>
                                </div>
                              </div>
                              {lesson.isCompleted ? (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              ) : (
                                <Button size="sm">Zahájit</Button>
                              )}
                            </CardContent>
                          </Card>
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
