import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

interface VehicleFormData {
  vehicleBasics: string;
  price: string;
  vehicleCondition: string;
  vehicleHighlights?: string;
  sellingReason?: string;
  targetPlatforms?: string[];
  urgency?: string;
  vehicleImages?: string[]; // Base64 encoded images
}

interface VehicleAnalysis {
  brand: string;
  model: string;
  year?: string;
  vehicleType: string;
  condition: string;
  defects: string[];
  highlights: string[];
  estimatedValue?: string;
  marketPosition: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Create authenticated Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Verify user authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header provided');
    }

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      console.error('Auth error:', authError);
      throw new Error('User not authenticated');
    }

    const formData = await req.json();
    
    // Validate required fields
    if (!formData.vehicleBasics || !formData.price || !formData.vehicleCondition) {
      throw new Error('Missing required fields: vehicleBasics, price, or vehicleCondition');
    }

    console.log('Processing vehicle listing request for user:', user.id);

    // Step 1: Analyze images if provided
    let imageAnalysis: VehicleAnalysis | null = null;
    if (formData.vehicleImages && formData.vehicleImages.length > 0) {
      console.log('Analyzing vehicle images...');
      imageAnalysis = await analyzeVehicleImages(formData.vehicleImages, formData.vehicleBasics);
    }

    // Step 2: Extract and enhance vehicle information
    const vehicleInfo = await extractVehicleInfo(formData, imageAnalysis);

    // Step 3: Generate platform-specific listings
    const listings = await generatePlatformListings(formData, vehicleInfo);

    // Step 4: Create comprehensive output
    const fullResult = {
      vehicleInfo,
      listings,
      imageAnalysis,
      metadata: {
        user_id: user.id,
        generation_timestamp: new Date().toISOString(),
        input_data: {
          vehicleBasics: formData.vehicleBasics,
          price: formData.price,
          condition: formData.vehicleCondition,
          platforms: formData.targetPlatforms,
          hasImages: !!(formData.vehicleImages && formData.vehicleImages.length > 0)
        }
      }
    };

    // Create formatted content for frontend display
    let displayContent = formatResultsForDisplay(fullResult);

    // Log to database
    const { error: insertError } = await supabaseClient
      .from('quick_function_generations')
      .insert({
        user_id: user.id,
        function_type: 'vehicle-listing',
        input_data: formData,
        output_data: fullResult,
        metadata: fullResult.metadata
      });

    if (insertError) {
      console.error('Failed to log generation:', insertError);
    }

    // Return format expected by frontend
    return new Response(JSON.stringify({
      success: true,
      content: displayContent,
      fullData: fullResult
    }), {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });

  } catch (error) {
    console.error('Vehicle listing generation error:', error);
    
    return new Response(JSON.stringify({
      error: 'Failed to generate vehicle listing',
      details: error.message
    }), {
      status: 500,
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });
  }
});

// Analyze vehicle images using AI vision
async function analyzeVehicleImages(images: string[], vehicleBasics: string): Promise<VehicleAnalysis> {
  const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
  if (!openRouterApiKey) {
    throw new Error('OpenRouter API key not configured');
  }

  // Take first image for analysis (main image)
  const mainImage = images[0];

  const prompt = `Proveď detailní analýzu tohoto vozidla na fotografii. Základní info: ${vehicleBasics}

Analyzuj a vrať JSON odpověď s těmito informacemi:
{
  "brand": "detekovaná značka",
  "model": "detekovaný model", 
  "year": "odhadnutý rok výroby",
  "vehicleType": "typ vozidla (sedan, hatchback, SUV, atd.)",
  "condition": "hodnocení stavu (výborný/dobrý/průměrný/špatný)",
  "defects": ["seznam viditelných vad a poškození"],
  "highlights": ["seznam pozitivních vlastností a výhod"],
  "estimatedValue": "odhad tržní hodnoty v Kč",
  "marketPosition": "pozice na trhu (prémiové/mainstream/ekonomické)"
}

Buď precizní, objektivní a zaměř se na faktické informace. Nepoužívaj marketingové fráze.`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${openRouterApiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://mai.cz',
      'X-Title': 'MAI.cz Vehicle Image Analysis'
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: mainImage } }
        ]
      }],
      temperature: 0.3,
      max_tokens: 1000
    })
  });

  if (!response.ok) {
    console.error('Image analysis failed:', await response.text());
    // Return fallback analysis
    return createFallbackAnalysis(vehicleBasics);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.warn('Failed to parse image analysis:', error);
  }

  return createFallbackAnalysis(vehicleBasics);
}

// Extract and enhance vehicle information
async function extractVehicleInfo(formData: VehicleFormData, imageAnalysis: VehicleAnalysis | null) {
  const textAnalysis = analyzeVehicleText(formData.vehicleBasics);
  
  return {
    brand: imageAnalysis?.brand || textAnalysis.brand,
    model: imageAnalysis?.model || textAnalysis.model,
    year: imageAnalysis?.year || textAnalysis.year,
    vehicleType: imageAnalysis?.vehicleType || textAnalysis.vehicleType,
    price: formData.price,
    condition: formData.vehicleCondition,
    highlights: [
      ...(imageAnalysis?.highlights || []),
      ...(formData.vehicleHighlights ? [formData.vehicleHighlights] : [])
    ],
    defects: imageAnalysis?.defects || [],
    sellingReason: formData.sellingReason,
    urgency: formData.urgency,
    marketPosition: imageAnalysis?.marketPosition || 'mainstream',
    estimatedValue: imageAnalysis?.estimatedValue
  };
}

// Generate platform-specific listings
async function generatePlatformListings(formData: VehicleFormData, vehicleInfo: any) {
  const platforms = formData.targetPlatforms || ['sauto', 'tipcars', 'facebook'];
  const listings: Record<string, any> = {};

  for (const platform of platforms) {
    listings[platform] = await generatePlatformListing(platform, formData, vehicleInfo);
  }

  return listings;
}

// Generate listing for specific platform
async function generatePlatformListing(platform: string, formData: VehicleFormData, vehicleInfo: any) {
  const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
  if (!openRouterApiKey) {
    throw new Error('OpenRouter API key not configured');
  }

  const prompt = createPlatformPrompt(platform, formData, vehicleInfo);

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${openRouterApiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://mai.cz',
      'X-Title': 'MAI.cz Vehicle Listing Generator'
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1500
    })
  });

  if (!response.ok) {
    throw new Error(`Failed to generate ${platform} listing`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  return parsePlatformResponse(content, platform, vehicleInfo);
}

// Create platform-specific prompts
function createPlatformPrompt(platform: string, formData: VehicleFormData, vehicleInfo: any): string {
  const baseInfo = `
Vozidlo: ${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}
Cena: ${formData.price} Kč
Stav: ${formData.vehicleCondition}
Výhody: ${vehicleInfo.highlights.join(', ')}
${vehicleInfo.defects.length > 0 ? `Vady: ${vehicleInfo.defects.join(', ')}` : ''}
${formData.sellingReason ? `Důvod prodeje: ${formData.sellingReason}` : ''}
`;

  const platformSpecs = {
    'sauto': {
      name: 'Sauto.cz',
      style: 'Profesionální, technicky orientovaný, důraz na specifikace a historii vozidla',
      maxLength: '2000 znaků',
      keywords: 'servisní kniha, STK, emise, spotřeba, výbava'
    },
    'tipcars': {
      name: 'TipCars.cz',
      style: 'Přátelský ale profesionální, zaměřený na praktické výhody',
      maxLength: '1500 znaků', 
      keywords: 'spolehlivost, úspornost, komfort, bezpečnost'
    },
    'facebook': {
      name: 'Facebook Marketplace',
      style: 'Přímočarý, jasný, důraz na hodnotu za peníze',
      maxLength: '1000 znaků',
      keywords: 'rychlý prodej, dobrá cena, možnost prohlídky'
    },
    'bazos': {
      name: 'Bazoš',
      style: 'Stručný, věcný, základní informace',
      maxLength: '800 znaků',
      keywords: 'stav, cena, kontakt'
    }
  };

  const spec = platformSpecs[platform] || platformSpecs['facebook'];

  return `Vytvoř precizní inzerát na prodej vozidla pro ${spec.name}.

${baseInfo}

Požadavky:
- Styl: ${spec.style}
- Maximální délka: ${spec.maxLength}
- Klíčová slova: ${spec.keywords}
- ŽÁDNÝ fluff, jenom fakta a hodnota
- Přímočarost a profesionalita
- Zaměření na prodej
- České automobilové termíny

Vrať JSON:
{
  "title": "Atraktivní titulek (max 60 znaků)",
  "description": "Hlavní popis inzerátu",
  "highlights": ["3-5 klíčových výhod"],
  "price_note": "Poznámka k ceně",
  "contact_note": "Instrukce pro kontakt",
  "tags": ["relevantní tagy pro platformu"]
}`;
}

// Parse platform response
function parsePlatformResponse(content: string, platform: string, vehicleInfo: any) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        platform,
        title: parsed.title,
        description: parsed.description,
        highlights: parsed.highlights || [],
        price_note: parsed.price_note,
        contact_note: parsed.contact_note,
        tags: parsed.tags || [],
        metadata: {
          vehicle_brand: vehicleInfo.brand,
          vehicle_model: vehicleInfo.model,
          price: vehicleInfo.price,
          condition: vehicleInfo.condition
        }
      };
    }
  } catch (error) {
    console.warn(`Failed to parse ${platform} response:`, error);
  }

  // Fallback structure
  return {
    platform,
    title: `${vehicleInfo.brand} ${vehicleInfo.model} - ${vehicleInfo.price} Kč`,
    description: content,
    highlights: vehicleInfo.highlights.slice(0, 3),
    price_note: `Cena: ${vehicleInfo.price} Kč`,
    contact_note: 'Kontakt pro více informací',
    tags: [vehicleInfo.brand.toLowerCase(), vehicleInfo.vehicleType.toLowerCase()],
    metadata: {
      vehicle_brand: vehicleInfo.brand,
      vehicle_model: vehicleInfo.model,
      price: vehicleInfo.price,
      condition: vehicleInfo.condition
    }
  };
}

// Text-based vehicle analysis fallback
function analyzeVehicleText(vehicleBasics: string) {
  const text = vehicleBasics.toLowerCase();
  
  // Czech automotive brands
  const brands = {
    'škoda': 'Škoda', 'skoda': 'Škoda', 'octavia': 'Škoda', 'fabia': 'Škoda', 'superb': 'Škoda',
    'bmw': 'BMW', 'mercedes': 'Mercedes-Benz', 'audi': 'Audi', 'volkswagen': 'Volkswagen', 'vw': 'Volkswagen',
    'ford': 'Ford', 'opel': 'Opel', 'peugeot': 'Peugeot', 'renault': 'Renault', 'toyota': 'Toyota',
    'honda': 'Honda', 'hyundai': 'Hyundai', 'kia': 'Kia', 'mazda': 'Mazda', 'nissan': 'Nissan'
  };
  
  const types = {
    'hatchback': 'Hatchback', 'sedan': 'Sedan', 'kombi': 'Kombi', 'suv': 'SUV',
    'pickup': 'Pickup', 'cabrio': 'Cabrio', 'coupe': 'Coupé', 'van': 'Van'
  };
  
  let brand = 'Neznámá značka';
  let vehicleType = 'Osobní auto';
  
  for (const [key, value] of Object.entries(brands)) {
    if (text.includes(key)) {
      brand = value;
      break;
    }
  }
  
  for (const [key, value] of Object.entries(types)) {
    if (text.includes(key)) {
      vehicleType = value;
      break;
    }
  }
  
  // Extract year
  const yearMatch = vehicleBasics.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? yearMatch[0] : '';
  
  // Extract model
  const words = vehicleBasics.split(' ');
  let model = '';
  if (words.length > 1) {
    const brandIndex = words.findIndex(word => 
      Object.values(brands).some(b => word.toLowerCase().includes(b.toLowerCase()))
    );
    if (brandIndex >= 0 && brandIndex < words.length - 1) {
      model = words.slice(brandIndex + 1, brandIndex + 3).join(' ');
    }
  }
  
  return {
    brand,
    model: model || 'Neznámý model',
    year,
    vehicleType
  };
}

// Fallback analysis when image analysis fails
function createFallbackAnalysis(vehicleBasics: string): VehicleAnalysis {
  const textAnalysis = analyzeVehicleText(vehicleBasics);
  
  return {
    brand: textAnalysis.brand,
    model: textAnalysis.model,
    year: textAnalysis.year,
    vehicleType: textAnalysis.vehicleType,
    condition: 'Podle popisu',
    defects: [],
    highlights: [],
    marketPosition: 'mainstream'
  };
}

// Format results for frontend display
function formatResultsForDisplay(results: any): string {
  const { vehicleInfo, listings, imageAnalysis } = results;
  
  let html = `<div class="vehicle-listing-results">`;
  
  // Vehicle Summary
  html += `<div class="vehicle-summary mb-6">
    <h2 class="text-xl font-bold mb-3">🚗 ${vehicleInfo.brand} ${vehicleInfo.model}</h2>
    <div class="grid grid-cols-2 gap-4 text-sm">
      <div><strong>Cena:</strong> ${vehicleInfo.price} Kč</div>
      <div><strong>Stav:</strong> ${vehicleInfo.condition}</div>
      <div><strong>Rok:</strong> ${vehicleInfo.year || 'Nezjištěn'}</div>
      <div><strong>Typ:</strong> ${vehicleInfo.vehicleType}</div>
    </div>
  </div>`;
  
  // Image Analysis Results (if available)
  if (imageAnalysis) {
    html += `<div class="image-analysis mb-6">
      <h3 class="text-lg font-semibold mb-2">📸 AI Analýza fotografií</h3>
      <div class="bg-blue-50 p-4 rounded-lg">
        <p><strong>Detekováno:</strong> ${imageAnalysis.brand} ${imageAnalysis.model}</p>
        <p><strong>Hodnocení stavu:</strong> ${imageAnalysis.condition}</p>
        ${imageAnalysis.estimatedValue ? `<p><strong>Odhad hodnoty:</strong> ${imageAnalysis.estimatedValue}</p>` : ''}
        ${imageAnalysis.highlights.length > 0 ? `<p><strong>Pozitiva:</strong> ${imageAnalysis.highlights.join(', ')}</p>` : ''}
        ${imageAnalysis.defects.length > 0 ? `<p><strong>Vady:</strong> ${imageAnalysis.defects.join(', ')}</p>` : ''}
      </div>
    </div>`;
  }
  
  // Platform-specific listings
  html += `<div class="platform-listings">
    <h3 class="text-lg font-semibold mb-4">📋 Inzeráty pro jednotlivé platformy</h3>
    <div class="space-y-6">`;
  
  Object.entries(listings).forEach(([platform, listing]: [string, any]) => {
    const platformNames = {
      'sauto': '🚗 Sauto.cz',
      'tipcars': '🏆 TipCars.cz', 
      'facebook': '📱 Facebook Marketplace',
      'bazos': '🔍 Bazoš.cz'
    };
    
    html += `<div class="platform-listing border rounded-lg p-4">
      <h4 class="font-semibold text-blue-600 mb-2">${platformNames[platform] || platform}</h4>
      <div class="mb-3">
        <strong>Titulek:</strong> ${listing.title}
      </div>
      <div class="mb-3">
        <strong>Popis:</strong><br>
        <div class="bg-gray-50 p-3 rounded text-sm">${listing.description}</div>
      </div>
      ${listing.highlights.length > 0 ? `
        <div class="mb-3">
          <strong>Klíčové výhody:</strong>
          <ul class="list-disc list-inside text-sm">${listing.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
        </div>
      ` : ''}
      <div class="text-sm text-gray-600">
        <p><strong>Cena:</strong> ${listing.price_note}</p>
        <p><strong>Kontakt:</strong> ${listing.contact_note}</p>
      </div>
    </div>`;
  });
  
  html += `</div></div>`;
  
  // Tips and recommendations
  html += `<div class="recommendations mt-6">
    <h3 class="text-lg font-semibold mb-2">💡 Doporučení pro prodej</h3>
    <div class="bg-green-50 p-4 rounded-lg text-sm">
      <ul class="list-disc list-inside space-y-1">
        <li>Použijte kvalitní fotografie ze všech úhlů</li>
        <li>Zdůrazněte servisní historii a pravidelnou údržbu</li>
        <li>Buďte transparentní ohledně vad a opotřebení</li>
        <li>Odpovídejte rychle na dotazy zájemců</li>
        <li>Nabídněte možnost prohlídky a zkušební jízdy</li>
      </ul>
    </div>
  </div>`;
  
  html += `</div>`;
  
  return html;
} 