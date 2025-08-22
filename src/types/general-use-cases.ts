// Types for general use cases (billboard_product, product_infographic, banners_flyers, photo_edit_inpainting, youtube_tiktok_thumbnail, collage_story)
export type GeneralUseCaseType = 
  | 'billboard_product'
  | 'product_infographic' 
  | 'banners_flyers'
  | 'photo_edit_inpainting'
  | 'youtube_tiktok_thumbnail'
  | 'collage_story';

export interface GeneralUseCaseRequest {
  text_description: string;
  image_input?: string;           // Single image for most use cases
  image_inputs?: string[];        // Multiple images for collage_story
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  variant_count: number;          // 1-4 variants
  user_id?: string;
  use_case: GeneralUseCaseType;
  output_type: 'image';
  selected_model?: string;
}

export interface GeneralUseCaseState {
  useCaseType: GeneralUseCaseType;
  description: string;
  sourceImages: File[];
  sourceImagePreviews: string[];
  style: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  aspectRatio: '1:1' | '4:5' | '16:9' | '3:4';
  variantCount: number;
}

export interface GeneralUseCaseCallbacks {
  onDescriptionChange: (description: string) => void;
  onSourceImagesChange: (images: File[]) => void;
  onRemoveSourceImage: (index: number) => void;
  onStyleChange: (style: string) => void;
  onAspectRatioChange: (ratio: string) => void;
  onVariantCountChange: (count: number) => void;
}

// Configuration for each use case type
export const GENERAL_USE_CASE_CONFIG = {
  'billboard_product': {
    label: 'Billboard',
    emoji: '🪧',
    description: 'Umístění v ulici',
    model: 'fal-ai/flux-pro/kontext',
    modelDescription: 'Context-aware for realistic placement',
    placeholder: "Např.: 'Umísti produkt na billboard v centru Prahy, realistické osvětlení, městské prostředí'",
    maxImages: 1,
    requiresImage: true,
    costPerVariant: 3,
    recommendations: [
      "Produkt by měl být jasně viditelný i ze vzdálenosti",
      "Vyberte lokaci, která odpovídá vaší cílové skupině", 
      "Zkuste různé denní doby pro odlišné nálady"
    ]
  },
  'product_infographic': {
    label: 'Infografika',
    emoji: '🧭',
    description: 'Benefity produktu',
    model: 'fal-ai/flux/dev',
    modelDescription: 'Stylized for creative graphics',
    placeholder: "Např.: 'Infografika s klíčovými benefity produktu, moderní ikony, čistý layout'",
    maxImages: 1,
    requiresImage: false,
    costPerVariant: 2,
    recommendations: [
      "Označte maximálně 3-5 klíčových benefitů",
      "Používejte jednoduché ikony a čitelné fonty",
      "Zajistěte dobrou hierarchii informací"
    ]
  },
  'banners_flyers': {
    label: 'Bannery & letáky',
    emoji: '📰',
    description: 'Čistý layout',
    model: 'fal-ai/imagen4/preview (Standard)',
    modelDescription: 'Standard quality for print materials',
    placeholder: "Např.: 'Letáček s atraktivním designem, výrazné barvy, čitelné informace, call-to-action'",
    maxImages: 1,
    requiresImage: false,
    costPerVariant: 2,
    recommendations: [
      "Zaměřte se na jeden hlavní message",
      "Používejte čitelné fonty i při menších velikostech",
      "Nezapomeňte na kontaktní informace"
    ]
  },
  'photo_edit_inpainting': {
    label: 'Editace/Inpainting',
    emoji: '🪄',
    description: 'Odebrat pozadí/objekty',
    model: 'fal-ai/flux-pro/kontext',
    modelDescription: 'Context-aware for photo editing',
    placeholder: "Např.: 'Odstraň pozadí a nahraď moderním interiérem' nebo 'Vymaž osobu vlevo'",
    maxImages: 1,
    requiresImage: true,
    costPerVariant: 3,
    recommendations: [
      "Buďte co nejpřesnější v popisu toho, co chcete změnit",
      "Pro lepší výsledky nahrajte fotku ve vysoké kvalitě",
      "Zkuste různé varianty pozadí nebo objektů"
    ]
  },
  'youtube_tiktok_thumbnail': {
    label: 'YouTube/TikTok thumbnail',
    emoji: '🔥',
    description: 'Clickbaitový styl',
    model: 'fal-ai/imagen4/preview (Ultra)',
    modelDescription: 'High-impact for clickbait content',
    placeholder: "Např.: 'Clickbaitový thumbnail s výrazným textem, emocemi ve tváři, kontrastní barvy'",
    maxImages: 1,
    requiresImage: false,
    costPerVariant: 4,
    recommendations: [
      "Použijte výrazné emoce a kontrastní barvy",
      "Text by měl být čitelný i na malých obrazovkách",
      "Vyzkoušejte různé clickbaitové styly pro A/B testing"
    ]
  },
  'collage_story': {
    label: 'Koláže a Story',
    emoji: '🎭',
    description: 'Mix více fotek do příběhu',
    model: 'gpt-image-1 (OpenAI)',
    modelDescription: 'Advanced image mixing and composition',
    placeholder: "Např.: 'Vytvoř koláž showing proces vaření kávy od zrnka po šálek' nebo 'Mix fotek do moderní story'",
    maxImages: 10,
    requiresImage: true,
    costPerVariant: 5,
    recommendations: [
      "Nahrajte 2-10 souvisejících fotek pro nejlepší výsledek",
      "Jasně popište jak fotky propojit nebo jaký příběh vytvořit",
      "Funguje skvěle pro before/after, step-by-step či timeline obsah"
    ]
  }
} as const;

// Available styles for general use cases
export const GENERAL_USE_CASE_STYLES = [
  { value: 'moderní', label: 'Moderní', description: 'Čisté linie, současný design' },
  { value: 'luxusní', label: 'Luxusní', description: 'Prémiové materiály a elegance' },
  { value: 'lifestyle', label: 'Lifestyle', description: 'Příjemný a útulný pocit' },
  { value: 'cartoon', label: 'Cartoon', description: 'Hravý a zábavný styl' },
  { value: 'cinematic', label: 'Cinematic', description: 'Dramatické osvětlení a kompozice' },
  { value: 'techy', label: 'Techy', description: 'Futuristický a high-tech vzhled' },
  { value: 'jiný', label: 'Jiný', description: 'Vlastní styl podle popisu' }
] as const;

// Available aspect ratios
export const GENERAL_USE_CASE_ASPECT_RATIOS = [
  { value: '16:9', label: '16:9 (Landscape)', description: 'Horizontální formát' },
  { value: '4:5', label: '4:5 (Portrait)', description: 'Vertikální formát' },
  { value: '1:1', label: '1:1 (Square)', description: 'Čtvercový formát' },
  { value: '3:4', label: '3:4 (Portrait)', description: 'Portrétu formát' }
] as const;

// Get configuration for a specific use case
export const getUseCaseConfig = (useCaseType: GeneralUseCaseType) => {
  return GENERAL_USE_CASE_CONFIG[useCaseType];
};

// Calculate cost for general use cases
export const getGeneralUseCaseCost = (variantCount: number, useCaseType: GeneralUseCaseType): number => {
  const config = getUseCaseConfig(useCaseType);
  return variantCount * config.costPerVariant;
};
