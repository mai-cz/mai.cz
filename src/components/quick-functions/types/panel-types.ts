/**
 * Types and interfaces for QuickFunctionSlidePanel component
 * Extracted from QuickFunctionSlidePanel.tsx for better organization
 */

export interface QuickFunctionSlidePanelProps {
  type: 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'tiktok' | 'blog' | 'product' | 'ads' | 'content-ideas' | 'email' | 'linkedin-post' | 'sms-message' | 'newsletter' | 'ad-image-generator' | 'video-transcription' | 'audio-transcription' | 'language-translation' | 'presentation-maker' | 'logo-generator' | 'audit-eshop' | 'analyza-produktu' | 'ai-chatbot' | 'eshop-newsletter' | 'faq-generator' | 'product-reviews-response' | 'return-exchange-email' | 'cross-sell-recommendations' | 'bazos-sbazar-ad' | 'facebook-marketplace' | 'pricing-negotiation' | 'photo-description-guide' | 'buyer-inquiry-responses' | 'facebook-instagram-ads' | 'google-ads-copy' | 'email-marketing-campaign' | 'influencer-outreach' | 'brand-messaging' | 'vehicle-listing' | 'technical-description' | 'pricing-estimation' | 'buyer-inquiry' | 'service-communication' | 'project-proposal' | 'freelancer-communication' | 'time-estimation' | 'invoicing' | 'portfolio-presentation' | 'business-plany' | 'investor-pitche' | 'financni-analyzy' | 'marketing-strategie' | 'team-komunikace' | 'text-summary' | 'essay-paper' | 'presentation' | 'study-plan' | 'property-listing' | 'property-presentation' | 'client-communication' | 'market-analysis' | 'email-follow-up';
  title: string;
  description: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  onContentGenerated?: () => void;
  preFilledData?: FormData;
}

export interface FormData {
  [key: string]: string | boolean | File;
}

export interface UserFile {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
}

export interface UserUrl {
  id: string;
  url: string;
  title?: string;
  created_at: string;
}

export interface UserText {
  id: string;
  title?: string;
  content: string;
  created_at: string;
}

export interface AILoadingAnimationProps {
  type: string;
  currentStep: number;
}

export interface LoadingStep {
  icon: any; // Lucide icon component
  text: string;
  color: string;
}

export interface VehicleInfo {
  brand: string;
  model: string;
  year: string;
  price: string;
  condition: string;
  vehicleType: string;
}

export interface ImageAnalysis {
  brand: string;
  model: string;
  confidence: number;
  highlights?: string[];
  estimatedValue?: string;
}

export interface PlatformListing {
  platform: string;
  content: string;
  metadata: {
    charCount: number;
    maxChars: number;
    audience: string;
    tone: string;
  };
}

export interface VehicleListingResponse {
  vehicleInfo: VehicleInfo;
  imageAnalysis?: ImageAnalysis;
  platformListings: Record<string, PlatformListing>;
}

export const AUTO_MOTO_FUNCTION_TYPES = [
  'vehicle-listing', 'technical-description', 'pricing-estimation', 
  'buyer-inquiry', 'service-communication', 'insurance-claims',
  'service-reports', 'warranty-docs', 'finance-offers', 
  'safety-inspections', 'seasonal-campaigns', 'legal-contracts',
  'follow-up-communication'
] as const;

export type AutoMotoFunctionType = typeof AUTO_MOTO_FUNCTION_TYPES[number];