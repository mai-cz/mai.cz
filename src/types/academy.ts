export interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  lessons: number;
  rating: number;
  students: number;
  image_url: string;
  instructor: string;
  created_at?: string;
  updated_at?: string;
  course_skills?: CourseSkill[];
  skills?: string[];
  views?: number;
}

export interface CourseSkill {
  id: string;
  course_id: string;
  skill: string;
  order_index: number;
}

export interface CourseModule {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface CourseLesson {
  id: string;
  module_id: string;
  title: string;
  content: string;
  video_url: string | null;
  duration_minutes: number;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  image_url: string;
  created_at?: string;
  updated_at?: string;
}

export interface Guide {
  id: string;
  title: string;
  description: string;
  category: string;
  created_at?: string;
  updated_at?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "n8n" | "pdf" | "excel" | "template";
  downloadUrl: string;
  created_at?: string;
  updated_at?: string;
}
