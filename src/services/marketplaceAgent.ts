import { supabase } from '@/lib/supabase';
import { logErrorToDatabase } from '@/utils/errorLogging';

// Get the Supabase URL directly from the client config
const SUPABASE_URL = 'https://rfqtmyzhzfibmtxuzgpl.supabase.co';

export interface ImageUploadResponse {
  success: boolean;
  data?: {
    url: string;
    filename: string;
  };
  error?: string;
}

export interface URLAnalysisResponse {
  success: boolean;
  data?: {
    message: string;
    url: string;
  };
  error?: string;
}

export interface ImageAnalysisResponse {
  success: boolean;
  data?: {
    productName: string;
    category: string;
    condition: 'new' | 'used' | 'refurbished';
    description: string;
    features: string[];
    estimatedValue: {
      min: number;
      max: number;
    };
    tags: string[];
    color?: string;
    brand?: string;
    material?: string;
    size?: string;
    specifications?: Record<string, string>;
  };
  error?: string;
}

// Convert file to base64 with optimization
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      // Calculate new dimensions to keep under 500KB
      const maxFileSize = 500 * 1024; // 500KB
      let { width, height } = img;
      
      // Calculate scale factor to reduce file size
      const aspectRatio = width / height;
      const currentEstimatedSize = (width * height * 3); // Rough estimate
      
      if (currentEstimatedSize > maxFileSize) {
        const scaleFactor = Math.sqrt(maxFileSize / currentEstimatedSize);
        width = Math.floor(width * scaleFactor);
        height = Math.floor(height * scaleFactor);
      }
      
      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;
      
      // Draw and compress
      ctx?.drawImage(img, 0, 0, width, height);
      
      // Try different quality levels until under 500KB
      let quality = 0.8;
      let dataUrl = '';
      
      do {
        dataUrl = canvas.toDataURL('image/jpeg', quality);
        quality -= 0.1;
      } while (dataUrl.length > maxFileSize * 1.37 && quality > 0.1); // base64 is ~37% larger
      
      resolve(dataUrl);
    };
    
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export class MarketplaceAgentService {
  private static async getAuthToken(): Promise<string | null> {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || null;
  }
  
  private static async callAPI(action: string, data: any): Promise<any> {
    const token = await this.getAuthToken();
    
    if (!token) {
      throw new Error('Uživatel není přihlášen');
    }
    
    // Use the Supabase URL from config
    const apiUrl = `${SUPABASE_URL}/functions/v1/marketplace-agent`;
    
    console.log(`Calling API: ${apiUrl} with action: ${action}`);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ action, data }),
    });
    
    console.log(`API Response status: ${response.status}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error response:', errorText);
      
      // Log API error to database
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: `Marketplace API call failed: ${action}`,
        context: 'MarketplaceAgentService.callAPI',
        error_details: {
          action,
          status: response.status,
          responseText: errorText
        }
      });
      
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.error || `HTTP ${response.status}`);
      } catch {
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
    }
    
    return response.json();
  }
  
  // Upload image with optimization
  static async uploadImage(file: File): Promise<ImageUploadResponse> {
    try {
      console.log(`Uploading image: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
      
      // Convert file to base64
      const base64Image = await fileToBase64(file);
      
      // Call the real edge function
      const result = await this.callAPI('upload-image', {
        image: base64Image,
        filename: file.name
      });
      
      return result;
      
    } catch (error) {
      console.error('Upload error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to upload image to marketplace',
        context: 'MarketplaceAgentService.uploadImage',
        error_details: error
      });
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při nahrávání obrázku'
      };
    }
  }
  
  // Upload multiple images
  static async uploadImages(files: File[]): Promise<ImageUploadResponse[]> {
    const uploadPromises = files.map(file => this.uploadImage(file));
    return Promise.all(uploadPromises);
  }
  
  // Analyze images with AI
  static async analyzeImages(imageUrls: string[], language: 'cs' | 'sk' | 'en' = 'cs'): Promise<ImageAnalysisResponse> {
    try {
      console.log(`Analyzing ${imageUrls.length} images with real AI`);
      
      // Call the real edge function
      const result = await this.callAPI('analyze-images', {
        imageUrls,
        language
      });
      
      return result;
      
    } catch (error) {
      console.error('Image analysis error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to analyze images in marketplace',
        context: 'MarketplaceAgentService.analyzeImages',
        error_details: error
      });
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při analýze obrázků'
      };
    }
  }
  
  // Analyze URL
  static async analyzeURL(url: string): Promise<URLAnalysisResponse> {
    try {
      const result = await this.callAPI('analyze-url', { url });
      return result;
    } catch (error) {
      console.error('URL analysis error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to analyze URL in marketplace',
        context: 'MarketplaceAgentService.analyzeURL',
        error_details: error
      });
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při analýze URL'
      };
    }
  }
  
  // Generate ads using dedicated function
  static async generateAds(productData: any, config: any): Promise<any> {
    try {
      const token = await this.getAuthToken();
      
      if (!token) {
        throw new Error('Uživatel není přihlášen');
      }
      
      // Call the dedicated ad generator function
      const apiUrl = `${SUPABASE_URL}/functions/v1/marketplace-ad-generator`;
      
      console.log(`Calling ad generator API: ${apiUrl}`);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productData, config }),
      });
      
      console.log(`Ad generator API response status: ${response.status}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Ad generation API error:', errorText);
        await logErrorToDatabase({
          level: 'error',
          category: 'api_error',
          message: 'Failed to generate ads in marketplace',
          context: 'MarketplaceAgentService.generateAds',
          error_details: {
            status: response.status,
            responseText: errorText
          }
        });
        throw new Error(errorText || `HTTP ${response.status}`);
      }
      
      return response.json();
      
    } catch (error) {
      console.error('Ad generation error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Ad generation failed in marketplace service',
        context: 'MarketplaceAgentService.generateAds.catch',
        error_details: error
      });
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při generování inzerátů'
      };
    }
  }
} 