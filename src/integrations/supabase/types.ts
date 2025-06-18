export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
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
          author_name: string
          content: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          author_avatar?: string | null
          author_name: string
          content: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string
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
          author_name: string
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
          author_name: string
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
          author_name?: string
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
          product_analysis: Json
          product_name: string
          recommendations: Json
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
          product_analysis: Json
          product_name: string
          recommendations: Json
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
          product_analysis?: Json
          product_name?: string
          recommendations?: Json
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
      news_articles: {
        Row: {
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
      user_credits: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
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
          company_info: Json | null
          completed_at: string | null
          created_at: string | null
          id: string
          phone_number: string | null
          problems_expectations: string | null
          updated_at: string | null
          use_cases: string[] | null
          user_id: string
          work_style: string | null
        }
        Insert: {
          ai_preference?: string | null
          ai_savviness?: string | null
          company_info?: Json | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          phone_number?: string | null
          problems_expectations?: string | null
          updated_at?: string | null
          use_cases?: string[] | null
          user_id: string
          work_style?: string | null
        }
        Update: {
          ai_preference?: string | null
          ai_savviness?: string | null
          company_info?: Json | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          phone_number?: string | null
          problems_expectations?: string | null
          updated_at?: string | null
          use_cases?: string[] | null
          user_id?: string
          work_style?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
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
      allow_storage_access: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      cleanup_old_error_logs: {
        Args: { cutoff_date: string }
        Returns: number
      }
      get_admin_users_data: {
        Args: Record<PropertyKey, never>
        Returns: {
          user_id: string
          email: string
          name: string
          first_name: string
          last_name: string
          avatar_url: string
          phone: string
          website: string
          company: string
          created_at: string
          last_sign_in_at: string
          email_confirmed_at: string
          email_verified: boolean
          phone_verified: boolean
          role: string
          subscription_type: string
          subscription_status: string
          subscription_expires_at: string
          company_name: string
          industry: string
          company_size: string
          goals: string[]
          experience_level: string
          ai_preference: string
          work_style: string
          problems_expectations: string
          onboarding_completed: string
          onboarding_phone: string
          is_active: boolean
        }[]
      }
      get_error_logs: {
        Args: {
          limit_count?: number
          category_filter?: string
          level_filter?: string
          start_date?: string
          end_date?: string
        }
        Returns: {
          id: string
          level: string
          category: string
          message: string
          context: string
          user_id: string
          user_role: string
          error_details: Json
          stack_trace: string
          url: string
          user_agent: string
          created_at: string
        }[]
      }
      get_error_statistics: {
        Args: { start_date: string; days_count?: number }
        Returns: Json
      }
      has_role: {
        Args: {
          _user_id: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: boolean
      }
      increment_agent_views: {
        Args: { agent_slug: string }
        Returns: undefined
      }
      log_error: {
        Args: {
          level: string
          category: string
          message: string
          context?: string
          user_id?: string
          user_role?: string
          error_details?: string
          stack_trace?: string
          url?: string
          user_agent?: string
          created_at?: string
        }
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

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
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
