
import { useEffect, useState, useCallback } from "react";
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

const AcademyPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [activeTab, setActiveTab] = useState("courses");
  
  const fetchCoursesData = useCallback(async () => {
    try {
      setLoadingProgress(10);
      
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
      return true;
    } catch (error) {
      console.error('Error fetching courses:', error);
      return false;
    }
  }, []);
  
  const fetchTutorialsData = useCallback(async () => {
    if (tutorials.length > 0) return true; // Only fetch if not loaded
    
    try {
      setLoadingProgress((prev) => Math.max(prev, 60));
      
      const { data: tutorialsData, error: tutorialsError } = await supabase
        .from('tutorials')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (tutorialsError) throw tutorialsError;
      setTutorials(tutorialsData);
      
      setLoadingProgress((prev) => Math.max(prev, 75));
      return true;
    } catch (error) {
      console.error('Error fetching tutorials:', error);
      return false;
    }
  }, [tutorials.length]);
  
  const fetchGuidesData = useCallback(async () => {
    if (guides.length > 0) return true; // Only fetch if not loaded
    
    try {
      setLoadingProgress((prev) => Math.max(prev, 80));
      
      const { data: guidesData, error: guidesError } = await supabase
        .from('guides')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (guidesError) throw guidesError;
      setGuides(guidesData);
      
      setLoadingProgress((prev) => Math.max(prev, 90));
      return true;
    } catch (error) {
      console.error('Error fetching guides:', error);
      return false;
    }
  }, [guides.length]);
  
  const fetchResourcesData = useCallback(async () => {
    if (resources.length > 0) return true; // Only fetch if not loaded
    
    try {
      setLoadingProgress((prev) => Math.max(prev, 95));
      
      const { data: resourcesData, error: resourcesError } = await supabase
        .from('resources')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (resourcesError) throw resourcesError;
      setResources(resourcesData);
      
      setLoadingProgress(100);
      return true;
    } catch (error) {
      console.error('Error fetching resources:', error);
      return false;
    }
  }, [resources.length]);
  
  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
    
    // Load data for the selected tab if not already loaded
    const loadTabData = async () => {
      switch(value) {
        case 'tutorials':
          fetchTutorialsData();
          break;
        case 'guides':
          fetchGuidesData();
          break;
        case 'resources':
          fetchResourcesData();
          break;
      }
    };
    
    loadTabData();
  }, [fetchTutorialsData, fetchGuidesData, fetchResourcesData]);
  
  useEffect(() => {
    const initializeData = async () => {
      try {
        setIsLoading(true);
        
        // Always fetch courses first (main tab)
        const coursesSuccess = await fetchCoursesData();
        
        if (!coursesSuccess) {
          toast({
            title: "Chyba při načítání dat",
            description: "Nepodařilo se načíst data kurzů. Zkuste to prosím později.",
            variant: "destructive",
          });
        }
        
        // Complete loading with a slight delay for visual feedback
        setLoadingProgress(100);
        
        // Small delay to show completed progress bar before removing loading state
        setTimeout(() => {
          setIsLoading(false);
        }, 200);
        
      } catch (error) {
        console.error('Error fetching data:', error);
        toast({
          title: "Chyba při načítání dat",
          description: "Nepodařilo se načíst data. Zkuste to prosím později.",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    };
    
    initializeData();
  }, [fetchCoursesData, toast]);
  
  const renderSkeletons = (count: number) => {
    return Array(count).fill(0).map((_, index) => (
      <CourseCardSkeleton key={index} />
    ));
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
                <GraduationCap className="h-4 w-4 text-agent-purple" />
                <span className="text-sm font-medium text-gray-700">AI Akademie</span>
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
      <Navbar />
      <main className="flex-grow py-16 bg-white">
        <div className="container max-w-7xl">
          {/* Academy Header */}
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 mb-4 border border-slate-100">
              <GraduationCap className="h-4 w-4 text-agent-purple" />
              <span className="text-sm font-medium text-gray-700">AI Akademie</span>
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
          
          {/* Tabs Section */}
          <Tabs defaultValue="courses" className="mb-16" onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-slate-50 border border-slate-100 rounded-lg overflow-hidden">
              <TabsTrigger value="courses" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <GraduationCap className="h-4 w-4 mr-2" />
                Kurzy
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <BookOpen className="h-4 w-4 mr-2" />
                Návody
              </TabsTrigger>
              <TabsTrigger value="guides" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <Book className="h-4 w-4 mr-2" />
                Průvodce
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-none py-3">
                <Award className="h-4 w-4 mr-2" />
                Zdroje
              </TabsTrigger>
            </TabsList>
            
            {/* Courses Tab Content */}
            <TabsContent value="courses">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {courses.map((course) => (
                  <Card key={course.id} className="overflow-hidden border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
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
                        onClick={() => navigate(`/academy/${course.id}`)}
                      >
                        Zobrazit kurz
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            {/* Tutorials Tab Content */}
            <TabsContent value="tutorials">
              {tutorials.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="inline-block mx-auto mb-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
                  </div>
                  <p>Načítám návody...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tutorials.map((tutorial) => (
                    <Card key={tutorial.id} className="overflow-hidden border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                      <div className="w-full">
                        <AspectRatio ratio={16/9} className="bg-muted">
                          <img 
                            src={tutorial.image_url} 
                            alt={tutorial.title} 
                            className="w-full h-full object-cover"
                          />
                        </AspectRatio>
                      </div>
                      
                      <CardHeader>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <Badge variant="outline" className="text-amber-700 bg-amber-50 border-amber-200">{tutorial.category}</Badge>
                          <span>•</span>
                          <span>{tutorial.duration}</span>
                        </div>
                        <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{tutorial.description}</CardDescription>
                      </CardHeader>
                      
                      <CardFooter className="mt-auto">
                        <Button 
                          className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2"
                          onClick={() => navigate(`/tutorials/${tutorial.id}`)}
                        >
                          Zobrazit návod
                          <ChevronRight size={16} />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            {/* Guides Tab Content */}
            <TabsContent value="guides">
              {guides.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="inline-block mx-auto mb-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
                  </div>
                  <p>Načítám průvodce...</p>
                </div>
              ) : (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {guides.map((guide) => (
                      <Card key={guide.id} className="border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                        <CardHeader>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                            <Book size={16} />
                            <span>{guide.category}</span>
                          </div>
                          <CardTitle className="text-lg">{guide.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{guide.description}</CardDescription>
                        </CardHeader>
                        <CardFooter className="mt-auto">
                          <Button 
                            className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2"
                            onClick={() => navigate(`/guides/${guide.id}`)}
                          >
                            Číst průvodce
                            <ChevronRight size={16} />
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center mt-8 border border-slate-100">
                    <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Potřebujete více informací?</h2>
                    <p className="mb-6 text-gray-600">Máme k dispozici specializované průvodce pro různé oblasti využití umělé inteligence.</p>
                    <Button className="bg-slate-800 hover:bg-slate-700 text-white">
                      Prozkoumat specializované průvodce
                    </Button>
                  </div>
                </div>
              )}
            </TabsContent>
            
            {/* Resources Tab Content */}
            <TabsContent value="resources">
              {resources.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="inline-block mx-auto mb-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple"></div>
                  </div>
                  <p>Načítám zdroje...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resources.map((resource) => (
                    <Card key={resource.id} className="border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col">
                      <CardHeader>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <span>{resource.type}</span>
                        </div>
                        <CardTitle className="text-lg">{resource.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{resource.description}</CardDescription>
                      </CardHeader>
                      <CardFooter className="mt-auto">
                        <Button 
                          className="w-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center gap-2"
                          onClick={() => navigate(`/academy/resource/${resource.id}`)}
                        >
                          Prozkoumat zdroj
                          <ChevronRight size={16} />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
          
          {/* Call to Action Section */}
          <div className="bg-slate-50 rounded-lg p-8 text-center border border-slate-100">
            <h2 className="text-2xl font-bold mb-4">Chcete personalizované vzdělávání?</h2>
            <p className="mb-6 text-gray-600">Nabízíme individuální konzultace a workshopy přizpůsobené vašim potřebám.</p>
            <Button 
              className="bg-slate-800 hover:bg-slate-700 text-white"
              onClick={() => navigate('/contact')}
            >
              Zjistit více
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AcademyPage;
