import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, X } from 'lucide-react';
import { useHyperrealisticLogic } from '@/hooks/useHyperrealisticLogic';
import { 
  HYPERREALISTIC_STYLES, 
  HYPERREALISTIC_ASPECT_RATIOS, 
  HYPERREALISTIC_QUALITY,
  HYPERREALISTIC_RECOMMENDATIONS 
} from '@/types/hyperrealistic';

interface HyperrealisticSectionProps {
  onHyperrealisticStateChange: (state: {
    description: string;
    style: string;
    aspectRatio: string;
    quality: string;
    variantCount: number;
    referenceImages: File[];
    isReadyToGenerate: boolean;
    costEstimate: number;
  }) => void;
}

export const HyperrealisticSection: React.FC<HyperrealisticSectionProps> = ({ 
  onHyperrealisticStateChange 
}) => {
  const {
    style,
    aspectRatio,
    quality,
    variantCount,
    description,
    referenceImages,
    referenceImagePreviews,
    onStyleChange,
    onAspectRatioChange,
    onQualityChange,
    onVariantCountChange,
    onDescriptionChange,
    addReferenceImages,
    onRemoveReferenceImage,
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
  } = useHyperrealisticLogic();

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      addReferenceImages(files);
    }
    // Reset input
    event.target.value = '';
  };

  // Notify parent component about state changes
  React.useEffect(() => {
    onHyperrealisticStateChange({
      description,
      style,
      aspectRatio,
      quality,
      variantCount,
      referenceImages,
      isReadyToGenerate: isReadyToGenerate(),
      costEstimate: getCostEstimate(),
    });
  }, [description, style, aspectRatio, quality, variantCount, referenceImages, isReadyToGenerate, getCostEstimate, onHyperrealisticStateChange]);

  return (
    <div className="grid md:grid-cols-2 gap-6 max-h-[85vh] overflow-y-auto">
      {/* Left Column - Images & Description */}
      <div className="space-y-6">
        {/* Reference Images Upload */}
        <div className="space-y-3">
          <Label>Referenční obrázky (0-10, volitelné)</Label>
          
          {/* Multiple images grid for uploaded images */}
          {referenceImagePreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-4">
              {referenceImagePreviews.map((preview, index) => (
                <div key={index} className="relative group">
                  <img 
                    src={preview} 
                    alt={`Referenční obrázek ${index + 1}`} 
                    className="w-full h-20 object-contain bg-slate-50 dark:bg-slate-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onRemoveReferenceImage(index);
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
              id="reference-images-upload"
            />
            <label htmlFor="reference-images-upload" className="cursor-pointer">
              <div className="space-y-4">
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <div>
                  <p className="text-lg font-medium">
                    {referenceImagePreviews.length > 0 ? 'Přidat další obrázky' : 'Nahrát referenční obrázky'}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Pro mixing více obrázků do hyperrealistického interiéru (max 10)
                  </p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <Label htmlFor="hyperrealistic-description">
            Popis scény <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="hyperrealistic-description"
            placeholder={getPlaceholder()}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            rows={8}
            className="resize-none"
          />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Popište detailně, jak má interiér vypadat - styl, barvy, nábytek, osvětlení
          </p>
        </div>
      </div>

      {/* Right Column - Settings */}
      <div className="space-y-4">
        {/* Style Selection */}
      <div className="space-y-3">
        <Label>Styl interiéru</Label>
        <Select value={style} onValueChange={onStyleChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {HYPERREALISTIC_STYLES.map((styleOption) => (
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
            {HYPERREALISTIC_ASPECT_RATIOS.map((ratio) => (
              <SelectItem key={ratio.value} value={ratio.value}>
                {ratio.label} - {ratio.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quality Selection */}
      <div className="space-y-3">
        <Label>Kvalita (OpenAI GPT Image-1)</Label>
        <Select value={quality} onValueChange={onQualityChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {HYPERREALISTIC_QUALITY.map((qualityOption) => (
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
            <SelectItem value="1">1 varianta (2 kredity)</SelectItem>
            <SelectItem value="2">2 varianty (4 kredity)</SelectItem>
            <SelectItem value="3">3 varianty (6 kreditů)</SelectItem>
            <SelectItem value="4">4 varianty (8 kreditů)</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            Odhad: {getCostEstimate()} kreditů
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
            {HYPERREALISTIC_RECOMMENDATIONS.map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
