
import { Tables } from "@/integrations/supabase/types";

export type Course = Tables<"courses">;
export type CourseModule = Tables<"course_modules">;
export type CourseLesson = Tables<"course_lessons">;
export type CourseSkill = Tables<"course_skills">;

export interface ExtendedCourseModule extends CourseModule {
  lessons: CourseLesson[];
}

export interface ExtendedCourse extends Omit<Course, 'skills'> {
  modules: ExtendedCourseModule[];
  skills: CourseSkill[];
}
