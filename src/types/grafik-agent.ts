// Types for GrafikAgent component

export interface GrafikAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export interface GrafikRequest {
  image_input?: string;
  // Multiple images for OpenAI GPT Image-1 mixing
  image_inputs?: string[]; // Array of base64 images for mixing
  // Clothing try-on specific inputs
  model_image?: string; // Image of the person/model
  garment_image?: string; // Image of the clothing item
  is_clothing_tryon?: boolean; // Flag to indicate clothing try-on mode
  text_description: string;
  variant_count: number;
  output_type: 'image' | 'video';
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  cta_elements?: string;
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  quality?: 'low' | 'medium' | 'high' | 'auto'; // Quality for OpenAI GPT Image-1
  branding?: {
    colors?: string;
    fonts?: string;
    tone?: string;
  };
  video_duration?: number;
  user_id?: string;
  selected_model?: string; // Specific model selection
  // Nově FE deklarace use_case pro BE mapování
  use_case?:
    | 'try_on'
    | 'hyperrealistic_scene'
    | 'interior_photos'
    | 'product_photos'
    | 'product_video'
    | 'social_ad'
    | 'luxury_brand_ad'
    | 'billboard_product'
    | 'product_infographic'
    | 'banners_flyers'
    | 'photo_edit_inpainting'
    | 'youtube_tiktok_thumbnail'
    | 'collage_story';
}

export interface GrafikVariant {
  id: string;
  url: string;
  model_used: string;
  style: string;
  metadata: {
    prompt_used: string;
    generation_time: number;
    model_settings: any;
  };
}

export interface GrafikOutput {
  variants: GrafikVariant[];
  total_generation_time: number;
  recommendations?: string[];
}

export interface HistoryRecord {
  id: string;
  prompt: string;
  style?: string;
  output_type: 'image' | 'video';
  aspect_ratio?: string;
  generated_urls: string[];
  used_model?: string;
  variant_count: number;
  created_at: string;
  total_generation_time?: number;
  is_clothing_tryon?: boolean;
}

// Use-case specific state interfaces
export interface TryOnData {
  modelImage: File | null;
  garmentImage: File | null;
  isReadyToGenerate: boolean;
}

export interface HyperrealisticData {
  description: string;
  style: string;
  aspectRatio: string;
  quality: string;
  variantCount: number;
  referenceImages: File[];
  isReadyToGenerate: boolean;
  costEstimate: number;
}

export interface ProductPhotosData {
  sceneDescription: string;
  selectedAiModel: string;
  style: string;
  variantCount: number;
  aspectRatio: string;
  quality: string;
  productImages: File[];
  productImagePreviews: string[];
  isReadyToGenerate: boolean;
  costEstimate: number;
}

export interface ProductVideoData {
  description: string;
  sourceImage: File | null;
  videoDuration: number;
  style: string;
  aspectRatio: string;
  variantCount: number;
  isReadyToGenerate: boolean;
  costEstimate: number;
}

export interface MarketingAdsData {
  adType: 'social_ad' | 'luxury_brand_ad';
  description: string;
  sourceImage: File | null;
  style: string;
  aspectRatio: string;
  variantCount: number;
  ctaElements: string;
  brandColors: string;
  brandFonts: string;
  brandTone: string;
  isReadyToGenerate: boolean;
  costEstimate: number;
}

// Form data interface
export interface FormData {
  text_description: string;
  variant_count: number;
  output_type: 'image' | 'video';
  style?: string;
  cta_elements?: string;
  aspect_ratio?: string;
  quality?: string;
  branding?: {
    colors?: string;
    fonts?: string;
    tone?: string;
  };
  video_duration?: number;
  selected_model?: string;
}
