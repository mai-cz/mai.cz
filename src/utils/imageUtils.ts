/**
 * Image compression and optimization utilities
 */

export interface CompressOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  maxFileSize?: number; // in bytes
}

/**
 * Compress image file to reduce size
 */
export function compressImage(
  file: File, 
  options: CompressOptions = {}
): Promise<File> {
  return new Promise((resolve, reject) => {
    const {
      maxWidth = 1920,
      maxHeight = 1440,
      quality = 0.8,
      maxFileSize = 10 * 1024 * 1024 // 10MB
    } = options;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions
      let { width, height } = img;
      
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.floor(width * ratio);
        height = Math.floor(height * ratio);
      }

      canvas.width = width;
      canvas.height = height;

      // Draw and compress
      ctx?.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to compress image'));
            return;
          }

          // Check if we need further compression
          if (blob.size > maxFileSize && quality > 0.1) {
            // Try with lower quality
            const newOptions = { ...options, quality: quality * 0.7 };
            compressImage(file, newOptions).then(resolve).catch(reject);
            return;
          }

          const compressedFile = new File([blob], file.name, {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });

          resolve(compressedFile);
        },
        'image/jpeg',
        quality
      );
    };

    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Compress multiple images with progress callback
 */
export async function compressImages(
  files: File[], 
  options: CompressOptions = {},
  onProgress?: (current: number, total: number) => void
): Promise<File[]> {
  const compressed: File[] = [];
  
  for (let i = 0; i < files.length; i++) {
    try {
      const compressedFile = await compressImage(files[i], options);
      compressed.push(compressedFile);
      onProgress?.(i + 1, files.length);
    } catch (error) {
      console.warn(`Failed to compress image ${files[i].name}:`, error);
      // Use original file if compression fails, but still apply size limit
      if (files[i].size <= (options.maxFileSize || 10 * 1024 * 1024)) {
        compressed.push(files[i]);
      }
      onProgress?.(i + 1, files.length);
    }
  }
  
  return compressed;
}

/**
 * Convert files to base64 with compression
 */
export async function filesToBase64Compressed(
  files: FileList | File[], 
  options: CompressOptions = {}
): Promise<string[]> {
  const fileArray = Array.from(files);
  
  // Limit number of images
  const maxImages = 30;
  if (fileArray.length > maxImages) {
    throw new Error(`Maximálně ${maxImages} obrázků najednou. Nahrali jste ${fileArray.length}.`);
  }

  // Compress images first
  const compressedFiles = await compressImages(fileArray, {
    maxWidth: 1920,
    maxHeight: 1440,
    quality: 0.8,
    maxFileSize: 10 * 1024 * 1024, // 10MB per image
    ...options
  });

  // Convert to base64
  return Promise.all(
    compressedFiles.map(file => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    })
  );
}

/**
 * Estimate total size of base64 images
 */
export function estimateBase64Size(files: File[]): number {
  // Base64 encoding increases size by ~33%
  const totalFileSize = files.reduce((sum, file) => sum + file.size, 0);
  return Math.ceil(totalFileSize * 1.33);
}

/**
 * Check if images are within memory limits
 */
export function validateImageLimits(files: File[]): { valid: boolean; message?: string } {
  const maxTotalSize = 300 * 1024 * 1024; // 300MB total (30 fotek x 10MB)
  const maxFiles = 30;
  const maxFileSize = 10 * 1024 * 1024; // 10MB per file
  
  if (files.length > maxFiles) {
    return {
      valid: false,
      message: `Maximálně ${maxFiles} obrázků najednou. Nahrali jste ${files.length}.`
    };
  }
  
  // Check individual file sizes
  for (const file of files) {
    if (file.size > maxFileSize) {
      return {
        valid: false,
        message: `Obrázek "${file.name}" je příliš velký (${Math.round(file.size / 1024 / 1024)}MB). Maximálně 10MB na obrázek.`
      };
    }
  }
  
  const totalSize = files.reduce((sum, file) => sum + file.size, 0);
  if (totalSize > maxTotalSize) {
    return {
      valid: false,
      message: `Celková velikost obrázků je příliš velká (${Math.round(totalSize / 1024 / 1024)}MB). Maximálně 100MB.`
    };
  }
  
  return { valid: true };
} 