import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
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
    onStyleChange,
    onAspectRatioChange,
    onQualityChange,
    onVariantCountChange,
    onDescriptionChange,
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
  } = useHyperrealisticLogic();

  // Notify parent component about state changes
  React.useEffect(() => {
    onHyperrealisticStateChange({
      description,
      style,
      aspectRatio,
      quality,
      variantCount,
      isReadyToGenerate: isReadyToGenerate(),
      costEstimate: getCostEstimate(),
    });
  }, [description, style, aspectRatio, quality, variantCount, isReadyToGenerate, getCostEstimate, onHyperrealisticStateChange]);

  return (
    <div className="space-y-6">
      {/* Model Info - Always OpenAI GPT Image-1 */}
      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
          <span className="text-lg">🤖</span>
          <span className="font-medium">Použije se OpenAI GPT Image-1</span>
        </div>
        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
          Specializovaný model pro hyperrealistické interiéry a mixing více obrázků
        </p>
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
          rows={6}
          className="resize-none"
        />
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Popište detailně, jak má interiér vypadat - styl, barvy, nábytek, osvětlení
        </p>
      </div>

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
  );
};
