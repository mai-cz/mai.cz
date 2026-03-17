export interface BusinessAnalysis {
  business_name: string;
  industry: string;
  location: string;
  services: string[];
  usp: string[];
  contact: {
    phone?: string;
    email?: string;
    address?: string;
    website?: string;
    social_media?: {
      facebook?: string;
      instagram?: string;
      linkedin?: string;
      twitter?: string;
    };
  };
  process?: string[];
  about?: string;
  team?: string[];
  certifications?: string[];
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
    analysis_time: number;
    confidence_score: number;
    last_updated: string;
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
