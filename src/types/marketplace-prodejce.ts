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
  defaultCategory?: string;
  defaultLocation?: string;
  autoSeoOptimization: boolean;
  priceAnalysisEnabled: boolean;
  marketResearchEnabled: boolean;
  language: 'cs' | 'sk' | 'en';
  tone: 'professional' | 'casual' | 'enthusiastic' | 'persuasive' | 'custom';
  customTone?: string;
} 