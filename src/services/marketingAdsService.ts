import { supabase } from '@/lib/supabase';
import { MarketingAdRequest, MarketingAdOutput } from '@/types/marketing-ads';

export interface MarketingAdsServiceResponse {
  success: boolean;
  data?: MarketingAdOutput;
  error?: any;
}

export class MarketingAdsService {
  /**
   * Call the AI Grafik endpoint for marketing ads generation
   */
  static async generateMarketingAd(request: MarketingAdRequest): Promise<MarketingAdsServiceResponse> {
    try {
      console.log(`🔄 Calling ai-agent-grafik for ${request.use_case} use case`);
      
      const response = await supabase.functions.invoke('ai-agent-grafik', {
        body: request
      });

      if (response.error) {
        console.error('❌ Marketing ad generation failed:', response.error);
        return {
          success: false,
          error: response.error
        };
      }

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('❌ Marketing ads service error:', error);
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Validate marketing ads inputs before sending request
   */
  static validateMarketingAdInputs(description: string): boolean {
    // Marketing ads require description (image is optional)
    return !!description.trim();
  }

  /**
   * Convert File to base64 string
   */
  static async imageToBase64(file: File): Promise<string> {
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
  }

  /**
   * Build optimized request for marketing ads
   */
  static async buildMarketingAdRequest(
    adType: 'social_ad' | 'luxury_brand_ad',
    description: string,
    sourceImage: File | null,
    style: string,
    aspectRatio: string,
    variantCount: number,
    ctaElements: string,
    brandColors: string,
    brandFonts: string,
    brandTone: string,
    userId?: string
  ): Promise<MarketingAdRequest> {
    const request: MarketingAdRequest = {
      text_description: description,
      style: style as any,
      aspect_ratio: aspectRatio as any,
      variant_count: variantCount,
      use_case: adType,
      output_type: 'image',
      user_id: userId,
      selected_model: 'fal-ai/imagen4/preview/ultra' // Always use ultra for marketing
    };

    // Add CTA elements if provided
    if (ctaElements.trim()) {
      request.cta_elements = ctaElements;
    }

    // Add branding information if provided
    if (brandColors.trim() || brandFonts.trim() || brandTone.trim()) {
      request.branding = {
        colors: brandColors.trim() || undefined,
        fonts: brandFonts.trim() || undefined,
        tone: brandTone.trim() || undefined
      };
    }

    // Add source image if provided
    if (sourceImage) {
      const base64Image = await this.imageToBase64(sourceImage);
      request.image_input = base64Image;
    }

    return request;
  }

  /**
   * Validate file size and type for marketing ad images
   */
  static validateImageFile(file: File): { valid: boolean; error?: string } {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      return {
        valid: false,
        error: 'Neplatný typ souboru. Podporované formáty: JPG, PNG, WebP'
      };
    }

    // Validate file size (max 10MB for marketing images)
    if (file.size > 10 * 1024 * 1024) {
      return {
        valid: false,
        error: 'Soubor je příliš velký. Maximální velikost je 10MB'
      };
    }

    return { valid: true };
  }

  /**
   * Get model info for marketing ads
   */
  static getModelInfo(): { model: string; description: string } {
    return {
      model: 'fal-ai/imagen4/preview (Ultra)',
      description: 'Premium quality for marketing materials'
    };
  }

  /**
   * Get recommendations for better marketing results
   */
  static getRecommendations(adType: 'social_ad' | 'luxury_brand_ad', hasImage: boolean, hasCTA: boolean): string[] {
    const baseRecommendations: string[] = [];
    
    if (!hasImage) {
      baseRecommendations.push('Pro lepší výsledky nahrajte referenční obrázek produktu nebo značky');
    }
    
    if (!hasCTA && adType === 'social_ad') {
      baseRecommendations.push('Přidejte jasné CTA prvky pro vyšší konverzi');
    }
    
    // Type-specific recommendations
    if (adType === 'social_ad') {
      baseRecommendations.push('Používejte kontrastní barvy pro lepší viditelnost');
      baseRecommendations.push('Testujte různé headline texty pro vyšší engagement');
    } else {
      baseRecommendations.push('Soustřeďte se na eleganci a jednoduchost');
      baseRecommendations.push('Používejte prémiové barvy a minimalistickou typografii');
    }
    
    baseRecommendations.push('Optimalizujte pro mobilní zobrazení');
    
    return baseRecommendations;
  }

  /**
   * Parse and format CTA elements
   */
  static formatCTAElements(ctaInput: string): string {
    if (!ctaInput.trim()) return '';
    
    // Split by common separators and clean up
    const ctas = ctaInput
      .split(/[,;|\n]/)
      .map(cta => cta.trim().toUpperCase())
      .filter(cta => cta.length > 0);
    
    return ctas.join(', ');
  }

  /**
   * Parse and format brand colors
   */
  static formatBrandColors(colorsInput: string): string {
    if (!colorsInput.trim()) return '';
    
    // Common color formats: hex, rgb, named colors
    const colors = colorsInput
      .split(/[,;|\n]/)
      .map(color => color.trim())
      .filter(color => color.length > 0);
    
    return colors.join(', ');
  }
}
