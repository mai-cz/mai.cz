import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  ProductVideoState, 
  ProductVideoCallbacks, 
  PRODUCT_VIDEO_STYLES,
  PRODUCT_VIDEO_ASPECT_RATIOS,
  PRODUCT_VIDEO_DURATIONS,
  getPlaceholderForVideoStyle,
  getVideoGenerationCost,
  PRODUCT_VIDEO_MODEL_INFO
} from '@/types/product-video';
import { ProductVideoService } from '@/services/productVideoService';

export interface UseProductVideoLogicReturn extends ProductVideoState, ProductVideoCallbacks {
  isReadyToGenerate: () => boolean;
  getPlaceholder: () => string;
  getCostEstimate: () => number;
  getEstimatedTime: () => number;
  resetForm: () => void;
  getModelInfo: () => { model: string; description: string };
}

interface UseProductVideoLogicOptions {
  initialDescription?: string;
  initialSourceImage?: File | null;
  initialVideoDuration?: number;
  initialStyle?: 'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný';
  initialAspectRatio?: '1:1' | '4:5' | '16:9' | '3:4';
  initialVariantCount?: number;
}

export const useProductVideoLogic = (options: UseProductVideoLogicOptions = {}): UseProductVideoLogicReturn => {
  const { toast } = useToast();

  // Product video specific states with optional initial values
  const [description, setDescription] = useState<string>(options.initialDescription || '');
  const [sourceImage, setSourceImage] = useState<File | null>(options.initialSourceImage || null);
  const [sourceImagePreview, setSourceImagePreview] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(options.initialVideoDuration || 5);
  const [style, setStyle] = useState<'moderní' | 'luxusní' | 'lifestyle' | 'cartoon' | 'cinematic' | 'techy' | 'jiný'>(options.initialStyle || 'moderní');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5' | '16:9' | '3:4'>(options.initialAspectRatio || '16:9');
  const [variantCount, setVariantCount] = useState<number>(options.initialVariantCount || 2);

  // Callbacks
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
    const validation = ProductVideoService.validateImageFile(image);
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
      const preview = await ProductVideoService.imageToBase64(image);
      setSourceImagePreview(preview);
      
      toast({
        title: "Obrázek nahraný",
        description: "Zdrojový obrázek pro video byl úspěšně nahrán",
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
      description: "Zdrojový obrázek byl odebrán",
    });
  }, [toast]);

  const onVideoDurationChange = useCallback((duration: number) => {
    if (duration >= 5 && duration <= 10) {
      setVideoDuration(duration);
      const durationInfo = PRODUCT_VIDEO_DURATIONS.find(d => d.value === duration);
      toast({
        title: "Délka videa aktualizována",
        description: `${duration}s - ${durationInfo?.description}`,
      });
    }
  }, [toast]);

  const onStyleChange = useCallback((newStyle: string) => {
    setStyle(newStyle as any);
    const styleInfo = PRODUCT_VIDEO_STYLES.find(s => s.value === newStyle);
    toast({
      title: "Styl aktualizován",
      description: `Vybrán styl: ${styleInfo?.label}`,
    });
  }, [toast]);

  const onAspectRatioChange = useCallback((newRatio: string) => {
    setAspectRatio(newRatio as any);
    const ratioInfo = PRODUCT_VIDEO_ASPECT_RATIOS.find(r => r.value === newRatio);
    toast({
      title: "Poměr stran aktualizován",
      description: `Vybrán formát: ${ratioInfo?.label}`,
    });
  }, [toast]);

  const onVariantCountChange = useCallback((count: number) => {
    if (count >= 1 && count <= 3) {
      setVariantCount(count);
      toast({
        title: "Počet variant aktualizován",
        description: `Bude vygenerováno ${count} video${count > 1 ? 'í' : ''}`,
      });
    }
  }, [toast]);

  // Handle initial source image if provided
  useEffect(() => {
    if (options.initialSourceImage) {
      setSourceImage(options.initialSourceImage);
      // Generate preview for initial image
      ProductVideoService.imageToBase64(options.initialSourceImage)
        .then(preview => setSourceImagePreview(preview))
        .catch(err => console.warn('Failed to generate preview for initial image:', err));
    }
  }, [options.initialSourceImage]);

  // Check if ready to generate
  const isReadyToGenerate = useCallback(() => {
    return ProductVideoService.validateProductVideoInputs(description, sourceImage);
  }, [description, sourceImage]);

  // Get placeholder text based on current style
  const getPlaceholder = useCallback(() => {
    return getPlaceholderForVideoStyle(style);
  }, [style]);

  // Calculate cost estimate
  const getCostEstimate = useCallback(() => {
    return getVideoGenerationCost(variantCount, videoDuration);
  }, [variantCount, videoDuration]);

  // Calculate estimated processing time
  const getEstimatedTime = useCallback(() => {
    return ProductVideoService.getEstimatedProcessingTime(videoDuration, variantCount);
  }, [videoDuration, variantCount]);

  // Get model info
  const getModelInfo = useCallback(() => {
    return ProductVideoService.getModelInfo();
  }, []);

  // Reset form to defaults
  const resetForm = useCallback(() => {
    setDescription('');
    setSourceImage(null);
    setSourceImagePreview(null);
    setVideoDuration(10);
    setStyle('moderní');
    setAspectRatio('16:9');
    setVariantCount(2);
    
    toast({
      title: "Formulář resetován",
      description: "Všechna nastavení byla vrácena na výchozí hodnoty",
    });
  }, [toast]);

  return {
    // State
    description,
    sourceImage,
    sourceImagePreview,
    videoDuration,
    style,
    aspectRatio,
    variantCount,
    
    // Callbacks
    onDescriptionChange,
    onSourceImageChange,
    onRemoveSourceImage,
    onVideoDurationChange,
    onStyleChange,
    onAspectRatioChange,
    onVariantCountChange,
    
    // Utility functions
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    getEstimatedTime,
    getModelInfo,
    resetForm,
  };
};
