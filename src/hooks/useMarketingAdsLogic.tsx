import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  MarketingAdState, 
  MarketingAdCallbacks, 
  MARKETING_AD_TYPES,
  MARKETING_AD_STYLES,
  MARKETING_AD_ASPECT_RATIOS,
  getPlaceholderForAdType,
  getRecommendationsForAdType,
  getMarketingAdCost,
  MARKETING_AD_MODEL_INFO
} from '@/types/marketing-ads';
import { MarketingAdsService } from '@/services/marketingAdsService';

export interface UseMarketingAdsLogicReturn extends MarketingAdState, MarketingAdCallbacks {
  isReadyToGenerate: () => boolean;
  getPlaceholder: () => string;
  getCostEstimate: () => number;
  getRecommendations: () => string[];
  resetForm: () => void;
  getModelInfo: () => { model: string; description: string };
}

export const useMarketingAdsLogic = (initialAdType: 'social_ad' | 'luxury_brand_ad' = 'social_ad'): UseMarketingAdsLogicReturn => {
  const { toast } = useToast();

  // Marketing ads specific states
  const [adType, setAdType] = useState<'social_ad' | 'luxury_brand_ad'>(initialAdType);
  const [description, setDescription] = useState<string>('');
  const [sourceImage, setSourceImage] = useState<File | null>(null);
  const [sourceImagePreview, setSourceImagePreview] = useState<string | null>(null);
  const [style, setStyle] = useState<'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný'>('moderní');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5' | '16:9' | '3:4'>('1:1');
  const [variantCount, setVariantCount] = useState<number>(3);
  const [ctaElements, setCtaElements] = useState<string>('');
  const [brandColors, setBrandColors] = useState<string>('');
  const [brandFonts, setBrandFonts] = useState<string>('');
  const [brandTone, setBrandTone] = useState<string>('');

  // Callbacks
  const onAdTypeChange = useCallback((type: 'social_ad' | 'luxury_brand_ad') => {
    setAdType(type);
    const adInfo = MARKETING_AD_TYPES.find(t => t.value === type);
    toast({
      title: "Typ reklamy změněn",
      description: `Vybrán typ: ${adInfo?.label}`,
    });
  }, [toast]);

  const onDescriptionChange = useCallback((newDescription: string) => {
    setDescription(newDescription);
  }, []);

  const onSourceImageChange = useCallback(async (image: File | null) => {
    if (!image) {
      setSourceImage(null);
      setSourceImagePreview(null);
      return;
    }

    // Validate image
    const validation = MarketingAdsService.validateImageFile(image);
    if (!validation.valid) {
      toast({
        title: "Neplatný soubor",
        description: validation.error,
        variant: "destructive",
      });
      return;
    }

    setSourceImage(image);
    
    // Generate preview
    try {
      const preview = await MarketingAdsService.imageToBase64(image);
      setSourceImagePreview(preview);
      
      toast({
        title: "Obrázek nahraný",
        description: "Referenční obrázek pro reklamu byl úspěšně nahrán",
      });
    } catch (error) {
      toast({
        title: "Chyba při načítání obrázku",
        description: "Nepodařilo se vytvořit náhled obrázku",
        variant: "destructive",
      });
    }
  }, [toast]);

  const onRemoveSourceImage = useCallback(() => {
    setSourceImage(null);
    setSourceImagePreview(null);
    
    toast({
      title: "Obrázek odstraněn",
      description: "Referenční obrázek byl odebrán",
    });
  }, [toast]);

  const onStyleChange = useCallback((newStyle: string) => {
    setStyle(newStyle as any);
    const styleInfo = MARKETING_AD_STYLES.find(s => s.value === newStyle);
    toast({
      title: "Styl aktualizován",
      description: `Vybrán styl: ${styleInfo?.label}`,
    });
  }, [toast]);

  const onAspectRatioChange = useCallback((newRatio: string) => {
    setAspectRatio(newRatio as any);
    const ratioInfo = MARKETING_AD_ASPECT_RATIOS.find(r => r.value === newRatio);
    toast({
      title: "Poměr stran aktualizován",
      description: `Vybrán formát: ${ratioInfo?.label}`,
    });
  }, [toast]);

  const onVariantCountChange = useCallback((count: number) => {
    if (count >= 1 && count <= 4) {
      setVariantCount(count);
      toast({
        title: "Počet variant aktualizován",
        description: `Bude vygenerováno ${count} variant${count > 1 ? 'y' : 'a'}`,
      });
    }
  }, [toast]);

  const onCtaElementsChange = useCallback((cta: string) => {
    const formatted = MarketingAdsService.formatCTAElements(cta);
    setCtaElements(formatted);
  }, []);

  const onBrandColorsChange = useCallback((colors: string) => {
    const formatted = MarketingAdsService.formatBrandColors(colors);
    setBrandColors(formatted);
  }, []);

  const onBrandFontsChange = useCallback((fonts: string) => {
    setBrandFonts(fonts);
  }, []);

  const onBrandToneChange = useCallback((tone: string) => {
    setBrandTone(tone);
  }, []);

  // Check if ready to generate
  const isReadyToGenerate = useCallback(() => {
    return MarketingAdsService.validateMarketingAdInputs(description);
  }, [description]);

  // Get placeholder text based on current ad type
  const getPlaceholder = useCallback(() => {
    return getPlaceholderForAdType(adType);
  }, [adType]);

  // Calculate cost estimate
  const getCostEstimate = useCallback(() => {
    return getMarketingAdCost(variantCount, adType);
  }, [variantCount, adType]);

  // Get recommendations based on current settings
  const getRecommendations = useCallback(() => {
    return getRecommendationsForAdType(adType);
  }, [adType]);

  // Get model info
  const getModelInfo = useCallback(() => {
    return MarketingAdsService.getModelInfo();
  }, []);

  // Reset form to defaults
  const resetForm = useCallback(() => {
    setDescription('');
    setSourceImage(null);
    setSourceImagePreview(null);
    setStyle('moderní');
    setAspectRatio('1:1');
    setVariantCount(3);
    setCtaElements('');
    setBrandColors('');
    setBrandFonts('');
    setBrandTone('');
    
    toast({
      title: "Formulář resetován",
      description: "Všechna nastavení byla vrácena na výchozí hodnoty",
    });
  }, [toast]);

  return {
    // State
    adType,
    description,
    sourceImage,
    sourceImagePreview,
    style,
    aspectRatio,
    variantCount,
    ctaElements,
    brandColors,
    brandFonts,
    brandTone,
    
    // Callbacks
    onAdTypeChange,
    onDescriptionChange,
    onSourceImageChange,
    onRemoveSourceImage,
    onStyleChange,
    onAspectRatioChange,
    onVariantCountChange,
    onCtaElementsChange,
    onBrandColorsChange,
    onBrandFontsChange,
    onBrandToneChange,
    
    // Utility functions
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    getRecommendations,
    getModelInfo,
    resetForm,
  };
};
