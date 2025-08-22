import { supabase } from '@/lib/supabase';
import { ProductVideoRequest, ProductVideoOutput } from '@/types/product-video';

export interface ProductVideoServiceResponse {
  success: boolean;
  data?: ProductVideoOutput;
  error?: any;
}

export class ProductVideoService {
  /**
   * Call the AI Grafik endpoint for product video generation
   */
  static async generateProductVideo(request: ProductVideoRequest): Promise<ProductVideoServiceResponse> {
    try {
      console.log('🔄 Calling ai-agent-grafik for product video use case', {
        request,
        url: 'supabase/functions/ai-agent-grafik'
      });
      
      const response = await supabase.functions.invoke('ai-agent-grafik', {
        body: request
      });
      
      console.log('📥 Edge function response:', response);

      if (response.error) {
        console.error('❌ Product video generation failed:', response.error);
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
      console.error('❌ Product video service error:', error);
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Validate product video inputs before sending request
   */
  static validateProductVideoInputs(description: string, sourceImage: File | null): boolean {
    // Product video requires both description and source image
    return !!description.trim() && !!sourceImage;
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
   * Build optimized request for product video
   */
  static async buildProductVideoRequest(
    description: string,
    sourceImage: File | null,
    videoDuration: number,
    style: string,
    aspectRatio: string,
    variantCount: number,
    userId?: string
  ): Promise<ProductVideoRequest> {
    const request: ProductVideoRequest = {
      text_description: description,
      video_duration: videoDuration,
      style: style as any,
      aspect_ratio: aspectRatio as any,
      variant_count: variantCount,
      use_case: 'product_video',
      output_type: 'video',
      user_id: userId
    };

    // Add source image if provided
    if (sourceImage) {
      const base64Image = await this.imageToBase64(sourceImage);
      request.image_input = base64Image;
    }

    return request;
  }

  /**
   * Validate file size and type for video source images
   */
  static validateImageFile(file: File): { valid: boolean; error?: string } {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      return {
        valid: false,
        error: 'Neplatný typ souboru. Podporované formáty: JPG, PNG, WebP'
      };
    }

    // Validate file size (max 15MB for video source images)
    if (file.size > 15 * 1024 * 1024) {
      return {
        valid: false,
        error: 'Soubor je příliš velký. Maximální velikost je 15MB'
      };
    }

    return { valid: true };
  }

  /**
   * Get model info for product video
   */
  static getModelInfo(): { model: string; description: string } {
    return {
      model: 'fal-ai/kling-video/v2.1/pro/image-to-video',
      description: 'Video generation from images'
    };
  }

  /**
   * Get recommendations for better video results
   */
  static getRecommendations(hasImage: boolean, duration: number): string[] {
    const recommendations: string[] = [];
    
    if (!hasImage) {
      recommendations.push('Pro nejlepší výsledky nahrajte kvalitní foto produktu');
    }
    
    if (duration <= 5) {
      recommendations.push('Krátká videa (5s) jsou ideální pro Instagram Stories');
    } else if (duration <= 10) {
      recommendations.push('10s videa fungují dobře na většině platforem');
    } else {
      recommendations.push('Delší videa (15s) jsou vhodná pro YouTube Shorts');
    }
    
    recommendations.push('Specifikujte typ pohybu a hudební styl pro lepší výsledky');
    recommendations.push('Zkuste přidat dynamické elementy jako rotaci nebo zoom');
    
    return recommendations;
  }

  /**
   * Calculate estimated processing time for video
   */
  static getEstimatedProcessingTime(duration: number, variantCount: number): number {
    // Video processing takes longer than images
    const baseTime = 45; // seconds
    const durationMultiplier = duration <= 5 ? 1 : duration <= 10 ? 1.5 : 2;
    const variantMultiplier = variantCount;
    
    return Math.round(baseTime * durationMultiplier * variantMultiplier);
  }
}
