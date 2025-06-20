import { supabase } from '@/lib/supabase';

// Get the Supabase URL directly from the client config
const SUPABASE_URL = 'https://rfqtmyzhzfibmtxuzgpl.supabase.co';

export interface ScrapingResult {
  success: boolean;
  data?: {
    title: string;
    description: string;
    price?: number;
    images: string[];
    category?: string;
    brand?: string;
    specifications?: Record<string, string>;
  };
  error?: string;
}

export interface ScrapingProgress {
  step: string;
  progress: number;
  message: string;
}

// Supported marketplace domains
const SUPPORTED_DOMAINS = [
  'bazos.cz', 'bazos.sk', 'bazos.at',
  'sbazar.cz', 'sbazar.sk',
  'facebook.com', 'marketplace.facebook.com',
  'instagram.com',
  'aukro.cz', 'aukro.sk',
  'vinted.cz', 'vinted.sk',
  'nehnutelnosti.sk',
  'reality.sk'
];

export class MarketplaceScraper {
  private progressCallback?: (progress: ScrapingProgress) => void;

  constructor(progressCallback?: (progress: ScrapingProgress) => void) {
    this.progressCallback = progressCallback;
  }

  /**
   * Validate URL for supported marketplace domains
   */
  validateUrl(url: string): { valid: boolean; error?: string } {
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace('www.', '');
      
      if (!SUPPORTED_DOMAINS.some(supported => domain.includes(supported))) {
        return {
          valid: false,
          error: `Nepodporovaná doména. Podporované: ${SUPPORTED_DOMAINS.join(', ')}`
        };
      }
      
      return { valid: true };
    } catch {
      return {
        valid: false,
        error: 'Neplatná URL adresa'
      };
    }
  }

  /**
   * Scrape marketplace URL for product data
   */
  async scrapeUrl(url: string): Promise<ScrapingResult> {
    // Validate URL first
    const validation = this.validateUrl(url);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error
      };
    }

    try {
      this.updateProgress('validation', 10, 'Validace URL dokončena');
      
      // Call edge function for URL scraping
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error('Uživatel není přihlášen');
      }

      this.updateProgress('fetching', 30, 'Stahování obsahu stránky...');
      
      const response = await fetch(`${SUPABASE_URL}/functions/v1/marketplace-agent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ 
          action: 'scrape-url', 
          data: { url } 
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.updateProgress('processing', 70, 'Zpracování dat...');
      
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Nepodařilo se získat data z URL');
      }

      this.updateProgress('parsing', 90, 'Analýza produktu...');
      
      // Parse and structure the scraped data
      const scrapedData = this.parseScrapedData(result.data);
      
      this.updateProgress('completed', 100, 'Hotovo');
      
      return {
        success: true,
        data: scrapedData
      };

    } catch (error) {
      console.error('Scraping error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při scrapování URL'
      };
    }
  }

  /**
   * Parse scraped data into structured format
   */
  private parseScrapedData(rawData: any) {
    // Extract basic product information
    const title = rawData.title || rawData.name || 'Neidentifikovaný produkt';
    const description = rawData.description || rawData.content || '';
    const price = this.extractPrice(rawData.price || rawData.cena);
    const images = this.extractImages(rawData.images || rawData.photos || []);
    
    // Extract additional metadata
    const category = this.guessCategory(title, description);
    const brand = this.extractBrand(title, description);
    const specifications = this.extractSpecifications(rawData.specifications || rawData.details || {});

    return {
      title,
      description,
      price,
      images,
      category,
      brand,
      specifications
    };
  }

  /**
   * Extract numeric price from various formats
   */
  private extractPrice(priceText: any): number | undefined {
    if (typeof priceText === 'number') return priceText;
    if (!priceText) return undefined;
    
    const priceStr = priceText.toString();
    const match = priceStr.match(/(\d[\d\s]*)/);
    if (match) {
      return parseInt(match[1].replace(/\s/g, ''));
    }
    
    return undefined;
  }

  /**
   * Extract and validate image URLs
   */
  private extractImages(imageData: any[]): string[] {
    if (!Array.isArray(imageData)) return [];
    
    return imageData
      .filter(img => typeof img === 'string' || (img && img.url))
      .map(img => typeof img === 'string' ? img : img.url)
      .filter(url => url.startsWith('http'));
  }

  /**
   * Guess product category based on title and description
   */
  private guessCategory(title: string, description: string): string {
    const text = `${title} ${description}`.toLowerCase();
    
    const categories = {
      'Elektronika': ['telefon', 'laptop', 'tablet', 'televize', 'počítač', 'elektronik'],
      'Oblečení': ['košile', 'kalhoty', 'boty', 'oblečení', 'móda', 'tričko'],
      'Nábytek': ['židle', 'stůl', 'postel', 'skříň', 'nábytek', 'komoda'],
      'Auto-moto': ['auto', 'automobil', 'motocykl', 'pneumatik', 'díly'],
      'Sport': ['kolo', 'fitness', 'sport', 'fotbal', 'hokej', 'běh'],
      'Knihy': ['kniha', 'román', 'učebnice', 'literatura'],
      'Hračky': ['hračka', 'lego', 'panenka', 'auto', 'dětské'],
      'Domácnost': ['kuchyň', 'nádobí', 'dekorace', 'zahrada']
    };

    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => text.includes(keyword))) {
        return category;
      }
    }

    return 'Ostatní';
  }

  /**
   * Extract brand from title and description
   */
  private extractBrand(title: string, description: string): string | undefined {
    const text = `${title} ${description}`;
    const brands = [
      'Apple', 'Samsung', 'Xiaomi', 'Huawei', 'OnePlus',
      'Nike', 'Adidas', 'Puma', 'Reebok',
      'Ikea', 'Jysk', 'Sconto',
      'Škoda', 'Volkswagen', 'BMW', 'Mercedes', 'Audi',
      'Sony', 'LG', 'Panasonic', 'Philips'
    ];

    for (const brand of brands) {
      if (text.toLowerCase().includes(brand.toLowerCase())) {
        return brand;
      }
    }

    return undefined;
  }

  /**
   * Extract and structure specifications
   */
  private extractSpecifications(rawSpecs: any): Record<string, string> {
    if (typeof rawSpecs !== 'object' || rawSpecs === null) {
      return {};
    }

    const specs: Record<string, string> = {};
    
    for (const [key, value] of Object.entries(rawSpecs)) {
      if (value && typeof value === 'string') {
        specs[key] = value;
      }
    }

    return specs;
  }

  /**
   * Update progress and notify callback
   */
  private updateProgress(step: string, progress: number, message: string) {
    if (this.progressCallback) {
      this.progressCallback({ step, progress, message });
    }
  }
} 