// Types specifically for the Hyperrealistic Scene functionality
export interface HyperrealisticRequest {
  text_description: string;
  variant_count: number; // 1-4
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cinematic' | 'jiný';
  selected_model?: string;
  aspect_ratio?: '1:1' | '4:5' | '16:9' | '3:4';
  cta_elements?: string;
  branding_preference?: any;
  image_input_url?: string; // Pro FLUX Pro Kontext
  image_inputs?: string[]; // Array of base64 images for OpenAI mixing
  quality?: 'low' | 'medium' | 'high'; // Pro OpenAI GPT Image-1
  user_id?: string;
}

export interface HyperrealisticVariant {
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

export interface HyperrealisticOutput {
  variants: HyperrealisticVariant[];
  total_generation_time: number;
  recommendations: string[];
}

export interface HyperrealisticState {
  style?: 'moderní' | 'luxusní' | 'lifestyle' | 'cinematic' | 'jiný';
  aspectRatio?: '1:1' | '4:5' | '16:9' | '3:4';
  quality?: 'low' | 'medium' | 'high';
  variantCount: number;
  description: string;
}

export interface HyperrealisticCallbacks {
  onStyleChange: (style: string) => void;
  onAspectRatioChange: (ratio: string) => void;
  onQualityChange: (quality: string) => void;
  onVariantCountChange: (count: number) => void;
  onDescriptionChange: (description: string) => void;
}

// Available styles for hyperrealistic scenes
export const HYPERREALISTIC_STYLES = [
  { value: 'moderní', label: 'Moderní', description: 'Čisté linie, minimalistický design' },
  { value: 'luxusní', label: 'Luxusní', description: 'Prémiové materiály a detaily' },
  { value: 'lifestyle', label: 'Lifestyle', description: 'Příjemný a útulný pocit' },
  { value: 'cinematic', label: 'Cinematic', description: 'Dramatické osvětlení a kompozice' },
  { value: 'jiný', label: 'Jiný', description: 'Vlastní styl podle popisu' }
] as const;

// Available aspect ratios
export const HYPERREALISTIC_ASPECT_RATIOS = [
  { value: '16:9', label: '16:9 (Landscape)', description: 'Horizontální formát' },
  { value: '4:5', label: '4:5 (Portrait)', description: 'Vertikální formát' },
  { value: '1:1', label: '1:1 (Square)', description: 'Čtvercový formát' },
  { value: '3:4', label: '3:4 (Portrait)', description: 'Portrétu formát' }
] as const;

// Available quality settings for OpenAI GPT Image-1
export const HYPERREALISTIC_QUALITY = [
  { value: 'auto', label: 'Auto (doporučeno)', description: 'Automatický výběr kvality' },
  { value: 'low', label: 'Low - rychlé', description: 'Nižší kvalita, rychlejší generování' },
  { value: 'medium', label: 'Medium - vyvážené', description: 'Vyvážená kvalita a rychlost' },
  { value: 'high', label: 'High - nejlepší', description: 'Nejvyšší kvalita, pomalejší' }
] as const;

// Placeholder texts for different styles
export const getPlaceholderForStyle = (style?: string): string => {
  const placeholders: Record<string, string> = {
    'moderní': "Např.: 'Moderní obývák s designovým nábytkem, čisté linie, bílé stěny, velká okna'",
    'luxusní': "Např.: 'Luxusní apartmán s mramorovými povrchy, zlatými detaily, kristalovým lustrem'",
    'lifestyle': "Např.: 'Útulný domov s přírodními materiály, rostlinami, teplým osvětlením'",
    'cinematic': "Např.: 'Dramaticky osvětlený prostor s kontrastními stíny, filmové kompozice'",
    'jiný': "Např.: 'Popis vlastního stylu interiéru podle vašich představ'"
  };
  
  return placeholders[style || ''] || "Např.: 'Moderní obývák s designovým nábytkem, teplé barvy, minimalistický styl, profesionální fotka'";
};

// Recommendations for hyperrealistic scenes
export const HYPERREALISTIC_RECOMMENDATIONS = [
  "Experimentujte s různými styly interiérů (moderní, skandinávský, industriální)",
  "Zkuste přidat specifické prvky jako rostliny nebo umělecká díla",
  "Pro lepší realismus specifikujte typ osvětlení (přírodní, umělé)",
  "Použijte detailní popisy materiálů (dřevo, kov, textil)",
  "Definujte náladu prostoru (útulný, elegantní, dramatický)"
];
