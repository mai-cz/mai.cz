import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Book, ChevronRight, Star, Award, BookOpen, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Course, Guide, Resource, Tutorial } from "@/types/academy";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { CourseCardSkeleton } from "@/components/academy/CourseCardSkeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { CourseForm } from "@/components/academy/CourseForm";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const AcademyPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAdmin } = useUserRoles();
  
  const [isLoading, setIsLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [courseFormOpen, setCourseFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Start the loading progress animation
        setLoadingProgress(10);
        
        // Fetch courses with their skills
        const { data: coursesData, error: coursesError } = await supabase
          .from('courses')
          .select('*, course_skills(id, course_id, skill, order_index)')
          .order('created_at', { ascending: false });
        
        if (coursesError) throw coursesError;
        
        setLoadingProgress(40);
        
        // Process courses to extract skills
        const processedCourses: Course[] = coursesData.map((course: any) => ({
          ...course,
          skills: course.course_skills?.map((skillObj: any) => skillObj.skill) || []
        }));
        
        setCourses(processedCourses);
        
        setLoadingProgress(60);
        
        // Fetch tutorials
        const { data: tutorialsData, error: tutorialsError } = await supabase
          .from('tutorials')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (tutorialsError) throw tutorialsError;
        setTutorials(tutorialsData);
        
        setLoadingProgress(75);
        
        // Fetch guides
        const { data: guidesData, error: guidesError } = await supabase
          .from('guides')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (guidesError) throw guidesError;
        setGuides(guidesData);
        
        setLoadingProgress(90);
        
        // Fetch resources
        const { data: resourcesData, error: resourcesError } = await supabase
          .from('resources')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (resourcesError) throw resourcesError;
        setResources(resourcesData as unknown as Resource[]);
        
        setLoadingProgress(100);
        
      } catch (error) {
        console.error('Error fetching data:', error);
        toast({
          title: "Chyba při načítání dat",
          description: "Nepodařilo se načíst data kurzů. Zkuste to prosím později.",
          variant: "destructive",
        });
        setLoadingProgress(100);
      } finally {
        // Small delay to show completed progress bar before removing loading state
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
      }
    };
    
    fetchData();
  }, [toast]);
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const renderSkeletons = (count: number) => {
    return Array(count).fill(0).map((_, index) => (
      <CourseCardSkeleton key={index} />
    ));
  };
  
  const handleCourseSubmit = async (data: any) => {
    if (editingCourse) {
      // update
      const { error } = await supabase.from('courses').update(data).eq('id', editingCourse.id);
      if (!error) {
        setCourses(courses => courses.map(c => c.id === editingCourse.id ? { ...c, ...data } : c));
      }
    } else {
      // create
      const { data: newCourse, error } = await supabase.from('courses').insert(data).select().single();
      if (!error && newCourse) {
        setCourses(courses => [newCourse, ...courses]);
      }
    }
    setCourseFormOpen(false);
    setEditingCourse(null);
  };
  
  const handleCourseDelete = async (id: string) => {
    if (window.confirm('Opravdu chcete smazat tento kurz?')) {
      const { error } = await supabase.from('courses').delete().eq('id', id);
      if (!error) {
        setCourses(courses => courses.filter(c => c.id !== id));
      }
    }
  };
  
  // Loading state with progress bar and skeletons for a better UX
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-16 bg-white">
          <div className="container max-w-7xl">
            <div className="mb-4">
              <Progress value={loadingProgress} className="h-1" />
              <p className="text-center text-sm text-gray-500 mt-2">Načítání obsahu ({loadingProgress}%)</p>
            </div>
            
            <div className="mb-16 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-4 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                <span className="text-base">🎓</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI Akademie</span>
              </div>
              <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Akademie</h1>
              <Skeleton className="h-5 w-3/4 mx-auto mb-4" />
            </div>
            
            <Tabs defaultValue="courses" className="mb-16">
              <TabsList className="grid w-full grid-cols-4 mb-8 bg-slate-50 border border-slate-100 rounded-lg overflow-hidden">
                <TabsTrigger value="courses" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Kurzy
                </TabsTrigger>
                <TabsTrigger value="tutorials" disabled className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Načítání...
                </TabsTrigger>
                <TabsTrigger value="guides" disabled className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                  <Book className="h-4 w-4 mr-2" />
                  Načítání...
                </TabsTrigger>
                <TabsTrigger value="resources" disabled className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                  <Award className="h-4 w-4 mr-2" />
                  Načítání...
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="courses">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {renderSkeletons(6)}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  // Original render content
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>AI Akademie – Kurzy a návody pro umělou inteligenci | MAI.cz</title>
        <meta name="description" content="Vzdělávejte se v oblasti umělé inteligence a automatizace prostřednictvím praktických kurzů, návodů a průvodců na MAI.cz." />
        <link rel="canonical" href="https://www.mai.cz/akademie" />
        <meta property="og:title" content="AI Akademie | MAI.cz" />
        <meta property="og:description" content="Vzdělávejte se v oblasti umělé inteligence prostřednictvím praktických kurzů a návodů." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/akademie" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Akademie | MAI.cz" />
        <meta name="twitter:description" content="Vzdělávejte se v oblasti umělé inteligence a automatizace." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
      </Helmet>
      <Navbar />
      <main className="flex-grow py-16 bg-white">
        <div className="container max-w-7xl">
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-4 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
              <span className="text-base">🎓</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">AI Akademie</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-800">AI Akademie</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Vzdělávejte se v oblasti umělé inteligence prostřednictvím našich kurzů, návodů a průvodců</p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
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
          
          <Tabs defaultValue="courses" className="mb-16">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="courses" className="py-3">
                <GraduationCap className="h-4 w-4 mr-2" />
                Kurzy
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="py-3">
                <BookOpen className="h-4 w-4 mr-2" />
                Návody
              </TabsTrigger>
              <TabsTrigger value="guides" className="py-3">
                <Book className="h-4 w-4 mr-2" />
                Průvodce
              </TabsTrigger>
              <TabsTrigger value="resources" className="py-3">
                <Award className="h-4 w-4 mr-2" />
                Zdroje
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="courses">
              <div className="mb-8 flex justify-end">
                <Button onClick={() => { setEditingCourse(null); setCourseFormOpen(true); }}>
                  + Přidat kurz
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {courses.map((course) => (
                  <Card key={course.id} className="relative">
                    <div className="w-full">
                      <AspectRatio ratio={16/9} className="bg-muted">
                        <img 
                          src={course.image_url} 
                          alt={course.title} 
                          className="w-full h-full object-cover"
                        />
                      </AspectRatio>
                    </div>
                    
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={`
                          ${course.level === "Začátečník" ? "bg-green-50 text-green-700 border-green-200" : 
                            course.level === "Středně pokročilý" ? "bg-blue-50 text-blue-700 border-blue-200" :
                            "bg-purple-50 text-purple-700 border-purple-200"}`}
                        >
                          {course.level}
                        </Badge>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                          <span className="text-xs font-medium">{course.rating}</span>
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                      <CardDescription className="mt-2">{course.description}</CardDescription>
                    </CardHeader>
                    
                    <CardContent className="pt-0 pb-3 flex-grow">
                      <div className="space-y-4">
                        <div className="text-sm">
                          <p className="text-gray-500 mb-2">Co se v kurzu naučíte:</p>
                          <ul className="space-y-1">
                            {course.skills?.map((skill: string, index: number) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3.5 w-3.5 text-agent-purple flex-shrink-0" />
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-gray-500">Lektor</p>
                            <p className="text-sm font-medium">{course.instructor}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Délka</p>
                            <p className="text-sm font-medium">{course.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Lekcí</p>
                            <p className="text-sm font-medium">{course.lessons}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Studentů</p>
                            <p className="text-sm font-medium">{course.students}+</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="pt-2 pb-5">
                      <Button 
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white"
                        onClick={() => navigate(`/akademie/kurz/${course.id}`)}
                      >
                        Zobrazit kurz
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="tutorials">
              <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-50 rounded-xl border border-slate-100 p-8 text-center">
                <BookOpen className="h-10 w-10 text-agent-purple mb-4" />
                <h2 className="text-2xl font-bold mb-2">Návody budou brzy spuštěny</h2>
                <p className="text-gray-600 mb-4 max-w-md">Zanechte nám svůj email a dáme vám vědět, jakmile budou návody dostupné.</p>
                <WaitingListForm />
              </div>
            </TabsContent>
            
            <TabsContent value="guides">
              <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-50 rounded-xl border border-slate-100 p-8 text-center">
                <Book className="h-10 w-10 text-agent-purple mb-4" />
                <h2 className="text-2xl font-bold mb-2">Průvodce budou brzy spuštěny</h2>
                <p className="text-gray-600 mb-4 max-w-md">Zanechte nám svůj email a dáme vám vědět, jakmile budou průvodce dostupné.</p>
                <WaitingListForm />
              </div>
            </TabsContent>
            
            <TabsContent value="resources">
              <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-50 rounded-xl border border-slate-100 p-8 text-center">
                <Award className="h-10 w-10 text-agent-purple mb-4" />
                <h2 className="text-2xl font-bold mb-2">Zdroje budou brzy spuštěny</h2>
                <p className="text-gray-600 mb-4 max-w-md">Zanechte nám svůj email a dáme vám vědět, jakmile budou zdroje dostupné.</p>
                <WaitingListForm />
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="bg-slate-50 rounded-lg p-8 text-center border border-slate-100">
            <h2 className="text-2xl font-bold mb-4">Chcete personalizované vzdělávání?</h2>
            <p className="mb-6 text-gray-600">Nabízíme individuální konzultace a workshopy přizpůsobené vašim potřebám.</p>
            <Button asChild className="bg-slate-800 hover:bg-slate-700 text-white">
              <Link to="/kontakt">Zjistit více</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <CourseForm
        open={courseFormOpen}
        onOpenChange={setCourseFormOpen}
        course={editingCourse || undefined}
        onSubmit={handleCourseSubmit}
      />
    </div>
  );
};

function WaitingListForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  if (submitted) {
    return <div className="text-green-600 font-medium mt-2">Děkujeme! Jakmile sekce spustíme, dáme vám vědět.</div>;
  }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-xs mx-auto">
      <input
        type="email"
        required
        placeholder="Váš email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border border-slate-200 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-agent-purple"
      />
      <Button type="submit" className="bg-agent-purple text-white px-6">Zapsat se</Button>
    </form>
  );
}

export default AcademyPage;
