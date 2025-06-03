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
  Award,
  Pencil,
  Trash,
  Plus,
  Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CourseDetailSkeleton } from "@/components/academy/CourseDetailSkeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { CourseForm } from "@/components/academy/CourseForm";
import { useCourse } from "@/hooks/useAcademyData";
import { ModuleForm } from "@/components/academy/ModuleForm";
import { LessonForm } from "@/components/academy/LessonForm";
import { testCourseOperations, checkRLSPolicies } from "@/utils/testCRUD";
import { useUserRoles } from "@/hooks/useUserRoles";

const getOrCreateSessionId = () => {
  let sessionId = localStorage.getItem('mai_session_id');
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('mai_session_id', sessionId);
  }
  return sessionId;
};

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const { course, isLoading, updateCourse, deleteCourse, createModule, updateModule, deleteModule, createLesson, updateLesson, deleteLesson } = useCourse(id);
  const [userProgress, setUserProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<{title: string, description: string, icon: JSX.Element}[]>([]);
  const [editCourseOpen, setEditCourseOpen] = useState(false);
  const [editModuleOpen, setEditModuleOpen] = useState<{open: boolean, module?: any}>({open: false});
  const [editLessonOpen, setEditLessonOpen] = useState<{open: boolean, lesson?: any, moduleId?: string}>({open: false});
  const [deleteDialog, setDeleteDialog] = useState<{type: 'course'|'module'|'lesson'|null, id?: string, moduleId?: string}>({type: null});
  const [addModuleOpen, setAddModuleOpen] = useState(false);
  const [addLessonOpen, setAddLessonOpen] = useState<{open: boolean, moduleId?: string}>({open: false});

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsAuthenticated(!!data.session);
      
      // Calculate progress if course exists and user is authenticated
      if (course && data.session) {
        // Mock progress data
        const firstModuleLessons = course.modules[0]?.lessons || [];
        const completedLessonIds = firstModuleLessons
          .slice(0, Math.min(3, firstModuleLessons.length))
          .map(lesson => lesson.id);
          
        setCompletedLessons(completedLessonIds);
        
        const totalLessons = course.modules.reduce(
          (sum, module) => sum + module.lessons.length, 
          0
        );
        
        const progressPercentage = Math.round((completedLessonIds.length / totalLessons) * 100);
        setUserProgress(progressPercentage);
        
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
    };

    checkAuth();
  }, [course, id]);

  useEffect(() => {
    // Track course view when the course is loaded
    if (course && id) {
      const trackView = async () => {
        try {
          // Insert view record
          const { error: insertError } = await supabase.from('views').insert({
            entity_type: 'course',
            entity_id: id,
            session_id: getOrCreateSessionId(),
            user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
          });
          
          if (insertError) {
            console.error('Chyba při zápisu do views:', insertError);
            toast({
              title: 'Chyba při zápisu zhlédnutí',
              description: insertError.message,
              variant: 'destructive',
            });
          }
        } catch (e) {
          console.error('Výjimka při zpracování views:', e);
        }
      };
      
      trackView();
    }
  }, [course, id, toast]);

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
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
    
    if (course) {
      const totalLessons = course.modules.reduce(
        (sum, module) => sum + module.lessons.length, 
        0
      );
      const newProgress = Math.round(((completedLessons.length + 1) / totalLessons) * 100);
      setUserProgress(newProgress);
    }
  };

  const handleCourseSubmit = async (data: any) => {
    try {
      console.log("=== UPDATING COURSE ===");
      console.log("Course data:", data);
      
      await updateCourse(data);
      setEditCourseOpen(false);
      
      toast({
        title: "Úspěch",
        description: "Kurz byl úspěšně upraven",
      });
    } catch (error) {
      console.error('=== COURSE UPDATE FAILED ===');
      console.error('Error updating course:', error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit kurz",
        variant: "destructive",
      });
    }
  };

  const handleModuleSubmit = async (data: any) => {
    try {
      console.log("=== MODULE OPERATION ===");
      console.log("Module data:", data);
      console.log("Edit mode:", !!editModuleOpen.module);
      
      if (editModuleOpen.module) {
        await updateModule(editModuleOpen.module.id, data);
      } else {
        await createModule(data);
      }
      setEditModuleOpen({open: false});
      setAddModuleOpen(false);
      
      toast({
        title: "Úspěch",
        description: editModuleOpen.module ? "Sekce byla úspěšně upravena" : "Sekce byla úspěšně vytvořena",
      });
    } catch (error) {
      console.error('=== MODULE OPERATION FAILED ===');
      console.error('Error with module:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se upravit sekci",
        variant: "destructive",
      });
    }
  };

  const handleLessonSubmit = async (data: any) => {
    try {
      console.log("=== LESSON OPERATION ===");
      console.log("Lesson data:", data);
      console.log("Edit mode:", !!editLessonOpen.lesson);
      console.log("Add mode module ID:", addLessonOpen.moduleId);
      
      if (editLessonOpen.lesson) {
        await updateLesson(editLessonOpen.lesson.id, data);
      } else if (addLessonOpen.moduleId) {
        await createLesson(addLessonOpen.moduleId, data);
      }
      setEditLessonOpen({open: false});
      setAddLessonOpen({open: false});
      
      toast({
        title: "Úspěch",
        description: editLessonOpen.lesson ? "Lekce byla úspěšně upravena" : "Lekce byla úspěšně vytvořena",
      });
    } catch (error) {
      console.error('=== LESSON OPERATION FAILED ===');
      console.error('Error with lesson:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se upravit lekci",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteDialog.type) return;
    
    try {
      console.log("=== STARTING DELETE OPERATION ===");
      console.log("Delete type:", deleteDialog.type);
      console.log("Delete ID:", deleteDialog.id);
      
      switch (deleteDialog.type) {
        case 'course':
          console.log("Deleting course...");
          await deleteCourse();
          navigate('/akademie');
          toast({
            title: "Úspěch",
            description: "Kurz byl úspěšně smazán",
          });
          break;
        case 'module':
          if (deleteDialog.id) {
            console.log("Deleting module:", deleteDialog.id);
            await deleteModule(deleteDialog.id);
            toast({
              title: "Úspěch",
              description: "Sekce byla úspěšně smazána",
            });
          }
          break;
        case 'lesson':
          if (deleteDialog.id) {
            console.log("Deleting lesson:", deleteDialog.id);
            await deleteLesson(deleteDialog.id);
            toast({
              title: "Úspěch",
              description: "Lekce byla úspěšně smazána",
            });
          }
          break;
      }
      setDeleteDialog({type: null});
      console.log("=== DELETE OPERATION COMPLETED ===");
    } catch (error) {
      console.error("=== DELETE OPERATION FAILED ===");
      console.error('Error deleting:', error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat obsah",
        variant: "destructive",
      });
    }
  };

  // Debug function for testing
  const runDebugTests = async () => {
    console.log("🔍 Running debug tests...");
    console.log("🔍 Current course:", course?.title);
    console.log("🔍 Course ID:", id);
    await checkRLSPolicies();
    await testCourseOperations();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <div className="mb-4">
              <Progress value={50} className="h-1" />
              <p className="text-center text-sm text-gray-500 mt-2">Načítání kurzu...</p>
            </div>
            <CourseDetailSkeleton />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <p>Kurz nebyl nalezen.</p>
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
              <div className="flex justify-between items-center mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-agent-purple">{course.level}</Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock size={14} /> {course.duration}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <BookOpen size={14} /> {course.lessons} lekcí
                    </span>
                    {isAdmin && (
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Eye size={14} /> {course.viewCount || 0} zhlédnutí
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                  <p className="text-lg text-gray-600">{course.description}</p>
                </div>
                <div className="flex gap-2">
                  {isAdmin && (
                    <Button variant="outline" size="sm" onClick={runDebugTests}>🔍 Debug</Button>
                  )}
                  {isAdmin && (
                    <>
                      <Button variant="outline" size="icon" onClick={() => setEditCourseOpen(true)}>
                        <Pencil className="w-5 h-5" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => setDeleteDialog({type: 'course', id: course.id})}>
                        <Trash className="w-5 h-5 text-red-500" />
                      </Button>
                    </>
                  )}
                </div>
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
                          <div key={module.id} className="space-y-4 border rounded p-4 relative">
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="text-xl font-semibold">{module.title}</h3>
                                {module.description && (
                                  <p className="text-gray-600">{module.description}</p>
                                )}
                              </div>
                              {isAdmin && (
                                <div className="flex gap-2">
                                  <Button variant="ghost" size="icon" onClick={() => setEditModuleOpen({open: true, module})}><Pencil className="w-4 h-4" /></Button>
                                  <Button variant="ghost" size="icon" onClick={() => setDeleteDialog({type: 'module', id: module.id})}><Trash className="w-4 h-4 text-red-500" /></Button>
                                </div>
                              )}
                            </div>
                            <div className="space-y-3">
                              {module.lessons.map((lesson) => (
                                <Card key={lesson.id} className={`border-l-4 ${completedLessons.includes(lesson.id) ? 'border-l-green-500' : 'border-l-gray-200'} relative`}>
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
                                    <div className="flex gap-2 items-center">
                                      {isAdmin && (
                                        <>
                                          <Button variant="ghost" size="icon" onClick={() => setEditLessonOpen({open: true, lesson, moduleId: module.id})}><Pencil className="w-4 h-4" /></Button>
                                          <Button variant="ghost" size="icon" onClick={() => setDeleteDialog({type: 'lesson', id: lesson.id, moduleId: module.id})}><Trash className="w-4 h-4 text-red-500" /></Button>
                                        </>
                                      )}
                                      {completedLessons.includes(lesson.id) ? (
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                      ) : (
                                        <Button size="sm" onClick={() => handleLessonClick(lesson.id)}>
                                          Zahájit
                                        </Button>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                              {isAdmin && (
                                <Button variant="outline" size="sm" className="mt-2" onClick={() => setAddLessonOpen({open: true, moduleId: module.id})}>
                                  <Plus className="w-4 h-4 mr-1" /> Přidat lekci
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                        {isAdmin && (
                          <Button variant="outline" size="sm" className="mt-4" onClick={() => setAddModuleOpen(true)}>
                            <Plus className="w-4 h-4 mr-1" /> Přidat sekci
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar with course info and achievements */}
                  <div className="space-y-6">
                    {/* Course info card */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Informace o kurzu</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="font-medium">{course.rating}</span>
                          <span className="text-gray-500">z 5</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Trophy className="h-4 w-4 text-purple-500" />
                          <span className="font-medium">{course.students}</span>
                          <span className="text-gray-500">studentů</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-500" />
                          <span className="font-medium">{course.duration}</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Skills section */}
                    {course.skills && course.skills.length > 0 && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Co se naučíte</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {course.skills.map((skill) => (
                              <div key={skill.id} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                <span className="text-sm">{skill.skill}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Achievements section */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Vaše úspěchy</CardTitle>
                        <CardDescription>Odznaky, které jste získali</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {achievements.map((achievement, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                              {achievement.icon}
                              <div>
                                <h3 className="font-medium text-sm">{achievement.title}</h3>
                                <p className="text-xs text-gray-500">{achievement.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ) : (
                // Content for non-authenticated users
                <div className="text-center py-12">
                  <Lock className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                  <h2 className="text-2xl font-bold mb-4">Přihlaste se pro přístup ke kurzu</h2>
                  <p className="text-gray-600 mb-8">
                    Pro přístup k obsahu kurzu se musíte přihlásit do svého účtu.
                  </p>
                  <Button onClick={() => navigate('/ucet')}>
                    Přihlásit se
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />

      {/* Edit Course Dialog */}
      <CourseForm
        open={editCourseOpen}
        onOpenChange={setEditCourseOpen}
        course={course ? {
          id: course.id,
          title: course.title,
          description: course.description,
          level: course.level,
          duration: course.duration,
          lessons: course.lessons,
          rating: course.rating,
          students: course.students,
          image_url: course.image_url,
          instructor: course.instructor,
          created_at: course.created_at,
          updated_at: course.updated_at,
          skills: course.skills.map(s => s.skill) // Convert array of objects to array of strings
        } : undefined}
        onSubmit={handleCourseSubmit}
      />

      {/* Edit Module Dialog */}
      <ModuleForm
        open={editModuleOpen.open}
        onOpenChange={(open) => setEditModuleOpen({open})}
        module={editModuleOpen.module}
        onSubmit={handleModuleSubmit}
      />

      {/* Add Module Dialog */}
      <ModuleForm
        open={addModuleOpen}
        onOpenChange={setAddModuleOpen}
        onSubmit={handleModuleSubmit}
      />

      {/* Edit Lesson Dialog */}
      <LessonForm
        open={editLessonOpen.open}
        onOpenChange={(open) => setEditLessonOpen({open: false})}
        lesson={editLessonOpen.lesson}
        onSubmit={handleLessonSubmit}
      />

      {/* Add Lesson Dialog */}
      <LessonForm
        open={addLessonOpen.open}
        onOpenChange={(open) => setAddLessonOpen({open: false})}
        onSubmit={handleLessonSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteDialog.type} onOpenChange={() => setDeleteDialog({type: null})}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Potvrzení smazání</AlertDialogTitle>
          </AlertDialogHeader>
          <p>
            Opravdu chcete smazat tuto{' '}
            {deleteDialog.type === 'course' && 'kurz'}
            {deleteDialog.type === 'module' && 'sekci'}
            {deleteDialog.type === 'lesson' && 'lekci'}
            ? Tato akce je nevratná.
          </p>
          <AlertDialogFooter>
            <AlertDialogCancel>Zrušit</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Smazat
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CourseDetail;
