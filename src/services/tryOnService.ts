import { supabase } from '@/lib/supabase';
import { TryOnRequest } from '@/types/try-on';

export interface TryOnServiceResponse {
  success: boolean;
  data?: any;
  error?: any;
}

export class TryOnService {
  /**
   * Call the Try-On edge function
   */
  static async generateTryOn(request: TryOnRequest): Promise<TryOnServiceResponse> {
    try {
      console.log('🔄 Calling quick-function-fashn-tryon for try-on use case');
      
      const response = await supabase.functions.invoke('quick-function-fashn-tryon', {
        body: request
      });

      if (response.error) {
        console.error('❌ Try-on generation failed:', response.error);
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
      console.error('❌ Try-on service error:', error);
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Validate try-on inputs before sending request
   */
  static validateTryOnInputs(modelImage: File | null, garmentImage: File | null): boolean {
    return !!(modelImage && garmentImage);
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
}
