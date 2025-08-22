import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, X, Clock, Zap } from 'lucide-react';
import { useProductVideoLogic } from '@/hooks/useProductVideoLogic';
import { 
  PRODUCT_VIDEO_STYLES, 
  PRODUCT_VIDEO_ASPECT_RATIOS, 
  PRODUCT_VIDEO_DURATIONS,
  PRODUCT_VIDEO_RECOMMENDATIONS 
} from '@/types/product-video';

interface ProductVideoSectionProps {
  onProductVideoStateChange: (state: {
    description: string;
    sourceImage: File | null;
    videoDuration: number;
    style: string;
    aspectRatio: string;
    variantCount: number;
    isReadyToGenerate: boolean;
    costEstimate: number;
  }) => void;
  // External data for remix functionality
  externalData?: {
    description?: string;
    sourceImage?: File | null;
    videoDuration?: number;
    style?: string;
    aspectRatio?: string;
    variantCount?: number;
  };
}

export const ProductVideoSection: React.FC<ProductVideoSectionProps> = ({ 
  onProductVideoStateChange,
  externalData 
}) => {
  const {
    description,
    sourceImage,
    sourceImagePreview,
    videoDuration,
    style,
    aspectRatio,
    variantCount,
    onDescriptionChange,
    onSourceImageChange,
    onRemoveSourceImage,
    onVideoDurationChange,
    onStyleChange,
    onAspectRatioChange,
    onVariantCountChange,
    isReadyToGenerate,
    getPlaceholder,
    getCostEstimate,
    getEstimatedTime,
  } = useProductVideoLogic({
    initialDescription: externalData?.description,
    initialSourceImage: externalData?.sourceImage,
    initialVideoDuration: externalData?.videoDuration,
    initialStyle: externalData?.style as any,
    initialAspectRatio: externalData?.aspectRatio as any,
    initialVariantCount: externalData?.variantCount,
  });

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSourceImageChange(file);
    }
    // Reset input
    event.target.value = '';
  };



  // Notify parent component about state changes
  React.useEffect(() => {
    onProductVideoStateChange({
      description,
      sourceImage,
      videoDuration,
      style,
      aspectRatio,
      variantCount,
      isReadyToGenerate: isReadyToGenerate(),
      costEstimate: getCostEstimate(),
    });
  }, [description, sourceImage, videoDuration, style, aspectRatio, variantCount, isReadyToGenerate, getCostEstimate, onProductVideoStateChange]);

  return (
    <div className="grid md:grid-cols-2 gap-6 max-h-[85vh] overflow-y-auto">
      {/* Left Column - Image & Description */}
      <div className="space-y-6">
        {/* Source Image Upload */}
        <div className="space-y-3">
        <Label>Zdrojový obrázek produktu <span className="text-red-500">*</span></Label>
        
        {sourceImagePreview ? (
          <div className="relative">
            <img 
              src={sourceImagePreview} 
              alt="Zdrojový obrázek pro video" 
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
              id="source-image-upload"
            />
            <label htmlFor="source-image-upload" className="cursor-pointer">
              <div className="space-y-4">
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <div>
                  <p className="text-lg font-medium">Nahrát obrázek produktu</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Kvalitní foto produktu pro video generování (max 15MB)
                  </p>
                </div>
              </div>
            </label>
          </div>
        )}
        
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Nahrajte jeden kvalitní obrázek produktu, ze kterého se vygeneruje video
        </p>
        </div>

        {/* Video Description */}
        <div className="space-y-3">
          <Label htmlFor="video-description">
            Popis videa <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="video-description"
            placeholder={getPlaceholder()}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            rows={8}
            className="resize-none"
          />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Popište, jak má výsledné video vypadat - pohyb, efekty, atmosféra, hudba
          </p>
        </div>
      </div>

      {/* Right Column - Settings */}
      <div className="space-y-4">
        {/* Video Duration */}
        <div className="space-y-2">
          <Label>Délka videa</Label>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCT_VIDEO_DURATIONS.map((duration) => (
              <Button
                key={duration.value}
                variant={videoDuration === duration.value ? "default" : "outline"}
                size="sm"
                onClick={() => onVideoDurationChange(duration.value)}
                className="justify-start h-9"
              >
                <span className="font-medium">{duration.label}</span>
              </Button>
            ))}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {PRODUCT_VIDEO_DURATIONS.find(d => d.value === videoDuration)?.description}
          </p>
        </div>

      {/* Style Selection */}
      <div className="space-y-3">
        <Label>Styl videa</Label>
        <Select value={style} onValueChange={onStyleChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_VIDEO_STYLES.map((styleOption) => (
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
            {PRODUCT_VIDEO_ASPECT_RATIOS.map((ratio) => (
              <SelectItem key={ratio.value} value={ratio.value}>
                {ratio.label} - {ratio.description}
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
            <SelectItem value="1">1 video ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="2">2 videa ({getCostEstimate()} kreditů)</SelectItem>
            <SelectItem value="3">3 videa ({getCostEstimate()} kreditů)</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            <Zap className="h-3 w-3 mr-1" />
            Odhad: {getCostEstimate()} kreditů
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Clock className="h-3 w-3 mr-1" />
            ~{Math.round(getEstimatedTime() / 60)} min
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
          {PRODUCT_VIDEO_RECOMMENDATIONS.map((tip, index) => (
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
