// Types specifically for the Product Photos functionality
export interface ProductPhotoRequest {
  scene_description: string;      // Required scene description
  product_images?: string[];      // 0-10 base64 encoded images
  ai_model: 'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character';  // Model selection
  style?: 'modern' | 'luxury' | 'lifestyle' | 'minimal' | 'cinematic';
  variant_count: number;          // 1-4 variants
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  quality?: 'low' | 'medium' | 'high';
  user_id?: string;
}

export interface ProductPhotoVariant {
  url: string;
  prompt: string;
  model_used: string;
  generation_time: number;
}

export interface ProductPhotoOutput {
  success: boolean;
  variants?: ProductPhotoVariant[];
  error?: string;
  total_generation_time?: number;
  recommendations?: string[];
}

export interface ProductPhotosState {
  sceneDescription: string;
  selectedAiModel: 'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character';
  style: 'modern' | 'luxury' | 'lifestyle' | 'minimal' | 'cinematic';
  variantCount: number;
  aspectRatio: '1:1' | '4:5' | '16:9' | '3:4';
  quality: 'low' | 'medium' | 'high';
  productImages: File[];
  productImagePreviews: string[];
}

export interface ProductPhotosCallbacks {
  onSceneDescriptionChange: (description: string) => void;
  onAiModelChange: (model: string) => void;
  onStyleChange: (style: string) => void;
  onVariantCountChange: (count: number) => void;
  onAspectRatioChange: (ratio: string) => void;
  onQualityChange: (quality: string) => void;
  onProductImagesChange: (images: File[]) => void;
  onRemoveProductImage: (index: number) => void;
  onClearAllImages: () => void;
}

// Available AI models for product photos
export const PRODUCT_PHOTOS_AI_MODELS = [
  { 
    value: 'gpt-image-1', 
    label: 'GPT Image-1', 
    description: 'OpenAI multi-image mixing',
    provider: 'OpenAI',
    icon: '🤖'
  },
  { 
    value: 'imagen4-standard', 
    label: 'Imagen4 Standard', 
    description: 'Fal AI balanced quality',
    provider: 'Fal AI',
    icon: '🔵'
  },
  { 
    value: 'flux-pro-context', 
    label: 'FLUX Pro Context', 
    description: 'Fal AI context aware',
    provider: 'Fal AI',
    icon: '🏞️'
  },
  { 
    value: 'ideogram-character', 
    label: 'Ideogram Character', 
    description: 'Fal AI character focus',
    provider: 'Fal AI',
    icon: '👤'
  }
] as const;

// Available styles for product photos
export const PRODUCT_PHOTOS_STYLES = [
  { value: 'modern', label: 'Moderní', description: 'Čisté linie, současný design' },
  { value: 'luxury', label: 'Luxusní', description: 'Prémiové materiály a detaily' },
  { value: 'lifestyle', label: 'Lifestyle', description: 'Příjemný a útulný pocit' },
  { value: 'minimal', label: 'Minimalistický', description: 'Jednoduchý a čistý styl' },
  { value: 'cinematic', label: 'Cinematic', description: 'Dramatické osvětlení a kompozice' }
] as const;

// Available aspect ratios
export const PRODUCT_PHOTOS_ASPECT_RATIOS = [
  { value: '16:9', label: '16:9 (Landscape)', description: 'Horizontální formát' },
  { value: '4:5', label: '4:5 (Portrait)', description: 'Vertikální formát' },
  { value: '1:1', label: '1:1 (Square)', description: 'Čtvercový formát' },
  { value: '3:4', label: '3:4 (Portrait)', description: 'Portrétu formát' }
] as const;

// Available quality settings
export const PRODUCT_PHOTOS_QUALITY = [
  { value: 'medium', label: 'Medium - vyvážené', description: 'Vyvážená kvalita a rychlost (doporučeno)' },
  { value: 'high', label: 'High - nejlepší', description: 'Nejvyšší kvalita, pomalejší' },
  { value: 'low', label: 'Low - rychlé', description: 'Nižší kvalita, rychlejší generování' }
] as const;

// Model mapping function (same as in GrafikAgent)
export function mapSelectedModelToProductPhoto(selectedModel?: string): 'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character' {
  // Mapování pro nové hodnoty z product photos use-case
  switch (selectedModel) {
    case 'gpt-image-1':
      return 'gpt-image-1';
    case 'imagen4-standard':
      return 'imagen4-standard';
    case 'flux-pro-context':
      return 'flux-pro-context';
    case 'ideogram-character':
      return 'ideogram-character';
    // Mapování pro staré hodnoty z jiných use-cases (pro zpětnou kompatibilitu)
    case 'fal-ai/imagen4/preview':
      return 'imagen4-standard';
    case 'fal-ai/flux-pro/kontext':
      return 'flux-pro-context';
    case 'fal-ai/ideogram/character':
      return 'ideogram-character';
    default:
      return 'imagen4-standard'; // Default for auto/undefined
  }
}

// Placeholder texts for different styles
export const getPlaceholderForProductStyle = (style?: string): string => {
  const placeholders: Record<string, string> = {
    'modern': "Např.: 'Umísti tento produkt do moderního studia s čistými liniemi a LED osvětlením'",
    'luxury': "Např.: 'Umísti tento produkt na mramorový stůl s přírodním osvětlením, luxusní prostředí'",
    'lifestyle': "Např.: 'Umísti tento produkt do domácího prostředí s rostlinami a útulnou atmosférou'",
    'minimal': "Např.: 'Umísti tento produkt na bílé pozadí s minimalistickým designem'",
    'cinematic': "Např.: 'Umísti tento produkt do dramaticky osvětlené scény s kontrastními stíny'"
  };
  
  return placeholders[style || ''] || "Např.: 'Umísti tento produkt na mramorový stůl s přírodním osvětlením, luxusní prostředí'";
};

// Recommendations for product photos
export const PRODUCT_PHOTOS_RECOMMENDATIONS = [
  "Vyzkoušejte různá prostředí (studio, příroda, lifestyle scény)",
  "Přidejte detaily o materiálech a texturách produktu",
  "Experimentujte s různými úhly a kompozicemi",
  "Pro lepší výsledky nahrajte referenční obrázky produktu",
  "Specifikujte požadované osvětlení a atmosféru"
];
