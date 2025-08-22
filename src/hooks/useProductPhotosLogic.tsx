import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  ProductPhotosState, 
  ProductPhotosCallbacks, 
  PRODUCT_PHOTOS_AI_MODELS,
  PRODUCT_PHOTOS_STYLES,
  PRODUCT_PHOTOS_ASPECT_RATIOS,
  PRODUCT_PHOTOS_QUALITY,
  getPlaceholderForProductStyle
} from '@/types/product-photos';
import { ProductPhotosService } from '@/services/productPhotosService';

export interface UseProductPhotosLogicReturn extends ProductPhotosState, ProductPhotosCallbacks {
  isReadyToGenerate: () => boolean;
  getPlaceholder: () => string;
  getCostEstimate: () => number;
  resetForm: () => void;
  addProductImages: (files: File[]) => void;
}

export const useProductPhotosLogic = (): UseProductPhotosLogicReturn => {
  const { toast } = useToast();

  // Product photos specific states
  const [sceneDescription, setSceneDescription] = useState<string>('');
  const [selectedAiModel, setSelectedAiModel] = useState<'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character'>('imagen4-standard');
  const [style, setStyle] = useState<'modern' | 'luxury' | 'lifestyle' | 'minimal' | 'cinematic'>('modern');
  const [variantCount, setVariantCount] = useState<number>(3);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5' | '16:9' | '3:4'>('16:9');
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [productImages, setProductImages] = useState<File[]>([]);
  const [productImagePreviews, setProductImagePreviews] = useState<string[]>([]);

  // Callbacks
  const onSceneDescriptionChange = useCallback((description: string) => {
    setSceneDescription(description);
  }, []);

  const onAiModelChange = useCallback((model: string) => {
    setSelectedAiModel(model as any);
    const modelInfo = PRODUCT_PHOTOS_AI_MODELS.find(m => m.value === model);
    toast({
      title: "AI Model aktualizován",
      description: `Vybrán model: ${modelInfo?.label}`,
    });
  }, [toast]);

  const onStyleChange = useCallback((newStyle: string) => {
    setStyle(newStyle as any);
    const styleInfo = PRODUCT_PHOTOS_STYLES.find(s => s.value === newStyle);
    toast({
      title: "Styl aktualizován",
      description: `Vybrán styl: ${styleInfo?.label}`,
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

  const onAspectRatioChange = useCallback((newRatio: string) => {
    setAspectRatio(newRatio as any);
    const ratioInfo = PRODUCT_PHOTOS_ASPECT_RATIOS.find(r => r.value === newRatio);
    toast({
      title: "Poměr stran aktualizován",
      description: `Vybrán formát: ${ratioInfo?.label}`,
    });
  }, [toast]);

  const onQualityChange = useCallback((newQuality: string) => {
    setQuality(newQuality as any);
    const qualityInfo = PRODUCT_PHOTOS_QUALITY.find(q => q.value === newQuality);
    toast({
      title: "Kvalita aktualizována",
      description: `Vybrána kvalita: ${qualityInfo?.label}`,
    });
  }, [toast]);

  const onProductImagesChange = useCallback((images: File[]) => {
    setProductImages(images);
    // Generate previews
    Promise.all(
      images.map(file => ProductPhotosService.imageToBase64(file))
    ).then(previews => {
      setProductImagePreviews(previews);
    });
  }, []);

  const addProductImages = useCallback(async (newFiles: File[]) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate each file
    for (const file of newFiles) {
      const validation = ProductPhotosService.validateImageFile(file);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        errors.push(`${file.name}: ${validation.error}`);
      }
    }

    // Check total count (max 10 images)
    if (productImages.length + validFiles.length > 10) {
      toast({
        title: "Příliš mnoho obrázků",
        description: "Můžete nahrát maximálně 10 obrázků",
        variant: "destructive",
      });
      return;
    }

    if (validFiles.length > 0) {
      const updatedImages = [...productImages, ...validFiles];
      onProductImagesChange(updatedImages);
      
      toast({
        title: "Obrázky přidány",
        description: `Přidáno ${validFiles.length} obrázků. Celkem: ${updatedImages.length}`,
      });
    }

    if (errors.length > 0) {
      toast({
        title: "Některé soubory nelze načíst",
        description: errors[0], // Show first error
        variant: "destructive",
      });
    }
  }, [productImages, onProductImagesChange, toast]);

  const onRemoveProductImage = useCallback((index: number) => {
    const updatedImages = productImages.filter((_, i) => i !== index);
    const updatedPreviews = productImagePreviews.filter((_, i) => i !== index);
    
    setProductImages(updatedImages);
    setProductImagePreviews(updatedPreviews);
    
    toast({
      title: "Obrázek odstraněn",
      description: `Zbývá ${updatedImages.length} obrázků`,
    });
  }, [productImages, productImagePreviews, toast]);

  const onClearAllImages = useCallback(() => {
    setProductImages([]);
    setProductImagePreviews([]);
    
    toast({
      title: "Všechny obrázky odstraněny",
      description: "Můžete nahrát nové referenční obrázky",
    });
  }, [toast]);

  // Check if ready to generate
  const isReadyToGenerate = useCallback(() => {
    return !!sceneDescription.trim();
  }, [sceneDescription]);

  // Get placeholder text based on current style
  const getPlaceholder = useCallback(() => {
    return getPlaceholderForProductStyle(style);
  }, [style]);

  // Calculate cost estimate
  const getCostEstimate = useCallback(() => {
    return ProductPhotosService.getCostEstimate(variantCount, selectedAiModel);
  }, [variantCount, selectedAiModel]);

  // Reset form to defaults
  const resetForm = useCallback(() => {
    setSceneDescription('');
    setSelectedAiModel('imagen4-standard');
    setStyle('modern');
    setVariantCount(3);
    setAspectRatio('16:9');
    setQuality('medium');
    setProductImages([]);
    setProductImagePreviews([]);
    
    toast({
      title: "Formulář resetován",
      description: "Všechna nastavení byla vrácena na výchozí hodnoty",
    });
  }, [toast]);

  return {
    // State
    sceneDescription,
    selectedAiModel,
    style,
    variantCount,
    aspectRatio,
    quality,
    productImages,
    productImagePreviews,
    
    // Callbacks
    onSceneDescriptionChange,
    onAiModelChange,
    onStyleChange,
    onVariantCountChange,
    onAspectRatioChange,
    onQualityChange,
    onProductImagesChange,
    onRemoveProductImage,
    onClearAllImages,
    
    // Utility functions
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    resetForm,
    addProductImages,
  };
};
