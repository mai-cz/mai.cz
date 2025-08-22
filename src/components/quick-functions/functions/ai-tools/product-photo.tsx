import React, { useState } from 'react';
import { Card, CardContent } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Input } from '../../../ui/input';
import { Textarea } from '../../../ui/textarea';
import { Label } from '../../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../ui/select';
import { Camera, Upload, X, Sparkles, Zap, Crown } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../../hooks/use-auth';
import { useCredits } from '../../../../hooks/use-credits';
import { supabase } from '../../../../integrations/supabase/client';
import { InsufficientCreditsModal } from '../../../credits/InsufficientCreditsModal';
import { AILoadingAnimation } from '../../components/AILoadingAnimation';

interface ProductPhotoData {
  scene_description: string;
  product_images: string[];
  ai_model: 'gpt-image-1' | 'imagen4-standard' | 'flux-pro-context' | 'ideogram-character';
  style: 'modern' | 'luxury' | 'lifestyle' | 'minimal' | 'cinematic';
  variant_count: number;
  aspect_ratio: '1:1' | '4:5' | '16:9' | '3:4';
  quality: 'low' | 'medium' | 'high';
}

interface ProductPhotoOutput {
  success: boolean;
  variants?: Array<{
    id: string;
    url: string;
    model_used: string;
    style: string;
    metadata: {
      prompt_used: string;
      generation_time: number;
      model_settings: any;
    };
  }>;
  total_generation_time?: number;
  recommendations?: string[];
  error?: string;
}

export const ProductPhotoFunction: React.FC = () => {
  const { user } = useAuth();
  const { credits, deductCredits } = useCredits();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showInsufficientCredits, setShowInsufficientCredits] = useState(false);
  const [result, setResult] = useState<ProductPhotoOutput | null>(null);

  const [formData, setFormData] = useState<ProductPhotoData>({
    scene_description: '',
    product_images: [],
    ai_model: 'imagen4-standard',
    style: 'modern',
    variant_count: 2,
    aspect_ratio: '1:1',
    quality: 'medium'
  });

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (formData.product_images.length + files.length > 10) {
      toast.error('Maximálně 10 obrázků je povoleno');
      return;
    }

    files.forEach(file => {
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`Obrázek ${file.name} je příliš velký (max 10MB)`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setFormData(prev => ({
          ...prev,
          product_images: [...prev.product_images, base64]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  // Remove image
  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      product_images: prev.product_images.filter((_, i) => i !== index)
    }));
  };

  // Handle drag and drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    
    if (formData.product_images.length + files.length > 10) {
      toast.error('Maximálně 10 obrázků je povoleno');
      return;
    }

    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          setFormData(prev => ({
            ...prev,
            product_images: [...prev.product_images, base64]
          }));
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleGenerate = async () => {
    if (!formData.scene_description.trim()) {
      toast.error('Popis scény je povinný');
      return;
    }

    if (!user) {
      toast.error('Pro generování obrázků se musíte přihlásit');
      return;
    }

    // Calculate required credits
    const requiredCredits = formData.variant_count * 2; // 2 credits per variant
    
    if (credits.balance < requiredCredits) {
      setShowInsufficientCredits(true);
      return;
    }

    setIsGenerating(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('quick-function-product-photo', {
        body: {
          ...formData,
          user_id: user.id
        }
      });

      if (error) {
        console.error('Supabase function error:', error);
        toast.error('Chyba při komunikaci se serverem');
        return;
      }

      if (data?.success && data?.variants) {
        await deductCredits(requiredCredits, 'product-photo', 'Produktové foto');
        setResult(data);
        toast.success(`Vygenerováno ${data.variants.length} variant produktových fotek!`);
      } else {
        toast.error(data?.error || 'Chyba při generování produktových fotek');
        setResult(data || { success: false, error: 'Neočekávaná chyba' });
      }
    } catch (error) {
      console.error('Error generating product photos:', error);
      toast.error('Neočekávaná chyba při generování');
    } finally {
      setIsGenerating(false);
    }
  };

  const getModelIcon = (model: string) => {
    switch (model) {
      case 'gpt-image-1':
        return <Crown className="h-4 w-4 text-purple-500" />;
      case 'flux':
        return <Zap className="h-4 w-4 text-blue-500" />;
      case 'imagen4':
        return <Sparkles className="h-4 w-4 text-green-500" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };

  const getModelDescription = (model: string) => {
    switch (model) {
      case 'gpt-image-1':
        return 'OpenAI GPT Image-1 - Nejnovější model s podporou multi-image mixingu';
      case 'flux':
        return 'FLUX - Vynikající pro realistické produktové fotografie';
      case 'imagen4':
        return 'Imagen4 - Vysoká kvalita pro komerční použití';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Scene Description */}
          <div>
            <Label htmlFor="scene_description" className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Popis scény <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="scene_description"
              placeholder="Popište scénu pro produktové foto... Např: 'MacBook Pro na mramorovém stole v moderní kanceláři s velkými okny, teplé večerní světlo'"
              value={formData.scene_description}
              onChange={(e) => setFormData(prev => ({ ...prev, scene_description: e.target.value }))}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>

          {/* Image Upload Section */}
          <div>
            <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Produktové obrázky (0-10)
            </Label>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Nahrajte obrázky produktů pro přesnější výsledky. Bez obrázků se vygeneruje pouze z popisu.
            </p>
            
            {/* Upload Area */}
            <div
              className="mt-2 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Přetáhněte obrázky sem nebo{' '}
                <label className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">
                  vyberte soubory
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                PNG, JPG, WEBP až 10MB (max 10 obrázků)
              </p>
            </div>

            {/* Uploaded Images Preview */}
            {formData.product_images.length > 0 && (
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                {formData.product_images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Produkt ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Model Selection */}
          <div>
            <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">
              AI Model
            </Label>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
              {(['gpt-image-1', 'imagen4-standard', 'flux-pro-context', 'ideogram-character'] as const).map((model) => (
                <button
                  key={model}
                  onClick={() => setFormData(prev => ({ ...prev, ai_model: model }))}
                  className={`p-3 rounded-lg border transition-all ${
                    formData.ai_model === model
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-sm text-slate-900 dark:text-slate-100">
                      {model === 'gpt-image-1' ? 'GPT Image-1' : 
                       model === 'imagen4-standard' ? 'Imagen4 Standard' :
                       model === 'flux-pro-context' ? 'FLUX Pro Context' : 'Ideogram Character'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 text-left">
                    {model === 'gpt-image-1' ? 'OpenAI - Multi-image mixing' : 
                     model === 'imagen4-standard' ? 'Fal AI - Balanced quality' :
                     model === 'flux-pro-context' ? 'Fal AI - Context aware' : 'Fal AI - Character focus'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Settings Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Style */}
            <div>
              <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">Styl</Label>
              <Select 
                value={formData.style} 
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, style: value }))}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">Moderní</SelectItem>
                  <SelectItem value="luxury">Luxusní</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="minimal">Minimalistický</SelectItem>
                  <SelectItem value="cinematic">Cinematic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Variant Count */}
            <div>
              <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">Počet variant</Label>
              <Select 
                value={formData.variant_count.toString()} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, variant_count: parseInt(value) }))}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 varianta</SelectItem>
                  <SelectItem value="2">2 varianty</SelectItem>
                  <SelectItem value="3">3 varianty</SelectItem>
                  <SelectItem value="4">4 varianty</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Aspect Ratio */}
            <div>
              <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">Poměr stran</Label>
              <Select 
                value={formData.aspect_ratio} 
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, aspect_ratio: value }))}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1:1">1:1 (Čtverec)</SelectItem>
                  <SelectItem value="4:5">4:5 (Instagram)</SelectItem>
                  <SelectItem value="16:9">16:9 (Široký)</SelectItem>
                  <SelectItem value="3:4">3:4 (Portrét)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quality */}
            <div>
              <Label className="text-sm font-medium text-slate-900 dark:text-slate-100">Kvalita</Label>
              <Select 
                value={formData.quality} 
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, quality: value }))}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="hd">HD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !formData.scene_description.trim()}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <AILoadingAnimation type="product-photo" currentStep={0} />
                Generuji produktové fotky...
              </>
            ) : (
              <>
                <Camera className="mr-2 h-4 w-4" />
                Vygenerovat produktové fotky ({formData.variant_count * 2} kreditů)
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <Card>
          <CardContent className="p-6">
            {result.success && result.variants ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Vygenerované produktové fotky
                  </h3>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {result.total_generation_time}ms
                  </span>
                </div>

                {/* Generated Images Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {result.variants.map((variant, index) => (
                    <div key={variant.id} className="space-y-3">
                      <img
                        src={variant.url}
                        alt={`Produktová fotka ${index + 1}`}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700"
                      />
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>Model: {variant.model_used}</span>
                        <span>Styl: {variant.style}</span>
                        <span>{variant.metadata.generation_time}ms</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommendations */}
                {result.recommendations && result.recommendations.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                      💡 Tipy pro lepší výsledky
                    </h4>
                    <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                      {result.recommendations.map((tip, index) => (
                        <li key={index}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-red-600 dark:text-red-400">
                  {result.error || 'Nepodařilo se vygenerovat produktové fotky'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Insufficient Credits Modal */}
      <InsufficientCreditsModal
        isOpen={showInsufficientCredits}
        onClose={() => setShowInsufficientCredits(false)}
        requiredCredits={formData.variant_count * 2}
        functionName="Produktové foto"
      />
    </div>
  );
};

export const productPhotoFunction = {
  id: 'product-photo',
  name: 'Produktové foto',
  description: 'AI generování profesionálních produktových fotek z popisu nebo úprava existujících obrázků',
  category: 'ai-tools',
  component: ProductPhotoFunction,
  badge: 'AI Expert',
  roiScore: 9,
  credits: 2,
  icon: Camera,
  color: 'from-purple-500 to-pink-500'
};
