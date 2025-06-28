import { supabase } from '@/lib/supabase';
import { ImageAnalysis } from '@/types/marketplace-prodejce';

// Get the Supabase URL directly from the client config
const SUPABASE_URL = 'https://rfqtmyzhzfibmtxuzgpl.supabase.co';

export interface ImageAnalysisResult {
  success: boolean;
  data?: ImageAnalysis;
  error?: string;
  debugInfo?: any;
}

export interface ImageAnalysisProgress {
  step: string;
  progress: number;
  message: string;
  imageCount?: number;
  currentImage?: number;
}

export interface AIAnalysisResponse {
  productName: string;
  category: string;
  condition: 'new' | 'used' | 'refurbished';
  description: string;
  features: string[];
  estimatedValue?: {
    min: number;
    max: number;
  };
  tags: string[];
  color?: string;
  brand?: string;
  material?: string;
  size?: string;
  specifications?: Record<string, string>;
}

export class MarketplaceImageAnalyzer {
  private progressCallback?: (progress: ImageAnalysisProgress) => void;

  constructor(progressCallback?: (progress: ImageAnalysisProgress) => void) {
    this.progressCallback = progressCallback;
  }

  /**
   * Analyze multiple images with AI
   */
  async analyzeImages(imageUrls: string[], language: 'cs' | 'sk' | 'en' = 'cs'): Promise<ImageAnalysisResult> {
    try {
      this.updateProgress('validation', 10, 'Validace obrázků...', imageUrls.length);

      // Validate inputs
      if (!imageUrls.length) {
        throw new Error('Nebyl poskytnut žádný obrázek pro analýzu');
      }

      // Check image accessibility
      this.updateProgress('checking', 30, 'Kontrola dostupnosti obrázků...', imageUrls.length);
      
      const accessibleImages = await this.validateImageAccess(imageUrls);
      if (accessibleImages.length === 0) {
        throw new Error('Žádný z obrázků není dostupný pro analýzu');
      }

      this.updateProgress('ai_analysis', 50, 'AI analýza obrázků...', accessibleImages.length);

      // Call AI analysis API
      const analysisResult = await this.callAnalysisAPI(accessibleImages, language);

      this.updateProgress('processing', 80, 'Zpracování výsledků...');

      // Process and validate results
      const processedResult = this.processAnalysisResult(analysisResult);

      this.updateProgress('completed', 100, 'Analýza dokončena');

      return {
        success: true,
        data: processedResult
      };

    } catch (error) {
      console.error('Image analysis error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při analýze obrázků',
        debugInfo: error
      };
    }
  }

  /**
   * Validate that images are accessible for analysis
   */
  private async validateImageAccess(imageUrls: string[]): Promise<string[]> {
    const checkPromises = imageUrls.map(async (url) => {
      try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok ? url : null;
      } catch {
        return null;
      }
    });

    const results = await Promise.all(checkPromises);
    return results.filter((url): url is string => url !== null);
  }

  /**
   * Call AI analysis API via edge function
   */
  private async callAnalysisAPI(imageUrls: string[], language: string) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error('Uživatel není přihlášen');
    }

         const response = await fetch(`${SUPABASE_URL}/functions/v1/marketplace-agent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        action: 'analyze-images',
        data: {
          imageUrls,
          language
        }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'AI analýza selhala');
    }

    return result.data;
  }

  /**
   * Process and validate AI analysis result
   */
  private processAnalysisResult(rawData: any): ImageAnalysis {
    // Handle case where data might be a JSON string
    let analysisData = rawData;
    if (typeof rawData === 'string') {
      try {
        analysisData = JSON.parse(rawData);
      } catch (error) {
        console.warn('Failed to parse analysis data as JSON, using as-is');
      }
    }

    // Extract data with multiple fallback property names
    const productName = this.extractString(analysisData, ['productName', 'title', 'name', 'název']) 
      || 'Neidentifikovaný produkt';
    
    const description = this.extractString(analysisData, ['description', 'desc', 'popis']) 
      || 'Popis produktu není k dispozici';
    
    const category = this.extractString(analysisData, ['category', 'kategorie']) 
      || this.guessCategoryFromName(productName);
    
    const condition = this.extractCondition(analysisData) || 'used';
    
    const features = this.extractArray(analysisData, ['features', 'vlastnosti', 'specifications']) || [];
    
    const tags = this.extractArray(analysisData, ['tags', 'štítky', 'keywords']) || [];
    
    // Generate SEO tags if none provided
    const seoTags = tags.length > 0 ? tags : this.generateSEOTags(productName, category);

    const estimatedValue = this.extractEstimatedValue(analysisData);
    
    const specifications = this.extractSpecifications(analysisData);

    return {
      productName,
      description,
      category,
      condition,
      features,
      tags: seoTags,
      estimatedValue,
      specifications,
      color: this.extractString(analysisData, ['color', 'barva']),
      brand: this.extractString(analysisData, ['brand', 'značka', 'vyrobce']),
      material: this.extractString(analysisData, ['material', 'materiál']),
      size: this.extractString(analysisData, ['size', 'velikost', 'rozměry']),
      recommendedPlatforms: analysisData.recommendedPlatforms,
      platformReasoning: analysisData.platformReasoning
    };
  }

  /**
   * Extract string value with multiple property name fallbacks
   */
  private extractString(data: any, propertyNames: string[]): string | undefined {
    for (const prop of propertyNames) {
      if (data[prop] && typeof data[prop] === 'string') {
        return data[prop].trim();
      }
    }
    return undefined;
  }

  /**
   * Extract array value with fallbacks
   */
  private extractArray(data: any, propertyNames: string[]): string[] | undefined {
    for (const prop of propertyNames) {
      if (Array.isArray(data[prop])) {
        return data[prop].filter(item => typeof item === 'string');
      }
      if (typeof data[prop] === 'string') {
        return data[prop].split(',').map((s: string) => s.trim()).filter(Boolean);
      }
    }
    return undefined;
  }

  /**
   * Extract condition with validation
   */
  private extractCondition(data: any): 'new' | 'used' | 'refurbished' | undefined {
    const conditionValue = this.extractString(data, ['condition', 'stav'])?.toLowerCase();
    
    if (conditionValue?.includes('new') || conditionValue?.includes('nový')) return 'new';
    if (conditionValue?.includes('refurbish') || conditionValue?.includes('repasovan')) return 'refurbished';
    if (conditionValue?.includes('used') || conditionValue?.includes('použit')) return 'used';
    
    return undefined;
  }

  /**
   * Extract estimated value with validation
   */
  private extractEstimatedValue(data: any) {
    const estimatedValue = data.estimatedValue || data.price || data.cena;
    
    if (estimatedValue && typeof estimatedValue === 'object') {
      const min = Number(estimatedValue.min);
      const max = Number(estimatedValue.max);
      
      if (!isNaN(min) && !isNaN(max) && min > 0 && max >= min) {
        return { min, max };
      }
    }
    
    if (typeof estimatedValue === 'number' && estimatedValue > 0) {
      return {
        min: Math.floor(estimatedValue * 0.8),
        max: Math.floor(estimatedValue * 1.2)
      };
    }
    
    return undefined;
  }

  /**
   * Extract specifications
   */
  private extractSpecifications(data: any): Record<string, string> {
    const specs = data.specifications || data.specifikace || data.details || {};
    
    if (typeof specs !== 'object' || specs === null) {
      return {};
    }

    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(specs)) {
      if (typeof value === 'string' || typeof value === 'number') {
        result[key] = String(value);
      }
    }

    return result;
  }

  /**
   * Guess category from product name if not provided
   */
  private guessCategoryFromName(productName: string): string {
    const name = productName.toLowerCase();
    
    const categoryKeywords = {
      'Elektronika': ['telefon', 'laptop', 'tablet', 'televize', 'počítač', 'mobil'],
      'Oblečení': ['košile', 'kalhoty', 'boty', 'tričko', 'svetr', 'šaty'],
      'Nábytek': ['židle', 'stůl', 'postel', 'skříň', 'komoda'],
      'Auto-moto': ['auto', 'automobil', 'motocykl', 'pneumatiky'],
      'Sport': ['kolo', 'fitness', 'fotbal', 'hokej', 'běh'],
      'Knihy': ['kniha', 'román', 'učebnica'],
      'Hračky': ['hračka', 'lego', 'panenka'],
      'Domácnost': ['kuchyň', 'nádobí', 'zahrada']
    };

    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      if (keywords.some(keyword => name.includes(keyword))) {
        return category;
      }
    }

    return 'Ostatní';
  }

  /**
   * Generate SEO tags from product name and category
   */
  private generateSEOTags(productName: string, category: string): string[] {
    const tags = new Set<string>();
    
    // Add category
    tags.add(category.toLowerCase());
    
    // Extract words from product name
    const words = productName.toLowerCase()
      .split(/\s+/)
      .filter(word => word.length > 2);
    
    words.forEach(word => tags.add(word));
    
    // Add common marketplace tags
    tags.add('prodej');
    tags.add('bazar');
    tags.add('bazos');
    
    return Array.from(tags).slice(0, 10); // Limit to 10 tags
  }

  /**
   * Update progress and notify callback
   */
  private updateProgress(
    step: string, 
    progress: number, 
    message: string, 
    imageCount?: number, 
    currentImage?: number
  ) {
    if (this.progressCallback) {
      this.progressCallback({ step, progress, message, imageCount, currentImage });
    }
  }
} 