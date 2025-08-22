import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { TryOnState, TryOnCallbacks, PredefinedModel, PREDEFINED_MODELS } from '@/types/try-on';

export interface UseTryOnLogicReturn extends TryOnState, TryOnCallbacks {
  clearAllTryOnData: () => void;
  isReadyToGenerate: () => boolean;
}

export const useTryOnLogic = (): UseTryOnLogicReturn => {
  const { toast } = useToast();

  // Try-on specific states
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [modelImagePreview, setModelImagePreview] = useState<string | null>(null);
  const [garmentImage, setGarmentImage] = useState<File | null>(null);
  const [garmentImagePreview, setGarmentImagePreview] = useState<string | null>(null);
  const [selectedPredefinedModel, setSelectedPredefinedModel] = useState<string | null>(null);
  const [isClothingTryOn, setIsClothingTryOn] = useState(false);

  // Validation helpers
  const validateImageFile = useCallback((file: File, context: string): boolean => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Neplatný typ souboru",
        description: "Prosím nahrajte pouze obrázky (JPG, PNG, WebP)",
        variant: "destructive",
      });
      return false;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "Soubor je příliš velký",
        description: "Maximální velikost obrázku je 10MB",
        variant: "destructive",
      });
      return false;
    }

    return true;
  }, [toast]);

  // Convert file to base64 for preview
  const fileToBase64 = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to convert file to base64'));
        }
      };
      reader.onerror = reject;
    });
  }, []);

  // Handle model image upload for clothing try-on
  const onModelImageUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!validateImageFile(file, 'model')) return;

    try {
      const base64String = await fileToBase64(file);
      setModelImage(file);
      setModelImagePreview(base64String);
      
      // Clear any selected predefined model
      setSelectedPredefinedModel(null);

      toast({
        title: "Model image nahrán",
        description: "Obrázek osoby byl úspěšně nahrán",
      });
    } catch (error) {
      console.error('Error processing model image:', error);
      toast({
        title: "Chyba při zpracování obrázku",
        description: "Nepodařilo se zpracovat obrázek osoby",
        variant: "destructive",
      });
    }
  }, [validateImageFile, fileToBase64, toast]);

  // Handle garment image upload for clothing try-on
  const onGarmentImageUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!validateImageFile(file, 'garment')) return;

    try {
      const base64String = await fileToBase64(file);
      setGarmentImage(file);
      setGarmentImagePreview(base64String);

      toast({
        title: "Garment image nahrán",
        description: "Obrázek oblečení byl úspěšně nahrán",
      });
    } catch (error) {
      console.error('Error processing garment image:', error);
      toast({
        title: "Chyba při zpracování obrázku",
        description: "Nepodařilo se zpracovat obrázek oblečení",
        variant: "destructive",
      });
    }
  }, [validateImageFile, fileToBase64, toast]);

  // Handle predefined model selection
  const onPredefinedModelSelect = useCallback(async (model: PredefinedModel) => {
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

  // Clear model image
  const onClearModelImage = useCallback(() => {
    setModelImage(null);
    setModelImagePreview(null);
    setSelectedPredefinedModel(null);
    
    // Clear input
    const modelInput = document.getElementById('model-image-upload') as HTMLInputElement;
    if (modelInput) {
      modelInput.value = '';
    }
  }, []);

  // Clear garment image
  const onClearGarmentImage = useCallback(() => {
    setGarmentImage(null);
    setGarmentImagePreview(null);
    
    // Clear input
    const garmentInput = document.getElementById('garment-image-upload') as HTMLInputElement;
    if (garmentInput) {
      garmentInput.value = '';
    }
  }, []);

  // Clear all try-on data
  const clearAllTryOnData = useCallback(() => {
    onClearModelImage();
    onClearGarmentImage();
    setIsClothingTryOn(false);
  }, [onClearModelImage, onClearGarmentImage]);

  // Check if ready to generate
  const isReadyToGenerate = useCallback(() => {
    return !!(modelImage && garmentImage);
  }, [modelImage, garmentImage]);

  return {
    // State
    modelImage,
    modelImagePreview,
    garmentImage,
    garmentImagePreview,
    selectedPredefinedModel,
    isClothingTryOn,
    
    // Callbacks
    onModelImageUpload,
    onGarmentImageUpload,
    onPredefinedModelSelect,
    onClearModelImage,
    onClearGarmentImage,
    clearAllTryOnData,
    isReadyToGenerate,
  };
};
