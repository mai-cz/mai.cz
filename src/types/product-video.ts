// Types specifically for the Product Video functionality
export interface ProductVideoRequest {
  text_description: string;
  image_input?: string;           // Single image for video generation
  video_duration?: number;        // Video duration in seconds (5-15s)
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  variant_count: number;          // 1-3 video variants
  user_id?: string;
  use_case: 'product_video';
  output_type: 'video';
}

export interface ProductVideoVariant {
  id: string;
  url: string;
  model_used: string;
  generation_time: number;
  duration: number;
  file_size?: number;
}

export interface ProductVideoOutput {
  success: boolean;
  variants?: ProductVideoVariant[];
  error?: string;
  total_generation_time?: number;
  recommendations?: string[];
}

export interface ProductVideoState {
  description: string;
  sourceImage: File | null;
  sourceImagePreview: string | null;
  videoDuration: number;
  style: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspectRatio: '1:1' | '4:5' | '16:9' | '3:4';
  variantCount: number;
}

export interface ProductVideoCallbacks {
  onDescriptionChange: (description: string) => void;
  onSourceImageChange: (image: File | null) => void;
  onRemoveSourceImage: () => void;
  onVideoDurationChange: (duration: number) => void;
  onStyleChange: (style: string) => void;
  onAspectRatioChange: (ratio: string) => void;
  onVariantCountChange: (count: number) => void;
}

// Available styles for product videos
export const PRODUCT_VIDEO_STYLES = [
  { value: 'moderní', label: 'Moderní', description: 'Čisté linie, současný design' },
  { value: 'luxusní', label: 'Luxusní', description: 'Prémiové materiály a elegance' },
  { value: 'lifestyle', label: 'Lifestyle', description: 'Příjemný a útulný pocit' },
  { value: 'cartoon', label: 'Cartoon', description: 'Hravý a zábavný styl' },
  { value: 'cinematic', label: 'Cinematic', description: 'Dramatické osvětlení a kompozice' },
  { value: 'techy', label: 'Techy', description: 'Futuristický a high-tech vzhled' },
  { value: 'jiný', label: 'Jiný', description: 'Vlastní styl podle popisu' }
] as const;

// Available aspect ratios for videos
export const PRODUCT_VIDEO_ASPECT_RATIOS = [
  { value: '16:9', label: '16:9 (Landscape)', description: 'YouTube, LinkedIn, Web' },
  { value: '9:16', label: '9:16 (Portrait)', description: 'TikTok, Instagram Stories' },
  { value: '1:1', label: '1:1 (Square)', description: 'Instagram Feed, Facebook' },
  { value: '4:5', label: '4:5 (Portrait)', description: 'Instagram Feed vertikální' }
] as const;

// Available video durations
export const PRODUCT_VIDEO_DURATIONS = [
  { value: 5, label: '5 sekund', description: 'Ideální pro Instagram Stories' },
  { value: 10, label: '10 sekund', description: 'Vyvážené pro většinu platforem' },
  { value: 15, label: '15 sekund', description: 'Delší obsah pro YouTube Shorts' }
] as const;

// Placeholder texts for different styles
export const getPlaceholderForVideoStyle = (style?: string): string => {
  const placeholders: Record<string, string> = {
    'moderní': "Např.: 'Dynamické video produktu s rotací 360°, moderní studio prostředí'",
    'luxusní': "Např.: 'Elegantní prezentace produktu s jemným osvětlením, luxusní atmosféra'",
    'lifestyle': "Např.: 'Produkt v domácím prostředí, přirozené použití, útulná atmosféra'",
    'cartoon': "Např.: 'Hravé video s animovanými prvky, veselé barvy, zábavná hudba'",
    'cinematic': "Např.: 'Dramatické video s pomalými záběry, kontrastní osvětlení'",
    'techy': "Např.: 'Futuristické video s high-tech prvky, digitální efekty'",
    'jiný': "Např.: 'Dynamické video produktu s rotací 360°, elegantní pozadí, přidej moderní hudbu'"
  };
  
  return placeholders[style || ''] || "Např.: 'Dynamické video produktu s rotací 360°, elegantní pozadí, přidej moderní hudbu'";
};

// Recommendations for product videos
export const PRODUCT_VIDEO_RECOMMENDATIONS = [
  "Krátká videa (5s) jsou ideální pro Instagram Stories",
  "Delší videa (10s) fungují lépe na LinkedIn a YouTube Shorts", 
  "Zkuste přidat dynamické elementy jako rotaci nebo zoom",
  "Pro lepší výsledky nahrajte kvalitní foto produktu",
  "Specifikujte typ pohybu a hudební styl"
];

// Cost estimation for video generation (higher cost than images)
export const getVideoGenerationCost = (variantCount: number, duration: number): number => {
  const baseCost = 8; // Video je dražší než obrázky
  const durationMultiplier = duration <= 5 ? 1 : duration <= 10 ? 1.5 : 2;
  return Math.round(variantCount * baseCost * durationMultiplier);
};

// Model info for product video
export const PRODUCT_VIDEO_MODEL_INFO = {
  model: 'fal-ai/kling-video/v2.1/pro/image-to-video',
  description: 'Video generation from images',
  provider: 'Fal AI Kling Video',
  capabilities: ['Image-to-Video', 'Smooth motion', 'High quality output']
};
