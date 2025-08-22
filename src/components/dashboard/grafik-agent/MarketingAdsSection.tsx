import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, X, Target, Palette } from 'lucide-react';
import { useMarketingAdsLogic } from '@/hooks/useMarketingAdsLogic';
import { 
  MARKETING_AD_TYPES,
  MARKETING_AD_STYLES, 
  MARKETING_AD_ASPECT_RATIOS,
  MARKETING_AD_CTA_EXAMPLES
} from '@/types/marketing-ads';

interface MarketingAdsSectionProps {
  initialAdType: 'social_ad' | 'luxury_brand_ad';
  onMarketingAdsStateChange: (state: {
    adType: 'social_ad' | 'luxury_brand_ad';
    description: string;
    sourceImage: File | null;
    style: string;
    aspectRatio: string;
    variantCount: number;
    ctaElements: string;
    brandColors: string;
    brandFonts: string;
    brandTone: string;
    isReadyToGenerate: boolean;
    costEstimate: number;
  }) => void;
}

export const MarketingAdsSection: React.FC<MarketingAdsSectionProps> = ({ 
  initialAdType,
  onMarketingAdsStateChange 
}) => {
  const {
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
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    getRecommendations,
    getModelInfo,
  } = useMarketingAdsLogic(initialAdType);

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSourceImageChange(file);
    }
    // Reset input
    event.target.value = '';
  };

  // Get current ad type info
  const currentAdType = MARKETING_AD_TYPES.find(t => t.value === adType);
  const modelInfo = getModelInfo();
  const recommendations = getRecommendations();

  // Notify parent component about state changes
  React.useEffect(() => {
    onMarketingAdsStateChange({
      adType,
      description,
      sourceImage,
      style,
      aspectRatio,
      variantCount,
      ctaElements,
      brandColors,
      brandFonts,
      brandTone,
      isReadyToGenerate: isReadyToGenerate(),
      costEstimate: getCostEstimate(),
    });
  }, [adType, description, sourceImage, style, aspectRatio, variantCount, ctaElements, brandColors, brandFonts, brandTone, isReadyToGenerate, getCostEstimate, onMarketingAdsStateChange]);

  return (
    <div className="space-y-6">
      {/* Ad Type Header */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{currentAdType?.emoji}</span>
          <div>
            <h3 className="font-semibold text-blue-900 dark:text-blue-100">
              {currentAdType?.label}
            </h3>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              {currentAdType?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Source Image Upload (Optional) */}
      <div className="space-y-3">
        <Label>Referenční obrázek (volitelné)</Label>
        
        {sourceImagePreview ? (
          <div className="relative">
            <img 
              src={sourceImagePreview} 
              alt="Referenční obrázek" 
              className="w-full max-w-xs h-32 object-cover rounded-lg shadow-md mx-auto"
            />
            <Button
              size="sm"
              variant="destructive"
              className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemoveSourceImage();
              }}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              id="marketing-image-upload"
            />
            <label htmlFor="marketing-image-upload" className="cursor-pointer">
              <div className="space-y-4">
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <div>
                  <p className="text-lg font-medium">Nahrát obrázek produktu/značky</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Volitelný referenční obrázek pro lepší výsledky
                  </p>
                </div>
              </div>
            </label>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="space-y-3">
        <Label htmlFor="ad-description">
          Popis reklamy <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="ad-description"
          placeholder={getPlaceholder()}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          rows={6}
          className="resize-none"
        />
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Popište obsah reklamy, hlavní message, target audience a požadovaný vzhled
        </p>
      </div>

      {/* CTA Elements (for social_ad) */}
      {adType === 'social_ad' && (
        <div className="space-y-3">
          <Label htmlFor="cta-elements">Call-to-Action prvky</Label>
          <Input
            id="cta-elements"
            placeholder="Např.: KOUPIT NYNÍ, SLEVA 50%, ZJISTIT VÍCE"
            value={ctaElements}
            onChange={(e) => onCtaElementsChange(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {MARKETING_AD_CTA_EXAMPLES.slice(0, 6).map((cta) => (
              <Button
                key={cta}
                variant="outline"
                size="sm"
                onClick={() => onCtaElementsChange(ctaElements ? `${ctaElements}, ${cta}` : cta)}
                className="text-xs"
              >
                {cta}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Style & Settings in Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Style Selection */}
        <div className="space-y-3">
          <Label>Styl reklamy</Label>
          <Select value={style} onValueChange={onStyleChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MARKETING_AD_STYLES.map((styleOption) => (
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
              {MARKETING_AD_ASPECT_RATIOS.map((ratio) => (
                <SelectItem key={ratio.value} value={ratio.value}>
                  {ratio.label} - {ratio.description}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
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
            <SelectItem value="1">1 varianta ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="2">2 varianty ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="3">3 varianty ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="4">4 varianty ({getCostEstimate()} kreditů)</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            <Target className="h-3 w-3 mr-1" />
            Odhad: {getCostEstimate()} kreditů
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Palette className="h-3 w-3 mr-1" />
            {modelInfo.model}
          </Badge>
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 mb-2">
          <span className="text-lg">💡</span>
          <span className="font-medium">Tipy pro {currentAdType?.label.toLowerCase()}:</span>
        </div>
        <ul className="text-sm text-amber-600 dark:text-amber-400 space-y-1">
          {recommendations.map((tip, index) => (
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
