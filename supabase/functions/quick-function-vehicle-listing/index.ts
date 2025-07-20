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
  productPhotos?: string[]; // Base64 encoded images
  vehicleImages?: FileList; // From form, won't be in JSON
  
  // Persistence options
  saveToDatabase?: boolean;
  listingId?: string; // For updating existing listing
}

interface VehicleAnalysis {
  brand: string;
  model: string;
  year: string;
  vehicleType: string;
  condition: string;
  defects: string[];
  highlights: string[];
  estimatedValue: string;
  marketPosition: string;
  confidence: number;
}

interface PlatformListing {
  platform: string;
  platformName: string;
  title: string;
  description: string;
  highlights: string[];
  technicalSpecs: string[];
  priceJustification: string;
  callToAction: string;
  seoKeywords: string[];
  platformOptimization: string;
  metadata: any;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get user from JWT token
    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    
    if (userError || !user) {
      throw new Error('Unauthorized');
    }

    const formData: VehicleFormData = await req.json();
    
    // Validate required fields
    if (!formData.vehicleBasics || !formData.price || !formData.vehicleCondition) {
      throw new Error('Základní údaje o vozidle, cena a stav jsou povinné');
    }

    console.log('Processing vehicle listing generation for user:', user.id);

    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
    if (!openRouterApiKey) {
      throw new Error('OpenRouter API key not configured');
    }

    // Step 1: Create or update database record if requested
    let listingId = formData.listingId;
    let savedListing = null;

    if (formData.saveToDatabase !== false) { // Default to true
      const vehicleData = extractVehicleInfo(formData);
      
      if (listingId) {
        // Update existing listing
        const { data: updatedListing, error: updateError } = await supabase
          .from('vehicle_listings')
          .update({
            ...vehicleData,
            updated_at: new Date().toISOString()
          })
          .eq('id', listingId)
          .eq('user_id', user.id)
          .select()
          .single();

        if (updateError) {
          console.error('Error updating listing:', updateError);
        } else {
          savedListing = updatedListing;
        }
      } else {
        // Create new listing
        const { data: newListing, error: insertError } = await supabase
          .from('vehicle_listings')
          .insert({
            user_id: user.id,
            ...vehicleData,
            status: 'draft'
          })
          .select()
          .single();

        if (insertError) {
          console.error('Error creating listing:', insertError);
        } else {
          savedListing = newListing;
          listingId = newListing.id;
        }
      }
    }

    // Step 2: Analyze images if provided
    let imageAnalysis: VehicleAnalysis | null = null;
    if (formData.productPhotos && formData.productPhotos.length > 0) {
      console.log('Analyzing vehicle images with AI vision...');
      imageAnalysis = await analyzeVehicleImages(formData.productPhotos, formData.vehicleBasics, openRouterApiKey);
    }

    // Step 3: Extract and enhance vehicle information
    const vehicleInfo = extractVehicleInfo(formData, imageAnalysis);

    // Step 4: Generate platform-specific listings
    const platformListings = await generatePlatformSpecificListings(formData, vehicleInfo, openRouterApiKey);

    // Step 5: Create final comprehensive content
    const finalContent = formatComprehensiveOutput(vehicleInfo, platformListings, imageAnalysis);

    // Step 6: Update database with generated content if we have a listing
    if (savedListing && listingId) {
      const generationMetadata = {
        model: 'google/gemini-2.0-flash-001',
        generated_at: new Date().toISOString(),
        platforms_generated: platformListings.length,
        has_image_analysis: !!imageAnalysis,
        image_count: formData.productPhotos?.length || 0
      };

      const { error: contentUpdateError } = await supabase
        .from('vehicle_listings')
        .update({
          platform_listings: platformListings,
          generated_content: finalContent,
          image_analysis: imageAnalysis,
          generation_metadata: generationMetadata,
          confidence_score: imageAnalysis?.confidence || 0,
          status: 'generated',
          updated_at: new Date().toISOString()
        })
        .eq('id', listingId)
        .eq('user_id', user.id);

      if (contentUpdateError) {
        console.error('Error updating listing content:', contentUpdateError);
      }
    }

    console.log('Successfully generated vehicle listing content');

    // Return format expected by frontend
    return new Response(JSON.stringify({
      success: true,
      content: finalContent,
      listingId: listingId,
      vehicleInfo: vehicleInfo,
      platformListings: platformListings,
      imageAnalysis: imageAnalysis
    }), {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });

  } catch (error) {
    console.error('Error in vehicle listing generation:', error);
    return new Response(JSON.stringify({
      success: false,
      error: error.message || 'Nepodařilo se vygenerovat inzerát'
    }), {
      status: 500,
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });
  }
});

// Extract vehicle info from form data
function extractVehicleInfo(formData: VehicleFormData, imageAnalysis?: VehicleAnalysis | null) {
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
      ...(formData.vehicleHighlights ? formData.vehicleHighlights.split(',').map(h => h.trim()) : [])
    ],
    defects: imageAnalysis?.defects || [],
    sellingReason: formData.sellingReason,
    urgency: formData.urgency,
    marketPosition: imageAnalysis?.marketPosition || 'mainstream',
    estimatedValue: imageAnalysis?.estimatedValue,
    hasImages: !!(formData.productPhotos && formData.productPhotos.length > 0),
    imageCount: formData.productPhotos?.length || 0,
    confidence: imageAnalysis?.confidence || 0
  };
}

// Parse vehicle basics text  
function analyzeVehicleText(vehicleBasics: string) {
  const parts = vehicleBasics.split(/[\s,]+/);
  return {
    brand: parts[0] || 'Neznámá značka',
    model: parts[1] || '',
    year: parts.find(part => /^\d{4}$/.test(part)) || '',
    vehicleType: 'osobní automobil'
  };
}

// Advanced AI Image Analysis for Vehicles
async function analyzeVehicleImages(images: string[], vehicleBasics: string, apiKey: string): Promise<VehicleAnalysis> {
  try {
    // Take first image for primary analysis
    const mainImage = images[0];

    const visionPrompt = `Proveď expertní automotive analýzu tohoto vozidla. Základní info: ${vehicleBasics}

AUTOMOTIVE EXPERT ANALÝZA - zaměř se na:

1. IDENTIFIKACE VOZIDLA:
- Přesná značka a model
- Odhad roku výroby (podle designu, světel, nárazníků)
- Typ karoserie (sedan, hatchback, kombi, SUV, cabrio, coupe)

2. STAV A KONDICE:
- Vizuální hodnocení laku (škrábance, rzi, poškození)
- Stav plastů a gum (vyblednutí, praskliny)
- Opotřebení pneumatik (pokud viditelné)
- Čistota a údržba (péče majitele)

3. VÝBAVA A DETAILY:
- Typ světlometů (halogen, xenon, LED)
- Ráfky (originál/aftermarket, materiál, stav)
- Viditelná výbava (GPS, kamera, senzory)
- Barva vozidla (originál/přelak)

4. TRŽNÍ POZICE:
- Segment vozidla (economy, mainstream, premium, luxury)
- Odhad stáří podle stylu
- Konkurenční výhody
- Investiční potenciál

5. PRODEJNÍ ASPEKTY:
- Atraktivita pro kupce
- Potenciální problémové oblasti
- Doporučení pro fotografování
- Marketingové výhody

Vrať detailní JSON odpověď:
{
  "brand": "detekovaná značka",
  "model": "detekovaný model",
  "year": "odhadnutý rok",
  "vehicleType": "typ karoserie",
  "condition": "hodnocení stavu 1-10",
  "defects": ["seznam viditelných vad"],
  "highlights": ["klíčové prodejní výhody"],
  "estimatedValue": "odhad tržní hodnoty",
  "marketPosition": "tržní segment",
  "confidence": 85
}

Buď maximálně přesný a faktický. Zaměř se na informace důležité pro prodej.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'MAI.cz Automotive AI Expert'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [{
          role: 'user',
          content: [
            { type: 'text', text: visionPrompt },
            { type: 'image_url', image_url: { url: mainImage } }
          ]
        }],
        temperature: 0.2,
        max_tokens: 1500
      })
    });

    if (!response.ok) {
      console.error('Image analysis failed:', await response.text());
      return createFallbackAnalysis(vehicleBasics);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        return {
          ...analysis,
          confidence: analysis.confidence || 85
        };
      }
    } catch (error) {
      console.warn('Failed to parse image analysis:', error);
    }

    return createFallbackAnalysis(vehicleBasics);
  } catch (error) {
    console.error('Image analysis error:', error);
    return createFallbackAnalysis(vehicleBasics);
  }
}

// Create fallback analysis when AI analysis fails
function createFallbackAnalysis(vehicleBasics: string): VehicleAnalysis {
  const textAnalysis = analyzeVehicleText(vehicleBasics);
  return {
    brand: textAnalysis.brand,
    model: textAnalysis.model,
    year: textAnalysis.year,
    vehicleType: textAnalysis.vehicleType,
    condition: 'dobrý stav',
    defects: [],
    highlights: ['kompletní servisní historie', 'bez nehod'],
    estimatedValue: 'dle aktuální tržní ceny',
    marketPosition: 'mainstream',
    confidence: 50
  };
}

// Generate platform-specific listings
async function generatePlatformSpecificListings(formData: VehicleFormData, vehicleInfo: any, apiKey: string) {
  const platforms = formData.targetPlatforms || ['sauto', 'bazos', 'facebook'];
  const listings: PlatformListing[] = [];

  // Define platform specifications
  const platformSpecs = {
    'sauto': {
      name: 'Sauto.cz',
      maxChars: 2000,
      style: 'automotive_professional',
      focus: 'technical_specs'
    },
    'bazos': {
      name: 'Bazoš.cz',
      maxChars: 1500,
      style: 'conversational',
      focus: 'value_price'
    },
    'facebook': {
      name: 'Facebook Marketplace',
      maxChars: 1000,
      style: 'social_friendly',
      focus: 'visual_appeal'
    },
    'sbazar': {
      name: 'Sbazar.cz',
      maxChars: 1200,
      style: 'practical',
      focus: 'quick_sale'
    },
    'tipcars': {
      name: 'TipCars.com',
      maxChars: 1800,
      style: 'premium',
      focus: 'quality_features'
    }
  };

  for (const platform of platforms) {
    const spec = platformSpecs[platform as keyof typeof platformSpecs];
    if (!spec) continue;

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Rate limiting
      
      const platformListing = await generateSinglePlatformListing(vehicleInfo, platform, spec, apiKey);
      if (platformListing) {
        listings.push(platformListing);
      }
    } catch (error) {
      console.error(`Error generating ${platform} listing:`, error);
    }
  }

  return listings;
}

// Generate single platform listing
async function generateSinglePlatformListing(vehicleInfo: any, platform: string, spec: any, apiKey: string) {
  const systemPrompt = `Jsi expert na automotive inzeráty pro platformu ${spec.name}. 
Vytvoř profesionální, přesvědčivý inzerát optimalizovaný pro ${platform}.

SPECIFIKACE PLATFORMY:
- Název: ${spec.name}
- Max. znaků: ${spec.maxChars}
- Styl: ${spec.style}
- Zaměření: ${spec.focus}

POKYNY:
1. Vytvoř atraktivní titulek (max 80 znaků)
2. Napiš podrobný popis (respektuj limit znaků)
3. Zdůrazni klíčové výhody
4. Včetně technických specifikací
5. Odůvodni cenu
6. Přidej výzvu k akci
7. SEO klíčová slova pro vyhledávání

Vrať odpověď ve formátu JSON:
{
  "title": "Atraktivní titulek",
  "description": "Detailní popis vozidla",
  "highlights": ["klíčové výhody"],
  "technicalSpecs": ["technické údaje"],
  "priceJustification": "odůvodnění ceny",
  "callToAction": "výzva k akci",
  "seoKeywords": ["klíčová slova"]
}`;

  const userPrompt = `INFORMACE O VOZIDLE:
Značka: ${vehicleInfo.brand}
Model: ${vehicleInfo.model}
Rok: ${vehicleInfo.year}
Typ: ${vehicleInfo.vehicleType}
Cena: ${vehicleInfo.price}
Stav: ${vehicleInfo.condition}
Výhody: ${vehicleInfo.highlights.join(', ')}
Důvod prodeje: ${vehicleInfo.sellingReason || 'Neuvedeno'}
Naléhavost: ${vehicleInfo.urgency || 'Běžná'}
${vehicleInfo.defects?.length ? `Vady: ${vehicleInfo.defects.join(', ')}` : ''}
${vehicleInfo.hasImages ? `Má ${vehicleInfo.imageCount} fotografií` : 'Bez fotografií'}

Vytvoř optimalizovaný inzerát pro ${spec.name}.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'MAI.cz Automotive Listing Generator'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error(`Platform generation failed: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    return parsePlatformResponse(content, platform, spec, vehicleInfo);
  } catch (error) {
    console.error(`Error generating ${platform} listing:`, error);
    return null;
  }
}

// Parse and structure platform response
function parsePlatformResponse(content: string, platform: string, spec: any, vehicleInfo: any) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        platform,
        platformName: spec.name,
        ...parsed,
        metadata: {
          characterCount: parsed.description?.length || 0,
          maxChars: spec.maxChars,
          optimization: spec.name,
          vehicleInfo: {
            brand: vehicleInfo.brand,
            model: vehicleInfo.model,
            price: vehicleInfo.price,
            hasImages: vehicleInfo.hasImages
          }
        }
      };
    }
  } catch (error) {
    console.warn(`Failed to parse ${platform} response:`, error);
  }

  // Fallback structure
  return {
    platform,
    platformName: spec.name,
    title: `${vehicleInfo.brand} ${vehicleInfo.model} - ${vehicleInfo.price} Kč`,
    description: content,
    highlights: vehicleInfo.highlights.slice(0, 3),
    technicalSpecs: ['Motor, převodovka, spotřeba dle popisu'],
    priceJustification: `Cena: ${vehicleInfo.price} Kč`,
    callToAction: 'Kontakt pro více informací a prohlídku',
    seoKeywords: [vehicleInfo.brand.toLowerCase(), vehicleInfo.vehicleType.toLowerCase()],
    platformOptimization: `Optimalizováno pro ${spec.name}`,
    metadata: {
      characterCount: content.length,
      maxChars: spec.maxChars,
      optimization: spec.name,
      vehicleInfo: {
        brand: vehicleInfo.brand,
        model: vehicleInfo.model,
        price: vehicleInfo.price,
        hasImages: vehicleInfo.hasImages
      }
    }
  };
}

// Format comprehensive HTML output
function formatComprehensiveOutput(vehicleInfo: any, platformListings: PlatformListing[], imageAnalysis: VehicleAnalysis | null) {
  let html = `<div class="vehicle-listing-results space-y-8">`;
  
  // Vehicle Overview Section
  html += `
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h2 class="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">🚗 Přehled vozidla</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Vozidlo</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Cena</p>
          <p class="font-semibold text-green-600 dark:text-green-400">${vehicleInfo.price}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Stav</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.condition}</p>
        </div>
        <div>
          <p class="text-sm text-slate-600 dark:text-slate-400">Typ</p>
          <p class="font-semibold text-slate-900 dark:text-slate-100">${vehicleInfo.vehicleType}</p>
        </div>
      </div>
    </div>
  `;

  // Image Analysis Section (if available)
  if (imageAnalysis && imageAnalysis.confidence > 60) {
    html += `
      <div class="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
        <h2 class="text-2xl font-bold mb-4 text-purple-900 dark:text-purple-100">🔍 AI Analýza fotografií</h2>
        <div class="space-y-4">
          <div>
            <p class="text-sm text-slate-600 dark:text-slate-400">Spolehlivost analýzy</p>
            <div class="flex items-center gap-2">
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-purple-600 h-2 rounded-full transition-all duration-300" style="width: ${imageAnalysis.confidence}%"></div>
              </div>
              <span class="text-sm font-medium text-slate-900 dark:text-slate-100">${imageAnalysis.confidence}%</span>
            </div>
          </div>
          ${imageAnalysis.highlights.length > 0 ? `
            <div>
              <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Zjištěné výhody</p>
              <div class="flex flex-wrap gap-2">
                ${imageAnalysis.highlights.map(highlight => 
                  `<span class="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded text-sm">${highlight}</span>`
                ).join('')}
              </div>
            </div>
          ` : ''}
          ${imageAnalysis.defects.length > 0 ? `
            <div>
              <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Zjištěné nedostatky</p>
              <div class="flex flex-wrap gap-2">
                ${imageAnalysis.defects.map(defect => 
                  `<span class="bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 px-2 py-1 rounded text-sm">${defect}</span>`
                ).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // Platform Listings Section
  html += `
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100">📋 Inzeráty pro jednotlivé platformy</h2>
      <div class="grid gap-6">
  `;

  platformListings.forEach((listing, index) => {
    const platformColors = {
      'sauto': 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800',
      'bazos': 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800',
      'facebook': 'from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 border-indigo-200 dark:border-indigo-800',
      'sbazar': 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800',
      'tipcars': 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800'
    };

    const colorClass = platformColors[listing.platform as keyof typeof platformColors] || 'from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-gray-200 dark:border-gray-800';

    html += `
      <div class="relative bg-gradient-to-r ${colorClass} p-6 rounded-lg border">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100">${listing.platformName}</h3>
          <button 
            data-platform="${listing.platform}"
            data-listing='${JSON.stringify(listing).replace(/'/g, '&apos;')}'
            class="preview-listing-btn bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            👁️ Náhled
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-semibold text-slate-800 dark:text-slate-200 mb-2">📝 Titulek</h4>
            <p class="bg-white/60 dark:bg-black/20 p-3 rounded border text-slate-900 dark:text-slate-100">${listing.title}</p>
          </div>
          
          <div>
            <h4 class="font-semibold text-slate-800 dark:text-slate-200 mb-2">📄 Popis</h4>
            <div class="bg-white/60 dark:bg-black/20 p-3 rounded border max-h-32 overflow-y-auto text-slate-900 dark:text-slate-100">
              ${listing.description.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          ${listing.highlights && listing.highlights.length > 0 ? `
            <div>
              <h4 class="font-semibold text-slate-800 dark:text-slate-200 mb-2">✨ Klíčové výhody</h4>
              <div class="flex flex-wrap gap-2">
                ${listing.highlights.map(highlight => 
                  `<span class="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded text-sm">${highlight}</span>`
                ).join('')}
              </div>
            </div>
          ` : ''}
          
          <div class="text-xs text-slate-600 dark:text-slate-400">
            Délka: ${listing.metadata.characterCount}/${listing.metadata.maxChars} znaków | Optimalizováno pro ${listing.platformName}
          </div>
        </div>
      </div>
    `;
  });

  html += `
      </div>
    </div>
  </div>`;

  return html;
} 