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
}

export const useHyperrealisticLogic = (): UseHyperrealisticLogicReturn => {
  const { toast } = useToast();

  // Hyperrealistic specific states
  const [style, setStyle] = useState<'moderní' | 'luxusní' | 'lifestyle' | 'cinematic' | 'jiný'>('moderní');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5' | '16:9' | '3:4'>('16:9');
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [variantCount, setVariantCount] = useState<number>(3);
  const [description, setDescription] = useState<string>('');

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
    
    // Callbacks
    onStyleChange,
    onAspectRatioChange,
    onQualityChange,
    onVariantCountChange,
    onDescriptionChange,
    
    // Utility functions
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    resetForm,
  };
};
