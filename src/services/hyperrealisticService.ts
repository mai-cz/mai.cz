import { supabase } from '@/lib/supabase';
import { HyperrealisticRequest, HyperrealisticOutput } from '@/types/hyperrealistic';

export interface HyperrealisticServiceResponse {
  success: boolean;
  data?: HyperrealisticOutput;
  error?: any;
}

export class HyperrealisticService {
  /**
   * Call the Hyperrealistic Scene edge function
   */
  static async generateHyperrealisticScene(request: HyperrealisticRequest): Promise<HyperrealisticServiceResponse> {
    try {
      console.log('🔄 Calling quick-function-hyperrealistic-scene for hyperrealistic scene use case');
      
      const response = await supabase.functions.invoke('quick-function-hyperrealistic-scene', {
        body: request
      });

      if (response.error) {
        console.error('❌ Hyperrealistic scene generation failed:', response.error);
        return {
          success: false,
          error: response.error
        };
      }

      // Extract data from new edge function response format
      const responseData = response.data?.data || response.data;
      
      return {
        success: true,
        data: responseData
      };
    } catch (error) {
      console.error('❌ Hyperrealistic service error:', error);
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Validate hyperrealistic inputs before sending request
   */
  static validateHyperrealisticInputs(description: string): boolean {
    return !!description.trim();
  }

  /**
   * Convert File to base64 string (for multiple images if needed)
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
   * Process multiple images for OpenAI mixing
   */
  static async processMultipleImages(images: File[]): Promise<string[]> {
    const base64Images = await Promise.all(
      images.map(file => this.imageToBase64(file))
    );
    return base64Images;
  }

  /**
   * Build optimized request for hyperrealistic scene
   */
  static buildHyperrealisticRequest(
    description: string,
    variantCount: number,
    style?: string,
    aspectRatio?: string,
    quality?: string,
    imageInputs?: string[],
    userId?: string
  ): HyperrealisticRequest {
    return {
      text_description: description,
      variant_count: variantCount,
      style: style as any,
      aspect_ratio: aspectRatio as any,
      quality: quality as any,
      image_inputs: imageInputs,
      user_id: userId
    };
  }

  /**
   * Get cost estimate for hyperrealistic generation
   */
  static getCostEstimate(variantCount: number): number {
    // Hyperrealistic scenes always use OpenAI GPT Image-1
    // Cost per image is approximately 2 credits
    return variantCount * 2;
  }

  /**
   * Get model info for hyperrealistic scenes
   */
  static getModelInfo(): { model: string; description: string } {
    return {
      model: 'OpenAI GPT Image-1',
      description: 'Specializovaný model pro hyperrealistické interiéry a mixing více obrázků'
    };
  }
}
