import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, X } from 'lucide-react';
import { useProductPhotosLogic } from '@/hooks/useProductPhotosLogic';
import { 
  PRODUCT_PHOTOS_AI_MODELS, 
  PRODUCT_PHOTOS_STYLES, 
  PRODUCT_PHOTOS_ASPECT_RATIOS, 
  PRODUCT_PHOTOS_QUALITY,
  PRODUCT_PHOTOS_RECOMMENDATIONS 
} from '@/types/product-photos';

interface ProductPhotosSectionProps {
  onProductPhotosStateChange: (state: {
    sceneDescription: string;
    selectedAiModel: string;
    style: string;
    variantCount: number;
    aspectRatio: string;
    quality: string;
    productImages: File[];
    isReadyToGenerate: boolean;
    costEstimate: number;
  }) => void;
}

export const ProductPhotosSection: React.FC<ProductPhotosSectionProps> = ({ 
  onProductPhotosStateChange 
}) => {
  const {
    sceneDescription,
    selectedAiModel,
    style,
    variantCount,
    aspectRatio,
    quality,
    productImages,
    productImagePreviews,
    onSceneDescriptionChange,
    onAiModelChange,
    onStyleChange,
    onVariantCountChange,
    onAspectRatioChange,
    onQualityChange,
    onRemoveProductImage,
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    addProductImages,
  } = useProductPhotosLogic();

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      addProductImages(files);
    }
    // Reset input
    event.target.value = '';
  };

  // Notify parent component about state changes
  React.useEffect(() => {
    onProductPhotosStateChange({
      sceneDescription,
      selectedAiModel,
      style,
      variantCount,
      aspectRatio,
      quality,
      productImages,
      isReadyToGenerate: isReadyToGenerate(),
      costEstimate: getCostEstimate(),
    });
  }, [sceneDescription, selectedAiModel, style, variantCount, aspectRatio, quality, productImages, isReadyToGenerate, getCostEstimate, onProductPhotosStateChange]);

  return (
    <div className="space-y-6">
      {/* Product Images Upload */}
      <div className="space-y-3">
        <Label>Referenční obrázky produktu (volitelné)</Label>
        
        {/* Multiple images grid for uploaded images */}
        {productImagePreviews.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
            {productImagePreviews.map((preview, index) => (
              <div key={index} className="relative group">
                <img 
                  src={preview} 
                  alt={`Produkt ${index + 1}`} 
                  className="w-full h-28 object-contain bg-slate-50 dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemoveProductImage(index);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
        
        {/* Upload area */}
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="product-images-upload"
          />
          <label htmlFor="product-images-upload" className="cursor-pointer">
            <div className="space-y-4">
              <Upload className="mx-auto h-12 w-12 text-slate-400" />
              <div>
                <p className="text-lg font-medium">
                  {productImagePreviews.length > 0 ? 'Přidat další obrázky' : 'Nahrát obrázky produktu (0-10)'}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Referenční fotky produktu pro lepší výsledky
                </p>
              </div>
            </div>
          </label>
        </div>
        
        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
          <span>Nahráno: {productImages.length}/10 obrázků</span>
          {selectedAiModel === 'gpt-image-1' && (
            <Badge variant="secondary" className="text-xs">
              GPT Image-1 umí kombinovat více obrázků
            </Badge>
          )}
        </div>
      </div>

      {/* Scene Description */}
      <div className="space-y-3">
        <Label htmlFor="product-scene-description">
          Popis scény <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="product-scene-description"
          placeholder={getPlaceholder()}
          value={sceneDescription}
          onChange={(e) => onSceneDescriptionChange(e.target.value)}
          rows={6}
          className="resize-none"
        />
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Popište, jak má výsledná produktová fotka vypadat - prostředí, osvětlení, kompozice
        </p>
      </div>

      {/* AI Model Selection */}
      <div className="space-y-3">
        <Label>AI Model</Label>
        <Select value={selectedAiModel} onValueChange={onAiModelChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_PHOTOS_AI_MODELS.map((model) => (
              <SelectItem key={model.value} value={model.value}>
                {model.icon} {model.label} - {model.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pouze 4 vybrané modely optimalizované pro produktové fotky
        </p>
      </div>

      {/* Style Selection */}
      <div className="space-y-3">
        <Label>Styl produktové fotky</Label>
        <Select value={style} onValueChange={onStyleChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_PHOTOS_STYLES.map((styleOption) => (
              <SelectItem key={styleOption.value} value={styleOption.value}>
                {styleOption.label} - {styleOption.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Aspect Ratio */}
      <div className="space-y-3">
        <Label>Poměr stran</Label>
        <Select value={aspectRatio} onValueChange={onAspectRatioChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_PHOTOS_ASPECT_RATIOS.map((ratio) => (
              <SelectItem key={ratio.value} value={ratio.value}>
                {ratio.label} - {ratio.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quality Selection */}
      <div className="space-y-3">
        <Label>Kvalita</Label>
        <Select value={quality} onValueChange={onQualityChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_PHOTOS_QUALITY.map((qualityOption) => (
              <SelectItem key={qualityOption.value} value={qualityOption.value}>
                {qualityOption.label} - {qualityOption.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Variant Count */}
      <div className="space-y-3">
        <Label>Počet variant</Label>
        <Select 
          value={variantCount.toString()} 
          onValueChange={(value) => onVariantCountChange(parseInt(value))}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 varianta ({getCostEstimate()} {getCostEstimate() === 1 ? 'kredit' : 'kredity'})</SelectItem>
            <SelectItem value="2">2 varianty ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="3">3 varianty ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="4">4 varianty ({getCostEstimate()} kreditů)</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            Odhad: {getCostEstimate()} kreditů
          </Badge>
          <Badge variant="outline" className="text-xs">
            Model: {PRODUCT_PHOTOS_AI_MODELS.find(m => m.value === selectedAiModel)?.label}
          </Badge>
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 mb-2">
          <span className="text-lg">💡</span>
          <span className="font-medium">Tipy pro nejlepší výsledky:</span>
        </div>
        <ul className="text-sm text-amber-600 dark:text-amber-400 space-y-1">
          {PRODUCT_PHOTOS_RECOMMENDATIONS.map((tip, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
