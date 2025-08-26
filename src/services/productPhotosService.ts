import { supabase } from '@/lib/supabase';
import { ProductPhotoRequest, ProductPhotoOutput, mapSelectedModelToProductPhoto } from '@/types/product-photos';

export interface ProductPhotosServiceResponse {
  success: boolean;
  data?: ProductPhotoOutput;
  error?: any;
}

export class ProductPhotosService {
  /**
   * Call the Product Photos edge function
   */
  static async generateProductPhotos(request: ProductPhotoRequest): Promise<ProductPhotosServiceResponse> {
    try {
      console.log('🔄 Calling quick-function-product-photo for product photos use case');
      
      const response = await supabase.functions.invoke('quick-function-product-photo', {
        body: request
      });

      if (response.error) {
        console.error('❌ Product photos generation failed:', response.error);
        return {
          success: false,
          error: response.error
        };
      }

      // Transform edge function response to expected frontend format
      const edgeResponse = response.data;
      console.log('📦 Edge function raw response:', edgeResponse);
      
      if (edgeResponse.success && edgeResponse.imageUrls) {
        // Transform backend response { imageUrls: [...] } to frontend format { variants: [...] }
        const transformedData: ProductPhotoOutput = {
          success: true,
          variants: edgeResponse.imageUrls.map((url: string, index: number) => ({
            url,
            prompt: request.scene_description,
            model_used: request.ai_model,
            generation_time: 0 // We don't get individual generation times
          })),
          total_generation_time: 5000, // Default 5 seconds since we don't get this from backend
          recommendations: [
            "Obrázky byly úspěšně vygenerovány",
            "Zkuste různé styly pro lepší výsledky",
            "Experimentujte s více referenčními obrázky"
          ]
        };
        
        console.log('✅ Transformed response for frontend:', transformedData);
        
        return {
          success: true,
          data: transformedData
        };
      } else {
        console.error('❌ Invalid response format from edge function:', edgeResponse);
        return {
          success: false,
          error: edgeResponse.error || 'Invalid response format'
        };
      }
    } catch (error) {
      console.error('❌ Product photos service error:', error);
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Validate product photos inputs before sending request
   */
  static validateProductPhotosInputs(sceneDescription: string): boolean {
    return !!sceneDescription.trim();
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
   * Process multiple images for product photos
   */
  static async processProductImages(images: File[]): Promise<string[]> {
    console.log('🔄 ProductPhotosService.processProductImages:', {
      imageCount: images.length,
      imageSizes: images.map(f => `${f.name}: ${Math.round(f.size/1024)}KB`),
      imageTypes: images.map(f => f.type)
    });
    
    const base64Images = await Promise.all(
      images.map(file => this.imageToBase64(file))
    );
    
    console.log('✅ Processed images to base64:', {
      base64Count: base64Images.length,
      base64Samples: base64Images.map(b64 => `${b64.substring(0, 30)}...${b64.substring(b64.length-10)}`)
    });
    
    return base64Images;
  }

  /**
   * Build optimized request for product photos
   */
  static buildProductPhotosRequest(
    sceneDescription: string,
    aiModel: string,
    style: string,
    variantCount: number,
    aspectRatio: string,
    quality: string,
    productImages?: string[],
    userId?: string
  ): ProductPhotoRequest {
    const request = {
      scene_description: sceneDescription,
      ai_model: mapSelectedModelToProductPhoto(aiModel),
      style: style as any,
      variant_count: variantCount,
      aspect_ratio: aspectRatio as any,
      quality: quality as any,
      product_images: productImages,
      user_id: userId
    };
    
    console.log('📤 ProductPhotosService.buildRequest:', {
      scene_description: sceneDescription?.substring(0, 50) + '...',
      ai_model: request.ai_model,
      product_images_count: productImages?.length || 0,
      product_images_sample: productImages?.map(img => `${img.substring(0, 30)}...${img.substring(img.length-10)}`),
      style,
      variant_count: variantCount,
      aspect_ratio: aspectRatio
    });
    
    return request;
  }

  /**
   * Get cost estimate for product photos generation
   */
  static getCostEstimate(variantCount: number, aiModel: string): number {
    // Different models have different costs
    const modelCosts: Record<string, number> = {
      'gpt-image-1': 3,        // OpenAI GPT Image-1 - 3 credits per variant
      'imagen4-standard': 2,   // Fal AI Imagen4 - 2 credits per variant  
      'flux-pro-context': 3,   // Fal AI FLUX Pro - 3 credits per variant
      'ideogram-character': 2  // Fal AI Ideogram - 2 credits per variant
    };
    
    const costPerVariant = modelCosts[mapSelectedModelToProductPhoto(aiModel)] || 2;
    return variantCount * costPerVariant;
  }

  /**
   * Get model info for product photos
   */
  static getModelInfo(aiModel: string): { model: string; description: string } {
    const modelMap: Record<string, { model: string; description: string }> = {
      'gpt-image-1': { model: 'OpenAI GPT Image-1', description: 'Multi-image mixing capability' },
      'imagen4-standard': { model: 'Fal AI Imagen4 Standard', description: 'Balanced quality and speed' },
      'flux-pro-context': { model: 'Fal AI FLUX Pro Context', description: 'Context-aware generation' },
      'ideogram-character': { model: 'Fal AI Ideogram Character', description: 'Character and text focused' }
    };
    
    return modelMap[mapSelectedModelToProductPhoto(aiModel)] || modelMap['imagen4-standard'];
  }

  /**
   * Validate file size and type
   */
  static validateImageFile(file: File): { valid: boolean; error?: string } {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      return {
        valid: false,
        error: 'Neplatný typ souboru. Podporované formáty: JPG, PNG, WebP'
      };
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return {
        valid: false,
        error: 'Soubor je příliš velký. Maximální velikost je 10MB'
      };
    }

    return { valid: true };
  }

  /**
   * Get recommendations based on input
   */
  static getRecommendations(hasImages: boolean, aiModel: string): string[] {
    const recommendations: string[] = [];
    
    if (!hasImages) {
      recommendations.push('Pro lepší výsledky nahrajte referenční obrázky produktu');
    }
    
    if (aiModel === 'gpt-image-1') {
      recommendations.push('GPT Image-1 umí kombinovat více obrázků - nahrajte více referenčních fotek');
    }
    
    recommendations.push('Buďte konkrétní v popisu prostředí a atmosféry');
    recommendations.push('Experimentujte s různými styly pro různé použití');
    
    return recommendations;
  }
}
