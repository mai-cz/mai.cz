export interface ProductAnalysis {
  title: string;
  description: string;
  category: string;
  price?: number;
  brand?: string;
  condition: 'new' | 'used' | 'refurbished' | 'for_parts';
  images: string[];
  features: string[];
  specifications: Record<string, string>;
  marketValue?: {
    min: number;
    max: number;
    recommended: number;
  };
}

export interface ImageAnalysis {
  productName: string;
  category: string;
  condition: 'new' | 'used' | 'refurbished';
  features: string[];
  estimatedValue?: {
    min: number;
    max: number;
  };
  description: string;
  tags: string[];
  color?: string;
  brand?: string;
  material?: string;
  size?: string;
  specifications?: Record<string, string>;
  recommendedPlatforms?: string[];
  platformReasoning?: string;
}

// New interface for individual marketplace posts
export interface MarketplacePost {
  id: string;
  user_id: string;
  analysis_id: string;
  
  // Post content
  platform: keyof PlatformSettings;
  title: string;
  description: string;
  content: string;
  
  // Post metadata
  price?: number;
  category: string;
  hashtags?: string[];
  images: string[];
  
  // Generation config
  output_format: OutputFormat;
  language: 'cs' | 'sk' | 'en';
  tone: 'professional' | 'casual' | 'enthusiastic' | 'persuasive' | 'custom';
  
  // SEO and engagement
  seo_optimized: boolean;
  call_to_action?: string;
  engagement_data?: {
    hooks?: string[];
    urgency?: string;
    benefits?: string[];
  };
  
  // Publishing data
  is_published: boolean;
  published_at?: string;
  shared_count: number;
  view_count: number;
  
  // Timestamps
  created_at: string;
  updated_at: string;
}

// Sharing configuration for social platforms
export interface SocialPlatformConfig {
  name: string;
  shareUrl: string;
  icon: string;
  color: string;
  maxTitleLength?: number;
  maxDescriptionLength?: number;
  supportsImages: boolean;
}

// Social sharing data
export interface SharingData {
  url: string;
  title: string;
  description: string;
  image?: string;
  hashtags?: string[];
}

// Sharing result
export interface SharingResult {
  platform: string;
  shareUrl: string;
  success: boolean;
  error?: string;
}

export interface PlatformSettings {
  bazos: {
    category: string;
    region: string;
    phoneVisible: boolean;
  };
  sbazar: {
    category: string;
    location: string;
  };
  facebook: {
    category: string;
    location: string;
    delivery: boolean;
  };
  instagram: {
    hashtags: string[];
    stories: boolean;
  };
  pinterest: {
    hashtags: string[];
    boards: string[];
  };
  tiktok: {
    hashtags: string[];
    music?: string;
  };
  linkedin: {
    professional: boolean;
    industry: string;
  };
  google: {
    keywords: string[];
    targetLocation: string;
  };
}

export interface GeneratedAd {
  platform: keyof PlatformSettings;
  title: string;
  description: string;
  price: number;
  hashtags?: string[];
  category: string;
  images: string[];
  seoOptimized: boolean;
  callToAction: string;
  engagement: {
    hooks: string[];
    urgency: string;
    benefits: string[];
  };
  // New field for post ID when saved
  postId?: string;
}

export interface MarketplaceAnalysis {
  productAnalysis: ProductAnalysis;
  generatedAds: GeneratedAd[];
  recommendations: {
    bestPlatforms: string[];
    platformReasoning?: string;
    pricing: {
      strategy: string;
      recommendedPrice: number;
      competitorRange: { min: number; max: number };
    };
    timing: {
      bestDays: string[];
      bestHours: string[];
    };
    improvements: string[];
  };
  estimatedResults: {
    viewsPerWeek: number;
    inquiriesPerWeek: number;
    soldInDays: number;
  };
}

export interface MarketplaceAgentConfig {
  name: string;
  userId: string;
  platforms: (keyof PlatformSettings)[];
  outputFormats: OutputFormat[];
  defaultCategory?: string;
  defaultLocation?: string;
  autoSeoOptimization: boolean;
  priceAnalysisEnabled: boolean;
  marketResearchEnabled: boolean;
  language: 'cs' | 'sk' | 'en';
  tone: 'professional' | 'casual' | 'enthusiastic' | 'persuasive' | 'custom';
  customTone?: string;
  customPrompt?: string;
}

export type OutputFormat = 
  | 'facebook-post'
  | 'instagram-post'
  | 'linkedin-post'
  | 'tiktok-video'
  | 'bazos-listing'
  | 'sbazar-listing'
  | 'sauto-listing'
  | 'tipcars-listing'
  | 'auto-cz-listing'
  | 'aaa-auto-listing'
  | 'mobile-de-listing'
  | 'motobazar-listing'
  | 'facebook-marketplace-auto'
  | 'google-ads'
  | 'meta-ads'
  | 'email-marketing'
  | 'sms-message'
  | 'blog-post'
  | 'newsletter'
  | 'product-description'
  | 'video-script'
  | 'press-release'
  | 'pinterest-pin'
  | 'twitter-post'
  | 'youtube-description';

export interface OutputFormatConfig {
  id: OutputFormat;
  name: string;
  description: string;
  category: 'social' | 'marketplace' | 'advertising' | 'content' | 'communication' | 'automotive';
  icon: string;
  defaultEnabled: boolean;
} 