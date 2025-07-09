/**
 * Utility functions for parsing marketplace data
 */

/**
 * Parse product data from edge function response that might contain JSON strings
 */
export const parseProductData = (data: any): any => {
  if (!data) return null;
  
  try {
    if (typeof data === 'string') {
      // Try to parse as JSON
      const parsed = JSON.parse(data);
      console.log('Successfully parsed JSON data:', parsed);
      return parsed;
    }
    return data;
  } catch (error) {
    // If JSON parsing fails, check if it's a simple string value
    if (typeof data === 'string' && !data.startsWith('{') && !data.startsWith('[')) {
      console.log('Using string as simple product name:', data);
      return { title: data, productName: data };
    }
    console.warn('Failed to parse product data:', error, 'Data:', data);
    return null;
  }
};

/**
 * Extract product name with multiple fallback sources and robust JSON parsing
 */
export const extractProductName = (item: any): string => {
  // Try parsing various data sources that might contain JSON
  const dataSources = [
    item.productName,
    item.product_name,
    item.analysis?.productAnalysis,
    item.productAnalysis,
    (item as any).product_analysis
  ];
  
  // First try direct access to known fields
  const directSources = [
    item.analysis?.productAnalysis?.title,
    item.analysis?.productAnalysis?.productName,
    item.analysis?.productAnalysis?.name,
    (item as any).product_analysis?.title,
    (item as any).product_analysis?.productName,
    (item as any).product_analysis?.name
  ];
  
  for (const source of directSources) {
    if (source && typeof source === 'string' && source.trim() && source !== 'Neidentifikovaný produkt') {
      return source.trim();
    }
  }
  
  // Try parsing JSON sources
  for (const source of dataSources) {
    const parsed = parseProductData(source);
    if (parsed) {
      // Multiple property name variants (Czech/English)
      const possibleNames = [
        parsed.productName,
        parsed.title, 
        parsed.name,
        parsed.název,
        parsed.product_name,
        parsed.jmeno
      ];

      for (const name of possibleNames) {
        if (name && typeof name === 'string' && name.trim() && name !== 'Neidentifikovaný produkt') {
          console.log('Found product name:', name, 'from source:', source);
          return name.trim();
        }
      }
    }
  }
  
  // Last resort: try treating the data itself as a string
  for (const source of dataSources) {
    if (source && typeof source === 'string' && source.trim() && 
        !source.startsWith('{') && !source.startsWith('[') && 
        source !== 'Neidentifikovaný produkt') {
      return source.trim();
    }
  }

  return 'Neidentifikovaný produkt';
};

/**
 * Extract product description with fallbacks and JSON filtering
 */
export const extractProductDescription = (item: any): string => {
  // First try direct access to known fields
  const directSources = [
    item.analysis?.productAnalysis?.description,
    (item as any).product_analysis?.description,
    item.description
  ];
  
  for (const source of directSources) {
    if (source && typeof source === 'string' && source.trim()) {
      // Filter out JSON-like content
      if (!source.includes('{') && !source.includes('[') && source.length > 10) {
        return source.trim();
      }
    }
  }
  
  // Try parsing JSON sources
  const dataSources = [
    item.productName,
    item.product_name,
    item.analysis?.productAnalysis,
    item.productAnalysis,
    (item as any).product_analysis
  ];
  
  for (const source of dataSources) {
    const parsed = parseProductData(source);
    if (parsed) {
      const possibleDescriptions = [
        parsed.description,
        parsed.popis,
        parsed.desc,
        parsed.description_text
      ];

      for (const description of possibleDescriptions) {
        if (description && typeof description === 'string' && description.trim()) {
          // Filter out JSON-like content
          if (!description.includes('{') && !description.includes('[') && description.length > 10) {
            return description.trim();
          }
        }
      }
    }
  }

  return 'Popis není k dispozici';
};

/**
 * Extract first available image from analysis data
 */
export const extractProductImage = (item: any): string | null => {
  // Try direct access to known image fields
  const imageSources = [
    item.analysis?.productAnalysis?.images,
    (item as any).product_analysis?.images,
    item.images,
    item.productImages,
    item.uploadedImages
  ];
  
  for (const source of imageSources) {
    if (source && Array.isArray(source) && source.length > 0) {
      // Find first valid image URL
      for (const image of source) {
        if (typeof image === 'string' && image.trim()) {
          return image.trim();
        }
        if (image && typeof image === 'object' && image.url) {
          return image.url;
        }
      }
    }
  }
  
  // Try parsing JSON sources
  const dataSources = [
    item.productName,
    item.product_name,
    item.analysis?.productAnalysis,
    item.productAnalysis,
    (item as any).product_analysis
  ];
  
  for (const source of dataSources) {
    const parsed = parseProductData(source);
    if (parsed) {
      const possibleImages = [
        parsed.images,
        parsed.obrázky,
        parsed.pictures,
        parsed.photos,
        parsed.image_urls
      ];

      for (const imageArray of possibleImages) {
        if (imageArray && Array.isArray(imageArray) && imageArray.length > 0) {
          for (const image of imageArray) {
            if (typeof image === 'string' && image.trim()) {
              return image.trim();
            }
          }
        }
      }
    }
  }

  return null;
};

/**
 * Extract price from analysis data
 */
export const extractProductPrice = (item: any): number | null => {
  // Try direct access to known price fields
  const priceSources = [
    item.analysis?.productAnalysis?.price,
    item.analysis?.productAnalysis?.marketValue?.recommended,
    item.analysis?.productAnalysis?.marketValue?.min,
    (item as any).product_analysis?.price,
    (item as any).product_analysis?.marketValue?.recommended,
    item.price,
    item.productPrice
  ];
  
  for (const source of priceSources) {
    if (typeof source === 'number' && source > 0) {
      return source;
    }
  }
  
  // Try parsing JSON sources
  const dataSources = [
    item.productName,
    item.product_name,
    item.analysis?.productAnalysis,
    item.productAnalysis,
    (item as any).product_analysis
  ];
  
  for (const source of dataSources) {
    const parsed = parseProductData(source);
    if (parsed) {
      const possiblePrices = [
        parsed.price,
        parsed.cena,
        parsed.cost,
        parsed.amount,
        parsed.marketValue?.recommended,
        parsed.marketValue?.min
      ];

      for (const price of possiblePrices) {
        if (typeof price === 'number' && price > 0) {
          return price;
        }
        // Try parsing string numbers
        if (typeof price === 'string') {
          const numPrice = parseFloat(price.replace(/[^\d.,]/g, '').replace(',', '.'));
          if (!isNaN(numPrice) && numPrice > 0) {
            return numPrice;
          }
        }
      }
    }
  }

  return null;
}; 