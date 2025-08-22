// Types for Marketing Ads functionality (social_ad & luxury_brand_ad)
export interface MarketingAdRequest {
  text_description: string;
  image_input?: string;           // Single image for ad creation
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  variant_count: number;          // 1-4 variants
  cta_elements?: string;          // Call-to-action elements
  branding?: {
    colors?: string;
    fonts?: string;
    tone?: string;
  };
  user_id?: string;
  use_case: 'social_ad' | 'luxury_brand_ad';
  output_type: 'image';
  selected_model?: string;
}

export interface MarketingAdVariant {
  id: string;
  url: string;
  model_used: string;
  generation_time: number;
}

export interface MarketingAdOutput {
  success: boolean;
  variants?: MarketingAdVariant[];
  error?: string;
  total_generation_time?: number;
  recommendations?: string[];
}

export interface MarketingAdState {
  adType: 'social_ad' | 'luxury_brand_ad';
  description: string;
  sourceImage: File | null;
  sourceImagePreview: string | null;
  style: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspectRatio: '1:1' | '4:5' | '16:9' | '3:4';
  variantCount: number;
  ctaElements: string;
  brandColors: string;
  brandFonts: string;
  brandTone: string;
}

export interface MarketingAdCallbacks {
  onAdTypeChange: (type: 'social_ad' | 'luxury_brand_ad') => void;
  onDescriptionChange: (description: string) => void;
  onSourceImageChange: (image: File | null) => void;
  onRemoveSourceImage: () => void;
  onStyleChange: (style: string) => void;
  onAspectRatioChange: (ratio: string) => void;
  onVariantCountChange: (count: number) => void;
  onCtaElementsChange: (cta: string) => void;
  onBrandColorsChange: (colors: string) => void;
  onBrandFontsChange: (fonts: string) => void;
  onBrandToneChange: (tone: string) => void;
}

// Available marketing ad types
export const MARKETING_AD_TYPES = [
  { 
    value: 'social_ad', 
    label: 'Social Media Ad', 
    description: 'Facebook, Instagram, LinkedIn reklamy',
    emoji: '📣',
    model: 'fal-ai/imagen4/preview (Ultra)',
    focus: 'High-quality for marketing materials'
  },
  { 
    value: 'luxury_brand_ad', 
    label: 'Luxusní Reklama', 
    description: 'Prémiové značky a produkty',
    emoji: '💎',
    model: 'fal-ai/imagen4/preview (Ultra)',
    focus: 'Premium quality for luxury brands'
  }
] as const;

// Available styles for marketing ads
export const MARKETING_AD_STYLES = [
  { value: 'moderní', label: 'Moderní', description: 'Čisté linie, současný design' },
  { value: 'luxusní', label: 'Luxusní', description: 'Prémiové materiály a elegance' },
  { value: 'lifestyle', label: 'Lifestyle', description: 'Příjemný a útulný pocit' },
  { value: 'cartoon', label: 'Cartoon', description: 'Hravý a zábavný styl' },
  { value: 'cinematic', label: 'Cinematic', description: 'Dramatické osvětlení a kompozice' },
  { value: 'techy', label: 'Techy', description: 'Futuristický a high-tech vzhled' },
  { value: 'jiný', label: 'Jiný', description: 'Vlastní styl podle popisu' }
] as const;

// Available aspect ratios for marketing ads
export const MARKETING_AD_ASPECT_RATIOS = [
  { value: '1:1', label: '1:1 (Square)', description: 'Instagram Feed, Facebook Post' },
  { value: '4:5', label: '4:5 (Portrait)', description: 'Instagram Feed vertikální' },
  { value: '16:9', label: '16:9 (Landscape)', description: 'LinkedIn, Facebook Cover' },
  { value: '9:16', label: '9:16 (Stories)', description: 'Instagram/Facebook Stories' }
] as const;

// Common CTA examples
export const MARKETING_AD_CTA_EXAMPLES = [
  "KOUPIT NYNÍ",
  "ZJISTIT VÍCE", 
  "OBJEDNAT",
  "REZERVOVAT",
  "STÁHNOUT",
  "KONTAKTOVAT",
  "SLEVA 50%",
  "ZDARMA",
  "NOVÁ KOLEKCE",
  "LIMITOVANÁ NABÍDKA"
] as const;

// Placeholder texts for different ad types
export const getPlaceholderForAdType = (adType: 'social_ad' | 'luxury_brand_ad'): string => {
  const placeholders = {
    'social_ad': "Např.: 'Facebook reklama s výrazným textem SLEVA 50%, moderní design, CTA tlačítko KOUPIT NYNÍ'",
    'luxury_brand_ad': "Např.: 'Prémiová reklama s minimalistickým designem, elegantní typografie, luxusní atmosféra'"
  };
  
  return placeholders[adType];
};

// Recommendations for different ad types
export const getRecommendationsForAdType = (adType: 'social_ad' | 'luxury_brand_ad'): string[] => {
  const recommendations = {
    'social_ad': [
      "Vždy specifikujte jasné CTA (Koupit nyní, Zjistit více, Objednat)",
      "Použijte kontrastní barvy pro lepší viditelnost",
      "Testujte různé headline texty pro vyšší engagement",
      "Přidejte prvky urgence (SLEVA, OMEZENÁ NABÍDKA)",
      "Optimalizujte pro mobilní zobrazení"
    ],
    'luxury_brand_ad': [
      "Méně je více - soustřeďte se na eleganci a jednoduchost",
      "Používejte prémiové barvy (černá, bílá, zlatá)",
      "Vyvarujte se příliš výrazným prvkům a křiklavým barvám",
      "Zdůrazněte kvalitu a exkluzivitu",
      "Používejte minimalistickou typografii"
    ]
  };
  
  return recommendations[adType];
};

// Cost estimation for marketing ads (higher quality = higher cost)
export const getMarketingAdCost = (variantCount: number, adType: 'social_ad' | 'luxury_brand_ad'): number => {
  // Both use Imagen4 Ultra - premium pricing
  const baseCost = 4; // credits per variant for Ultra quality
  return variantCount * baseCost;
};

// Model info for marketing ads
export const MARKETING_AD_MODEL_INFO = {
  model: 'fal-ai/imagen4/preview (Ultra)',
  description: 'Premium quality for marketing materials',
  provider: 'Fal AI Imagen4 Ultra',
  capabilities: ['High resolution', 'Professional quality', 'Marketing optimized']
};
