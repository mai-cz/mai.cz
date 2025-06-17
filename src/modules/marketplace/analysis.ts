import { AnalysisModule, GenerationStep } from './types';
import { MarketplaceAgentService } from '@/services/marketplaceAgent';
import { MarketplaceAgentConfig, ImageAnalysis, ProductAnalysis } from '@/types/marketplace-prodejce';
import { parseAIResponse } from '@/utils/marketplaceAgent';

export class MarketplaceAnalysisModule implements AnalysisModule {
  name = 'MarketplaceAnalysisModule';
  version = '1.0.0';
  description = 'Module for analyzing product images and data';

  private marketplaceService = new MarketplaceAgentService();

  async analyzeImages(images: File[], config: MarketplaceAgentConfig): Promise<ImageAnalysis> {
    try {
      console.log('Starting image analysis with config:', config);
      
      // First upload the images
      const uploadResults = await MarketplaceAgentService.uploadImages(images);
      
      // Extract URLs from successful uploads
      const imageUrls = uploadResults
        .filter(result => result.success && result.data)
        .map(result => result.data!.url);

      if (imageUrls.length === 0) {
        throw new Error('Nepodařilo se nahrát žádné obrázky');
      }

      // Analyze the uploaded images
      const analysisResult = await MarketplaceAgentService.analyzeImages(imageUrls, config.language || 'cs');
      
      if (!analysisResult.success || !analysisResult.data) {
        throw new Error(analysisResult.error || 'Analýza selhala');
      }

      // Convert to ImageAnalysis format
      const imageAnalysis: ImageAnalysis = {
        productName: analysisResult.data.productName,
        category: analysisResult.data.category,
        condition: analysisResult.data.condition,
        description: analysisResult.data.description,
        features: analysisResult.data.features,
        estimatedValue: analysisResult.data.estimatedValue,
        tags: analysisResult.data.tags,
        color: analysisResult.data.color,
        brand: analysisResult.data.brand,
        material: analysisResult.data.material,
        size: analysisResult.data.size,
        specifications: analysisResult.data.specifications || {}
      };
      
      console.log('Parsed analysis:', imageAnalysis);
      return imageAnalysis;
    } catch (error) {
      console.error('Error in image analysis:', error);
      throw new Error(`Chyba při analýze obrázků: ${error instanceof Error ? error.message : 'Neznámá chyba'}`);
    }
  }

  async analyzeProduct(product: any, config: MarketplaceAgentConfig): Promise<ProductAnalysis> {
    try {
      console.log('Starting product analysis with config:', config);
      
      // Convert product data to ProductAnalysis format
      const productAnalysis: ProductAnalysis = {
        title: product.title || product.name || 'Neznámý produkt',
        description: product.description || 'Popis není k dispozici',
        category: product.category || 'Ostatní',
        condition: product.condition || 'used',
        features: product.features || [],
        specifications: product.specifications || {},
        price: product.price || 1000,
        images: product.images || []
      };

      console.log('Converted product analysis:', productAnalysis);
      return productAnalysis;
    } catch (error) {
      console.error('Error in product analysis:', error);
      throw new Error(`Chyba při analýze produktu: ${error instanceof Error ? error.message : 'Neznámá chyba'}`);
    }
  }

  /**
   * Create analysis steps for progress tracking
   */
  createAnalysisSteps(): GenerationStep[] {
    return [
      {
        id: 'prepare',
        title: 'Příprava analýzy',
        description: 'Příprava obrázků a konfigurace',
        status: 'pending'
      },
      {
        id: 'ai_analysis',
        title: 'AI analýza',
        description: 'Zpracování pomocí umělé inteligence',
        status: 'pending'
      },
      {
        id: 'parse_results',
        title: 'Zpracování výsledků',
        description: 'Parsování a validace dat',
        status: 'pending'
      }
    ];
  }

  /**
   * Update step status and progress
   */
  updateStep(steps: GenerationStep[], stepId: string, updates: Partial<GenerationStep>): GenerationStep[] {
    return steps.map(step => 
      step.id === stepId ? { ...step, ...updates } : step
    );
  }

  /**
   * Convert file to base64
   */
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result as string;
        resolve(base64.split(',')[1]); // Remove data:image/... prefix
      };
      reader.onerror = error => reject(error);
    });
  }

  /**
   * Validate image files
   */
  async validateImages(images: File[]): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = [];
    
    if (images.length === 0) {
      errors.push('Vyberte alespoň jeden obrázek');
    }

    if (images.length > 5) {
      errors.push('Maximální počet obrázků je 5');
    }

    for (const image of images) {
      // Check file type
      if (!image.type.startsWith('image/')) {
        errors.push(`Soubor ${image.name} není obrázek`);
        continue;
      }

      // Check file size (max 10MB)
      if (image.size > 10 * 1024 * 1024) {
        errors.push(`Obrázek ${image.name} je příliš velký (max 10MB)`);
      }

      // Check supported formats
      const supportedFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!supportedFormats.includes(image.type)) {
        errors.push(`Nepodporovaný formát obrázku ${image.name}. Podporované: JPEG, PNG, WebP`);
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
} 