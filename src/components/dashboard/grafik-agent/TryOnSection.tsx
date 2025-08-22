import React from 'react';
import { TryOnModelSelector } from './TryOnModelSelector';
import { TryOnImageUpload } from './TryOnImageUpload';
import { useTryOnLogic } from '@/hooks/useTryOnLogic';

interface TryOnSectionProps {
  onTryOnStateChange: (state: {
    modelImage: File | null;
    garmentImage: File | null;
    isReadyToGenerate: boolean;
  }) => void;
}

export const TryOnSection: React.FC<TryOnSectionProps> = ({ onTryOnStateChange }) => {
  const {
    modelImage,
    modelImagePreview,
    garmentImage,
    garmentImagePreview,
    selectedPredefinedModel,
    onModelImageUpload,
    onGarmentImageUpload,
    onPredefinedModelSelect,
    onClearModelImage,
    onClearGarmentImage,
    isReadyToGenerate,
  } = useTryOnLogic();

  // Notify parent component about state changes
  React.useEffect(() => {
    onTryOnStateChange({
      modelImage,
      garmentImage,
      isReadyToGenerate: isReadyToGenerate(),
    });
  }, [modelImage, garmentImage, isReadyToGenerate, onTryOnStateChange]);

  return (
    <div className="space-y-6">
      {/* Model Selection */}
      <TryOnModelSelector
        selectedPredefinedModel={selectedPredefinedModel}
        onPredefinedModelSelect={onPredefinedModelSelect}
      />

      {/* Custom Model Upload */}
      <TryOnImageUpload
        id="model-image-upload"
        label="Nebo nahrajte vlastní model"
        preview={modelImagePreview}
        onChange={onModelImageUpload}
        onClear={onClearModelImage}
        placeholder="Nahrajte fotografii osoby"
      />

      {/* Garment Upload */}
      <TryOnImageUpload
        id="garment-image-upload"
        label="Nahrajte oblečení"
        preview={garmentImagePreview}
        onChange={onGarmentImageUpload}
        onClear={onClearGarmentImage}
        placeholder="Nahrajte fotografii oblečení"
      />
    </div>
  );
};
