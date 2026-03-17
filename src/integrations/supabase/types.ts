export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      academy_newsletter: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      admin_messages: {
        Row: {
          admin_reply: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          is_replied: boolean | null
          message: string
          replied_at: string | null
          replied_by: string | null
          sender_email: string
          sender_name: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          admin_reply?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          is_replied?: boolean | null
          message: string
          replied_at?: string | null
          replied_by?: string | null
          sender_email: string
          sender_name: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_reply?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          is_replied?: boolean | null
          message?: string
          replied_at?: string | null
          replied_by?: string | null
          sender_email?: string
          sender_name?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      admin_user_messages: {
        Row: {
          created_at: string
          id: string
          is_read: boolean | null
          message: string
          recipient_user_id: string
          sender_admin_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean | null
          message: string
          recipient_user_id: string
          sender_admin_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean | null
          message?: string
          recipient_user_id?: string
          sender_admin_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      agent_generation_logs: {
        Row: {
          agent_type: string
          aspect_ratio: string | null
          created_at: string | null
          id: string
          input_description: string
          models_used: string[]
          output_type: string
          style: string | null
          successful_variants: number
          total_generation_time: number
          user_id: string | null
          variant_count: number
        }
        Insert: {
          agent_type: string
          aspect_ratio?: string | null
          created_at?: string | null
          id?: string
          input_description: string
          models_used: string[]
          output_type: string
          style?: string | null
          successful_variants: number
          total_generation_time: number
          user_id?: string | null
          variant_count: number
        }
        Update: {
          agent_type?: string
          aspect_ratio?: string | null
          created_at?: string | null
          id?: string
          input_description?: string
          models_used?: string[]
          output_type?: string
          style?: string | null
          successful_variants?: number
          total_generation_time?: number
          user_id?: string | null
          variant_count?: number
        }
        Relationships: []
      }
      agents: {
        Row: {
          category: string
          color: string
          created_at: string | null
          description: string
          features: string | null
          id: string
          image_url: string
          inputs: string | null
          money_savings_per_month: number
          name: string
          outputs: string | null
          rating: number | null
          roi: number
          slug: string | null
          target_audience: string | null
          time_savings_per_month: number
          updated_at: string | null
          usage_count: number | null
          use_cases: string | null
          video_url: string | null
          views: number
        }
        Insert: {
          category: string
          color: string
          created_at?: string | null
          description: string
          features?: string | null
          id?: string
          image_url: string
          inputs?: string | null
          money_savings_per_month: number
          name: string
          outputs?: string | null
          rating?: number | null
          roi: number
          slug?: string | null
          target_audience?: string | null
          time_savings_per_month: number
          updated_at?: string | null
          usage_count?: number | null
          use_cases?: string | null
          video_url?: string | null
          views?: number
        }
        Update: {
          category?: string
          color?: string
          created_at?: string | null
          description?: string
          features?: string | null
          id?: string
          image_url?: string
          inputs?: string | null
          money_savings_per_month?: number
          name?: string
          outputs?: string | null
          rating?: number | null
          roi?: number
          slug?: string | null
          target_audience?: string | null
          time_savings_per_month?: number
          updated_at?: string | null
          usage_count?: number | null
          use_cases?: string | null
          video_url?: string | null
          views?: number
        }
        Relationships: []
      }
      automation_analysis: {
        Row: {
          agent_name: string | null
          agent_slug: string | null
          created_at: string
          f_tech: number
          h_human: number
          id: string
          job_description: string
          p_physical: number
          resilient_tasks: string[]
          risk_score: number
          summary: string
          threatened_tasks: string[]
        }
        Insert: {
          agent_name?: string | null
          agent_slug?: string | null
          created_at?: string
          f_tech: number
          h_human: number
          id?: string
          job_description: string
          p_physical: number
          resilient_tasks?: string[]
          risk_score: number
          summary: string
          threatened_tasks?: string[]
        }
        Update: {
          agent_name?: string | null
          agent_slug?: string | null
          created_at?: string
          f_tech?: number
          h_human?: number
          id?: string
          job_description?: string
          p_physical?: number
          resilient_tasks?: string[]
          risk_score?: number
          summary?: string
          threatened_tasks?: string[]
        }
        Relationships: []
      }
      automation_analysis_emails: {
        Row: {
          analysis_id: string
          created_at: string | null
          email: string
          id: string
        }
        Insert: {
          analysis_id: string
          created_at?: string | null
          email: string
          id?: string
        }
        Update: {
          analysis_id?: string
          created_at?: string | null
          email?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_analysis_emails_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "automation_analysis"
            referencedColumns: ["id"]
          },
        ]
      }
      bug_reports: {
        Row: {
          author_avatar: string | null
          author_name: string
          category: string
          created_at: string
          description: string
          id: string
          priority: string
          status: string
          title: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          author_avatar?: string | null
          author_name: string
          category: string
          created_at?: string
          description: string
          id?: string
          priority: string
          status?: string
          title: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          author_avatar?: string | null
          author_name?: string
          category?: string
          created_at?: string
          description?: string
          id?: string
          priority?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      business_analyses: {
        Row: {
          analysis_data: Json
          analysis_metadata: Json | null
          business_name: string
          created_at: string | null
          id: string
          industry: string
          location: string | null
          screenshot_count: number | null
          source_urls: string[]
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          analysis_data: Json
          analysis_metadata?: Json | null
          business_name: string
          created_at?: string | null
          id?: string
          industry: string
          location?: string | null
          screenshot_count?: number | null
          source_urls: string[]
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          analysis_data?: Json
          analysis_metadata?: Json | null
          business_name?: string
          created_at?: string | null
          id?: string
          industry?: string
          location?: string | null
          screenshot_count?: number | null
          source_urls?: string[]
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      business_screenshots: {
        Row: {
          analysis_id: string | null
          created_at: string | null
          device_type: string | null
          height: number
          id: string
          page_type: string | null
          storage_url: string
          url: string
          width: number
        }
        Insert: {
          analysis_id?: string | null
          created_at?: string | null
          device_type?: string | null
          height: number
          id?: string
          page_type?: string | null
          storage_url: string
          url: string
          width: number
        }
        Update: {
          analysis_id?: string | null
          created_at?: string | null
          device_type?: string | null
          height?: number
          id?: string
          page_type?: string | null
          storage_url?: string
          url?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "business_screenshots_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "business_analyses"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          created_at: string | null
          feedback: string | null
          id: string
          messages: Json
          satisfaction_rating: number | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          feedback?: string | null
          id?: string
          messages?: Json
          satisfaction_rating?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          feedback?: string | null
          id?: string
          messages?: Json
          satisfaction_rating?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      chatbot_config: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          max_tokens: number | null
          name: string
          system_prompt: string
          temperature: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          max_tokens?: number | null
          name?: string
          system_prompt?: string
          temperature?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          max_tokens?: number | null
          name?: string
          system_prompt?: string
          temperature?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      chatbot_knowledge_base: {
        Row: {
          content: string
          created_at: string | null
          file_name: string | null
          file_url: string | null
          id: string
          metadata: Json | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          metadata?: Json | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          metadata?: Json | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      community_automations: {
        Row: {
          category: string
          complexity: string
          created_at: string
          description: string
          downloads: number | null
          estimated_time: string
          features: string[] | null
          framework: string
          id: string
          language: string
          rating: number | null
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
          views: number
        }
        Insert: {
          category: string
          complexity: string
          created_at?: string
          description: string
          downloads?: number | null
          estimated_time: string
          features?: string[] | null
          framework: string
          id?: string
          language: string
          rating?: number | null
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          category?: string
          complexity?: string
          created_at?: string
          description?: string
          downloads?: number | null
          estimated_time?: string
          features?: string[] | null
          framework?: string
          id?: string
          language?: string
          rating?: number | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      community_experiences: {
        Row: {
          category: string
          comments: number | null
          content: string
          created_at: string
          difficulty: string
          id: string
          likes: number | null
          rating: number | null
          read_time: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
          views: number
        }
        Insert: {
          category: string
          comments?: number | null
          content: string
          created_at?: string
          difficulty: string
          id?: string
          likes?: number | null
          rating?: number | null
          read_time: string
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          category?: string
          comments?: number | null
          content?: string
          created_at?: string
          difficulty?: string
          id?: string
          likes?: number | null
          rating?: number | null
          read_time?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      community_messages: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          content: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      community_post_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          comments: number
          content: string
          created_at: string
          id: string
          likes: number
          media_type: string | null
          media_url: string | null
          user_id: string
        }
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          comments?: number
          content: string
          created_at?: string
          id?: string
          likes?: number
          media_type?: string | null
          media_url?: string | null
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          comments?: number
          content?: string
          created_at?: string
          id?: string
          likes?: number
          media_type?: string | null
          media_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      community_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          company: string | null
          created_at: string
          id: string
          location: string | null
          name: string
          specialization: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          company?: string | null
          created_at?: string
          id?: string
          location?: string | null
          name: string
          specialization?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          company?: string | null
          created_at?: string
          id?: string
          location?: string | null
          name?: string
          specialization?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      community_use_cases: {
        Row: {
          category: string
          comments: number | null
          company: string
          created_at: string
          description: string
          id: string
          likes: number | null
          roi: string
          tags: string[] | null
          time_to_implement: string
          title: string
          updated_at: string
          user_id: string
          views: number
        }
        Insert: {
          category: string
          comments?: number | null
          company: string
          created_at?: string
          description: string
          id?: string
          likes?: number | null
          roi: string
          tags?: string[] | null
          time_to_implement: string
          title: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          category?: string
          comments?: number | null
          company?: string
          created_at?: string
          description?: string
          id?: string
          likes?: number | null
          roi?: string
          tags?: string[] | null
          time_to_implement?: string
          title?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      course_lessons: {
        Row: {
          content: string
          created_at: string
          duration_minutes: number
          id: string
          module_id: string
          order_index: number
          title: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          content: string
          created_at?: string
          duration_minutes: number
          id?: string
          module_id: string
          order_index: number
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          module_id?: string
          order_index?: number
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          order_index: number
          title: string
          updated_at: string
        }
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          order_index: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_skills: {
        Row: {
          course_id: string
          id: string
          order_index: number
          skill: string
        }
        Insert: {
          course_id: string
          id?: string
          order_index: number
          skill: string
        }
        Update: {
          course_id?: string
          id?: string
          order_index?: number
          skill?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_skills_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          description: string
          duration: string
          id: string
          image_url: string
          instructor: string
          lessons: number
          level: string
          rating: number
          students: number
          title: string
          updated_at: string
          views: number
        }
        Insert: {
          created_at?: string
          description: string
          duration: string
          id?: string
          image_url: string
          instructor: string
          lessons: number
          level: string
          rating: number
          students?: number
          title: string
          updated_at?: string
          views?: number
        }
        Update: {
          created_at?: string
          description?: string
          duration?: string
          id?: string
          image_url?: string
          instructor?: string
          lessons?: number
          level?: string
          rating?: number
          students?: number
          title?: string
          updated_at?: string
          views?: number
        }
        Relationships: []
      }
      credit_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          status: string
          stripe_session_id: string | null
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          status?: string
          stripe_session_id?: string | null
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          status?: string
          stripe_session_id?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      error_logs: {
        Row: {
          category: string
          context: string | null
          created_at: string | null
          error_details: Json | null
          id: string
          level: string
          message: string
          stack_trace: string | null
          url: string | null
          user_agent: string | null
          user_id: string | null
          user_role: string | null
        }
        Insert: {
          category: string
          context?: string | null
          created_at?: string | null
          error_details?: Json | null
          id?: string
          level: string
          message: string
          stack_trace?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Update: {
          category?: string
          context?: string | null
          created_at?: string | null
          error_details?: Json | null
          id?: string
          level?: string
          message?: string
          stack_trace?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Relationships: []
      }
      grafik_generations: {
        Row: {
          aspect_ratio: string | null
          branding_preference: Json | null
          created_at: string | null
          cta_elements: string | null
          generated_urls: string[] | null
          id: string
          image_input_url: string | null
          is_clothing_tryon: boolean | null
          output_type: string | null
          prompt: string
          style: string | null
          total_generation_time: number | null
          updated_at: string | null
          used_model: string | null
          user_id: string | null
          variant_count: number | null
          visual_keywords: string[] | null
        }
        Insert: {
          aspect_ratio?: string | null
          branding_preference?: Json | null
          created_at?: string | null
          cta_elements?: string | null
          generated_urls?: string[] | null
          id?: string
          image_input_url?: string | null
          is_clothing_tryon?: boolean | null
          output_type?: string | null
          prompt: string
          style?: string | null
          total_generation_time?: number | null
          updated_at?: string | null
          used_model?: string | null
          user_id?: string | null
          variant_count?: number | null
          visual_keywords?: string[] | null
        }
        Update: {
          aspect_ratio?: string | null
          branding_preference?: Json | null
          created_at?: string | null
          cta_elements?: string | null
          generated_urls?: string[] | null
          id?: string
          image_input_url?: string | null
          is_clothing_tryon?: boolean | null
          output_type?: string | null
          prompt?: string
          style?: string | null
          total_generation_time?: number | null
          updated_at?: string | null
          used_model?: string | null
          user_id?: string | null
          variant_count?: number | null
          visual_keywords?: string[] | null
        }
        Relationships: []
      }
      guides: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          title: string
          updated_at: string
          views: number
        }
        Insert: {
          category: string
          created_at?: string
          description: string
          id?: string
          title: string
          updated_at?: string
          views?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          title?: string
          updated_at?: string
          views?: number
        }
        Relationships: []
      }
      landing_page_views: {
        Row: {
          created_at: string | null
          id: string
          ip_address: string | null
          session_id: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      marketplace_analyses: {
        Row: {
          agent_config: Json | null
          created_at: string | null
          error_message: string | null
          generated_ads: Json | null
          id: string
          input_data: Json
          input_type: string
          product_analysis: Json | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          agent_config?: Json | null
          created_at?: string | null
          error_message?: string | null
          generated_ads?: Json | null
          id?: string
          input_data: Json
          input_type: string
          product_analysis?: Json | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          agent_config?: Json | null
          created_at?: string | null
          error_message?: string | null
          generated_ads?: Json | null
          id?: string
          input_data?: Json
          input_type?: string
          product_analysis?: Json | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      marketplace_analysis_history: {
        Row: {
          agent_config: Json
          analysis_type: string
          created_at: string | null
          estimated_results: Json
          generated_ads: Json
          generated_platforms: string[]
          id: string
          is_public: boolean | null
          product_analysis: Json
          product_name: string
          recommendations: Json
          share_description: string | null
          share_title: string | null
          share_token: string | null
          shared_at: string | null
          source_data: Json | null
          updated_at: string | null
          uploaded_images: string[] | null
          user_id: string | null
        }
        Insert: {
          agent_config: Json
          analysis_type?: string
          created_at?: string | null
          estimated_results: Json
          generated_ads: Json
          generated_platforms: string[]
          id?: string
          is_public?: boolean | null
          product_analysis: Json
          product_name: string
          recommendations: Json
          share_description?: string | null
          share_title?: string | null
          share_token?: string | null
          shared_at?: string | null
          source_data?: Json | null
          updated_at?: string | null
          uploaded_images?: string[] | null
          user_id?: string | null
        }
        Update: {
          agent_config?: Json
          analysis_type?: string
          created_at?: string | null
          estimated_results?: Json
          generated_ads?: Json
          generated_platforms?: string[]
          id?: string
          is_public?: boolean | null
          product_analysis?: Json
          product_name?: string
          recommendations?: Json
          share_description?: string | null
          share_title?: string | null
          share_token?: string | null
          shared_at?: string | null
          source_data?: Json | null
          updated_at?: string | null
          uploaded_images?: string[] | null
          user_id?: string | null
        }
        Relationships: []
      }
      marketplace_configs: {
        Row: {
          auto_seo_optimization: boolean | null
          created_at: string | null
          custom_tone: string | null
          id: string
          is_default: boolean | null
          language: string | null
          market_research_enabled: boolean | null
          name: string
          platforms: string[]
          price_analysis_enabled: boolean | null
          tone: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          auto_seo_optimization?: boolean | null
          created_at?: string | null
          custom_tone?: string | null
          id?: string
          is_default?: boolean | null
          language?: string | null
          market_research_enabled?: boolean | null
          name: string
          platforms?: string[]
          price_analysis_enabled?: boolean | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          auto_seo_optimization?: boolean | null
          created_at?: string | null
          custom_tone?: string | null
          id?: string
          is_default?: boolean | null
          language?: string | null
          market_research_enabled?: boolean | null
          name?: string
          platforms?: string[]
          price_analysis_enabled?: boolean | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      marketplace_posts: {
        Row: {
          analysis_id: string | null
          call_to_action: string | null
          category: string | null
          content: string
          created_at: string | null
          description: string
          engagement_data: Json | null
          hashtags: string[] | null
          id: string
          images: string[] | null
          is_published: boolean | null
          language: string | null
          output_format: string
          platform: string
          price: number | null
          published_at: string | null
          seo_optimized: boolean | null
          shared_count: number | null
          title: string
          tone: string | null
          updated_at: string | null
          user_id: string | null
          view_count: number | null
        }
        Insert: {
          analysis_id?: string | null
          call_to_action?: string | null
          category?: string | null
          content: string
          created_at?: string | null
          description: string
          engagement_data?: Json | null
          hashtags?: string[] | null
          id?: string
          images?: string[] | null
          is_published?: boolean | null
          language?: string | null
          output_format: string
          platform: string
          price?: number | null
          published_at?: string | null
          seo_optimized?: boolean | null
          shared_count?: number | null
          title: string
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
          view_count?: number | null
        }
        Update: {
          analysis_id?: string | null
          call_to_action?: string | null
          category?: string | null
          content?: string
          created_at?: string | null
          description?: string
          engagement_data?: Json | null
          hashtags?: string[] | null
          id?: string
          images?: string[] | null
          is_published?: boolean | null
          language?: string | null
          output_format?: string
          platform?: string
          price?: number | null
          published_at?: string | null
          seo_optimized?: boolean | null
          shared_count?: number | null
          title?: string
          tone?: string | null
          updated_at?: string | null
          user_id?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_posts_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "marketplace_analysis_history"
            referencedColumns: ["id"]
          },
        ]
      }
      news_articles: {
        Row: {
          article_type: string | null
          author: string | null
          category: string | null
          content: string | null
          created_at: string | null
          excerpt: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_live: boolean | null
          likes: number | null
          published_at: string | null
          read_time: number | null
          slug: string
          source_url: string | null
          title: string
          updated_at: string | null
          views: number | null
        }
        Insert: {
          article_type?: string | null
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_live?: boolean | null
          likes?: number | null
          published_at?: string | null
          read_time?: number | null
          slug: string
          source_url?: string | null
          title: string
          updated_at?: string | null
          views?: number | null
        }
        Update: {
          article_type?: string | null
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_live?: boolean | null
          likes?: number | null
          published_at?: string | null
          read_time?: number | null
          slug?: string
          source_url?: string | null
          title?: string
          updated_at?: string | null
          views?: number | null
        }
        Relationships: []
      }
      news_comments: {
        Row: {
          article_id: string
          content: string
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          article_id: string
          content: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          article_id?: string
          content?: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_comments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "news_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscriptions: {
        Row: {
          created_at: string
          email: string
          id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_text: string | null
          action_url: string | null
          content: string
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          icon: string | null
          id: string
          is_published: boolean
          priority: number
          published_at: string | null
          target_audience: string
          title: string
          type: string
          updated_at: string | null
        }
        Insert: {
          action_text?: string | null
          action_url?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          icon?: string | null
          id?: string
          is_published?: boolean
          priority?: number
          published_at?: string | null
          target_audience?: string
          title: string
          type: string
          updated_at?: string | null
        }
        Update: {
          action_text?: string | null
          action_url?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          icon?: string | null
          id?: string
          is_published?: boolean
          priority?: number
          published_at?: string | null
          target_audience?: string
          title?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      quick_function_history: {
        Row: {
          created_at: string | null
          function_title: string
          function_type: string
          generated_content: string
          id: string
          input_data: Json
          user_id: string
        }
        Insert: {
          created_at?: string | null
          function_title: string
          function_type: string
          generated_content: string
          id?: string
          input_data: Json
          user_id: string
        }
        Update: {
          created_at?: string | null
          function_title?: string
          function_type?: string
          generated_content?: string
          id?: string
          input_data?: Json
          user_id?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          created_at: string
          description: string
          id: string
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      roadmap_backlog: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          estimated_hours: number | null
          id: string
          labels: string[] | null
          priority: string
          sort_order: number | null
          status: string
          target_version: string | null
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          id?: string
          labels?: string[] | null
          priority?: string
          sort_order?: number | null
          status?: string
          target_version?: string | null
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          id?: string
          labels?: string[] | null
          priority?: string
          sort_order?: number | null
          status?: string
          target_version?: string | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      scraped_articles: {
        Row: {
          author: string | null
          category: string | null
          content: string | null
          created_at: string
          excerpt: string | null
          id: string
          image_url: string | null
          original_url: string
          published_date: string | null
          read_time: number | null
          title: string
          views: number
        }
        Insert: {
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          original_url: string
          published_date?: string | null
          read_time?: number | null
          title: string
          views?: number
        }
        Update: {
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          original_url?: string
          published_date?: string | null
          read_time?: number | null
          title?: string
          views?: number
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          created_at: string
          description: string | null
          features: Json | null
          id: string
          is_active: boolean | null
          max_agents: number | null
          max_storage_gb: number | null
          monthly_credits: number | null
          name: string
          price_monthly: number
          price_yearly: number | null
          stripe_price_id_monthly: string | null
          stripe_price_id_yearly: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          features?: Json | null
          id: string
          is_active?: boolean | null
          max_agents?: number | null
          max_storage_gb?: number | null
          monthly_credits?: number | null
          name: string
          price_monthly?: number
          price_yearly?: number | null
          stripe_price_id_monthly?: string | null
          stripe_price_id_yearly?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean | null
          max_agents?: number | null
          max_storage_gb?: number | null
          monthly_credits?: number | null
          name?: string
          price_monthly?: number
          price_yearly?: number | null
          stripe_price_id_monthly?: string | null
          stripe_price_id_yearly?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      subscription_transactions: {
        Row: {
          amount: number | null
          created_at: string
          currency: string | null
          event_type: string
          id: string
          metadata: Json | null
          status: string
          stripe_event_id: string | null
          subscription_id: string | null
          user_id: string
        }
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          status?: string
          stripe_event_id?: string | null
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          status?: string
          stripe_event_id?: string | null
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_transactions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "user_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      team_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          email: string
          expires_at: string | null
          id: string
          invited_at: string | null
          invited_by: string
          message: string | null
          revoked_at: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          email: string
          expires_at?: string | null
          id?: string
          invited_at?: string | null
          invited_by: string
          message?: string | null
          revoked_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          email?: string
          expires_at?: string | null
          id?: string
          invited_at?: string | null
          invited_by?: string
          message?: string | null
          revoked_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tutorials: {
        Row: {
          category: string
          created_at: string
          description: string
          duration: string
          id: string
          image_url: string
          title: string
          updated_at: string
          views: number
        }
        Insert: {
          category: string
          created_at?: string
          description: string
          duration: string
          id?: string
          image_url: string
          title: string
          updated_at?: string
          views?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          image_url?: string
          title?: string
          updated_at?: string
          views?: number
        }
        Relationships: []
      }
      use_case_submissions: {
        Row: {
          author_avatar: string | null
          author_name: string
          category: string
          challenges: string | null
          company: string | null
          contact_info: string | null
          cost_saved: string | null
          created_at: string
          description: string
          id: string
          implementation_time: string | null
          industry: string | null
          is_featured: boolean | null
          likes: number | null
          recommendations: string | null
          results: string | null
          roi_achieved: string | null
          status: string | null
          time_saved: string | null
          title: string
          tools_used: string[] | null
          updated_at: string
          user_id: string | null
          views: number | null
        }
        Insert: {
          author_avatar?: string | null
          author_name: string
          category: string
          challenges?: string | null
          company?: string | null
          contact_info?: string | null
          cost_saved?: string | null
          created_at?: string
          description: string
          id?: string
          implementation_time?: string | null
          industry?: string | null
          is_featured?: boolean | null
          likes?: number | null
          recommendations?: string | null
          results?: string | null
          roi_achieved?: string | null
          status?: string | null
          time_saved?: string | null
          title: string
          tools_used?: string[] | null
          updated_at?: string
          user_id?: string | null
          views?: number | null
        }
        Update: {
          author_avatar?: string | null
          author_name?: string
          category?: string
          challenges?: string | null
          company?: string | null
          contact_info?: string | null
          cost_saved?: string | null
          created_at?: string
          description?: string
          id?: string
          implementation_time?: string | null
          industry?: string | null
          is_featured?: boolean | null
          likes?: number | null
          recommendations?: string | null
          results?: string | null
          roi_achieved?: string | null
          status?: string | null
          time_saved?: string | null
          title?: string
          tools_used?: string[] | null
          updated_at?: string
          user_id?: string | null
          views?: number | null
        }
        Relationships: []
      }
      user_activities: {
        Row: {
          activity_type: string
          created_at: string | null
          description: string | null
          id: string
          metadata: Json | null
          title: string
          user_id: string
        }
        Insert: {
          activity_type: string
          created_at?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          title: string
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_brand_contexts: {
        Row: {
          additional_info: string | null
          analysis_depth: string | null
          analysis_result: Json | null
          brand_archetype: string | null
          brand_essence: string | null
          brand_personality: string | null
          brand_psychology: string | null
          communication_patterns: string | null
          company_name: string | null
          competitive_positioning: string | null
          competitors: string | null
          created_at: string | null
          cta_style: string | null
          description: string | null
          emotional_triggers: string[] | null
          id: string
          images_analysis_results: string | null
          industry: string | null
          keywords: string[] | null
          platform_recommendations: Json | null
          target_audience: string | null
          tone_summary: string | null
          updated_at: string | null
          uploaded_documents: Json | null
          uploaded_images: Json | null
          user_id: string
          values: string | null
          visual_identity_analysis: string | null
          website_url: string | null
          xml_feed_url: string | null
        }
        Insert: {
          additional_info?: string | null
          analysis_depth?: string | null
          analysis_result?: Json | null
          brand_archetype?: string | null
          brand_essence?: string | null
          brand_personality?: string | null
          brand_psychology?: string | null
          communication_patterns?: string | null
          company_name?: string | null
          competitive_positioning?: string | null
          competitors?: string | null
          created_at?: string | null
          cta_style?: string | null
          description?: string | null
          emotional_triggers?: string[] | null
          id?: string
          images_analysis_results?: string | null
          industry?: string | null
          keywords?: string[] | null
          platform_recommendations?: Json | null
          target_audience?: string | null
          tone_summary?: string | null
          updated_at?: string | null
          uploaded_documents?: Json | null
          uploaded_images?: Json | null
          user_id: string
          values?: string | null
          visual_identity_analysis?: string | null
          website_url?: string | null
          xml_feed_url?: string | null
        }
        Update: {
          additional_info?: string | null
          analysis_depth?: string | null
          analysis_result?: Json | null
          brand_archetype?: string | null
          brand_essence?: string | null
          brand_personality?: string | null
          brand_psychology?: string | null
          communication_patterns?: string | null
          company_name?: string | null
          competitive_positioning?: string | null
          competitors?: string | null
          created_at?: string | null
          cta_style?: string | null
          description?: string | null
          emotional_triggers?: string[] | null
          id?: string
          images_analysis_results?: string | null
          industry?: string | null
          keywords?: string[] | null
          platform_recommendations?: Json | null
          target_audience?: string | null
          tone_summary?: string | null
          updated_at?: string | null
          uploaded_documents?: Json | null
          uploaded_images?: Json | null
          user_id?: string
          values?: string | null
          visual_identity_analysis?: string | null
          website_url?: string | null
          xml_feed_url?: string | null
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          balance: number
          created_at: string
          id: string
          last_reset_date: string | null
          monthly_limit: number | null
          monthly_used: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          last_reset_date?: string | null
          monthly_limit?: number | null
          monthly_used?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          last_reset_date?: string | null
          monthly_limit?: number | null
          monthly_used?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_files: {
        Row: {
          created_at: string | null
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_notifications: {
        Row: {
          created_at: string | null
          dismissed_at: string | null
          id: string
          is_dismissed: boolean
          is_read: boolean
          notification_id: string
          read_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          dismissed_at?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          notification_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          dismissed_at?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          notification_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notifications_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_onboarding: {
        Row: {
          ai_preference: string | null
          ai_savviness: string | null
          brand_colors: string[] | null
          business_type: string | null
          communication_style: string | null
          company_info: Json | null
          completed_at: string | null
          created_at: string | null
          detected_style: Json | null
          id: string
          key_phrases: string[] | null
          phone_number: string | null
          problems_expectations: string | null
          target_customers: string | null
          updated_at: string | null
          use_cases: string[] | null
          user_id: string
          user_industry: string | null
          visual_analysis: Json | null
          work_style: string | null
        }
        Insert: {
          ai_preference?: string | null
          ai_savviness?: string | null
          brand_colors?: string[] | null
          business_type?: string | null
          communication_style?: string | null
          company_info?: Json | null
          completed_at?: string | null
          created_at?: string | null
          detected_style?: Json | null
          id?: string
          key_phrases?: string[] | null
          phone_number?: string | null
          problems_expectations?: string | null
          target_customers?: string | null
          updated_at?: string | null
          use_cases?: string[] | null
          user_id: string
          user_industry?: string | null
          visual_analysis?: Json | null
          work_style?: string | null
        }
        Update: {
          ai_preference?: string | null
          ai_savviness?: string | null
          brand_colors?: string[] | null
          business_type?: string | null
          communication_style?: string | null
          company_info?: Json | null
          completed_at?: string | null
          created_at?: string | null
          detected_style?: Json | null
          id?: string
          key_phrases?: string[] | null
          phone_number?: string | null
          problems_expectations?: string | null
          target_customers?: string | null
          updated_at?: string | null
          use_cases?: string[] | null
          user_id?: string
          user_industry?: string | null
          visual_analysis?: Json | null
          work_style?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          is_blocked: boolean | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_blocked?: boolean | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_blocked?: boolean | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          cancelled_at: string | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          expires_at: string | null
          id: string
          metadata: Json | null
          plan_id: string | null
          started_at: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          cancel_at_period_end?: boolean | null
          cancelled_at?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          plan_id?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_type?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          cancelled_at?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          expires_at?: string | null
          id?: string
          metadata?: Json | null
          plan_id?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_texts: {
        Row: {
          content: string
          created_at: string | null
          id: string
          status: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_urls: {
        Row: {
          content: string | null
          created_at: string | null
          description: string | null
          id: string
          status: string | null
          title: string | null
          updated_at: string | null
          url: string
          user_id: string
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          status?: string | null
          title?: string | null
          updated_at?: string | null
          url: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          status?: string | null
          title?: string | null
          updated_at?: string | null
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      vehicle_images: {
        Row: {
          ai_analysis: Json | null
          created_at: string | null
          file_size: number | null
          filename: string
          height: number | null
          id: string
          mime_type: string | null
          original_filename: string | null
          public_url: string | null
          status: string | null
          storage_path: string
          updated_at: string | null
          upload_order: number | null
          user_id: string
          vehicle_listing_id: string
          width: number | null
        }
        Insert: {
          ai_analysis?: Json | null
          created_at?: string | null
          file_size?: number | null
          filename: string
          height?: number | null
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          public_url?: string | null
          status?: string | null
          storage_path: string
          updated_at?: string | null
          upload_order?: number | null
          user_id: string
          vehicle_listing_id: string
          width?: number | null
        }
        Update: {
          ai_analysis?: Json | null
          created_at?: string | null
          file_size?: number | null
          filename?: string
          height?: number | null
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          public_url?: string | null
          status?: string | null
          storage_path?: string
          updated_at?: string | null
          upload_order?: number | null
          user_id?: string
          vehicle_listing_id?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_images_vehicle_listing_id_fkey"
            columns: ["vehicle_listing_id"]
            isOneToOne: false
            referencedRelation: "vehicle_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_listings: {
        Row: {
          condition: string
          confidence_score: number | null
          created_at: string | null
          generated_content: string | null
          generation_metadata: Json | null
          highlights: string[] | null
          id: string
          image_analysis: Json | null
          is_public: boolean | null
          platform_listings: Json
          price: string
          selling_reason: string | null
          share_token: string | null
          shared_at: string | null
          status: string | null
          target_platforms: string[]
          updated_at: string | null
          urgency: string | null
          user_id: string
          vehicle_brand: string | null
          vehicle_images: Json | null
          vehicle_model: string | null
          vehicle_type: string
          vehicle_year: string | null
        }
        Insert: {
          condition: string
          confidence_score?: number | null
          created_at?: string | null
          generated_content?: string | null
          generation_metadata?: Json | null
          highlights?: string[] | null
          id?: string
          image_analysis?: Json | null
          is_public?: boolean | null
          platform_listings?: Json
          price: string
          selling_reason?: string | null
          share_token?: string | null
          shared_at?: string | null
          status?: string | null
          target_platforms?: string[]
          updated_at?: string | null
          urgency?: string | null
          user_id: string
          vehicle_brand?: string | null
          vehicle_images?: Json | null
          vehicle_model?: string | null
          vehicle_type?: string
          vehicle_year?: string | null
        }
        Update: {
          condition?: string
          confidence_score?: number | null
          created_at?: string | null
          generated_content?: string | null
          generation_metadata?: Json | null
          highlights?: string[] | null
          id?: string
          image_analysis?: Json | null
          is_public?: boolean | null
          platform_listings?: Json
          price?: string
          selling_reason?: string | null
          share_token?: string | null
          shared_at?: string | null
          status?: string | null
          target_platforms?: string[]
          updated_at?: string | null
          urgency?: string | null
          user_id?: string
          vehicle_brand?: string | null
          vehicle_images?: Json | null
          vehicle_model?: string | null
          vehicle_type?: string
          vehicle_year?: string | null
        }
        Relationships: []
      }
      video_generation_jobs: {
        Row: {
          created_at: string | null
          error_message: string | null
          id: number
          job_id: string
          model_used: string
          prompt: string
          result_url: string | null
          status: string
          updated_at: string | null
          user_id: string
          variant_index: number
        }
        Insert: {
          created_at?: string | null
          error_message?: string | null
          id?: number
          job_id: string
          model_used: string
          prompt: string
          result_url?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
          variant_index: number
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          id?: number
          job_id?: string
          model_used?: string
          prompt?: string
          result_url?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
          variant_index?: number
        }
        Relationships: []
      }
      views: {
        Row: {
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          session_id: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      web_sessions: {
        Row: {
          created_at: string | null
          id: string
          ip_address: string | null
          session_id: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          session_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          session_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      community_stats: {
        Row: {
          discussions: number | null
          members: number | null
          posts_today: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      allow_storage_access: { Args: never; Returns: boolean }
      cleanup_old_error_logs: { Args: { cutoff_date: string }; Returns: number }
      get_admin_users_data: {
        Args: never
        Returns: {
          ai_preference: string
          avatar_url: string
          company: string
          company_name: string
          company_size: string
          created_at: string
          credits_balance: number
          credits_monthly_limit: number
          credits_monthly_used: number
          email: string
          email_confirmed_at: string
          email_verified: boolean
          experience_level: string
          first_name: string
          goals: string[]
          industry: string
          is_active: boolean
          is_blocked: boolean
          last_name: string
          last_sign_in_at: string
          name: string
          onboarding_completed: string
          onboarding_phone: string
          phone: string
          phone_verified: boolean
          problems_expectations: string
          role: string
          subscription_expires_at: string
          subscription_status: string
          subscription_type: string
          user_id: string
          user_industry: string
          website: string
          work_style: string
        }[]
      }
      get_error_logs: {
        Args: {
          category_filter?: string
          end_date?: string
          level_filter?: string
          limit_count?: number
          start_date?: string
        }
        Returns: {
          category: string
          context: string
          created_at: string
          error_details: Json
          id: string
          level: string
          message: string
          stack_trace: string
          url: string
          user_agent: string
          user_id: string
          user_role: string
        }[]
      }
      get_error_statistics: {
        Args: { days_count?: number; start_date: string }
        Returns: Json
      }
      get_user_display_name_client: {
        Args: { user_id: string }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_agent_views: {
        Args: { agent_slug: string }
        Returns: undefined
      }
      increment_post_share_count: {
        Args: { post_id: string }
        Returns: undefined
      }
      increment_post_view_count: {
        Args: { post_id: string }
        Returns: undefined
      }
      is_admin: { Args: never; Returns: boolean }
      log_error: {
        Args: {
          category: string
          context?: string
          created_at?: string
          error_details?: string
          level: string
          message: string
          stack_trace?: string
          url?: string
          user_agent?: string
          user_id?: string
          user_role?: string
        }
        Returns: undefined
      }
      reset_monthly_credits: { Args: never; Returns: number }
      sync_user_credits_with_subscription: {
        Args: { p_monthly_credits: number; p_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const

