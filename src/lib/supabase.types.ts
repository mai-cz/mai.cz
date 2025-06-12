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
      // ... existing code ...
    }
  }
} 