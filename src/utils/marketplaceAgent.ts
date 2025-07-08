import { MarketplaceAgentService } from '@/services/marketplaceAgent';
import { ProductAnalysis, ImageAnalysis, MarketplaceAgentConfig } from '@/types/marketplace-prodejce';

export interface ParsedImageAnalysis extends ImageAnalysis {
  originalResponse?: string;
}

/**
 * Enhanced JSON parsing with multiple fallback strategies
 */
export const parseAIResponse = (response: any, fallbackName?: string): ParsedImageAnalysis => {
  let aiResult = response;
  let originalResponse: string | undefined;
  
  if (typeof aiResult === 'string') {
    originalResponse = aiResult;
    try {
      // Strategy 1: Clean markdown formatting
      let jsonText = aiResult as string;
      jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '');
      
      // Strategy 2: Find JSON object
      const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        aiResult = JSON.parse(jsonMatch[0]);
      } else {
        // Strategy 3: Extract info from text using regex
        console.warn('No JSON found in AI response, using text extraction');
        
        const nameMatch = jsonText.match(/produktu?:\s*([^\n]+)/i) || 
                         jsonText.match(/název:\s*([^\n]+)/i) ||
                         jsonText.match(/MacBook|iPhone|laptop|telefon|notebook/i);
        
        const categoryMatch = jsonText.match(/kategorie:\s*([^\n]+)/i) ||
                             jsonText.match(/laptop|telefon|elektronika|oblečení|knihy|nábytek/i);
        
        const priceMatch = jsonText.match(/cena:\s*(\d+)/i) || 
                          jsonText.match(/hodnota:\s*(\d+)/i) ||
                          jsonText.match(/(\d{3,6})\s*(?:kč|czk|\$)/i);
        
        const conditionMatch = jsonText.match(/stav:\s*(new|used|refurbished|nový|použitý)/i);
        
        // Create smart fallback based on extracted info
        aiResult = {
          productName: nameMatch ? nameMatch[1].trim() : (fallbackName || "Analyzovaný produkt"),
          category: categoryMatch ? categoryMatch[1].trim() : determineCategory(jsonText),
          condition: conditionMatch ? mapCondition(conditionMatch[1]) : "used",
          description: cleanDescription(jsonText),
          features: extractFeatures(jsonText),
          estimatedValue: calculateEstimatedValue(priceMatch, categoryMatch),
          tags: extractTags(jsonText)
        };
      }
    } catch (parseError) {
      console.error('JSON parsing failed:', parseError);
      aiResult = createErrorFallback(fallbackName);
    }
  }
  
  // Validate and normalize the result
  const estimatedValue = aiResult.estimatedValue || { min: 1000, max: 5000 };
  if (!estimatedValue.max || estimatedValue.max <= 0) {
    estimatedValue.max = 5000;
    estimatedValue.min = Math.max(1000, estimatedValue.min || 1000);
  }
  
  return {
    productName: aiResult.productName || fallbackName || "Neidentifikovaný produkt",
    category: aiResult.category || "Ostatní",
    condition: (aiResult.condition as any) || 'used',
    features: Array.isArray(aiResult.features) ? aiResult.features : [],
    estimatedValue,
    description: aiResult.description || "Popis produktu není k dispozici.",
    tags: Array.isArray(aiResult.tags) ? aiResult.tags : [],
    color: aiResult.color,
    brand: aiResult.brand,
    material: aiResult.material,
    size: aiResult.size,
    specifications: aiResult.specifications || {},
    originalResponse
  };
};

/**
 * Determine product category from text
 */
const determineCategory = (text: string): string => {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('macbook') || lowerText.includes('laptop') || lowerText.includes('notebook')) {
    return 'Elektronika - Počítače';
  }
  if (lowerText.includes('iphone') || lowerText.includes('telefon') || lowerText.includes('mobil')) {
    return 'Elektronika - Telefony';
  }
  if (lowerText.includes('auto') || lowerText.includes('vozidlo') || lowerText.includes('škoda')) {
    return 'Doprava - Automobily';
  }
  if (lowerText.includes('oblečení') || lowerText.includes('tričko') || lowerText.includes('boty')) {
    return 'Móda - Oblečení';
  }
  if (lowerText.includes('kniha') || lowerText.includes('učebnice')) {
    return 'Knihy';
  }
  if (lowerText.includes('nábytek') || lowerText.includes('stůl') || lowerText.includes('židle')) {
    return 'Bydlení - Nábytek';
  }
  
  return 'Ostatní';
};

/**
 * Map condition strings to valid enum values
 */
const mapCondition = (condition: string): 'new' | 'used' | 'refurbished' => {
  const lower = condition.toLowerCase();
  if (lower.includes('new') || lower.includes('nový')) return 'new';
  if (lower.includes('refurbished') || lower.includes('renovovaný')) return 'refurbished';
  return 'used';
};

/**
 * Clean and format description
 */
const cleanDescription = (text: string): string => {
  // Remove JSON artifacts and excessive whitespace
  let cleaned = text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .replace(/\{[^}]*\}/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  
  // Limit length and add ellipsis
  if (cleaned.length > 500) {
    cleaned = cleaned.substring(0, 500) + '...';
  }
  
  return cleaned || 'Produkt byl analyzován na základě nahraných obrázků.';
};

/**
 * Extract product features from text
 */
const extractFeatures = (text: string): string[] => {
  const features: string[] = [];
  const lowerText = text.toLowerCase();
  
  // Common feature patterns
  const featurePatterns = [
    /(\d+gb|\d+tb) (?:úložiště|storage|disk)/i,
    /(\d+gb|\d+mb) (?:ram|paměť)/i,
    /(intel|amd|apple) (?:core|ryzen|m1|m2)/i,
    /(\d+(?:\.\d+)?)\s*(?:palc|inch|")/i,
    /(titanový|hliníkový|plastový|kovový) (?:design|korpus)/i,
    /(wifi|bluetooth|5g|4g|lte)/i
  ];
  
  featurePatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      features.push(matches[0]);
    }
  });
  
  return features.slice(0, 5); // Limit to 5 features
};

/**
 * Extract relevant tags from text
 */
const extractTags = (text: string): string[] => {
  const tags: string[] = [];
  const lowerText = text.toLowerCase();
  
  const tagPatterns = [
    'apple', 'samsung', 'huawei', 'xiaomi',
    'gaming', 'profesionální', 'student',
    'vintage', 'retro', 'modern',
    'portable', 'desktop', 'compact'
  ];
  
  tagPatterns.forEach(tag => {
    if (lowerText.includes(tag)) {
      tags.push(tag);
    }
  });
  
  return tags.slice(0, 5);
};

/**
 * Calculate estimated value based on extracted price and category
 */
const calculateEstimatedValue = (priceMatch: RegExpMatchArray | null, categoryMatch: RegExpMatchArray | null) => {
  let basePrice = 1000;
  
  if (priceMatch) {
    basePrice = parseInt(priceMatch[1]);
  } else if (categoryMatch) {
    const category = categoryMatch[1].toLowerCase();
    const categoryPrices: Record<string, number> = {
      'laptop': 15000,
      'telefon': 8000,
      'elektronika': 5000,
      'oblečení': 500,
      'knihy': 200,
      'nábytek': 2000,
      'auto': 50000
    };
    
    basePrice = categoryPrices[category] || 1000;
  }
  
  return {
    min: Math.max(100, Math.floor(basePrice * 0.7)),
    max: Math.floor(basePrice * 1.3)
  };
};

/**
 * Create error fallback object
 */
const createErrorFallback = (fallbackName?: string): any => ({
  productName: fallbackName || "Chyba při analýze",
  category: "Ostatní",
  condition: "used", 
  description: "Došlo k chybě při zpracování AI odpovědi. Zkuste to prosím znovu.",
  features: [],
  estimatedValue: { min: 500, max: 1500 },
  tags: []
});

/**
 * Calculate intelligent product price
 */
export const calculateProductPrice = (analysis: ProductAnalysis | ImageAnalysis & { recommendedPrice?: number }): number => {
  // Strategy 0: Use recommended price from recommendations if available
  if ('recommendedPrice' in analysis && analysis.recommendedPrice && analysis.recommendedPrice > 0) {
    return analysis.recommendedPrice;
  }
  
  // Strategy 1: Use existing price
  if ('price' in analysis && analysis.price && analysis.price > 0) {
    return analysis.price;
  }
  
  // Strategy 2: Use estimated value
  if ('estimatedValue' in analysis && analysis.estimatedValue) {
    const estimate = analysis.estimatedValue;
    return estimate.max || estimate.min || 1000;
  }
  
  // Strategy 3: Category-based pricing
  const categoryPrices: Record<string, number> = {
    'elektronika': 5000,
    'elektronika - počítače': 15000,
    'elektronika - telefony': 8000,
    'laptop': 15000,
    'telefon': 8000,
    'oblečení': 500,
    'móda - oblečení': 500,
    'knihy': 200,
    'nábytek': 2000,
    'bydlení - nábytek': 2000,
    'doprava - automobily': 50000,
    'auto': 50000
  };
  
  const category = analysis.category.toLowerCase();
  return categoryPrices[category] || 1000;
};

/**
 * Generate product data for ad generation
 */
export const prepareProductData = (analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) => {
  const productTitle = 'productName' in analysis ? analysis.productName : analysis.title;
  const productPrice = calculateProductPrice(analysis);
  
  return {
    productName: productTitle,
    title: productTitle,
    description: analysis.description,
    category: analysis.category,
    condition: analysis.condition,
    price: productPrice,
    features: analysis.features,
    specifications: 'specifications' in analysis ? analysis.specifications : {},
    brand: 'brand' in analysis ? analysis.brand : undefined,
    color: 'color' in analysis ? analysis.color : undefined,
    material: 'material' in analysis ? analysis.material : undefined,
    size: 'size' in analysis ? analysis.size : undefined,
    images: 'images' in analysis ? analysis.images : []
  };
}; 