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
      marketplace_posts: {
        Row: {
          id: string
          user_id: string | null
          analysis_id: string | null
          platform: string
          title: string
          description: string
          content: string
          price: number | null
          category: string | null
          hashtags: string[] | null
          images: string[] | null
          output_format: string
          language: string | null
          tone: string | null
          seo_optimized: boolean | null
          call_to_action: string | null
          engagement_data: Json | null
          is_published: boolean | null
          published_at: string | null
          shared_count: number | null
          view_count: number | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id?: string | null
          analysis_id?: string | null
          platform: string
          title: string
          description: string
          content: string
          price?: number | null
          category?: string | null
          hashtags?: string[] | null
          images?: string[] | null
          output_format: string
          language?: string | null
          tone?: string | null
          seo_optimized?: boolean | null
          call_to_action?: string | null
          engagement_data?: Json | null
          is_published?: boolean | null
          published_at?: string | null
          shared_count?: number | null
          view_count?: number | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string | null
          analysis_id?: string | null
          platform?: string
          title?: string
          description?: string
          content?: string
          price?: number | null
          category?: string | null
          hashtags?: string[] | null
          images?: string[] | null
          output_format?: string
          language?: string | null
          tone?: string | null
          seo_optimized?: boolean | null
          call_to_action?: string | null
          engagement_data?: Json | null
          is_published?: boolean | null
          published_at?: string | null
          shared_count?: number | null
          view_count?: number | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_posts_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "marketplace_analysis_history"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketplace_posts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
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
                      visual_analysis?: Json | null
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
      user_credits: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
          monthly_limit: number
          monthly_used: number
          last_reset_date: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
          monthly_limit?: number
          monthly_used?: number
          last_reset_date?: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          monthly_limit?: number
          monthly_used?: number
          last_reset_date?: string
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
