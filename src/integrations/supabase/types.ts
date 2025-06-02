export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// Define the color type for agents
export type AgentColor = 'primary' | 'secondary' | 'neutral';

export interface Database {
  public: {
    Tables: {
      agents: {
        Row: {
          id: string
          name: string
          slug: string | null
          description: string
          category: string
          roi: number
          time_savings_per_month: number
          money_savings_per_month: number
          image_url: string
          color: AgentColor
          rating: number | null
          usage_count: number | null
          created_at: string
          updated_at: string | null
          views: number
        }
        Insert: {
          id?: string
          name: string
          slug?: string | null
          description: string
          category: string
          roi: number
          time_savings_per_month: number
          money_savings_per_month: number
          image_url: string
          color: AgentColor
          rating?: number | null
          usage_count?: number | null
          created_at?: string
          updated_at?: string | null
          views?: number
        }
        Update: {
          id?: string
          name?: string
          slug?: string | null
          description?: string
          category?: string
          roi?: number
          time_savings_per_month?: number
          money_savings_per_month?: number
          image_url?: string
          color?: AgentColor
          rating?: number | null
          usage_count?: number | null
          created_at?: string
          updated_at?: string | null
          views?: number
        }
      }
      courses: {
        Row: {
          id: string
          title: string
          description: string
          image_url: string | null
          students: number
          duration: number | null
          level: string | null
          instructor: string | null
          created_at: string | null
          updated_at: string | null
          views: number
        }
        Insert: {
          id?: string
          title: string
          description: string
          image_url?: string | null
          students?: number
          duration?: number | null
          level?: string | null
          instructor?: string | null
          created_at?: string | null
          updated_at?: string | null
          views?: number
        }
        Update: {
          id?: string
          title?: string
          description?: string
          image_url?: string | null
          students?: number
          duration?: number | null
          level?: string | null
          instructor?: string | null
          created_at?: string | null
          updated_at?: string | null
          views?: number
        }
      }
      landing_page_views: {
        Row: {
          id: string;
          session_id: string | null;
          user_agent: string | null;
          created_at: string | null;
          ip_address: string | null;
        };
        Insert: {
          id?: string;
          session_id?: string | null;
          user_agent?: string | null;
          created_at?: string | null;
          ip_address?: string | null;
        };
        Update: {
          id?: string;
          session_id?: string | null;
          user_agent?: string | null;
          created_at?: string | null;
          ip_address?: string | null;
        };
      }
      // Add additional tables as needed
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
