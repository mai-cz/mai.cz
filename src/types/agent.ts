export interface Agent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  roi: number;
  time_savings_per_month: number;
  money_savings_per_month: number;
  image_url: string;
  color: 'primary' | 'secondary' | 'neutral';
  rating?: number;
  usage_count?: number;
  created_at?: string;
  updated_at?: string;
} 