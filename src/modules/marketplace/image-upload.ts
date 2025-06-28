import { supabase } from '@/lib/supabase';

// Get the Supabase URL directly from the client config
const SUPABASE_URL = 'https://rfqtmyzhzfibmtxuzgpl.supabase.co';

export interface ImageUploadResult {
  success: boolean;
  data?: {
    url: string;
    filename: string;
    size: number;
  };
  error?: string;
}

export interface ImageUploadProgress {
  filename: string;
  progress: number;
  stage: 'validating' | 'optimizing' | 'uploading' | 'completed' | 'error';
  message: string;
}

export interface ImageValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface UploadedImage {
  file?: File;
  url?: string;
  filename: string;
  uploading?: boolean;
  uploaded?: boolean;
}

export class MarketplaceImageUploader {
  private progressCallback?: (progress: ImageUploadProgress) => void;
  private maxFileSize = 10 * 1024 * 1024; // 10MB
  private maxImages = 10;
  private supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  private targetFileSize = 500 * 1024; // 500KB target

  constructor(progressCallback?: (progress: ImageUploadProgress) => void) {
    this.progressCallback = progressCallback;
  }

  /**
   * Validate multiple images
   */
  validateImages(files: File[]): ImageValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (files.length === 0) {
      errors.push('Vyberte alespoň jeden obrázek');
      return { valid: false, errors, warnings };
    }

    if (files.length > this.maxImages) {
      errors.push(`Maximální počet obrázků je ${this.maxImages}`);
    }

    for (const file of files) {
      const singleValidation = this.validateSingleImage(file);
      errors.push(...singleValidation.errors);
      warnings.push(...singleValidation.warnings);
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate single image
   */
  private validateSingleImage(file: File): ImageValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check file type
    if (!this.supportedTypes.includes(file.type)) {
      errors.push(`${file.name}: Nepodporovaný formát. Podporované: JPEG, PNG, WebP`);
    }

    // Check file size
    if (file.size > this.maxFileSize) {
      errors.push(`${file.name}: Soubor je příliš velký (max ${this.formatFileSize(this.maxFileSize)})`);
    }



    return { valid: errors.length === 0, errors, warnings };
  }

  /**
   * Upload single image with optimization
   */
  async uploadImage(file: File): Promise<ImageUploadResult> {
    try {
      this.updateProgress(file.name, 0, 'validating', 'Validace obrázku...');

      // Validate image
      const validation = this.validateSingleImage(file);
      if (!validation.valid) {
        throw new Error(validation.errors.join(', '));
      }

      this.updateProgress(file.name, 20, 'optimizing', 'Optimalizace obrázku...');

      // Optimize image
      const optimizedImage = await this.optimizeImage(file);

      this.updateProgress(file.name, 60, 'uploading', 'Nahrávání...');

      // Upload to edge function
      const uploadResult = await this.callUploadAPI(optimizedImage, file.name);

      if (!uploadResult.success) {
        throw new Error(uploadResult.error || 'Chyba při nahrávání');
      }

      this.updateProgress(file.name, 100, 'completed', 'Hotovo');

      return {
        success: true,
        data: {
          url: uploadResult.data!.url,
          filename: file.name,
          size: optimizedImage.length
        }
      };

    } catch (error) {
      this.updateProgress(file.name, 0, 'error', error instanceof Error ? error.message : 'Chyba');
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při nahrávání obrázku'
      };
    }
  }

  /**
   * Upload multiple images in batch
   */
  async uploadImages(files: File[]): Promise<ImageUploadResult[]> {
    const validation = this.validateImages(files);
    if (!validation.valid) {
      return files.map(() => ({
        success: false,
        error: validation.errors.join(', ')
      }));
    }

    // Upload images in parallel for better performance
    const uploadPromises = files.map(file => this.uploadImage(file));
    return Promise.all(uploadPromises);
  }

  /**
   * Optimize image to reduce file size
   */
  private async optimizeImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        try {
          // Calculate optimal dimensions
          const { width, height } = this.calculateOptimalDimensions(img.width, img.height);
          
          canvas.width = width;
          canvas.height = height;

          // Draw optimized image
          ctx?.drawImage(img, 0, 0, width, height);

          // Find optimal quality
          const base64 = this.findOptimalQuality(canvas);
          resolve(base64);
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = () => reject(new Error('Nepodařilo se načíst obrázek'));
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Calculate optimal dimensions to reduce file size
   */
  private calculateOptimalDimensions(originalWidth: number, originalHeight: number): { width: number; height: number } {
    const maxDimension = 1920; // Max width or height
    const aspectRatio = originalWidth / originalHeight;
    
    let width = originalWidth;
    let height = originalHeight;

    // Scale down if too large
    if (width > maxDimension || height > maxDimension) {
      if (width > height) {
        width = maxDimension;
        height = Math.round(width / aspectRatio);
      } else {
        height = maxDimension;
        width = Math.round(height * aspectRatio);
      }
    }

    return { width, height };
  }

  /**
   * Find optimal JPEG quality to stay under target file size
   */
  private findOptimalQuality(canvas: HTMLCanvasElement): string {
    let quality = 0.8;
    let base64 = '';
    const targetBytes = this.targetFileSize * 1.37; // Account for base64 overhead

    // Binary search for optimal quality
    let minQuality = 0.1;
    let maxQuality = 0.9;

    for (let i = 0; i < 10; i++) {
      base64 = canvas.toDataURL('image/jpeg', quality);
      
      if (base64.length <= targetBytes) {
        minQuality = quality;
        quality = (quality + maxQuality) / 2;
      } else {
        maxQuality = quality;
        quality = (minQuality + quality) / 2;
      }

      // If we're close enough, break
      if (maxQuality - minQuality < 0.05) {
        break;
      }
    }

    // Return the best quality that fits the size
    return canvas.toDataURL('image/jpeg', minQuality);
  }

  /**
   * Call upload API via edge function
   */
  private async callUploadAPI(base64Image: string, filename: string) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error('Uživatel není přihlášen');
    }

    console.log('Calling upload API with:', { filename, imageSize: base64Image.length });

    const response = await fetch(`${SUPABASE_URL}/functions/v1/marketplace-agent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        action: 'upload-image',
        data: {
          image: base64Image,
          filename
        }
      }),
    });

    console.log('Upload API response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Upload API error:', errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    console.log('Upload API response:', result);
    
    if (!result.success) {
      throw new Error(result.error || 'Upload failed');
    }

    return result;
  }

  /**
   * Format file size for display
   */
  private formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  /**
   * Update progress and notify callback
   */
  private updateProgress(
    filename: string, 
    progress: number, 
    stage: ImageUploadProgress['stage'], 
    message: string
  ) {
    if (this.progressCallback) {
      this.progressCallback({ filename, progress, stage, message });
    }
  }

  /**
   * Get upload configuration
   */
  getConfig() {
    return {
      maxFileSize: this.maxFileSize,
      maxImages: this.maxImages,
      supportedTypes: this.supportedTypes,
      targetFileSize: this.targetFileSize
    };
  }

  /**
   * Validate image dimensions
   */
  async validateImageDimensions(file: File): Promise<{ width: number; height: number; valid: boolean; error?: string }> {
    return new Promise((resolve) => {
      const img = new Image();
      
      img.onload = () => {
        const { width, height } = img;
        
        // Check minimum dimensions
        const minDimension = 100;
        if (width < minDimension || height < minDimension) {
          resolve({
            width,
            height,
            valid: false,
            error: `Obrázek je příliš malý. Minimální rozměry: ${minDimension}x${minDimension}px`
          });
          return;
        }

        // Check maximum dimensions
        const maxDimension = 5000;
        if (width > maxDimension || height > maxDimension) {
          resolve({
            width,
            height,
            valid: false,
            error: `Obrázek je příliš velký. Maximální rozměry: ${maxDimension}x${maxDimension}px`
          });
          return;
        }

        resolve({ width, height, valid: true });
      };
      
      img.onerror = () => {
        resolve({
          width: 0,
          height: 0,
          valid: false,
          error: 'Nepodařilo se načíst rozměry obrázku'
        });
      };
      
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Create image preview URL
   */
  createImagePreview(file: File): string {
    return URL.createObjectURL(file);
  }

  /**
   * Clean up image preview URL
   */
  revokeImagePreview(url: string): void {
    URL.revokeObjectURL(url);
  }

  /**
   * Check if file is a valid image
   */
  isValidImageFile(file: File): boolean {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    return allowedTypes.includes(file.type);
  }

  /**
   * Get image metadata
   */
  async getImageMetadata(file: File): Promise<{
    name: string;
    size: number;
    type: string;
    lastModified: number;
    dimensions?: { width: number; height: number };
  }> {
    const dimensions = await this.validateImageDimensions(file);
    
    return {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      dimensions: dimensions.valid ? { width: dimensions.width, height: dimensions.height } : undefined
    };
  }
} 