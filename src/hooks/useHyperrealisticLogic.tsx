import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  HyperrealisticState, 
  HyperrealisticCallbacks, 
  HYPERREALISTIC_STYLES,
  HYPERREALISTIC_ASPECT_RATIOS,
  HYPERREALISTIC_QUALITY,
  getPlaceholderForStyle
} from '@/types/hyperrealistic';

export interface UseHyperrealisticLogicReturn extends HyperrealisticState, HyperrealisticCallbacks {
  isReadyToGenerate: () => boolean;
  getPlaceholder: () => string;
  getCostEstimate: () => number;
  resetForm: () => void;
  referenceImages: File[];
  referenceImagePreviews: string[];
  addReferenceImages: (files: File[]) => void;
  onRemoveReferenceImage: (index: number) => void;
}

export const useHyperrealisticLogic = (): UseHyperrealisticLogicReturn => {
  const { toast } = useToast();

  // Hyperrealistic specific states
  const [style, setStyle] = useState<'moderní' | 'luxusní' | 'lifestyle' | 'cinematic' | 'jiný'>('moderní');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5' | '16:9' | '3:4'>('16:9');
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [variantCount, setVariantCount] = useState<number>(3);
  const [description, setDescription] = useState<string>('');
  const [referenceImages, setReferenceImages] = useState<File[]>([]);
  const [referenceImagePreviews, setReferenceImagePreviews] = useState<string[]>([]);

  // Callbacks
  const onStyleChange = useCallback((newStyle: string) => {
    setStyle(newStyle as any);
    toast({
      title: "Styl aktualizován",
      description: `Vybrán styl: ${HYPERREALISTIC_STYLES.find(s => s.value === newStyle)?.label}`,
    });
  }, [toast]);

  const onAspectRatioChange = useCallback((newRatio: string) => {
    setAspectRatio(newRatio as any);
    toast({
      title: "Poměr stran aktualizován",
      description: `Vybrán formát: ${HYPERREALISTIC_ASPECT_RATIOS.find(r => r.value === newRatio)?.label}`,
    });
  }, [toast]);

  const onQualityChange = useCallback((newQuality: string) => {
    setQuality(newQuality as any);
    toast({
      title: "Kvalita aktualizována",
      description: `Vybrána kvalita: ${HYPERREALISTIC_QUALITY.find(q => q.value === newQuality)?.label}`,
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

  const onDescriptionChange = useCallback((newDescription: string) => {
    setDescription(newDescription);
  }, []);

  // Image handling callbacks
  const addReferenceImages = useCallback((files: File[]) => {
    // Limit to 10 images total
    const currentCount = referenceImages.length;
    const availableSlots = Math.max(0, 10 - currentCount);
    const filesToAdd = files.slice(0, availableSlots);
    
    if (filesToAdd.length < files.length) {
      toast({
        title: "Limit obrázků dosažen",
        description: `Můžete nahrát max 10 obrázků. ${filesToAdd.length} obrázků přidáno.`,
        variant: "destructive",
      });
    }
    
    // Create previews for new files
    const newPreviews: string[] = [];
    filesToAdd.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          newPreviews.push(e.target.result as string);
          if (newPreviews.length === filesToAdd.length) {
            setReferenceImagePreviews(prev => [...prev, ...newPreviews]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
    
    setReferenceImages(prev => [...prev, ...filesToAdd]);
    
    if (filesToAdd.length > 0) {
      toast({
        title: "Obrázky přidány",
        description: `${filesToAdd.length} obrázk${filesToAdd.length > 1 ? 'y' : ''} úspěšně nahrán${filesToAdd.length > 1 ? 'y' : ''}`,
      });
    }
  }, [referenceImages.length, toast]);

  const onRemoveReferenceImage = useCallback((index: number) => {
    setReferenceImages(prev => prev.filter((_, i) => i !== index));
    setReferenceImagePreviews(prev => prev.filter((_, i) => i !== index));
    
    toast({
      title: "Obrázek odstraněn",
      description: "Referenční obrázek byl úspěšně odstraněn",
    });
  }, [toast]);

  // Check if ready to generate
  const isReadyToGenerate = useCallback(() => {
    return !!description.trim();
  }, [description]);

  // Get placeholder text based on current style
  const getPlaceholder = useCallback(() => {
    return getPlaceholderForStyle(style);
  }, [style]);

  // Calculate cost estimate
  const getCostEstimate = useCallback(() => {
    // Hyperrealistic scenes use OpenAI GPT Image-1 - 2 credits per variant
    return variantCount * 2;
  }, [variantCount]);

  // Reset form to defaults
  const resetForm = useCallback(() => {
    setStyle('moderní');
    setAspectRatio('16:9');
    setQuality('medium');
    setVariantCount(3);
    setDescription('');
    setReferenceImages([]);
    setReferenceImagePreviews([]);
    
    toast({
      title: "Formulář resetován",
      description: "Všechna nastavení byla vrácena na výchozí hodnoty",
    });
  }, [toast]);

  return {
    // State
    style,
    aspectRatio,
    quality,
    variantCount,
    description,
    referenceImages,
    referenceImagePreviews,
    
    // Callbacks
    onStyleChange,
    onAspectRatioChange,
    onQualityChange,
    onVariantCountChange,
    onDescriptionChange,
    addReferenceImages,
    onRemoveReferenceImage,
    
    // Utility functions
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    resetForm,
  };
};
