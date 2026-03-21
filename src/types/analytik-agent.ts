export interface BusinessAnalysis {
  business_name: string;
  tagline?: string;
  industry: string;
  location: string;
  about?: string;
  founded_year?: string;
  company_size?: string;
  brand_identity?: {
    tone_of_voice?: string;
    brand_values?: string[];
    brand_personality?: string;
    target_emotion?: string;
  };
  visual_identity?: {
    primary_colors?: string[];
    logo_description?: string;
    design_style?: string;
    imagery_style?: string;
  };
  services: Array<{
    name: string;
    description?: string;
    benefits?: string[];
    price_range?: string;
  }> | string[];
  products?: Array<{
    name: string;
    description?: string;
    features?: string[];
    price?: string;
  }> | string[];
  usp: string[];
  value_proposition?: string;
  target_audience?: Array<{
    segment: string;
    description?: string;
    pain_points?: string[];
  }> | string[];
  pricing?: {
    model?: string;
    range?: string;
    currency?: string;
    payment_options?: string[];
  };
  contact: {
    phone?: string;
    email?: string;
    address?: string;
    website?: string;
    opening_hours?: string;
    response_time?: string;
    social_media?: {
      facebook?: string;
      instagram?: string;
      linkedin?: string;
      twitter?: string;
      youtube?: string;
      tiktok?: string;
    };
  };
  team?: Array<{
    name: string;
    role?: string;
    bio?: string;
  }> | string[];
  testimonials?: Array<{
    author: string;
    company?: string;
    text: string;
    rating?: string;
  }>;
  case_studies?: Array<{
    title: string;
    client?: string;
    challenge?: string;
    solution?: string;
    results?: string;
  }> | string[];
  certifications?: string[];
  technologies?: string[];
  partners?: string[];
  stats?: {
    years_in_business?: string;
    clients_served?: string;
    projects_completed?: string;
    satisfaction_rate?: string;
  };
  process?: Array<{
    step: number;
    title: string;
    description?: string;
  }> | string[];
  guarantees?: string[];
  delivery_time?: string;
  coverage_area?: string;
  languages?: string[];
  payment_methods?: string[];
  cta?: {
    primary?: string;
    secondary?: string;
    urgency?: string;
  };
  content_sections?: Array<{
    section_name: string;
    headline?: string;
    content?: string;
    cta?: string;
  }>;
  seo?: {
    meta_title?: string;
    meta_description?: string;
    keywords?: string[];
    h1_headlines?: string[];
  };
  competitive_advantages?: string[];
  awards?: string[];
  media_mentions?: string[];
  blog_topics?: string[];
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  keywords?: string[];
  working_hours?: string;
  additional_info?: Record<string, any>;
}

export interface Screenshot {
  id: string;
  url: string;
  page_type: 'landing' | 'about' | 'services' | 'contact' | 'other';
  device_type: 'desktop' | 'mobile' | 'tablet';
  storage_url: string;
  width: number;
  height: number;
  created_at: string;
}

export interface AnalysisRequest {
  urls: string[];
  user_id?: string;
  capture_screenshots?: boolean;
  screenshot_devices?: ('desktop' | 'mobile' | 'tablet')[];
  analysis_depth?: 'basic' | 'detailed' | 'comprehensive';
}

export interface AnalysisOutput {
  id: string;
  business_analysis: BusinessAnalysis;
  screenshots: Screenshot[];
  source_urls: string[];
  analysis_metadata: {
    total_pages_analyzed: number;
    total_pages_discovered?: number;
    discovered_urls?: string[];
    analysis_time: number;
    confidence_score: number;
    last_updated: string;
    raw_ai_response?: string;
    raw_html_content?: string;
    scraped_content_length?: number;
  };
  created_at: string;
}

export interface AnalytikAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export interface AnalysisHistoryRecord {
  id: string;
  user_id: string;
  business_name: string;
  industry: string;
  source_urls: string[];
  screenshot_count: number;
  created_at: string;
  analysis_data: AnalysisOutput;
}
