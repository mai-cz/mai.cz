import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Tables, Database } from "@/integrations/supabase/types";

export type Course = Tables<"courses">;
export type CourseModule = Tables<"course_modules">;
export type CourseLesson = Tables<"course_lessons">;
export type CourseSkill = Tables<"course_skills">;

export type ExtendedCourseLesson = CourseLesson;

export type ExtendedCourseModule = CourseModule & {
  lessons: ExtendedCourseLesson[];
};

export type ExtendedCourse = Course & {
  modules: ExtendedCourseModule[];
  skills: CourseSkill[];
  viewCount?: number;
};

export type CourseInsert = Database['public']['Tables']['courses']['Insert'];
export type CourseModuleInsert = Database['public']['Tables']['course_modules']['Insert'];
export type CourseLessonInsert = Database['public']['Tables']['course_lessons']['Insert'];

export function useCourses() {
  const [courses, setCourses] = useState<ExtendedCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      
      // Fetch courses
      const { data: coursesData, error: coursesError } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (coursesError) throw coursesError;
      
      const extendedCourses: ExtendedCourse[] = [];
      
      for (const course of coursesData) {
        // Fetch skills for course
        const { data: skillsData, error: skillsError } = await supabase
          .from('course_skills')
          .select('*')
          .eq('course_id', course.id)
          .order('order_index');
          
        if (skillsError) throw skillsError;
        
        // Fetch modules for course
        const { data: modulesData, error: modulesError } = await supabase
          .from('course_modules')
          .select('*')
          .eq('course_id', course.id)
          .order('order_index');
          
        if (modulesError) throw modulesError;
        
        // Fetch lessons for each module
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
        }
        
        extendedCourses.push({
          ...course,
          skills: skillsData,
          modules: extendedModules
        });
      }
      
      setCourses(extendedCourses);
    } catch (error) {
      console.error("Error fetching courses:", error);
      toast({
        title: "Chyba načítání",
        description: "Nepodařilo se načíst kurzy",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createCourse = async (courseData: CourseInsert) => {
    try {
      const { data, error } = await supabase
        .from("courses")
        .insert(courseData)
        .select()
        .single();

      if (error) throw error;
      
      // Add empty modules and skills for the new course
      const newCourse: ExtendedCourse = {
        ...data,
        modules: [],
        skills: []
      };
      
      setCourses(prev => [newCourse, ...prev]);
      toast({
        title: "Úspěch",
        description: "Kurz byl úspěšně vytvořen",
      });
      return data;
    } catch (error) {
      console.error("Error creating course:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit kurz",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateCourse = async (id: string, updates: Partial<Course>) => {
    try {
      const { data, error } = await supabase
        .from("courses")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setCourses(prev => prev.map(course => 
        course.id === id ? { ...course, ...data } : course
      ));
      toast({
        title: "Úspěch",
        description: "Kurz byl úspěšně upraven",
      });
      return data;
    } catch (error) {
      console.error("Error updating course:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit kurz",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setCourses(prev => prev.filter(course => course.id !== id));
      toast({
        title: "Úspěch",
        description: "Kurz byl úspěšně smazán",
      });
    } catch (error) {
      console.error("Error deleting course:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat kurz",
        variant: "destructive",
      });
      throw error;
    }
  };

  const createModule = async (courseId: string, moduleData: Omit<CourseModuleInsert, 'course_id'>) => {
    try {
      const { data, error } = await supabase
        .from("course_modules")
        .insert({ ...moduleData, course_id: courseId })
        .select()
        .single();

      if (error) throw error;
      
      // Add module to the course in state
      setCourses(prev => prev.map(course => 
        course.id === courseId 
          ? { ...course, modules: [...course.modules, { ...data, lessons: [] }] }
          : course
      ));
      
      toast({
        title: "Úspěch",
        description: "Sekce byla úspěšně vytvořena",
      });
      return data;
    } catch (error) {
      console.error("Error creating module:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit sekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateModule = async (id: string, updates: Partial<CourseModule>) => {
    try {
      const { data, error } = await supabase
        .from("course_modules")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setCourses(prev => prev.map(course => ({
        ...course,
        modules: course.modules.map(module => 
          module.id === id ? { ...module, ...data } : module
        )
      })));
      
      toast({
        title: "Úspěch",
        description: "Sekce byla úspěšně upravena",
      });
      return data;
    } catch (error) {
      console.error("Error updating module:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit sekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteModule = async (id: string) => {
    try {
      const { error } = await supabase
        .from("course_modules")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setCourses(prev => prev.map(course => ({
        ...course,
        modules: course.modules.filter(module => module.id !== id)
      })));
      
      toast({
        title: "Úspěch",
        description: "Sekce byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting module:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat sekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const createLesson = async (moduleId: string, lessonData: Omit<CourseLessonInsert, 'module_id'>) => {
    try {
      const { data, error } = await supabase
        .from("course_lessons")
        .insert({ ...lessonData, module_id: moduleId })
        .select()
        .single();

      if (error) throw error;
      
      // Add lesson to the module in state
      setCourses(prev => prev.map(course => ({
        ...course,
        modules: course.modules.map(module => 
          module.id === moduleId 
            ? { ...module, lessons: [...module.lessons, data] }
            : module
        )
      })));
      
      toast({
        title: "Úspěch",
        description: "Lekce byla úspěšně vytvořena",
      });
      return data;
    } catch (error) {
      console.error("Error creating lesson:", error);
      toast({
        title: "Chyba vytváření",
        description: "Nepodařilo se vytvořit lekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateLesson = async (id: string, updates: Partial<CourseLesson>) => {
    try {
      const { data, error } = await supabase
        .from("course_lessons")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      
      setCourses(prev => prev.map(course => ({
        ...course,
        modules: course.modules.map(module => ({
          ...module,
          lessons: module.lessons.map(lesson => 
            lesson.id === id ? { ...lesson, ...data } : lesson
          )
        }))
      })));
      
      toast({
        title: "Úspěch",
        description: "Lekce byla úspěšně upravena",
      });
      return data;
    } catch (error) {
      console.error("Error updating lesson:", error);
      toast({
        title: "Chyba úpravy",
        description: "Nepodařilo se upravit lekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteLesson = async (id: string) => {
    try {
      const { error } = await supabase
        .from("course_lessons")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      setCourses(prev => prev.map(course => ({
        ...course,
        modules: course.modules.map(module => ({
          ...module,
          lessons: module.lessons.filter(lesson => lesson.id !== id)
        }))
      })));
      
      toast({
        title: "Úspěch",
        description: "Lekce byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting lesson:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat lekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return {
    courses,
    isLoading,
    createCourse,
    updateCourse,
    deleteCourse,
    createModule,
    updateModule,
    deleteModule,
    createLesson,
    updateLesson,
    deleteLesson,
    refetch: fetchCourses
  };
}

export function useCourse(courseId: string | undefined) {
  const [course, setCourse] = useState<ExtendedCourse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchCourse = async () => {
    if (!courseId) {
      console.log("❌ No course ID provided");
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      console.log("📚 Fetching course:", courseId);
      
      // Fetch course
      const { data: courseData, error: courseError } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single();
      
      if (courseError) {
        console.error("❌ Course error:", courseError);
        if (courseError.code === 'PGRST116') {
          console.log("💡 Course not found - returning null");
          setCourse(null);
          setIsLoading(false);
          return;
        }
        throw courseError;
      }
      
      console.log("✅ Course loaded:", courseData.title);
      
      // Fetch skills for course
      const { data: skillsData, error: skillsError } = await supabase
        .from('course_skills')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index');
        
      if (skillsError) {
        console.error("⚠️ Skills error (non-critical):", skillsError);
        // Continue with empty skills array
      }
      
      console.log("✅ Skills loaded:", skillsData?.length || 0);
      
      // Fetch modules for course
      const { data: modulesData, error: modulesError } = await supabase
        .from('course_modules')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index');
        
      if (modulesError) {
        console.error("⚠️ Modules error (non-critical):", modulesError);
        // Continue with empty modules array
      }
      
      console.log("✅ Modules loaded:", modulesData?.length || 0);
      
      // Fetch lessons for each module
      const extendedModules: ExtendedCourseModule[] = [];
      
      if (modulesData && modulesData.length > 0) {
        for (const module of modulesData) {
          const { data: lessonsData, error: lessonsError } = await supabase
            .from('course_lessons')
            .select('*')
            .eq('module_id', module.id)
            .order('order_index');
            
          if (lessonsError) {
            console.error("⚠️ Lessons error for module", module.id, ":", lessonsError);
            // Continue with empty lessons array for this module
          }
          
          extendedModules.push({
            ...module,
            lessons: lessonsData || []
          });
        }
      }
      
      console.log("✅ All lessons loaded for", extendedModules.length, "modules");
      
      // Fetch view count for the course
      const { count: viewCount, error: viewCountError } = await supabase
        .from('views')
        .select('*', { count: 'exact', head: true })
        .eq('entity_type', 'course')
        .eq('entity_id', courseId);
      
      if (viewCountError) {
        console.error("⚠️ View count error (non-critical):", viewCountError);
      } else {
        console.log("✅ View count loaded:", viewCount);
      }
      
      const extendedCourse: ExtendedCourse = {
        ...courseData,
        skills: skillsData || [],
        modules: extendedModules,
        viewCount: viewCount || 0
      };
      
      setCourse(extendedCourse);
      console.log("🎉 Course fully loaded:", extendedCourse.title);
    } catch (error: any) {
      console.error("❌ Error fetching course:", error);
      toast({
        title: "Chyba načítání",
        description: error?.message || "Nepodařilo se načíst kurz",
        variant: "destructive",
      });
      setCourse(null);
    } finally {
      setIsLoading(false);
    }
  };

  const updateCourse = async (updates: Partial<Course>) => {
    if (!course) {
      console.error("❌ No course loaded");
      throw new Error("Není načten žádný kurz");
    }
    
    try {
      console.log("📝 Updating course:", course.id);
      console.log("📝 Updates:", updates);
      
      // Validate required fields
      const updatedCourse = {
        ...updates,
        // Ensure required fields are present
        rating: updates.rating ?? course.rating ?? 0,
        students: updates.students ?? course.students ?? 0,
      };
      
      console.log("📝 Final update data:", updatedCourse);
      
      const { data, error } = await supabase
        .from("courses")
        .update(updatedCourse)
        .eq("id", course.id)
        .select();

      if (error) {
        console.error("❌ Supabase update error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      if (!data || data.length === 0) {
        console.error("❌ No data returned from update");
        throw new Error("Aktualizace nevrátila žádná data");
      }
      
      const updatedData = data[0]; // Take first row
      console.log("✅ Course updated successfully:", updatedData);
      setCourse(prev => prev ? { ...prev, ...updatedData } : null);
      
      return updatedData;
    } catch (error: any) {
      console.error("❌ Error updating course:", error);
      throw error;
    }
  };

  const deleteCourse = async () => {
    if (!course) {
      console.error("❌ No course loaded");
      throw new Error("Není načten žádný kurz");
    }
    
    try {
      console.log("🗑️  Deleting course:", course.id);
      
      const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", course.id);

      if (error) {
        console.error("❌ Supabase delete error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      console.log("✅ Course deleted successfully");
      
      toast({
        title: "Úspěch",
        description: "Kurz byl úspěšně smazán",
      });
    } catch (error: any) {
      console.error("❌ Error deleting course:", error);
      toast({
        title: "Chyba mazání",
        description: error?.message || "Nepodařilo se smazat kurz",
        variant: "destructive",
      });
      throw error;
    }
  };

  const createModule = async (moduleData: Omit<CourseModuleInsert, 'course_id'>) => {
    if (!course) {
      console.error("❌ No course loaded");
      throw new Error("Není načten žádný kurz");
    }
    
    try {
      console.log("📝 Creating module for course:", course.id);
      console.log("📝 Module data:", moduleData);
      
      const insertData = { 
        ...moduleData, 
        course_id: course.id,
        order_index: moduleData.order_index ?? course.modules.length
      };
      
      console.log("📝 Final insert data:", insertData);
      
      const { data, error } = await supabase
        .from("course_modules")
        .insert(insertData)
        .select();

      if (error) {
        console.error("❌ Supabase insert error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      if (!data || data.length === 0) {
        console.error("❌ No data returned from insert");
        throw new Error("Vytvoření nevrátilo žádná data");
      }
      
      const newModule = data[0]; // Take first row
      console.log("✅ Module created successfully:", newModule);
      
      setCourse(prev => prev ? {
        ...prev,
        modules: [...prev.modules, { ...newModule, lessons: [] }]
      } : null);
      
      return newModule;
    } catch (error: any) {
      console.error("❌ Error creating module:", error);
      throw error;
    }
  };

  const updateModule = async (id: string, updates: Partial<CourseModule>) => {
    try {
      console.log("📝 Updating module:", id, updates);
      
      const { data, error } = await supabase
        .from("course_modules")
        .update(updates)
        .eq("id", id)
        .select();

      if (error) {
        console.error("❌ Update module error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      if (!data || data.length === 0) {
        console.error("❌ No data returned from module update");
        throw new Error("Aktualizace modulu nevrátila žádná data");
      }
      
      const updatedModule = data[0]; // Take first row
      console.log("✅ Module updated successfully:", updatedModule);
      
      setCourse(prev => prev ? {
        ...prev,
        modules: prev.modules.map(module => 
          module.id === id ? { ...module, ...updatedModule } : module
        )
      } : null);
      
      return updatedModule;
    } catch (error: any) {
      console.error("❌ Error updating module:", error);
      throw error;
    }
  };

  const deleteModule = async (id: string) => {
    try {
      console.log("Deleting module:", id);
      
      const { error } = await supabase
        .from("course_modules")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Delete module error:", error);
        throw error;
      }
      
      setCourse(prev => prev ? {
        ...prev,
        modules: prev.modules.filter(module => module.id !== id)
      } : null);
      
      toast({
        title: "Úspěch",
        description: "Sekce byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting module:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat sekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  const createLesson = async (moduleId: string, lessonData: Omit<CourseLessonInsert, 'module_id'>) => {
    try {
      console.log("📝 Creating lesson for module:", moduleId);
      console.log("📝 Lesson data:", lessonData);
      
      const insertData = {
        ...lessonData,
        module_id: moduleId
      };
      
      console.log("📝 Final lesson insert data:", insertData);
      
      const { data, error } = await supabase
        .from("course_lessons")
        .insert(insertData)
        .select();

      if (error) {
        console.error("❌ Create lesson error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      if (!data || data.length === 0) {
        console.error("❌ No data returned from lesson insert");
        throw new Error("Vytvoření lekce nevrátilo žádná data");
      }
      
      const newLesson = data[0]; // Take first row
      console.log("✅ Lesson created successfully:", newLesson);
      
      setCourse(prev => prev ? {
        ...prev,
        modules: prev.modules.map(module => 
          module.id === moduleId 
            ? { ...module, lessons: [...module.lessons, newLesson] }
            : module
        )
      } : null);
      
      return newLesson;
    } catch (error: any) {
      console.error("❌ Error creating lesson:", error);
      throw error;
    }
  };

  const updateLesson = async (id: string, updates: Partial<CourseLesson>) => {
    try {
      console.log("📝 Updating lesson:", id, updates);
      
      const { data, error } = await supabase
        .from("course_lessons")
        .update(updates)
        .eq("id", id)
        .select();

      if (error) {
        console.error("❌ Update lesson error:", error);
        console.error("❌ Error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      
      if (!data || data.length === 0) {
        console.error("❌ No data returned from lesson update");
        throw new Error("Aktualizace lekce nevrátila žádná data");
      }
      
      const updatedLesson = data[0]; // Take first row
      console.log("✅ Lesson updated successfully:", updatedLesson);
      
      setCourse(prev => prev ? {
        ...prev,
        modules: prev.modules.map(module => ({
          ...module,
          lessons: module.lessons.map(lesson => 
            lesson.id === id ? { ...lesson, ...updatedLesson } : lesson
          )
        }))
      } : null);
      
      return updatedLesson;
    } catch (error: any) {
      console.error("❌ Error updating lesson:", error);
      throw error;
    }
  };

  const deleteLesson = async (id: string) => {
    try {
      console.log("Deleting lesson:", id);
      
      const { error } = await supabase
        .from("course_lessons")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Delete lesson error:", error);
        throw error;
      }
      
      setCourse(prev => prev ? {
        ...prev,
        modules: prev.modules.map(module => ({
          ...module,
          lessons: module.lessons.filter(lesson => lesson.id !== id)
        }))
      } : null);
      
      toast({
        title: "Úspěch",
        description: "Lekce byla úspěšně smazána",
      });
    } catch (error) {
      console.error("Error deleting lesson:", error);
      toast({
        title: "Chyba mazání",
        description: "Nepodařilo se smazat lekci",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  return {
    course,
    isLoading,
    updateCourse,
    deleteCourse,
    createModule,
    updateModule,
    deleteModule,
    createLesson,
    updateLesson,
    deleteLesson,
    refetch: fetchCourse
  };
} 