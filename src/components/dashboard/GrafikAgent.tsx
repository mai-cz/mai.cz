import React, { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { useCredits } from '@/hooks/use-credits';
import { useAuth } from '@/hooks/use-auth';
import { 
  Upload, ImageIcon, Video, Download, Copy, Loader2, CheckCircle, 
  AlertCircle, Sparkles, Palette, Monitor, Eye, Settings, History,
  Lightbulb, Target, Wand2, Play, Square, ChevronDown, ArrowRight, X,
  Lock, Shield, Zap, Shuffle, Check, ChevronLeft, ChevronRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface GrafikAgentProps {
  agentSlug: string;
  onBack: () => void;
}

interface GrafikRequest {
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
    | 'youtube_tiktok_thumbnail';
}

interface GrafikVariant {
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

interface GrafikOutput {
  variants: GrafikVariant[];
  total_generation_time: number;
  recommendations?: string[];
}

interface HistoryRecord {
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

// Predefined models for try-on
const PREDEFINED_MODELS = [
  {
    id: 'asian',
    name: 'Model 1',
    src: '/tryon-model-asian.webp'
  },
  {
    id: 'black',
    name: 'Model 2',
    src: '/tryon-model-black.webp'
  },
  {
    id: 'kid',
    name: 'Model 3',
    src: '/tryon-model-kid.webp'
  },
  {
    id: 'old',
    name: 'Model 4',
    src: '/tryon-model-old.webp'
  },
  {
    id: 'latino',
    name: 'Model 5',
    src: '/tryon-modelka-latino.webp'
  },
  {
    id: 'white',
    name: 'Model 6',
    src: '/tryon-modelka-white.jpg'
  }
];

const GrafikAgent: React.FC<GrafikAgentProps> = ({ agentSlug, onBack }) => {
  // Password protection
  const [isPasswordVerified, setIsPasswordVerified] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPasswordAttempt, setShowPasswordAttempt] = useState(false);

  const [activeTab, setActiveTab] = useState('input');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // Multiple images for OpenAI mixing
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  
  // Clothing try-on specific states
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [modelImagePreview, setModelImagePreview] = useState<string | null>(null);
  const [garmentImage, setGarmentImage] = useState<File | null>(null);
  const [garmentImagePreview, setGarmentImagePreview] = useState<string | null>(null);
  const [selectedPredefinedModel, setSelectedPredefinedModel] = useState<string | null>(null);
  const [isClothingTryOn, setIsClothingTryOn] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isUseCasePanelCollapsed, setIsUseCasePanelCollapsed] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState<GrafikRequest>({
    text_description: '',
    variant_count: 3,
    output_type: 'image',
    style: 'moderní',
    aspect_ratio: '16:9',
    quality: 'medium',
    video_duration: 5,
    is_clothing_tryon: false,
    branding: {
      colors: '',
      fonts: '',
      tone: ''
    }
  });

  // Results
  const [results, setResults] = useState<GrafikOutput | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<GrafikVariant | null>(null);
  
  // History with caching
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [historyLastLoaded, setHistoryLastLoaded] = useState<number | null>(null);
  const [historyCache, setHistoryCache] = useState<HistoryRecord[]>([]);
  
  // Image modal
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState<string>('');
  const [modalImagePrompt, setModalImagePrompt] = useState<string>('');
  
  // Collapsible states
  const [isBrandingOpen, setIsBrandingOpen] = useState(false);

  const { toast } = useToast();
  const { user } = useAuth();
  
  // Temporarily disable credits for debugging
  const credits = { current_balance: 100 }; // Mock credits
  const hasCredits = () => true; // Always return true
  const deductCredits = async () => ({ success: true }); // Mock success

  // Keep isClothingTryOn and output_type in sync with selected use-case
  useEffect(() => {
    if (selectedUseCase === 'try_on') {
      setIsClothingTryOn(true);
      // Pro try-on vždy nastavíme 1 variantu
      setFormData(prev => ({ ...prev, variant_count: 1 }));
    } else {
      setIsClothingTryOn(false);
    }
    if (selectedUseCase === 'product_video') {
      setFormData(prev => ({ ...prev, output_type: 'video' }));
    } else if (selectedUseCase) {
      setFormData(prev => ({ ...prev, output_type: 'image' }));
    }
  }, [selectedUseCase]);

  const hasAnyImage = () => imagePreviews.length > 0 || !!imagePreview || uploadedImages.length > 0 || !!uploadedImage;

  // Get placeholder text for description based on use case
  const getPlaceholderForUseCase = (useCase: string | null, isTryOn: boolean) => {
    if (isTryOn || useCase === 'try_on') {
      return "Volitelné: 'Přidej pozadí obchodu s oblečením' nebo 'Změň pózu modelu'";
    }
    
    const placeholders: Record<string, string> = {
      interior_photos: "Např.: 'Moderní obývák s designovým nábytkem, teplé barvy, minimalistický styl, profesionální fotka'",
      product_photos: "Např.: 'Umísti tento produkt na mramorový stůl s přírodním osvětlením, luxusní prostředí'",
      product_video: "Např.: 'Dynamické video produktu s rotací 360°, elegantní pozadí, přidej moderní hudbu'",
      social_ad: "Např.: 'Facebook reklama s výrazným textem SLEVA 50%, moderní design, CTA tlačítko KOUPIT NYNÍ'",
      luxury_brand_ad: "Např.: 'Prémiová reklama s minimalistickým designem, elegantní typografie, luxusní atmosféra'",
      billboard_product: "Např.: 'Umísti produkt na billboard v centru Prahy, realistické osvětlení, městské prostředí'",
      product_infographic: "Např.: 'Infografika s klíčovými benefity produktu, moderní ikony, čistý layout'",
      banners_flyers: "Např.: 'Letáček s atraktivním designem, výrazné barvy, čitelné informace, call-to-action'",
      photo_edit_inpainting: "Např.: 'Odstraň pozadí a nahraď moderním interiérem' nebo 'Vymaž osobu vlevo'",
      youtube_tiktok_thumbnail: "Např.: 'Clickbaitový thumbnail s výrazným textem, emocemi ve tváři, kontrastní barvy'",
      collage_story: "Např.: 'Vytvoř koláž showing proces vaření kávy od zrnka po šálek' nebo 'Mix fotek do moderní story'"
    };
    
    return placeholders[useCase || ''] || "Např.: 'Dej tento produkt do moderní kanceláře s logem na obrazovce a tlačítkem Koupit nyní'";
  };

  const isReadyToGenerate = () => {
    if (!selectedUseCase) return false;
    const promptOk = isClothingTryOn ? true : !!formData.text_description?.trim();
    switch (selectedUseCase) {
      case 'try_on':
        return !!modelImage && !!garmentImage;
      case 'product_video':
        return hasAnyImage() && !!formData.text_description?.trim();
      case 'billboard_product':
      case 'photo_edit_inpainting':
        return hasAnyImage() && promptOk;
      case 'collage_story':
        return hasAnyImage() && promptOk; // Needs multiple images and description
      default:
        return promptOk;
    }
  };

  // Get model info for debug display
  const getUseCaseModelInfo = (useCase: string) => {
    const modelMap: Record<string, { model: string; description: string }> = {
      try_on: { model: 'fal-ai/fashn/tryon/v1.6', description: 'Specialized for clothing try-on with 2 images' },
      hyperrealistic_scene: { model: 'fal-ai/flux-pro/v1.1-ultra', description: 'Ultra-realistic hyperrealistic scenes with dedicated endpoint' },
      interior_photos: { model: 'quick-function-hyperrealistic-scene', description: 'Ultra-realistic scenes using dedicated endpoint' },
      product_photos: { model: 'fal-ai/flux-pro/v1.1-ultra', description: 'Ultra-realistic for product photography' },
      product_video: { model: 'fal-ai/kling-video/v2.1/pro/image-to-video', description: 'Video generation from images' },
      social_ad: { model: 'fal-ai/imagen4/preview (Ultra)', description: 'High-quality for marketing materials' },
      luxury_brand_ad: { model: 'fal-ai/imagen4/preview (Ultra)', description: 'Premium quality for luxury brands' },
      billboard_product: { model: 'fal-ai/flux-pro/kontext', description: 'Context-aware for realistic placement' },
      product_infographic: { model: 'fal-ai/flux/dev', description: 'Stylized for creative graphics' },
      banners_flyers: { model: 'fal-ai/imagen4/preview (Standard)', description: 'Standard quality for print materials' },
      photo_edit_inpainting: { model: 'fal-ai/flux-pro/kontext', description: 'Context-aware for photo editing' },
      youtube_tiktok_thumbnail: { model: 'fal-ai/imagen4/preview (Ultra)', description: 'High-impact for clickbait content' },
      collage_story: { model: 'gpt-image-1 (OpenAI)', description: 'Advanced image mixing and composition' },
    };
    
    return modelMap[useCase] || { model: 'Auto-selected', description: 'Model chosen based on content' };
  };

  // Generate use-case specific recommendations
  const getUseCaseRecommendations = (useCase: string) => {
    const recommendations: Record<string, string[]> = {
      try_on: [
        "Pro nejlepší výsledky používejte kvalitní fotky s dobrým osvětlením",
        "Model by měl stát rovně a celé tělo by mělo být viditelné",
        "Oblečení nafotěte na rovném podkladu bez pozadí"
      ],
      interior_photos: [
        "Experimentujte s různými styly interiérů (moderní, skandinávský, industriální)",
        "Zkuste přidat specifické prvky jako rostliny nebo umělecká díla",
        "Pro lepší realismus specifikujte typ osvětlení (přírodní, umělé)"
      ],
      product_photos: [
        "Vyzkoušejte různá prostředí (studio, příroda, lifestyle scény)",
        "Přidejte detaily o materiálech a texturách produktu",
        "Experimentujte s různými úhly a kompozicemi"
      ],
      product_video: [
        "Krátká videa (5s) jsou ideální pro Instagram Stories",
        "Delší videa (10s) fungují lépe na LinkedIn a YouTube Shorts",
        "Zkuste přidat dynamické elementy jako rotaci nebo zoom"
      ],
      social_ad: [
        "Vždy specifikujte jasné CTA (Koupit nyní, Zjistit více, Objednat)",
        "Použijte kontrastní barvy pro lepší viditelnost",
        "Testujte různé headline texty pro vyšší engagement"
      ],
      luxury_brand_ad: [
        "Méně je více - soustřeďte se na eleganci a jednoduchost",
        "Používejte prémiové barvy (černá, bílá, zlatá)",
        "Vyvarujte se příliš výrazným prvkům a křiklavým barvám"
      ],
      billboard_product: [
        "Produkt by měl být jasně viditelný i ze vzdálenosti",
        "Vyberte lokaci, která odpovídá vaší cílové skupině",
        "Zkuste různé denní doby pro odlišné nálady"
      ],
      product_infographic: [
        "Označte maximálně 3-5 klíčových benefitů",
        "Používejte jednoduché ikony a čitelné fonty",
        "Zajistěte dobrou hierarchii informací"
      ],
      banners_flyers: [
        "Zaměřte se na jeden hlavní message",
        "Používejte čitelné fonty i při menších velikostech",
        "Nezapomeňte na kontaktní informace"
      ],
      photo_edit_inpainting: [
        "Buďte co nejpřesnější v popisu toho, co chcete změnit",
        "Pro lepší výsledky nahrajte fotku ve vysoké kvalitě",
        "Zkuste různé varianty pozadí nebo objektů"
      ],
      youtube_tiktok_thumbnail: [
        "Použijte výrazné emoce a kontrastní barvy",
        "Text by měl být čitelný i na malých obrazovkách",
        "Vyzkoušejte různé clickbaitové styly pro A/B testing"
      ],
      collage_story: [
        "Nahrajte 2-10 souvisejících fotek pro nejlepší výsledek",
        "Jasně popište jak fotky propojit nebo jaký příběh vytvořit",
        "Funguje skvěle pro before/after, step-by-step či timeline obsah"
      ]
    };
    
    return recommendations[useCase] || [
      "Experimentujte s různými styly a přístupy",
      "Pro lepší výsledky buďte konkrétní v popisu",
      "Vyzkoušejte různé aspect ratio pro různé platformy"
    ];
  };

  // Password verification function
  const handlePasswordSubmit = () => {
    const correctPassword = 'bomby';
    
    if (passwordInput === correctPassword) {
      setIsPasswordVerified(true);
      setPasswordError('');
      toast({
        title: "✅ Přístup povolen!",
        description: "Vítejte v AI Grafik beta verzi",
      });
    } else {
      setPasswordError('Nesprávné heslo. Zkuste to znovu.');
      setShowPasswordAttempt(true);
      setPasswordInput('');
      
      toast({
        title: "❌ Nesprávné heslo",
        description: "Zkuste to znovu s správným heslem",
        variant: "destructive"
      });
    }
  };

  // Handle image upload
  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Neplatný formát",
        description: "Prosím nahrajte pouze obrázky (JPG, PNG, WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Soubor je příliš velký",
        description: "Maximální velikost obrázku je 10MB",
        variant: "destructive",
      });
      return;
    }

    setUploadedImage(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    toast({
      title: "Obrázek nahrán",
      description: "Obrázek byl úspěšně nahrán a je připraven k použití",
    });
  }, [toast]);

  // Handle model image upload for clothing try-on
  const handleModelImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Neplatný typ souboru",
        description: "Prosím nahrajte pouze obrázky (JPG, PNG, WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Soubor je příliš velký",
        description: "Maximální velikost obrázku je 10MB",
        variant: "destructive",
      });
      return;
    }

    setModelImage(file);
    setSelectedPredefinedModel(null); // Clear predefined model selection
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setModelImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    toast({
      title: "Obrázek modelu nahrán",
      description: "Obrázek osoby byl úspěšně nahrán",
    });
  }, [toast]);

  // Handle garment image upload for clothing try-on
  const handleGarmentImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Neplatný typ souboru",
        description: "Prosím nahrajte pouze obrázky (JPG, PNG, WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Soubor je příliš velký",
        description: "Maximální velikost obrázku je 10MB",
        variant: "destructive",
      });
      return;
    }

    setGarmentImage(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setGarmentImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    toast({
      title: "Obrázek oblečení nahrán",
      description: "Obrázek oblečení byl úspěšně nahrán",
    });
  }, [toast]);

  // Handle predefined model selection
  const handlePredefinedModelSelect = useCallback(async (model: typeof PREDEFINED_MODELS[0]) => {
    try {
      // Fetch the image from public folder
      const response = await fetch(model.src);
      if (!response.ok) {
        throw new Error('Failed to fetch predefined model image');
      }
      
      const blob = await response.blob();
      const file = new File([blob], `predefined-model-${model.id}.${model.src.split('.').pop()}`, {
        type: blob.type,
        lastModified: Date.now()
      });

      // Set as model image
      setModelImage(file);
      setModelImagePreview(model.src); // Use direct path for preview
      setSelectedPredefinedModel(model.id);

      // Clear any uploaded model image input
      const modelInput = document.getElementById('model-image-upload') as HTMLInputElement;
      if (modelInput) {
        modelInput.value = '';
      }

      toast({
        title: "Model vybrán",
        description: `${model.name} byl nastaven jako model pro try-on`,
      });
    } catch (error) {
      console.error('Error selecting predefined model:', error);
      toast({
        title: "Chyba při výběru modelu",
        description: "Nepodařilo se načíst vybraný model",
        variant: "destructive",
      });
    }
  }, [toast]);

  // Handle multiple images upload for OpenAI mixing
  const handleMultipleImagesUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    // Validate file types and sizes
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Neplatný typ souboru",
          description: `Soubor ${file.name} není obrázek`,
          variant: "destructive",
        });
        return false;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "Soubor je příliš velký",
          description: `Soubor ${file.name} překračuje limit 10MB`,
          variant: "destructive",
        });
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    // Limit to max 10 images (OpenAI limit)
    const limitedFiles = validFiles.slice(0, 10);
    if (validFiles.length > 10) {
      toast({
        title: "Příliš mnoho obrázků",
        description: "Maximum je 10 obrázků. Vybráno bylo prvních 10.",
        variant: "destructive",
      });
    }

    setUploadedImages(prev => [...prev, ...limitedFiles]);

    // Create previews for all new files
    limitedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });

    toast({
      title: "Obrázky nahrány",
      description: `Úspěšně nahráno ${limitedFiles.length} obrázků pro mixing`,
    });
  }, [toast]);

  // Remove single image from multiple images
  const removeImageFromMultiple = useCallback((index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  }, []);

  // Convert image to base64
  const imageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Handle form submission
  const handleGenerate = async () => {
    await handleGenerateWithUseCase(undefined);
  };

  // Nová funkce: generování s volitelným use-case
  const handleGenerateWithUseCase = async (useCase?:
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
    | 'youtube_tiktok_thumbnail') => {
    // Validation for clothing try-on
    if (isClothingTryOn) {
      if (!modelImage || !garmentImage) {
        toast({
          title: "Chybí obrázky pro clothing try-on",
          description: "Pro clothing try-on musíte nahrát jak obrázek osoby, tak i obrázek oblečení",
          variant: "destructive",
        });
        return;
      }
    } else {
      if (!formData.text_description.trim()) {
        toast({
          title: "Chybí zadání",
          description: "Prosím popište, jaký vizuál chcete vytvořit",
          variant: "destructive",
        });
        return;
      }
    }

    if (!user) {
      toast({
        title: "Přihlášení požadováno",
        description: "Pro generování vizuálů se prosím přihlaste",
        variant: "destructive",
      });
      return;
    }

    // Skip credits check for now
    const requiredCredits = formData.variant_count * (formData.output_type === 'video' ? 5 : 2);

    setIsGenerating(true);
    setGenerationProgress(0);
    setResults(null);

    try {
      // Skip credits deduction for now

      // Prepare request data
      let requestData: GrafikRequest = {
        ...formData,
        user_id: user?.id,
        is_clothing_tryon: isClothingTryOn,
        use_case: useCase
      };

      // Add images based on mode
      if (isClothingTryOn) {
        // Clothing try-on mode: add model and garment images
        if (modelImage && garmentImage) {
          const base64ModelImage = await imageToBase64(modelImage);
          const base64GarmentImage = await imageToBase64(garmentImage);
          requestData.model_image = base64ModelImage;
          requestData.garment_image = base64GarmentImage;
        }
      } else {
        // Regular mode: handle multiple images for OpenAI or single image for others
        if ((formData.selected_model === 'gpt-image-1' || !formData.selected_model) && uploadedImages.length > 1) {
          // Multiple images for OpenAI mixing
          const base64Images = await Promise.all(
            uploadedImages.map(file => imageToBase64(file))
          );
          requestData.image_inputs = base64Images;
        } else if (uploadedImages.length === 1) {
          // Single image (new array-based approach)
          const base64Image = await imageToBase64(uploadedImages[0]);
          requestData.image_input = base64Image;
        } else if (uploadedImage) {
          // Fallback for legacy single image upload
          const base64Image = await imageToBase64(uploadedImage);
          requestData.image_input = base64Image;
        }
      }

      // Simulate progress during generation
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => Math.min(prev + 10, 90));
      }, 1000);

      // Call appropriate Supabase Edge Function based on use case
      let data, error;
      
      if (useCase === 'try_on' || isClothingTryOn) {
        // Use dedicated fashn try-on endpoint for try-on use case
        console.log('🔄 Calling quick-function-fashn-tryon for try-on use case');
        
        // Prepare request data specifically for fashn try-on endpoint
        const tryOnRequestData = {
          model_image: requestData.model_image,
          garment_image: requestData.garment_image,
          text_description: requestData.text_description,
          variant_count: requestData.variant_count,
          aspect_ratio: requestData.aspect_ratio,
          style: requestData.style,
          cta_elements: requestData.cta_elements,
          branding: requestData.branding,
          user_id: requestData.user_id
        };
        
        const response = await supabase.functions.invoke('quick-function-fashn-tryon', {
          body: tryOnRequestData
        });
        
        // Extract data from new edge function response format
        if (response.data?.success && response.data?.data) {
          data = response.data.data; // Extract nested data
        } else {
          data = response.data;
        }
        error = response.error;
      } else if (useCase === 'hyperrealistic_scene' || useCase === 'interior_photos') {
        // Use dedicated hyperrealistic scene endpoint
        console.log('🔄 Calling quick-function-hyperrealistic-scene for hyperrealistic scene use case');
        
        // Prepare request data specifically for hyperrealistic scene endpoint
        const hyperrealisticRequestData = {
          text_description: requestData.text_description,
          variant_count: requestData.variant_count,
          style: requestData.style,
          selected_model: requestData.selected_model,
          aspect_ratio: requestData.aspect_ratio,
          cta_elements: requestData.cta_elements,
          branding_preference: requestData.branding,
          image_input_url: requestData.image_input,
          image_inputs: requestData.image_inputs,
          quality: requestData.quality,
          user_id: requestData.user_id
        };
        
        const response = await supabase.functions.invoke('quick-function-hyperrealistic-scene', {
          body: hyperrealisticRequestData
        });
        
        // Extract data from new edge function response format
        if (response.data?.success && response.data?.data) {
          data = response.data.data; // Extract nested data
        } else {
          data = response.data;
        }
        error = response.error;
      } else {
        // Use general AI Grafik endpoint for all other use cases
        console.log('🔄 Calling ai-agent-grafik for general use case');
        const response = await supabase.functions.invoke('ai-agent-grafik', {
          body: requestData
        });
        data = response.data;
        error = response.error;
      }

      clearInterval(progressInterval);
      setGenerationProgress(100);

      if (error) {
        throw error;
      }

      if (!data || !data.variants || data.variants.length === 0) {
        throw new Error('Žádné výsledky nebyly vygenerovány');
      }

      setResults(data);
      setSelectedVariant(data.variants[0]);
      setActiveTab('results');

      // Invalidovat history cache po úspěšném generování
      setHistoryLastLoaded(null);
      setHistoryCache([]);

      toast({
        title: "Vizuály vygenerovány!",
        description: `Úspěšně bylo vygenerováno ${data.variants.length} variant za ${Math.round(data.total_generation_time / 1000)}s`,
      });

    } catch (error: any) {
      console.error('❌ Error generating visuals:', error);
      toast({
        title: "Chyba při generování",
        description: error.message || "Nastala neočekávaná chyba při generování vizuálů",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  // Copy variant URL to clipboard
  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Zkopírováno",
        description: "URL bylo zkopírováno do schránky",
      });
    } catch (err) {
      toast({
        title: "Chyba kopírování",
        description: "Nepodařilo se zkopírovat URL",
        variant: "destructive",
      });
    }
  };

  // Download variant
  const downloadVariant = async (variant: GrafikVariant) => {
    try {
      const response = await fetch(variant.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `grafik_${variant.id}.${formData.output_type === 'video' ? 'mp4' : 'jpg'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Stahování zahájeno",
        description: "Soubor se stahuje do vašeho zařízení",
      });
    } catch (error) {
      toast({
        title: "Chyba stahování",
        description: "Nepodařilo se stáhnout soubor",
        variant: "destructive",
      });
    }
  };

  // Remix variant - použije vygenerovaný obrázek jako vstupní materiál
  const remixVariant = async (variant: GrafikVariant) => {
    try {
      // Načteme obrázek z URL a převedeme na base64
      const response = await fetch(variant.url);
      const blob = await response.blob();
      
      // Vytvoříme File objekt z blob s správnými metadata
      const file = new File([blob], `remix-${variant.id}.png`, {
        type: blob.type || 'image/png',
        lastModified: Date.now()
      });
      
      // Převedeme na base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        
        // Přepneme na vstupní tab
        setActiveTab('input');
        
        // Pro clothing try-on: nastavíme jako model image, NE jako regular input
        if (isClothingTryOn || selectedUseCase === 'try_on') {
          // Zachováme try-on mode a nastavíme jako model image
          setModelImage(file);
          setModelImagePreview(base64String);
          
          // Vyčistíme regular images
          setUploadedImage(null);
          setImagePreview('');
          setUploadedImages([]);
          setImagePreviews([]);
          
          toast({
            title: "🎨 Try-On Remix připraven",
            description: "Obrázek byl nastaven jako model image. Nahrajte oblečení a vygenerujte novou variantu!",
          });
        } else {
          // Pro ostatní use-cases: nastavíme jako regular input
          setUploadedImage(file);
          setImagePreview(base64String);
          
          // Vyčistíme multiple images a try-on images
          setUploadedImages([]);
          setImagePreviews([]);
          setModelImage(null);
          setGarmentImage(null);
          setModelImagePreview('');
          setGarmentImagePreview('');
          setSelectedPredefinedModel(null);
          
          toast({
            title: "🎨 Remix připraven",
            description: "Obrázek byl nastaven jako vstupní materiál. Upravte popis a vygenerujte novou variantu!",
          });
        }
      };
      reader.readAsDataURL(blob);
      
    } catch (error) {
      console.error('Remix error:', error);
      toast({
        title: "❌ Chyba",
        description: "Nepodařilo se připravit remix",
        variant: "destructive",
      });
    }
  };

  // Optimized history loading with lazy loading and pagination
  const loadHistory = useCallback(async (forceRefresh = false) => {
    if (!user?.id) return;
    
    const now = Date.now();
    const CACHE_DURATION = 3 * 60 * 1000; // Shorter cache: 3 minutes
    
    // Use cache if fresh enough and not force refresh
    if (!forceRefresh && historyLastLoaded && (now - historyLastLoaded) < CACHE_DURATION && historyCache.length > 0) {
      console.log('📋 Using cached history data');
      setHistory(historyCache);
      return;
    }
    
    setIsLoadingHistory(true);
    try {
      console.log('🔄 Loading optimized history data from database');
      // Only select essential fields for performance
      const { data, error } = await supabase
        .from('grafik_generations')
        .select(`
          id,
          created_at,
          prompt,
          generated_urls,
          used_model,
          total_generation_time,
          is_clothing_tryon,
          output_type,
          variant_count
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20) // Reduced from 50 to 20 for faster loading
        .range(0, 19); // Explicit range for pagination

      if (error) {
        throw error;
      }

      if (data) {
        setHistory(data);
        setHistoryCache(data); // Cache the optimized data
        setHistoryLastLoaded(now);
      }
    } catch (error) {
      console.error('Error loading history:', error);
      toast({
        title: "Chyba načítání historie",
        description: "Nepodařilo se načíst historii generování",
        variant: "destructive",
      });
    } finally {
      setIsLoadingHistory(false);
    }
  }, [user?.id, toast, historyLastLoaded, historyCache]);

  // Load history when component mounts or when history tab is accessed
  useEffect(() => {
    if (activeTab === 'history' && user?.id) {
      loadHistory();
    }
  }, [activeTab, user?.id, loadHistory]);

  // Open image modal
  const openImageModal = (imageUrl: string, prompt?: string) => {
    setModalImageUrl(imageUrl);
    setModalImagePrompt(prompt || '');
    setIsImageModalOpen(true);
  };

  // If password not verified, show password prompt
  if (!isPasswordVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4 py-8">
          {/* Header with back button */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={onBack}
                className="flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
                Zpět
              </Button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">AI Grafik Agent</h1>
                  <p className="text-slate-600 dark:text-slate-400">Beta verze - vyžaduje přístupové heslo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Password prompt card */}
          <div className="flex items-center justify-center min-h-[60vh]">
            <Card className="w-full max-w-md mx-auto shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-fit">
                  <Lock className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Přístup k Beta Verzi
                </CardTitle>
                <p className="text-slate-600 dark:text-slate-400">
                  AI Grafik Agent je v beta testování.<br />
                  Zadejte přístupové heslo pro pokračování.
                </p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-700 dark:text-slate-300">
                    Přístupové heslo
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Zadejte heslo..."
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError('');
                      setShowPasswordAttempt(false);
                    }}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handlePasswordSubmit();
                      }
                    }}
                    className={`${passwordError ? 'border-red-500 focus:border-red-500' : ''}`}
                  />
                  
                  {passwordError && (
                    <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm mt-2">
                      <AlertCircle className="h-4 w-4" />
                      {passwordError}
                    </div>
                  )}
                  
                  {showPasswordAttempt && (
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-3">
                      <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200 text-sm">
                        <Zap className="h-4 w-4" />
                        <span>Tip: Heslo souvisí s výbušninami 💣</span>
                      </div>
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handlePasswordSubmit}
                  disabled={!passwordInput.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium py-3"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Vstoupit do Beta Verze
                </Button>

                <div className="text-center text-sm text-slate-500 dark:text-slate-400">
                  <p>🚀 Generování obrázků a videí pomocí AI</p>
                  <p>✨ Pokročilé modely: Imagen4, FLUX, OpenAI, Kling</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
                  {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                <Palette className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  AI Grafik
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Profesionální vizuální designér pro scroll-stopping obsah
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              
            </div>
          </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="input" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Vstup
            </TabsTrigger>
            <TabsTrigger value="results" className="flex items-center gap-2" disabled={!results}>
              <Eye className="h-4 w-4" />
              Výsledky
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              Historie
            </TabsTrigger>
          </TabsList>

          {/* Input Tab */}
          <TabsContent value="input" className="space-y-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Left Column - Use-cases (collapsible) */}
              <div 
                className={`transition-all duration-500 ease-in-out ${
                  isUseCasePanelCollapsed 
                    ? 'lg:w-16 lg:min-w-16' 
                    : 'lg:w-1/2 lg:min-w-1/2'
                } w-full`}
              >
                <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className={`flex items-center gap-2 ${isUseCasePanelCollapsed ? 'lg:hidden' : ''}`}>
                      <Target className="h-5 w-5" /> 
                      Vyberte use‑case
                    </span>
                    <div className="flex items-center gap-2">
                      {!isUseCasePanelCollapsed && <Badge variant="secondary">Krok 1</Badge>}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsUseCasePanelCollapsed(!isUseCasePanelCollapsed)}
                        className="p-2 h-8 w-8"
                      >
                        {isUseCasePanelCollapsed ? (
                          <ChevronRight className="h-4 w-4" />
                        ) : (
                          <ChevronLeft className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </CardTitle>
                  {/* Collapsed state - clean clickable design */}
                  {isUseCasePanelCollapsed && selectedUseCase && (
                    <div 
                      className="lg:flex hidden flex-col items-center gap-3 py-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-all duration-200 group"
                      onClick={() => setIsUseCasePanelCollapsed(false)}
                    >
                      <div className="text-3xl group-hover:scale-110 transition-transform duration-200">
                        {[
                          { key: 'try_on', emoji: '👔' },
                          { key: 'interior_photos', emoji: '🏡' },
                          { key: 'product_photos', emoji: '📷' },
                          { key: 'product_video', emoji: '🎬' },
                          { key: 'social_ad', emoji: '📣' },
                          { key: 'luxury_brand_ad', emoji: '💎' },
                          { key: 'billboard_product', emoji: '🪧' },
                          { key: 'product_infographic', emoji: '🧭' },
                          { key: 'banners_flyers', emoji: '📰' },
                          { key: 'photo_edit_inpainting', emoji: '🪄' },
                          { key: 'youtube_tiktok_thumbnail', emoji: '🔥' },
                          { key: 'collage_story', emoji: '🎭' },
                        ].find(uc => uc.key === selectedUseCase)?.emoji}
                      </div>
                      <Badge variant="default" className="text-xs mb-1">vybráno</Badge>
                      <div className="text-xs text-slate-500 dark:text-slate-400 text-center leading-tight opacity-60 group-hover:opacity-100 transition-opacity duration-200">
                        Klikněte pro<br/>rozbalení všech
                      </div>
                    </div>
                  )}
                </CardHeader>
                {!isUseCasePanelCollapsed && (
                  <CardContent>
                    <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { key: 'try_on', emoji: '👔', label: 'Virtuální zkoušení', desc: 'Model + oblečení' },
                      { key: 'interior_photos', emoji: '🏡', label: 'Interiéry', desc: 'Hyperrealistická scéna' },
                      { key: 'product_photos', emoji: '📷', label: 'Produktové fotky', desc: 'Různá prostředí' },
                      { key: 'product_video', emoji: '🎬', label: 'Produktové video', desc: 'Hudba + text' },
                      { key: 'social_ad', emoji: '📣', label: 'FB/IG ad creative', desc: 'Headliny + CTA' },
                      { key: 'luxury_brand_ad', emoji: '💎', label: 'Luxusní reklama', desc: 'Prémiový minimalismus' },
                      { key: 'billboard_product', emoji: '🪧', label: 'Billboard', desc: 'Umístění v ulici' },
                      { key: 'product_infographic', emoji: '🧭', label: 'Infografika', desc: 'Benefity produktu' },
                      { key: 'banners_flyers', emoji: '📰', label: 'Bannery & letáky', desc: 'Čistý layout' },
                      { key: 'photo_edit_inpainting', emoji: '🪄', label: 'Editace/Inpainting', desc: 'Odebrat pozadí/objekty' },
                      { key: 'youtube_tiktok_thumbnail', emoji: '🔥', label: 'YouTube/TikTok thumbnail', desc: 'Clickbaitový styl' },
                      { key: 'collage_story', emoji: '🎭', label: 'Koláže a Story', desc: 'Mix více fotek do příběhu' },
                    ].map((uc) => {
                      const active = selectedUseCase === uc.key;
                      return (
                        <button
                          key={uc.key}
                          className={`text-left p-4 rounded-xl border transition-all hover:shadow-sm ${active ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20' : 'border-slate-200 dark:border-slate-700'}`}
                          onClick={() => {
                            setSelectedUseCase(uc.key);
                            // Auto-collapse panel po výběru use-case
                            setIsUseCasePanelCollapsed(true);
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`text-xl ${active ? 'opacity-100' : 'opacity-90'}`}>{uc.emoji}</div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{uc.label}</span>
                                {active && <Badge className="text-xs">vybráno</Badge>}
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400">{uc.desc}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  </CardContent>
                )}
              </Card>
              </div>

              {/* Right Column - Input Materials (krok 2) */}
              <div className="flex-1 min-w-0">
                <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><ImageIcon className="h-5 w-5" /> Vstupní materiály</span>
                    <Badge variant="secondary">Krok 2</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">

                  {/* Conditional Image Upload based on mode */}
                  {isClothingTryOn ? (
                    /* Clothing Try-On Mode: Two images required */
                    <div className="space-y-6">
                      {/* Model Image Upload */}
                      <div className="space-y-3">
                        <Label className="flex items-center gap-2">
                          👤 Obrázek osoby/modelu <span className="text-red-500">*</span>
                        </Label>
                        
                        {/* Predefined Models Gallery */}
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">💫 Rychlý výběr modelu:</span>
                          </div>
                          <div className="grid grid-cols-6 gap-2">
                            {PREDEFINED_MODELS.map((model) => (
                              <div
                                key={model.id}
                                className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                                  selectedPredefinedModel === model.id
                                    ? 'border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800'
                                    : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                                }`}
                                onClick={() => handlePredefinedModelSelect(model)}
                              >
                                <img
                                  src={model.src}
                                  alt={model.name}
                                  className="w-full h-32 object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all" />
                                {selectedPredefinedModel === model.id && (
                                  <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-1">
                                    <Check className="h-3 w-3" />
                                  </div>
                                )}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent">
                                  <p className="text-white text-xs font-medium p-1 leading-tight text-center">
                                    {model.name}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-600">
                            <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
                              Vyberte model nebo nahrajte vlastní obrázek níže
                            </p>
                          </div>
                        </div>

                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-4 text-center">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleModelImageUpload}
                            className="hidden"
                            id="model-image-upload"
                          />
                          <label htmlFor="model-image-upload" className="cursor-pointer">
                            {modelImagePreview ? (
                              <div className="space-y-2 relative">
                                <div className="relative inline-block">
                                  <img 
                                    src={modelImagePreview} 
                                    alt="Model" 
                                    className="mx-auto max-w-full max-h-48 rounded-lg shadow-md"
                                  />
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      setModelImage(null);
                                      setModelImagePreview(null);
                                      setSelectedPredefinedModel(null);
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  Klikněte pro změnu
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <Upload className="mx-auto h-8 w-8 text-slate-400" />
                                <div>
                                  <p className="font-medium">Nahrát obrázek osoby</p>
                                  <p className="text-xs text-slate-600 dark:text-slate-400">
                                    Osoba na kterou chcete vyzkoušet oblečení
                                  </p>
                                </div>
                              </div>
                            )}
                          </label>
                        </div>
                      </div>

                      {/* Garment Image Upload */}
                      <div className="space-y-3">
                        <Label className="flex items-center gap-2">
                          👕 Obrázek oblečení <span className="text-red-500">*</span>
                        </Label>
                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-4 text-center">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleGarmentImageUpload}
                            className="hidden"
                            id="garment-image-upload"
                          />
                          <label htmlFor="garment-image-upload" className="cursor-pointer">
                            {garmentImagePreview ? (
                              <div className="space-y-2 relative">
                                <div className="relative inline-block">
                                  <img 
                                    src={garmentImagePreview} 
                                    alt="Oblečení" 
                                    className="mx-auto max-w-full max-h-48 rounded-lg shadow-md"
                                  />
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      setGarmentImage(null);
                                      setGarmentImagePreview(null);
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  Klikněte pro změnu
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <Upload className="mx-auto h-8 w-8 text-slate-400" />
                                <div>
                                  <p className="font-medium">Nahrát obrázek oblečení</p>
                                  <p className="text-xs text-slate-600 dark:text-slate-400">
                                    Kus oblečení který chcete vyzkoušet
                                  </p>
                                </div>
                              </div>
                            )}
                          </label>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Regular Mode: Single or Multiple image upload */
                    <div className="space-y-3">
                      <Label>
                        Vstupní obrázky (volitelný)
                        {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) && (
                          <span className="ml-2 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                            Max 10 obrázků pro mixing (OpenAI)
                          </span>
                        )}
                      </Label>
                      
                      {/* Multiple images grid for uploaded images */}
                      {imagePreviews.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                          {imagePreviews.map((preview, index) => (
                            <div key={index} className="relative">
                              <img 
                                src={preview} 
                                alt={`Obrázek ${index + 1}`} 
                                className="w-full h-24 object-cover rounded-lg shadow-md"
                              />
                              <Button
                                size="sm"
                                variant="destructive"
                                className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  removeImageFromMultiple(index);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {/* Legacy single image preview (fallback) */}
                      {imagePreview && imagePreviews.length === 0 && (
                        <div className="space-y-4 relative mb-4">
                          <div className="relative inline-block">
                            <img 
                              src={imagePreview} 
                              alt="Náhled" 
                              className="mx-auto max-w-full max-h-64 rounded-lg shadow-md"
                            />
                            <Button
                              size="sm"
                              variant="destructive"
                              className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setUploadedImage(null);
                                setImagePreview(null);
                              }}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {/* Upload area */}
                      <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center">
                        <input
                          type="file"
                          accept="image/*"
                          multiple={formData.selected_model === 'gpt-image-1' || !formData.selected_model}
                          onChange={(formData.selected_model === 'gpt-image-1' || !formData.selected_model) ? handleMultipleImagesUpload : handleImageUpload}
                          className="hidden"
                          id="image-upload"
                        />
                        <label htmlFor="image-upload" className="cursor-pointer">
                          <div className="space-y-4">
                            <Upload className="mx-auto h-12 w-12 text-slate-400" />
                            <div>
                              <p className="text-lg font-medium">
                                {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) ? 
                                  (imagePreviews.length > 0 ? 'Přidat další obrázky' : 'Nahrát obrázky (1-10)') :
                                  'Nahrát obrázek'
                                }
                              </p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) ?
                                  'OpenAI GPT Image-1 umí kombinovat více obrázků do jednoho výsledku' :
                                  'Produkt, screenshot, logo nebo jiný referenční materiál'
                                }
                              </p>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Text Description - conditional for clothing try-on */}
                  {!isClothingTryOn && (
                    <div className="space-y-3">
                      <Label htmlFor="description">
                        Popis scény <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="description"
                        placeholder={getPlaceholderForUseCase(selectedUseCase, isClothingTryOn)}
                        value={formData.text_description}
                        onChange={(e) => setFormData(prev => ({ ...prev, text_description: e.target.value }))}
                        rows={6}
                        className="resize-none"
                      />
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Popište, jak má výsledný vizuál vypadat a kde se má váš produkt/obsah umístit
                      </p>
                    </div>
                  )}

                    {/* Počet variant - jen pro non-try-on */}
                    {!isClothingTryOn && (
                      <div className="space-y-3 mt-6">
                        <Label>Počet variant</Label>
                        <Select 
                          value={formData.variant_count.toString()} 
                          onValueChange={(value) => setFormData(prev => ({ 
                            ...prev, 
                            variant_count: parseInt(value) 
                          }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 varianta ({formData.output_type === 'video' ? 5 : 2} kreditů)</SelectItem>
                            <SelectItem value="2">2 varianty ({formData.output_type === 'video' ? 10 : 4} kreditů)</SelectItem>
                            <SelectItem value="3">3 varianty ({formData.output_type === 'video' ? 15 : 6} kreditů)</SelectItem>
                            <SelectItem value="4">4 varianty ({formData.output_type === 'video' ? 20 : 8} kreditů)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* AI Model Selection - skryto pro interior_photos (vždy GPT Image-1) a try-on (vždy Fashn Try-On) */}
                    {selectedUseCase !== 'interior_photos' && !isClothingTryOn && (
                      <div className="space-y-3 mt-4">
                        <Label>AI Model</Label>
                        <Select 
                          value={formData.selected_model || 'auto'} 
                          onValueChange={(value: any) => setFormData(prev => ({ ...prev, selected_model: value === 'auto' ? undefined : value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Automatický výběr (doporučeno)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">🤖 Automatický výběr (doporučeno)</SelectItem>
                            
                            {/* Imagen4 Models - FAL.ai */}
                            <SelectItem value="fal-ai/imagen4/preview">🔵 Imagen4 Standard - $0.05 (balanced quality)</SelectItem>
                            <SelectItem value="fal-ai/imagen4/preview/fast">⚡ Imagen4 Fast - $0.04 (cost-effective)</SelectItem>
                            <SelectItem value="fal-ai/imagen4/preview/ultra">💎 Imagen4 Ultra - $0.06 (highest quality)</SelectItem>
                            
                            {/* FLUX Models - FAL.ai */}
                            <SelectItem value="fal-ai/flux-pro/v1.1-ultra">🎯 FLUX Pro Ultra - realistické scény</SelectItem>
                            <SelectItem value="fal-ai/flux/dev">🎨 FLUX Dev - stylizované výstupy</SelectItem>
                            <SelectItem value="fal-ai/flux-pro/kontext">🏞️ FLUX Pro Kontext - kontextové scény</SelectItem>
                            
                            {/* Ideogram Models - FAL.ai */}
                            <SelectItem value="fal-ai/ideogram/character">👤 Ideogram Character - postavy a texty</SelectItem>
                            
                            {/* OpenAI Model */}
                            <SelectItem value="gpt-image-1">🤖 OpenAI GPT Image-1 - image mixing</SelectItem>
                            
                            {/* Clothing Try-On */}
                            <SelectItem value="fal-ai/fashn/tryon/v1.6">👔 Fashn Try-On v1.6 - clothing try-on</SelectItem>
                            
                            {/* Video Models */}
                            <SelectItem value="fal-ai/kling-video/v2.1/master/text-to-video">🎬 Kling Video v2.1 - krátká videa</SelectItem>
                            <SelectItem value="fal-ai/veo3">🎥 Veo3 - pokročilá videa</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          💡 Automatický výběr vybírá nejlepší model podle vašeho obsahu a use-case
                        </p>
                      </div>
                    )}
                    
                    {/* Info pro interior_photos - vždy GPT Image-1 */}
                    {selectedUseCase === 'interior_photos' && (
                      <div className="space-y-3 mt-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                            <span className="text-lg">🤖</span>
                            <span className="font-medium">Použije se OpenAI GPT Image-1</span>
                          </div>
                          <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                            Specializovaný model pro hyperrealistické interiéry a mixing více obrázků
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Quality Selection - only for OpenAI GPT Image-1 or interior_photos, not for try-on */}
                    {(formData.selected_model === 'gpt-image-1' || !formData.selected_model || selectedUseCase === 'interior_photos') && !isClothingTryOn && (
                      <div className="space-y-3 mt-4">
                        <Label>Kvalita (OpenAI GPT Image-1)</Label>
                        <Select 
                          value={formData.quality || 'medium'} 
                          onValueChange={(value: any) => setFormData(prev => ({ ...prev, quality: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">🤖 Auto (doporučeno)</SelectItem>
                            <SelectItem value="low">⚡ Low - rychlé a levné</SelectItem>
                            <SelectItem value="medium">⚖️ Medium - vyvážené</SelectItem>
                            <SelectItem value="high">💎 High - nejlepší kvalita</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Generate Button - Moved here for better UX */}
                    <div className="mt-6">
                      <Button 
                        onClick={() => handleGenerateWithUseCase(selectedUseCase as any)}
                        disabled={!isReadyToGenerate()}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        size="lg"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Generuji...
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-4 w-4 mr-2" />
                            Vygenerovat {formData.output_type === 'video' ? 'video' : 'obrázek'}
                          </>
                        )}
                      </Button>
                      
                      {!isReadyToGenerate() && (
                        <p className="mt-2 text-xs text-center text-slate-500 dark:text-slate-400">
                          {!selectedUseCase ? "Vyberte use-case výše" : 
                           selectedUseCase === 'try_on' && (!modelImage || !garmentImage) ? "Nahrajte obrázek modelu a oblečení" :
                           (selectedUseCase === 'product_video' || selectedUseCase === 'billboard_product' || selectedUseCase === 'photo_edit_inpainting' || selectedUseCase === 'collage_story') && !hasAnyImage() ? "Nahrajte obrázek" :
                           selectedUseCase === 'collage_story' && hasAnyImage() && !formData.text_description?.trim() ? "Popište jak fotky spojit do příběhu" :
                           !formData.text_description?.trim() ? "Vyplňte popis scény" : "Dokončete požadované vstupy"}
                        </p>
                      )}
                    </div>

                  {/* Délka videa (jen pro video use-case) */}
                  {formData.output_type === 'video' && (
                    <div className="space-y-3">
                      <Label>Délka videa</Label>
                      <Select
                        value={formData.video_duration?.toString() || '5'}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, video_duration: parseInt(value) }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte délku videa" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5">⚡ 5 sekund – rychlý náhled</SelectItem>
                          <SelectItem value="10">🎬 10 sekund – detailní video</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}


                </CardContent>
              </Card>
              </div>
            </div>

            {/* Pokročilá nastavení - Collapsible sekce */}
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between p-4 mt-6 border border-dashed border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500">
                  <span className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Pokročilá nastavení
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Formát a specifikace výstupů</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Aspect Ratio */}
                    <div className="space-y-2">
                      <Label>Poměr stran</Label>
                      <Select 
                        value={formData.aspect_ratio || '1:1'} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, aspect_ratio: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte poměr stran" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1:1">1:1 (Instagram post, profilové fotky)</SelectItem>
                          <SelectItem value="4:5">4:5 (Instagram story, mobilní obsah)</SelectItem>
                          <SelectItem value="16:9">16:9 (YouTube, prezentace, bannery)</SelectItem>
                          <SelectItem value="3:4">3:4 (Pinterest, tiskové materiály)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Style */}
                    <div className="space-y-2">
                      <Label>Styl designu</Label>
                      <Select 
                        value={formData.style || 'moderní'} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, style: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte styl" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="moderní">🔵 Moderní (clean, minimalistický)</SelectItem>
                          <SelectItem value="luxusní">💎 Luxusní (prémiový, elegantní)</SelectItem>
                          <SelectItem value="lifestyle">🌿 Lifestyle (autentický, přírodní)</SelectItem>
                          <SelectItem value="cartoon">🎨 Cartoon (hravý, výrazné barvy)</SelectItem>
                          <SelectItem value="cinematic">🎬 Cinematic (dramatický, filmový)</SelectItem>
                          <SelectItem value="techy">⚡ Tech (futuristický, digitální)</SelectItem>
                          <SelectItem value="jiný">✨ Jiný (kreativní interpretace)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* CTA Elements */}
                    <div className="space-y-2">
                      <Label>CTA elementy (volitelné)</Label>
                      <Input
                        placeholder="Např.: 'Koupit nyní', 'Zjistit více', 'Sleva 50%'"
                        value={formData.cta_elements || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, cta_elements: e.target.value }))}
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Specify call-to-action text or promotional elements
                      </p>
                    </div>

                    {/* Branding */}
                    <div className="space-y-2">
                      <Label>Branding (volitelné)</Label>
                      <Input
                        placeholder="Např.: 'Logo v pravém dolním rohu', 'Firemní barvy: modrá a bílá'"
                        value={typeof formData.branding === 'string' ? formData.branding : ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, branding: e.target.value as any }))}
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Specific branding requirements or color preferences
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleContent>
            </Collapsible>
          </TabsContent>

          {/* Style & Generate Tab */}
          <TabsContent value="style" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Style & Settings */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5" />
                      Vizuální styl
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* AI Model Selection */}
                    <div className="space-y-3">
                      <Label>AI Model</Label>
                      <Select 
                        value={formData.selected_model || 'auto'} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, selected_model: value === 'auto' ? undefined : value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Automatický výběr (doporučeno)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto">🤖 Automatický výběr (doporučeno)</SelectItem>
                          
                          {/* Imagen4 Models - FAL.ai */}
                          <SelectItem value="fal-ai/imagen4/preview">🔵 Imagen4 Standard - $0.05 (balanced quality)</SelectItem>
                          <SelectItem value="fal-ai/imagen4/preview/fast">⚡ Imagen4 Fast - $0.04 (cost-effective)</SelectItem>
                          <SelectItem value="fal-ai/imagen4/preview/ultra">💎 Imagen4 Ultra - $0.06 (highest quality)</SelectItem>
                          
                          {/* FLUX Models - FAL.ai */}
                          <SelectItem value="fal-ai/flux-pro/v1.1-ultra">🎯 FLUX Pro Ultra - realistické scény</SelectItem>
                          <SelectItem value="fal-ai/flux/dev">🎨 FLUX Dev - stylizované výstupy</SelectItem>
                          <SelectItem value="fal-ai/flux-pro/kontext">🏞️ FLUX Pro Kontext - kontextové scény</SelectItem>
                          
                          {/* Ideogram Models - FAL.ai */}
                          <SelectItem value="fal-ai/ideogram/character">👤 Ideogram Character - postavy a texty</SelectItem>
                          
                          {/* OpenAI Model */}
                          <SelectItem value="gpt-image-1">🤖 OpenAI GPT Image-1 - image mixing</SelectItem>
                          
                          {/* Clothing Try-On */}
                          <SelectItem value="fal-ai/fashn/tryon/v1.6">👔 Fashn Try-On v1.6 - clothing try-on</SelectItem>
                          
                          {/* Video Models */}
                          <SelectItem value="fal-ai/kling-video/v2.1/master/text-to-video">🎬 Kling Video v2.1 - krátká videa</SelectItem>
                          <SelectItem value="fal-ai/veo3">🎥 Veo3 - pokročilá videa</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        💡 Automatický výběr využívá AI logiku pro optimální model podle vašeho zadání a stylu
                      </p>
                    </div>

                    {/* Style Selection */}
                    <div className="space-y-3">
                      <Label>Styl designu</Label>
                      <Select 
                        value={formData.style} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, style: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte styl" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="moderní">🔵 Moderní - čistý, minimalistický</SelectItem>
                          <SelectItem value="luxusní">💎 Luxusní - prémiový, sofistikovaný</SelectItem>
                          <SelectItem value="lifestyle">🌿 Lifestyle - přirozený, autentický</SelectItem>
                          <SelectItem value="cartoon">🎨 Cartoon - ilustrovaný, hravý</SelectItem>
                          <SelectItem value="cinematic">🎬 Cinematic - dramatický, filmový</SelectItem>
                          <SelectItem value="techy">⚡ Tech - futuristický, digitální</SelectItem>
                          <SelectItem value="jiný">✨ Jiný - jedinečný přístup</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Aspect Ratio */}
                    <div className="space-y-3">
                      <Label>Poměr stran</Label>
                      <Select 
                        value={formData.aspect_ratio} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, aspect_ratio: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte poměr stran" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="16:9">📺 16:9 - YouTube, prezentace</SelectItem>
                          <SelectItem value="1:1">⬜ 1:1 - Instagram post, Facebook</SelectItem>
                          <SelectItem value="4:5">📱 4:5 - Instagram story, mobilní</SelectItem>
                          <SelectItem value="3:4">📄 3:4 - Portrét, tisk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quality Selection - only for OpenAI GPT Image-1 */}
                    {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) && (
                      <div className="space-y-3">
                        <Label>Kvalita (OpenAI GPT Image-1)</Label>
                        <Select 
                          value={formData.quality || 'medium'} 
                          onValueChange={(value: any) => setFormData(prev => ({ ...prev, quality: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Vyberte kvalitu" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">🤖 Auto - automatická optimalizace</SelectItem>
                            <SelectItem value="low">⚡ Low - nejrychlejší generování</SelectItem>
                            <SelectItem value="medium">📷 Medium - vyvážená kvalita (default)</SelectItem>
                            <SelectItem value="high">💎 High - nejvyšší kvalita, pomalejší</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          High kvalita vytváří detailnější obrázky, ale trvá déle. Auto automaticky optimalizuje podle obsahu.
                        </p>
                      </div>
                    )}

                    {/* CTA Elements */}
                    <div className="space-y-3">
                      <Label htmlFor="cta">CTA prvky (volitelné)</Label>
                      <Input
                        id="cta"
                        placeholder="Např: tlačítko 'Koupit nyní', text 'Sleva 30%', šipky, nebo 'oblečení try-on'"
                        value={formData.cta_elements}
                        onChange={(e) => setFormData(prev => ({ ...prev, cta_elements: e.target.value }))}
                      />
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Přidejte prvky pro vyšší konverzi. 👔 Pro clothing try-on napište "oblečení", "tričko" nebo "košile" a nahrajte obrázek
                      </p>
                    </div>

                    {/* Collapsible Branding */}
                    <Collapsible open={isBrandingOpen} onOpenChange={setIsBrandingOpen}>
                      <CollapsibleTrigger asChild>
                        <Button variant="outline" className="w-full justify-between">
                          <span className="flex items-center gap-2">
                            <Settings className="h-4 w-4" />
                            Branding (volitelné)
                          </span>
                          <ChevronDown className={`h-4 w-4 transition-transform ${isBrandingOpen ? 'rotate-180' : ''}`} />
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="mt-4">
                        <div className="space-y-4 p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50">
                          <div className="space-y-2">
                            <Label htmlFor="colors" className="text-sm">Barvy brandingu</Label>
                            <Input
                              id="colors"
                              placeholder="Např: modrá a bílá, #3b82f6"
                              value={formData.branding?.colors || ''}
                              onChange={(e) => setFormData(prev => ({ 
                                ...prev, 
                                branding: { ...prev.branding, colors: e.target.value }
                              }))}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="tone" className="text-sm">Tón komunikace</Label>
                            <Input
                              id="tone"
                              placeholder="Např: profesionální, přátelský, energický"
                              value={formData.branding?.tone || ''}
                              onChange={(e) => setFormData(prev => ({ 
                                ...prev, 
                                branding: { ...prev.branding, tone: e.target.value }
                              }))}
                            />
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Generation Settings */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wand2 className="h-5 w-5" />
                      Nastavení generování
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Počet variant - jen pro non-try-on */}
                    {!isClothingTryOn && (
                      <div className="space-y-3">
                        <Label>Počet variant</Label>
                        <Select 
                          value={formData.variant_count.toString()} 
                          onValueChange={(value) => setFormData(prev => ({ 
                            ...prev, 
                            variant_count: parseInt(value) 
                          }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 varianta ({formData.output_type === 'video' ? 5 : 2} kreditů)</SelectItem>
                            <SelectItem value="2">2 varianty ({formData.output_type === 'video' ? 10 : 4} kreditů)</SelectItem>
                            <SelectItem value="3">3 varianty ({formData.output_type === 'video' ? 15 : 6} kreditů)</SelectItem>
                            <SelectItem value="4">4 varianty ({formData.output_type === 'video' ? 20 : 8} kreditů)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* AI Model Selection - skrýt pro try-on */}
                    {!isClothingTryOn && (
                      <div className="space-y-3">
                        <Label>AI Model</Label>
                      <Select 
                        value={formData.selected_model || 'auto'} 
                        onValueChange={(value: any) => setFormData(prev => ({ ...prev, selected_model: value === 'auto' ? undefined : value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Automatický výběr (doporučeno)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto">🤖 Automatický výběr (doporučeno)</SelectItem>
                          
                          {/* Imagen4 Models - FAL.ai */}
                          <SelectItem value="fal-ai/imagen4/preview">🔵 Imagen4 Standard - $0.05 (balanced quality)</SelectItem>
                          <SelectItem value="fal-ai/imagen4/preview/fast">⚡ Imagen4 Fast - $0.04 (cost-effective)</SelectItem>
                          <SelectItem value="fal-ai/imagen4/preview/ultra">💎 Imagen4 Ultra - $0.06 (highest quality)</SelectItem>
                          
                          {/* FLUX Models - FAL.ai */}
                          <SelectItem value="fal-ai/flux-pro/v1.1-ultra">🎯 FLUX Pro Ultra - realistické scény</SelectItem>
                          <SelectItem value="fal-ai/flux/dev">🎨 FLUX Dev - stylizované výstupy</SelectItem>
                          <SelectItem value="fal-ai/flux-pro/kontext">🏞️ FLUX Pro Kontext - kontextové scény</SelectItem>
                          
                          {/* Ideogram Models - FAL.ai */}
                          <SelectItem value="fal-ai/ideogram/character">👤 Ideogram Character - postavy a texty</SelectItem>
                          
                          {/* OpenAI Model */}
                          <SelectItem value="gpt-image-1">🤖 OpenAI GPT Image-1 - image mixing</SelectItem>
                          
                          {/* Clothing Try-On */}
                          <SelectItem value="fal-ai/fashn/tryon/v1.6">👔 Fashn Try-On v1.6 - clothing try-on</SelectItem>
                          
                          {/* Video Models */}
                          <SelectItem value="fal-ai/kling-video/v2.1/master/text-to-video">🎬 Kling Video v2.1 - krátká videa</SelectItem>
                          <SelectItem value="fal-ai/veo3">🎥 Veo3 - pokročilá videa</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        💡 Automatický výběr vybírá nejlepší model podle vašeho obsahu a use-case
                      </p>
                    </div>
                    )}

                    {/* Quality Selection - only for OpenAI GPT Image-1 and non-try-on */}
                    {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) && !isClothingTryOn && (
                      <div className="space-y-3">
                        <Label>Kvalita (OpenAI GPT Image-1)</Label>
                        <Select 
                          value={formData.quality || 'medium'} 
                          onValueChange={(value: any) => setFormData(prev => ({ ...prev, quality: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">🤖 Auto (doporučeno)</SelectItem>
                            <SelectItem value="low">⚡ Low - rychlé a levné</SelectItem>
                            <SelectItem value="medium">⚖️ Medium - vyvážené</SelectItem>
                            <SelectItem value="high">💎 High - nejlepší kvalita</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Generate Button */}
                    <Button 
                      onClick={handleGenerate}
                      disabled={isGenerating || !formData.text_description.trim()}
                      className="w-full h-12 text-lg"
                      size="lg"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Generuji vizuály...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Vygenerovat {formData.variant_count} variant
                        </>
                      )}
                    </Button>

                    {/* Progress */}
                    {isGenerating && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Průběh generování</span>
                          <span>{generationProgress}%</span>
                        </div>
                        <Progress value={generationProgress} className="h-2" />
                      </div>
                    )}

                    {/* Summary */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <h3 className="font-medium mb-3 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Shrnutí
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Typ výstupu:</span>
                          <span className="font-medium">{formData.output_type === 'video' ? 'Video' : 'Obrázek'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Styl:</span>
                          <span className="font-medium">{formData.style || 'moderní'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>AI Model:</span>
                          <span className="font-medium text-xs">
                            {formData.selected_model ? 
                              formData.selected_model.replace('fal-ai/', '').replace('preview/', '') : 
                              'Automatický výběr'
                            }
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Počet variant:</span>
                          <span className="font-medium">{formData.variant_count || 1}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Poměr stran:</span>
                          <span className="font-medium">{formData.aspect_ratio || '16:9'}</span>
                        </div>
                        {(formData.selected_model === 'gpt-image-1' || !formData.selected_model) && (
                          <div className="flex justify-between">
                            <span>Kvalita:</span>
                            <span className="font-medium">
                              {formData.quality === 'high' ? 'High' : 
                               formData.quality === 'low' ? 'Low' : 
                               formData.quality === 'auto' ? 'Auto' : 'Medium'}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between border-t pt-2 mt-2">
                          <span>Celková cena:</span>
                          <span className="font-bold text-blue-600 dark:text-blue-400">
                            {(formData.variant_count || 1) * (formData.output_type === 'video' ? 5 : 2)} kreditů
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Generate Button */}
                    <Button 
                      onClick={handleGenerate}
                      disabled={isGenerating || !formData.text_description.trim()}
                      className="w-full h-12 text-lg"
                      size="lg"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Generuji vizuály...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Vygenerovat {formData.variant_count} variant
                        </>
                      )}
                    </Button>

                    {/* Progress */}
                    {isGenerating && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Průběh generování</span>
                          <span>{generationProgress}%</span>
                        </div>
                        <Progress value={generationProgress} className="h-2" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            {results && (
              <div className="space-y-6">
                {/* Results Header */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Vygenerované vizuály
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                      <span>{results.variants.length} variant vygenerováno</span>
                      <span>•</span>
                      <span>Čas: {Math.round(results.total_generation_time / 1000)}s</span>
                      <span>•</span>
                      <span>Model: {results.variants[0]?.model_used}</span>
                    </div>
                  </CardContent>
                </Card>

                    {/* Variants Grid - Compact Layout */}
                <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {results.variants.map((variant, index) => (
                    <Card key={variant.id} className="overflow-hidden cursor-pointer group">
                      <CardContent className="p-0">
                        <div className="relative">
                          {formData.output_type === 'video' ? (
                            <video 
                              src={variant.url}
                              className="w-full aspect-square object-cover"
                              controls
                              muted
                              playsInline
                            />
                          ) : (
                            <img 
                              src={variant.url} 
                              alt={`Varianta ${index + 1}`}
                              className="w-full aspect-square object-cover"
                            />
                          )}
                          
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      copyToClipboard(variant.url);
                                    }}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Kopírovat odkaz</p>
                                </TooltipContent>
                              </Tooltip>
                              
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      downloadVariant(variant);
                                    }}
                                  >
                                    <Download className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Stáhnout</p>
                                </TooltipContent>
                              </Tooltip>
                              
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openImageModal(variant.url, formData.text_description);
                                    }}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Zobrazit detail</p>
                                </TooltipContent>
                              </Tooltip>
                              
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      remixVariant(variant);
                                    }}
                                  >
                                    <Shuffle className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Remix (použít jako vstup)</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Use-case specific recommendations */}
                {selectedUseCase && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-yellow-500" />
                        Tipy pro {(selectedUseCase === 'try_on' || isClothingTryOn) ? 'Try-On' : 
                          selectedUseCase === 'interior_photos' ? 'Interiéry' :
                          selectedUseCase === 'product_photos' ? 'Produktové fotky' :
                          selectedUseCase === 'product_video' ? 'Produktová videa' :
                          selectedUseCase === 'social_ad' ? 'Sociální reklamy' :
                          selectedUseCase === 'luxury_brand_ad' ? 'Luxusní reklamy' :
                          selectedUseCase === 'billboard_product' ? 'Billboard' :
                          selectedUseCase === 'product_infographic' ? 'Infografiky' :
                          selectedUseCase === 'banners_flyers' ? 'Bannery' :
                          selectedUseCase === 'photo_edit_inpainting' ? 'Editace' :
                          selectedUseCase === 'youtube_tiktok_thumbnail' ? 'Thumbnaily' :
                          selectedUseCase === 'collage_story' ? 'Koláže a Story' : 'tento use-case'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {getUseCaseRecommendations((selectedUseCase === 'try_on' || isClothingTryOn) ? 'try_on' : selectedUseCase).map((rec, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <span className="mt-1 text-yellow-500">💡</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Historie generování
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {historyLastLoaded && (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Načteno: {new Date(historyLastLoaded).toLocaleTimeString('cs-CZ')}
                      </span>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => loadHistory(true)}
                      disabled={isLoadingHistory}
                      className="text-xs"
                    >
                      {isLoadingHistory ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        "🔄 Obnovit"
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isLoadingHistory ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <span className="ml-2">Načítám historii z databáze...</span>
                  </div>
                ) : history.length === 0 ? (
                  <div className="text-center py-8 text-slate-600 dark:text-slate-400">
                    <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Zatím nemáte žádnou historii generování.</p>
                    <p className="text-sm">Vygenerované vizuály se zde budou zobrazovat.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {history.map((record, index) => (
                      <Card key={record.id} className="border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
                        <CardContent className="p-3">
                          <div className="flex items-start gap-3">
                            {/* Optimized Images Preview - smaller and faster */}
                            <div className="flex gap-1">
                              {record.generated_urls?.slice(0, 2).map((url, urlIndex) => (
                                <div 
                                  key={urlIndex}
                                  className="w-12 h-12 rounded-md overflow-hidden border border-slate-200 dark:border-slate-600 cursor-pointer hover:scale-105 transition-transform"
                                  onClick={() => openImageModal(url, record.prompt)}
                                >
                                  <img 
                                    src={url} 
                                    alt={`Generated ${urlIndex + 1}`}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                  />
                                </div>
                              ))}
                              {record.generated_urls?.length > 2 && (
                                <div className="w-12 h-12 rounded-md border border-slate-200 dark:border-slate-600 flex items-center justify-center bg-slate-50 dark:bg-slate-800">
                                  <span className="text-xs text-slate-600 dark:text-slate-400">
                                    +{record.generated_urls.length - 2}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-2 break-words">
                                    {record.prompt}
                                  </p>
                                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-600 dark:text-slate-400">
                                    <span className="flex items-center gap-1">
                                      <Palette className="h-3 w-3" />
                                      {record.style || 'Moderní'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      {record.output_type === 'video' ? <Video className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                                      {record.output_type === 'video' ? 'Video' : 'Obrázek'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Monitor className="h-3 w-3" />
                                      {record.aspect_ratio || '16:9'}
                                    </span>
                                    <span>{record.variant_count}x varianta</span>
                                    {record.used_model && (
                                      <span className="flex items-center gap-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-xs">
                                        🤖 {record.used_model.replace('fal-ai/', '').replace('preview/', '')}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                                    {new Date(record.created_at).toLocaleDateString('cs-CZ', {
                                      day: 'numeric',
                                      month: 'long',
                                      year: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                    {record.total_generation_time && (
                                      <span className="ml-2">• {Math.round(record.total_generation_time / 1000)}s</span>
                                    )}
                                  </p>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 ml-4">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      // Load this generation into current results
                                      const historyResults: GrafikOutput = {
                                        variants: record.generated_urls.map((url, idx) => ({
                                          id: `history_${record.id}_${idx}`,
                                          url,
                                          model_used: record.used_model || 'Neznámý',
                                          style: record.style || 'moderní',
                                          metadata: {
                                            prompt_used: record.prompt,
                                            generation_time: record.total_generation_time || 0,
                                            model_settings: {}
                                          }
                                        })),
                                        total_generation_time: record.total_generation_time || 0,
                                        recommendations: []
                                      };
                                      setResults(historyResults);
                                      setSelectedVariant(historyResults.variants[0]);
                                      setActiveTab('results');
                                    }}
                                    className="text-xs"
                                  >
                                    <Eye className="h-3 w-3 mr-1" />
                                    Zobrazit
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      // Load this configuration into form
                                      setFormData(prev => ({
                                        ...prev,
                                        text_description: record.prompt,
                                        style: record.style as any,
                                        output_type: record.output_type,
                                        aspect_ratio: record.aspect_ratio as any,
                                        variant_count: record.variant_count
                                      }));
                                      setActiveTab('input');
                                    }}
                                    className="text-xs"
                                  >
                                    <Copy className="h-3 w-3 mr-1" />
                                    Znovu
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Modal */}
      <Dialog open={isImageModalOpen} onOpenChange={setIsImageModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-0">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle>Detail obrázku</DialogTitle>
          </DialogHeader>
          <div className="px-6 pb-6 space-y-4">
            {/* Obrázek */}
            <img 
              src={modalImageUrl} 
              alt="Zobrazení obrázku na celou velikost"
              className="w-full h-auto max-h-[60vh] object-contain rounded-lg border border-slate-200 dark:border-slate-700"
            />
            
            {/* Prompt */}
            {modalImagePrompt && (
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">💭</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-2">
                      Použitý prompt
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {modalImagePrompt}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GrafikAgent;