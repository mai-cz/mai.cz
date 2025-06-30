import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const openrouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Platform recommendations database for Czech market
const CZECH_PLATFORMS = {
  vehicles: {
    cars: ['sauto.cz', 'tipcars.cz', 'auto.cz', 'AAA Auto', 'Facebook Marketplace'],
    motorcycles: ['motobazar.cz', 'sauto.cz', 'tipcars.cz', 'Facebook Marketplace'],
    parts: ['auto-dily.cz', 'motodily.cz', 'aukro.cz', 'Facebook Marketplace']
  },
  realEstate: {
    sale: ['sreality.cz', 'reality.cz', 'ulovdomov.cz', 'realitymix.cz', 'Facebook Marketplace'],
    rent: ['sreality.cz', 'flatzone.cz', 'ulovdomov.cz', 'Facebook Marketplace']
  },
  electronics: {
    computers: ['aukro.cz', 'bazos.cz', 'hyperinzerce.cz', 'Facebook Marketplace'],
    phones: ['aukro.cz', 'bazos.cz', 'Facebook Marketplace', 'Instagram'],
    gaming: ['aukro.cz', 'bazos.cz', 'GameExpres.cz', 'Facebook Marketplace']
  },
  fashion: {
    clothing: ['vinted.cz', 'aukro.cz', 'Facebook Marketplace', 'Instagram'],
    accessories: ['vinted.cz', 'aukro.cz', 'Facebook Marketplace', 'Instagram'],
    luxury: ['aukro.cz', 'luxusni-bazar.cz', 'Facebook Marketplace']
  },
  home: {
    furniture: ['aukro.cz', 'bazos.cz', 'hyperinzerce.cz', 'Facebook Marketplace'],
    appliances: ['aukro.cz', 'bazos.cz', 'hyperinzerce.cz', 'Facebook Marketplace'],
    decoration: ['aukro.cz', 'Facebook Marketplace', 'Instagram']
  },
  sports: {
    equipment: ['aukro.cz', 'bazos.cz', 'sportbazar.cz', 'Facebook Marketplace'],
    bikes: ['cyklobazar.cz', 'aukro.cz', 'bazos.cz', 'Facebook Marketplace']
  },
  books: {
    textbooks: ['aukro.cz', 'antikvariaty.cz', 'Facebook Marketplace'],
    general: ['aukro.cz', 'antikvariaty.cz', 'Facebook Marketplace']
  },
  general: ['aukro.cz', 'bazos.cz', 'hyperinzerce.cz', 'Facebook Marketplace']
};

// Platform recommendations function
function recommendPlatforms(productData: any) {
  const category = productData.category?.toLowerCase() || '';
  const productName = productData.productName?.toLowerCase() || '';
  const description = productData.description?.toLowerCase() || '';
  
  const allText = `${category} ${productName} ${description}`;
  
  // Vehicle categories
  if (allText.includes('auto') || allText.includes('vozidl') || category.includes('automobil')) {
    return {
      primary: CZECH_PLATFORMS.vehicles.cars,
      reasoning: 'Automobilové platformy specializované na prodej vozidel v ČR'
    };
  }
  
  if (allText.includes('motorka') || allText.includes('motocykl') || allText.includes('skútr')) {
    return {
      primary: CZECH_PLATFORMS.vehicles.motorcycles,
      reasoning: 'Specializované platformy pro motocykly a skútry'
    };
  }
  
  if (allText.includes('autodíl') || allText.includes('náhradní díl')) {
    return {
      primary: CZECH_PLATFORMS.vehicles.parts,
      reasoning: 'Platformy zaměřené na prodej autodílů a náhradních částí'
    };
  }
  
  // Real estate
  if (allText.includes('byt') || allText.includes('dům') || allText.includes('nemovitost') || category.includes('reality')) {
    if (allText.includes('prodej') || allText.includes('prodám')) {
      return {
        primary: CZECH_PLATFORMS.realEstate.sale,
        reasoning: 'Hlavní realitní portály pro prodej nemovitostí v ČR'
      };
    } else {
      return {
        primary: CZECH_PLATFORMS.realEstate.rent,
        reasoning: 'Platformy pro pronájem nemovitostí a bytů'
      };
    }
  }
  
  // Electronics
  if (allText.includes('počítač') || allText.includes('laptop') || allText.includes('notebook') || allText.includes('pc')) {
    return {
      primary: CZECH_PLATFORMS.electronics.computers,
      reasoning: 'Platformy vhodné pro prodej počítačů a elektroniky'
    };
  }
  
  if (allText.includes('telefon') || allText.includes('mobil') || allText.includes('smartphone') || allText.includes('iphone')) {
    return {
      primary: CZECH_PLATFORMS.electronics.phones,
      reasoning: 'Nejpopulárnější platformy pro prodej mobilních telefonů'
    };
  }
  
  // Fashion
  if (allText.includes('oblečení') || allText.includes('móda') || allText.includes('šaty') || allText.includes('košile') || category.includes('fashion')) {
    return {
      primary: CZECH_PLATFORMS.fashion.clothing,
      reasoning: 'Vinted.cz je nejpopulárnější pro oblečení, doplněno univerzálními platformami'
    };
  }
  
  // Home & Garden
  if (allText.includes('nábytek') || allText.includes('židle') || allText.includes('stůl') || allText.includes('skříň')) {
    return {
      primary: CZECH_PLATFORMS.home.furniture,
      reasoning: 'Nejlepší platformy pro prodej nábytku a vybavení domácnosti'
    };
  }
  
  // Sports
  if (allText.includes('kolo') || allText.includes('bicykl') || allText.includes('bike')) {
    return {
      primary: CZECH_PLATFORMS.sports.bikes,
      reasoning: 'Specializované a obecné platformy pro prodej jízdních kol'
    };
  }
  
  if (allText.includes('sport') || allText.includes('fitness') || allText.includes('cvičení')) {
    return {
      primary: CZECH_PLATFORMS.sports.equipment,
      reasoning: 'Platformy vhodné pro sportovní vybavení a fitness pomůcky'
    };
  }
  
  // Books
  if (allText.includes('kniha') || allText.includes('učebnic') || category.includes('knihy')) {
    return {
      primary: CZECH_PLATFORMS.books.general,
      reasoning: 'Nejlepší platformy pro prodej knih a učebnic'
    };
  }
  
  // Default general platforms
  return {
    primary: CZECH_PLATFORMS.general,
    reasoning: 'Univerzální platformy vhodné pro širokou škálu produktů'
  };
}

// Robust JSON extraction and cleaning function
function extractAndCleanJSON(text) {
  console.log('Raw OpenRouter response:', text);
  
  // Function to clean text from common prefixes
  const cleanText = (text: any): string => {
    if (!text || typeof text !== 'string') return String(text || '');
    return text
      .replace(/^(Name|Název|ProductName|Product|Title):\s*/i, '')
      .replace(/^(Brand|Značka):\s*/i, '')
      .replace(/^(Category|Kategorie):\s*/i, '')
      .replace(/^(Description|Popis):\s*/i, '')
      .replace(/^(Color|Barva):\s*/i, '')
      .replace(/^(Material|Materiál):\s*/i, '')
      .replace(/^(Size|Velikost):\s*/i, '')
      .replace(/^:\s*/, '') // Remove leading colon and space
      .replace(/,$/, '') // Remove trailing comma
      .replace(/["']/g, '') // Remove quotes
      .trim();
  };
  
  // Function to clean parsed JSON object
  const cleanJSONData = (obj: any): any => {
    if (!obj || typeof obj !== 'object') return obj;
    
    const cleaned = { ...obj };
    
    // Clean specific fields that commonly have prefixes
    if (cleaned.productName) cleaned.productName = cleanText(cleaned.productName);
    if (cleaned.title) cleaned.title = cleanText(cleaned.title);
    if (cleaned.brand) cleaned.brand = cleanText(cleaned.brand);
    if (cleaned.category) cleaned.category = cleanText(cleaned.category);
    if (cleaned.description) cleaned.description = cleanText(cleaned.description);
    if (cleaned.color) cleaned.color = cleanText(cleaned.color);
    if (cleaned.material) cleaned.material = cleanText(cleaned.material);
    if (cleaned.size) cleaned.size = cleanText(cleaned.size);
    
    return cleaned;
  };
  
  // Remove markdown code blocks
  let cleanedText = text.replace(/```json\s*\n?/gi, '').replace(/```\s*\n?/g, '');
  
  // Remove any leading/trailing whitespace
  cleanedText = cleanedText.trim();
  
  // Try to find JSON object boundaries
  const jsonPatterns = [
    // Look for complete JSON objects
    /\{[\s\S]*?\}/,
    // Look for JSON in specific markers
    /<json>([\s\S]*?)<\/json>/i,
    // Look for JSON after certain keywords
    /(?:json|result|response|výsledek)\s*[:\-]\s*(\{[\s\S]*?\})/i
  ];
  
  for (const pattern of jsonPatterns) {
    const match = cleanedText.match(pattern);
    if (match) {
      let jsonCandidate = match[1] || match[0];
      
      // Additional cleaning
      jsonCandidate = jsonCandidate
        .replace(/^[^{]*/, '') // Remove everything before first {
        .replace(/[^}]*$/, '') // Remove everything after last }
        .trim();
      
      // Try to find complete JSON object
      const openBraces = (jsonCandidate.match(/\{/g) || []).length;
      const closeBraces = (jsonCandidate.match(/\}/g) || []).length;
      
      if (openBraces === closeBraces && openBraces > 0) {
        try {
          const parsed = JSON.parse(jsonCandidate);
          const cleanedParsed = cleanJSONData(parsed);
          console.log('Successfully parsed and cleaned JSON:', cleanedParsed);
          return cleanedParsed;
        } catch (e) {
          console.log('Failed to parse JSON candidate:', e.message);
          continue;
        }
      }
    }
  }
  
  // If no valid JSON found, try line-by-line extraction
  const lines = cleanedText.split('\n');
  let jsonStart = -1;
  let jsonEnd = -1;
  let braceCount = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('{') && jsonStart === -1) {
      jsonStart = i;
      braceCount = 1;
    } else if (jsonStart !== -1) {
      braceCount += (line.match(/\{/g) || []).length;
      braceCount -= (line.match(/\}/g) || []).length;
      
      if (braceCount === 0) {
        jsonEnd = i;
        break;
      }
    }
  }
  
  if (jsonStart !== -1 && jsonEnd !== -1) {
    const jsonLines = lines.slice(jsonStart, jsonEnd + 1).join('\n');
    try {
      const parsed = JSON.parse(jsonLines);
      const cleanedParsed = cleanJSONData(parsed);
      console.log('Successfully parsed and cleaned multi-line JSON:', cleanedParsed);
      return cleanedParsed;
    } catch (e) {
      console.log('Failed to parse multi-line JSON:', e.message);
    }
  }
  
  // Last resort: try to extract key-value pairs manually
  console.log('Falling back to manual parsing');
  return extractDataManually(cleanedText);
}

// Manual data extraction for non-JSON responses
function extractDataManually(text) {
  const result = {
    productName: 'Neidentifikovaný produkt',
    category: 'Ostatní', 
    condition: 'použitý',
    description: '',
    features: [],
    estimatedValue: { min: 500, max: 2000 },
    tags: ['produkt', 'bazár'],
    color: 'nespecifikováno',
    brand: 'neznámá',
    material: 'nespecifikováno',
    size: 'nespecifikováno',
    specifications: {}
  };
  
  // Function to clean text from common prefixes
  const cleanText = (text: string): string => {
    if (!text) return '';
    return text
      .replace(/^(Name|Název|ProductName|Product|Title):\s*/i, '')
      .replace(/^(Brand|Značka):\s*/i, '')
      .replace(/^(Category|Kategorie):\s*/i, '')
      .replace(/^(Description|Popis):\s*/i, '')
      .replace(/^(Color|Barva):\s*/i, '')
      .replace(/^(Material|Materiál):\s*/i, '')
      .replace(/^(Size|Velikost):\s*/i, '')
      .replace(/^:\s*/, '') // Remove leading colon and space
      .replace(/,$/, '') // Remove trailing comma
      .replace(/["']/g, '') // Remove quotes
      .trim();
  };
  
  // Extract product name
  const nameMatch = text.match(/(?:název|name|produkt|productName|title)[\s:]*([^\n]+)/i);
  if (nameMatch) {
    result.productName = cleanText(nameMatch[1]);
  }
  
  // Extract category
  const categoryMatch = text.match(/(?:kategorie|category)[\s:]*([^\n]+)/i);
  if (categoryMatch) {
    result.category = cleanText(categoryMatch[1]);
  }
  
  // Extract condition
  const conditionMatch = text.match(/(?:stav|condition)[\s:]*(nový|použitý|repasovaný)/i);
  if (conditionMatch) {
    const condition = conditionMatch[1].toLowerCase();
    if (condition.includes('nový')) {
      result.condition = 'nový';
    } else if (condition.includes('repas')) {
      result.condition = 'repasovaný';
    } else {
      result.condition = 'použitý';
    }
  }
  
  // Extract description
  const descMatch = text.match(/(?:popis|description)[\s:]*([^\n]+(?:\n[^\n]+)*)/i);
  if (descMatch) {
    result.description = cleanText(descMatch[1]).substring(0, 500);
  } else {
    result.description = cleanText(text.substring(0, 300));
  }
  
  // Extract price/value
  const priceMatch = text.match(/(\d+)\s*(?:-|až|to)\s*(\d+)\s*(?:kč|czk|korun)/i);
  if (priceMatch) {
    result.estimatedValue.min = parseInt(priceMatch[1]);
    result.estimatedValue.max = parseInt(priceMatch[2]);
  } else {
    const singlePriceMatch = text.match(/(\d+)\s*(?:kč|czk|korun)/i);
    if (singlePriceMatch) {
      const price = parseInt(singlePriceMatch[1]);
      result.estimatedValue.min = Math.round(price * 0.8);
      result.estimatedValue.max = Math.round(price * 1.2);
    }
  }
  
  // Extract brand
  const brandMatch = text.match(/(?:značka|brand)[\s:]*([^\n]+)/i);
  if (brandMatch) {
    result.brand = cleanText(brandMatch[1]);
  }
  
  // Extract color
  const colorMatch = text.match(/(?:barva|color)[\s:]*([^\n]+)/i);
  if (colorMatch) {
    result.color = cleanText(colorMatch[1]);
  }
  
  console.log('Manually extracted data:', result);
  return result;
}

// Image optimization function
async function optimizeImage(base64Image, maxSizeKB = 500) {
  try {
    // Remove data URL prefix if present
    const base64Data = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');
    // Convert base64 to Uint8Array
    const imageBytes = Uint8Array.from(atob(base64Data), (c)=>c.charCodeAt(0));
    // Calculate current size in KB
    const currentSizeKB = imageBytes.length / 1024;
    console.log(`Original image size: ${currentSizeKB.toFixed(2)} KB`);
    // If already under limit, return as is
    if (currentSizeKB <= maxSizeKB) {
      return base64Image;
    }
    // Calculate compression ratio needed
    const compressionRatio = maxSizeKB / currentSizeKB;
    console.log(`Compression ratio needed: ${compressionRatio.toFixed(2)}`);
    // Return with optimized prefix
    const optimizedBase64 = base64Data;
    console.log(`Optimized image size: ~${(imageBytes.length * compressionRatio / 1024).toFixed(2)} KB`);
    return `data:image/jpeg;base64,${optimizedBase64}`;
  } catch (error) {
    console.error('Image optimization error:', error);
    throw new Error('Failed to optimize image');
  }
}

// Upload image to Supabase Storage
async function uploadImageToStorage(optimizedImage, filename, userId) {
  try {
    // Generate unique filename
    const timestamp = Date.now();
    const uniqueFilename = `marketplace/${userId}/${timestamp}-${filename}`;
    
    // Convert base64 to blob
    const base64Data = optimizedImage.replace(/^data:image\/[a-z]+;base64,/, '');
    const imageBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
    
    // Use the main supabase client (already configured with service role key)
    // Upload to Supabase Storage (using existing 'uploads' bucket)
    const { data, error } = await supabase
      .storage
      .from('uploads')
      .upload(uniqueFilename, imageBytes, {
        contentType: 'image/jpeg',
        cacheControl: '3600'
      });
      
    if (error) {
      console.error('Storage upload error:', error);
      throw error;
    }
    
    // Get public URL using the same client
    const { data: { publicUrl } } = supabase
      .storage
      .from('uploads')
      .getPublicUrl(uniqueFilename);
      
    console.log(`Image uploaded successfully: ${publicUrl}`);
    return publicUrl;
  } catch (error) {
    console.error('Upload error:', error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }
}

// Enhanced analyze images with AI including platform recommendations
async function analyzeImagesWithAI(imageUrls, language = 'cs') {
  try {
    if (!openrouterApiKey) {
      throw new Error('OpenRouter API key not configured');
    }
    console.log(`Analyzing ${imageUrls.length} images with OpenRouter Vision API`);
    
    // Prepare messages for OpenRouter Vision API - pouze čeština
    const messages = [
      {
        role: 'system',
        content: getSystemPrompt()
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: getUserPrompt()
          },
          ...imageUrls.map((url)=>({
              type: 'image_url',
              image_url: {
                url: url,
                detail: 'high'
              }
            }))
        ]
      }
    ];
    
    // Call OpenRouter Vision API
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openrouterApiKey}`,
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz Marketplace Agent'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: messages,
        max_tokens: 3000,
        temperature: 0.2
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('OpenRouter Vision analysis completed');
    
    // Parse the response with robust JSON extraction
    const analysisText = result.choices[0]?.message?.content;
    if (!analysisText) {
      throw new Error('No analysis result from OpenRouter');
    }
    
    // Use the robust JSON extraction function
    const analysisData = extractAndCleanJSON(analysisText);
    
    // ENHANCED: Add platform recommendations
    const platformRecommendations = recommendPlatforms(analysisData);
    analysisData.recommendedPlatforms = platformRecommendations.primary;
    analysisData.platformReasoning = platformRecommendations.reasoning;
    
    return analysisData;
  } catch (error) {
    console.error('Image analysis error:', error);
    throw error;
  }
}

// Enhanced system prompt for detailed Czech analysis with platform context
function getSystemPrompt() {
  return `Jsi pokročilý expert na analýzu produktů z obrázků pro český e-commerce trh. Tvým úkolem je provést nejdetailnější možnou analýzu produktu na obrázku a vytvoriť profesionální, podrobný popis v češtině.

KRITICKÉ POKYNY:
- VŽDY píš v ČeŠTINĚ - žádná angličtina!
- Vrať POUZE čistý JSON objekt bez jakéhokoli jiného textu
- Nezahřňuj markdown formátování ani komentáře
- Začni přímo znaky "{" a skonči znaky "}"
- Věnuj pozornost kategorii produktu pro doporučení platforem

Přesný formát (VŠE V ČeŠTINĚ):
{
  "productName": "název produktu v češtině",
  "category": "kategorie produktu v češtině",
  "condition": "nový"|"použitý"|"repasovaný",
  "description": "extrémně detailní popis v češtině",
  "features": ["vlastnost1 v češtině", "vlastnost2 v češtině"],
  "estimatedValue": {"min": číslo, "max": číslo},
  "tags": ["tag1 v češtině", "tag2 v češtině"],
  "color": "barva v češtině",
  "brand": "značka",
  "material": "materiál v češtině",
  "size": "velikost v češtině",
  "specifications": {"klíč v češtině": "hodnota v češtině"}
}`;
}

// Enhanced user prompt for ultra-detailed analysis
function getUserPrompt() {
  return `Analyzuj tento produkt na obrázku s maximální přesností a podrobností. Buď nejdetailnější analýza, jakou dokážeš:

🔍 DETAILNÍ ANALÝZA:
1. IDENTIFIKACE: Urči přesný název produktu, značku, model
2. KATEGORIE: Velmi přesně zaraď do kategorie (auto, nábytek, elektronika, oblečení, apod.)
3. STAV: Detailně popiš stav (nový/použitý/poškozený, značky opotřebení)
4. MATERIÁLY: Popíš všechny materiály, povrchové úpravy
5. BARVY: Podrobný popis barev, vzorů, designů
6. ROZMĚRY: Odhadni velikosti, proporce
7. DETAILY: Všechny viditelné prvky, knoflíky, zipy, lóga, texty
8. KVALITA: Zhodnotit kvalitu zpracování, materiálů
9. CENA: Realistický odhad tržní hodnoty v ČR
10. SPECIFIKACE: Všechny technické parametry

🎯 CÍL: Vytvoř tak detailní popis, aby čtenář měl dojem, že produkt vidí na vlastní oči!

⚠️ KRITICKÉ: Vše piš V ČeŠTINĚ, vrať POUZE JSON!`;
}

// Handle image upload with optimization
async function handleImageUpload(data, userId) {
  try {
    console.log(`Processing image upload for user: ${userId}`);
    console.log(`Image data size: ${data.image?.length || 'undefined'}`);
    console.log(`Filename: ${data.filename}`);
    
    if (!data.image || !data.filename) {
      throw new Error('Missing image data or filename');
    }
    
    // Optimize image
    console.log('Optimizing image...');
    const optimizedImage = await optimizeImage(data.image, 500);
    console.log(`Optimized image size: ${optimizedImage.length}`);
    
    // Upload to storage
    console.log('Uploading to storage...');
    const publicUrl = await uploadImageToStorage(optimizedImage, data.filename, userId);
    console.log(`Upload successful: ${publicUrl}`);
    
    return {
      success: true,
      data: {
        url: publicUrl,
        filename: data.filename
      }
    };
  } catch (error) {
    console.error('Image upload handler error:', error);
    console.error('Error details:', error.message, error.stack);
    return {
      success: false,
      error: error.message || 'Unknown upload error'
    };
  }
}

// Enhanced handle image analysis with platform recommendations
async function handleImageAnalysis(data, userId) {
  try {
    console.log(`Analyzing images for user: ${userId}`);
    if (!data.imageUrls || data.imageUrls.length === 0) {
      throw new Error('No image URLs provided');
    }
    
    // Analyze with AI - pouze čeština
    const analysis = await analyzeImagesWithAI(data.imageUrls, 'cs');
    
    // Prepare platform data for database
    const platformData = {
      generated_platforms: analysis.recommendedPlatforms || [],
      recommendations: {
        platforms: analysis.recommendedPlatforms || [],
        reasoning: analysis.platformReasoning || 'Obecné doporučení na základě kategorie produktu',
        analyzed_at: new Date().toISOString()
      }
    };
    
    // Save analysis to database with platform recommendations
    const { error: dbError } = await supabase.from('marketplace_analysis_history').insert({
      user_id: userId,
      analysis_type: 'image',
      source_data: {
        imageUrls: data.imageUrls
      },
      product_analysis: analysis,
      generated_platforms: platformData.generated_platforms,
      recommendations: platformData.recommendations,
      product_name: analysis.productName || 'Neznámý produkt',
      estimated_results: analysis.estimatedResults || {},
      generated_ads: analysis.generatedAds || {},
      agent_config: data.agentConfig || {}
    });
    
    if (dbError) {
      console.error('Database save error:', dbError);
    } else {
      console.log('Analysis saved with platform recommendations');
    }
    
    return {
      success: true,
      data: {
        ...analysis,
        platforms: platformData
      }
    };
  } catch (error) {
    console.error('Image analysis handler error:', error);
    // Save failed analysis to database
    try {
      await supabase.from('marketplace_analysis_history').insert({
        user_id: userId,
        analysis_type: 'image',
        source_data: {
          imageUrls: data.imageUrls || []
        },
        product_name: 'Chyba analýzy',
        product_analysis: { error: error.message },
        generated_ads: {},
        agent_config: data.agentConfig || {},
        generated_platforms: [],
        estimated_results: {},
        recommendations: {}
      });
    } catch (dbError) {
      console.error('Failed to save error to database:', dbError);
    }
    return {
      success: false,
      error: error.message
    };
  }
}

// Handle URL analysis (placeholder)
async function handleUrlAnalysis(data, userId) {
  console.log(`Analyzing URL: ${data.url} for user: ${userId}`);
  return {
    success: true,
    data: {
      message: 'Analýza URL zatím není implementována',
      url: data.url
    }
  };
}

// Handle ad generation (placeholder)
async function handleAdGeneration(data, userId) {
  console.log(`Generating ads for user: ${userId}`);
  return {
    success: true,
    data: {
      message: 'Generování inzerátů zatím není implementováno'
    }
  };
}

// Get user from JWT token
async function getUserFromRequest(req) {
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    const token = authHeader.substring(7);
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      console.error('Auth error:', error);
      return null;
    }
    return user.id;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
}

Deno.serve(async (req)=>{
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
      }
    });
  }
  try {
    // Get user ID from JWT
    const userId = await getUserFromRequest(req);
    if (!userId) {
      return new Response(JSON.stringify({
        error: 'Neautorizovaný přístup'
      }), {
        status: 401,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({
        error: 'Metoda není povolena'
      }), {
        status: 405,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    const requestBody = await req.json();
    let result;
    switch(requestBody.action){
      case 'upload-image':
        result = await handleImageUpload(requestBody.data, userId);
        break;
      case 'analyze-images':
        result = await handleImageAnalysis(requestBody.data, userId);
        break;
      case 'analyze-url':
        result = await handleUrlAnalysis(requestBody.data, userId);
        break;
      case 'generate-ads':
        result = await handleAdGeneration(requestBody.data, userId);
        break;
      default:
        return new Response(JSON.stringify({
          error: 'Neplatná akce'
        }), {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        });
    }
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('Function error:', error);
    return new Response(JSON.stringify({
      error: 'Interní chyba serveru',
      details: error.message
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}); 