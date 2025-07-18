import "jsr:@supabase/functions-js/edge-runtime.d.ts";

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
  confidence: number;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const formData: VehicleFormData = await req.json();
    
    // Validate required fields
    if (!formData.vehicleBasics || !formData.price || !formData.vehicleCondition) {
      throw new Error('Základní údaje o vozidle, cena a stav jsou povinné');
    }

    console.log('Processing advanced vehicle listing generation...');

    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
    if (!openRouterApiKey) {
      throw new Error('OpenRouter API key not configured');
    }

    // Step 1: Analyze images if provided
    let imageAnalysis: VehicleAnalysis | null = null;
    if (formData.productPhotos && formData.productPhotos.length > 0) {
      console.log('Analyzing vehicle images with AI vision...');
      imageAnalysis = await analyzeVehicleImages(formData.productPhotos, formData.vehicleBasics, openRouterApiKey);
    }

    // Step 2: Extract and enhance vehicle information
    const vehicleInfo = extractVehicleInfo(formData, imageAnalysis);

    // Step 3: Generate platform-specific listings
    const platformListings = await generatePlatformSpecificListings(formData, vehicleInfo, openRouterApiKey);

    // Step 4: Create final comprehensive content
    const finalContent = formatComprehensiveOutput(vehicleInfo, platformListings, imageAnalysis);

    console.log('Successfully generated comprehensive vehicle listings');

    // Return format expected by frontend
    return new Response(JSON.stringify({
      success: true,
      content: finalContent
    }), {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });

  } catch (error) {
    console.error('Vehicle listing generation error:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: error.message || 'Nepodařilo se vygenerovat inzeráty vozidel'
    }), {
      status: 500,
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'application/json' 
      }
    });
  }
});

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

// Extract and enhance vehicle information
function extractVehicleInfo(formData: VehicleFormData, imageAnalysis: VehicleAnalysis | null) {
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

// Generate platform-specific optimized listings
async function generatePlatformSpecificListings(formData: VehicleFormData, vehicleInfo: any, apiKey: string) {
  // Handle both string and array formats for targetPlatforms
  let targetPlatforms: string[];
  
  if (typeof formData.targetPlatforms === 'string') {
    // If it's a string, split by comma or use as single platform
    const platformString = formData.targetPlatforms as string;
    targetPlatforms = platformString.includes(',') 
      ? platformString.split(',').map(p => p.trim())
      : [platformString];
  } else if (Array.isArray(formData.targetPlatforms)) {
    targetPlatforms = formData.targetPlatforms;
  } else {
    // Default fallback
    targetPlatforms = ['sauto', 'tipcars', 'facebook'];
  }
  
  const listings: Record<string, any> = {};

  for (let i = 0; i < targetPlatforms.length; i++) {
    const platform = targetPlatforms[i];
    try {
      listings[platform] = await generatePlatformListing(platform, formData, vehicleInfo, apiKey);
      
      // Add delay between API calls to avoid rate limits (except for the last one)
      if (i < targetPlatforms.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    } catch (error) {
      console.error(`Error generating ${platform} listing:`, error);
      listings[platform] = {
        platform: platform,
        content: `Chyba při generování inzerátu pro ${platform}. Zkuste to prosím znovu.`,
        metadata: {
          charCount: 0,
          maxChars: 1000,
          audience: 'obecná',
          tone: 'informativní',
          error: true
        }
      };
    }
  }

  return listings;
}

// Generate platform-specific listing with expert automotive knowledge
async function generatePlatformListing(platform: string, formData: VehicleFormData, vehicleInfo: any, apiKey: string) {
  const platformSpecs = {
    'sauto': {
      name: 'Sauto.cz',
      audience: 'Seriózní auto-kupci, technicky orientovaní',
      style: 'Profesionální, detailní, důraz na technické parametry a historii',
      maxChars: 2000,
      keyElements: 'servisní kniha, STK/emise, původ vozidla, technické detaily, výbava',
      tone: 'expertní a důvěryhodný',
      callToAction: 'možnost prohlídky, zkušební jízda, servisní záznamy k nahlédnutí'
    },
    'tipcars': {
      name: 'TipCars.cz',
      audience: 'Praktičtí kupci hledající spolehlivé vozidlo',
      style: 'Přátelský profesionalismus, zaměření na hodnotu a praktičnost',
      maxChars: 1500,
      keyElements: 'spolehlivost, úspornost, praktičnost, bezpečnost, komfort',
      tone: 'přímočarý a hodnototvorný',
      callToAction: 'férové jednání, možnost financování, rychlé vyřízení'
    },
    'facebook': {
      name: 'Facebook Marketplace',
      audience: 'Lokální kupci, široká demografická skupina',
      style: 'Jasný, přímočarý, vizuálně orientovaný, důraz na cenu a stav',
      maxChars: 1000,
      keyElements: 'dobrá cena, perfektní stav, možnost prohlídky, lokální prodej',
      tone: 'přátelský a transparentní',
      callToAction: 'rychlý kontakt, možnost osobní prohlídky, flexibilní termíny'
    },
    'bazos': {
      name: 'Bazoš.cz',
      audience: 'Pragmatičtí kupci hledající dobrou cenu',
      style: 'Stručný, faktický, přímý k věci',
      maxChars: 800,
      keyElements: 'cena, základní stav, klíčové parametry',
      tone: 'věcný a transparentní',
      callToAction: 'kontakt, možnost prohlídky'
    }
  };

  const spec = platformSpecs[platform] || platformSpecs['facebook'];

  const prompt = `Vytvoř MAXIMÁLNĚ PRODEJNÍ inzerát pro ${spec.name} - expertní automotive copywriting.

=== INFORMACE O VOZIDLE ===
Vozidlo: ${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}
Cena: ${vehicleInfo.price} Kč
Stav: ${vehicleInfo.condition}
Typ: ${vehicleInfo.vehicleType}
${vehicleInfo.highlights.length > 0 ? `Výhody: ${vehicleInfo.highlights.join(', ')}` : ''}
${vehicleInfo.defects.length > 0 ? `Vady: ${vehicleInfo.defects.join(', ')}` : ''}
${vehicleInfo.sellingReason ? `Důvod prodeje: ${vehicleInfo.sellingReason}` : ''}
${vehicleInfo.urgency ? `Urgence: ${vehicleInfo.urgency}` : ''}
Fotografie: ${vehicleInfo.hasImages ? `${vehicleInfo.imageCount} kvalitních fotek` : 'ŽÁDNÉ - KRITICKÝ PROBLÉM!'}
${vehicleInfo.estimatedValue ? `AI odhad hodnoty: ${vehicleInfo.estimatedValue}` : ''}

=== PLATFORMA: ${spec.name.toUpperCase()} ===
Cílová skupina: ${spec.audience}
Styl: ${spec.style}
Limit: ${spec.maxChars} znaků
Klíčové prvky: ${spec.keyElements}
Ton: ${spec.tone}
Call-to-action: ${spec.callToAction}

=== AUTOMOTIVE COPYWRITING PRAVIDLA ===

📝 NADPIS (max 60 znaků):
- Začni značkou a modelem
- Přidej rok a klíčový parametr (motor/km/výbava)
- Použij silný hook (ZÁRUKA, SERVISNÍ KNIHA, VELMI ZACHOVALÉ)

🎯 ÚVODNÍ HOOK (1-2 věty):
- Silný emocionální začátek
- Zdůrazni největší výhodu
- Vyvolej touhu a naléhavost

🔧 TECHNICKÉ ÚDAJE:
- Motor, výkon, spotřeba
- Převodovka, pohon
- Emisní norma, STK/emise
- Kilometr, počet majitelů

⭐ VÝBAVA (relevantní pro cenu):
BEZPEČNOST: ABS, ESP, airbagy, asistenti
KOMFORT: klimatizace, vyhřívání, navigace, tempomaty
TECHNOLOGIE: handsfree, USB, parkovací kamery/senzory

📋 STAV & HISTORIE:
- Transparentní informace o stavu
- Servisní kniha/historie (pokud dobrá)
- Garáž/nehoda/původ
- Nekuřácké/mazlíčci

💰 CENOVÉ ARGUMENTY:
- Proč je cena férová/výhodná
- Co je v ceně zahrnuto
- Srovnání s konkurencí
- Možnost financování

📞 CALL-TO-ACTION:
- Jasná výzva k akci
- Kontaktní informace
- Možnost prohlídky
- Flexibilita v jednání

${vehicleInfo.hasImages ? '' : '🚨 KRITICKÉ VAROVÁNÍ: Bez fotek má inzerát 70% menší úspěšnost! Nutno doporučit okamžité dodání kvalitních fotografií!'}

=== VÝSTUPNÍ FORMÁT ===
Vrať mi přesně tento JSON:
{
  "title": "Poutavý titulek max 60 znaků",
  "description": "Kompletní popis inzerátu optimalizovaný pro platformu",
  "highlights": ["3-5 nejsilnějších prodejních argumentů"],
  "technicalSpecs": ["klíčové technické parametry pro platformu"],
  "priceJustification": "Proč je cena férová",
  "callToAction": "Konkrétní výzva k akci",
  "seoKeywords": ["klíčová slova pro vyhledávání"],
  "platformOptimization": "Specifické optimalizace pro ${spec.name}"
}

CÍLEM JE MAXIMALIZOVAT PRODEJNÍ POTENCIÁL INZERÁTU!`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://mai.cz',
      'X-Title': 'MAI.cz Automotive Sales Expert'
    },
    body: JSON.stringify({
      model: 'google/gemini-2.0-flash-001',
      messages: [{
        role: 'system',
        content: 'Jste TOP automotive sales copywriter s 15+ lety zkušeností v prodeji vozidel v České republice. Vaše inzeráty mají 5x vyšší conversion rate než konkurence. Specializujete se na psychology českých auto-kupců a znáte všechny auto portály do detailu.'
      }, {
        role: 'user',
        content: prompt
      }],
      temperature: 0.3,
      max_tokens: 2000
    })
  });

  if (!response.ok) {
    throw new Error(`Failed to generate ${platform} listing`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  return parsePlatformResponse(content, platform, spec, vehicleInfo);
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

// Advanced text analysis for vehicle information
function analyzeVehicleText(vehicleBasics: string) {
  const text = vehicleBasics.toLowerCase();
  
  // Comprehensive Czech automotive brands database
  const brands = {
    'škoda': 'Škoda', 'skoda': 'Škoda', 'octavia': 'Škoda', 'fabia': 'Škoda', 'superb': 'Škoda', 'rapid': 'Škoda', 'yeti': 'Škoda', 'kodiaq': 'Škoda',
    'bmw': 'BMW', 'mercedes': 'Mercedes-Benz', 'audi': 'Audi', 'volkswagen': 'Volkswagen', 'vw': 'Volkswagen', 'golf': 'Volkswagen', 'passat': 'Volkswagen',
    'ford': 'Ford', 'focus': 'Ford', 'mondeo': 'Ford', 'fiesta': 'Ford',
    'opel': 'Opel', 'astra': 'Opel', 'corsa': 'Opel', 'insignia': 'Opel',
    'peugeot': 'Peugeot', 'renault': 'Renault', 'clio': 'Renault', 'megane': 'Renault',
    'toyota': 'Toyota', 'yaris': 'Toyota', 'corolla': 'Toyota', 'avensis': 'Toyota',
    'honda': 'Honda', 'civic': 'Honda', 'accord': 'Honda', 'crv': 'Honda',
    'hyundai': 'Hyundai', 'i30': 'Hyundai', 'tucson': 'Hyundai',
    'kia': 'Kia', 'ceed': 'Kia', 'sportage': 'Kia',
    'mazda': 'Mazda', 'nissan': 'Nissan', 'qashqai': 'Nissan',
    'seat': 'SEAT', 'leon': 'SEAT', 'ibiza': 'SEAT',
    'fiat': 'Fiat', 'alfa romeo': 'Alfa Romeo', 'alfa': 'Alfa Romeo',
    'volvo': 'Volvo', 'saab': 'Saab', 'jaguar': 'Jaguar', 'land rover': 'Land Rover',
    'porsche': 'Porsche', 'mini': 'MINI'
  };
  
  const types = {
    'hatchback': 'Hatchback', 'sedan': 'Sedan', 'kombi': 'Kombi', 'suv': 'SUV',
    'pickup': 'Pickup', 'cabrio': 'Cabrio', 'cabriolet': 'Cabrio', 'coupe': 'Coupé', 'coupé': 'Coupé',
    'van': 'Van', 'mpv': 'MPV', 'crossover': 'Crossover', '4x4': 'SUV 4x4',
    'limuzína': 'Limuzína', 'limuzina': 'Limuzína'
  };
  
  let brand = 'Neznámá značka';
  let vehicleType = 'Osobní automobil';
  
  // Brand detection with priority for exact matches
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
  
  // Extract year (1990-2024)
  const yearMatch = vehicleBasics.match(/\b(19[9][0-9]|20[0-2][0-9])\b/);
  const year = yearMatch ? yearMatch[0] : '';
  
  // Extract model name (word after brand)
  const words = vehicleBasics.split(/\s+/);
  let model = '';
  
  for (let i = 0; i < words.length - 1; i++) {
    const word = words[i].toLowerCase();
    if (Object.keys(brands).includes(word)) {
      // Found brand, next words might be model
      const potentialModel = words.slice(i + 1, i + 3).join(' ');
      if (potentialModel.length > 0) {
        model = potentialModel;
        break;
      }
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
    highlights: ['Podle zadaných informací'],
    marketPosition: 'mainstream',
    confidence: 30
  };
}

// Format comprehensive output for frontend
function formatComprehensiveOutput(vehicleInfo: any, platformListings: any, imageAnalysis: VehicleAnalysis | null): string {
  let html = `<div class="automotive-listings-comprehensive">`;
  
  // Vehicle Overview with Professional Styling
  html += `<div class="vehicle-overview mb-8 bg-gradient-to-r from-blue-50 to-gray-50 dark:from-blue-900/20 dark:to-gray-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
    <h2 class="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-200 flex items-center gap-3">
      🚗 ${vehicleInfo.brand} ${vehicleInfo.model} ${vehicleInfo.year || ''}
      ${vehicleInfo.hasImages ? '<span class="text-green-600 text-sm">📸 S fotografiemi</span>' : '<span class="text-red-600 text-sm">⚠️ Bez fotografií</span>'}
    </h2>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
      <div class="bg-white dark:bg-gray-800 p-3 rounded-lg">
        <div class="font-semibold text-gray-600 dark:text-gray-400">Cena</div>
        <div class="text-lg font-bold text-green-600">${vehicleInfo.price} Kč</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-3 rounded-lg">
        <div class="font-semibold text-gray-600 dark:text-gray-400">Stav</div>
        <div class="text-lg font-bold">${vehicleInfo.condition}</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-3 rounded-lg">
        <div class="font-semibold text-gray-600 dark:text-gray-400">Typ</div>
        <div class="text-lg font-bold">${vehicleInfo.vehicleType}</div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-3 rounded-lg">
        <div class="font-semibold text-gray-600 dark:text-gray-400">Segment</div>
        <div class="text-lg font-bold capitalize">${vehicleInfo.marketPosition}</div>
      </div>
    </div>
  </div>`;
  
  // AI Image Analysis Results (if available)
  if (imageAnalysis && imageAnalysis.confidence > 50) {
    html += `<div class="ai-analysis mb-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800">
      <h3 class="text-xl font-bold mb-4 text-purple-800 dark:text-purple-200 flex items-center gap-2">
        🤖 AI Analýza fotografií
        <span class="text-sm bg-purple-100 dark:bg-purple-800 px-2 py-1 rounded-full">${imageAnalysis.confidence}% spolehlivost</span>
      </h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg">
          <h4 class="font-semibold mb-2 text-purple-700 dark:text-purple-300">Detekované informace</h4>
          <div class="space-y-2 text-sm">
            <div><strong>Vozidlo:</strong> ${imageAnalysis.brand} ${imageAnalysis.model}</div>
            <div><strong>Rok:</strong> ${imageAnalysis.year || 'Neurčen'}</div>
            <div><strong>Typ:</strong> ${imageAnalysis.vehicleType}</div>
            <div><strong>Hodnocení stavu:</strong> ${imageAnalysis.condition}</div>
            ${imageAnalysis.estimatedValue ? `<div><strong>Odhad hodnoty:</strong> ${imageAnalysis.estimatedValue}</div>` : ''}
          </div>
        </div>
        <div class="space-y-4">
          ${imageAnalysis.highlights.length > 0 ? `
            <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 class="font-semibold mb-2 text-green-700 dark:text-green-300">✅ Prodejní výhody</h4>
              <ul class="text-sm space-y-1">${imageAnalysis.highlights.map(h => `<li>• ${h}</li>`).join('')}</ul>
            </div>
          ` : ''}
          ${imageAnalysis.defects.length > 0 ? `
            <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <h4 class="font-semibold mb-2 text-red-700 dark:text-red-300">⚠️ Zjištěné nedostatky</h4>
              <ul class="text-sm space-y-1">${imageAnalysis.defects.map(d => `<li>• ${d}</li>`).join('')}</ul>
            </div>
          ` : ''}
        </div>
      </div>
    </div>`;
  }
  
  // Platform-specific listings with modern styling
  html += `<div class="platform-listings">
    <h3 class="text-xl font-bold mb-6 text-gray-800 dark:text-gray-200 flex items-center gap-2">
      📋 Optimalizované inzeráty pro jednotlivé platformy
    </h3>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">`;
  
  Object.entries(platformListings).forEach(([platform, listing]: [string, any]) => {
    const platformIcons = {
      'sauto': '🚗',
      'tipcars': '🏆', 
      'facebook': '📱',
      'bazos': '🔍'
    };
    
    const platformColors = {
      'sauto': 'from-blue-500 to-blue-600',
      'tipcars': 'from-orange-500 to-orange-600',
      'facebook': 'from-blue-600 to-blue-700',
      'bazos': 'from-gray-500 to-gray-600'
    };
    
    html += `<div class="platform-card bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
      <div class="bg-gradient-to-r ${platformColors[platform] || platformColors['facebook']} p-4">
        <h4 class="font-bold text-white flex items-center gap-2">
          ${platformIcons[platform] || '📝'} ${listing.platformName}
          <span class="text-xs bg-white/20 px-2 py-1 rounded-full">
            ${listing.metadata?.characterCount || 0}/${listing.metadata?.maxChars || 1000} znaků
          </span>
        </h4>
      </div>
      
      <div class="p-6 space-y-4">
        <div class="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <div class="font-semibold text-sm text-gray-600 dark:text-gray-400 mb-1">NADPIS</div>
          <div class="font-bold text-lg">${listing.title}</div>
        </div>
        
        <div>
          <div class="font-semibold text-sm text-gray-600 dark:text-gray-400 mb-2">POPIS INZERÁTU</div>
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-sm leading-relaxed whitespace-pre-line">${listing.description}</div>
        </div>
        
        ${listing.highlights?.length > 0 ? `
          <div>
            <div class="font-semibold text-sm text-gray-600 dark:text-gray-400 mb-2">KLÍČOVÉ VÝHODY</div>
            <div class="flex flex-wrap gap-2">
              ${listing.highlights.map(h => `<span class="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full text-xs">${h}</span>`).join('')}
            </div>
          </div>
        ` : ''}
        
        ${listing.technicalSpecs?.length > 0 ? `
          <div>
            <div class="font-semibold text-sm text-gray-600 dark:text-gray-400 mb-2">TECHNICKÉ ÚDAJE</div>
            <div class="text-sm text-gray-700 dark:text-gray-300">
              ${listing.technicalSpecs.join(' • ')}
            </div>
          </div>
        ` : ''}
        
        <div class="border-t pt-4">
          <div class="grid grid-cols-1 gap-3 text-sm">
            <div>
              <span class="font-semibold text-gray-600 dark:text-gray-400">Cenové zdůvodnění:</span>
              <span class="ml-2">${listing.priceJustification}</span>
            </div>
            <div>
              <span class="font-semibold text-gray-600 dark:text-gray-400">Call-to-action:</span>
              <span class="ml-2">${listing.callToAction}</span>
            </div>
          </div>
        </div>
        
        ${listing.seoKeywords?.length > 0 ? `
          <div class="border-t pt-3">
            <div class="font-semibold text-xs text-gray-500 dark:text-gray-400 mb-2">SEO klíčová slova</div>
            <div class="flex flex-wrap gap-1">
              ${listing.seoKeywords.map(keyword => `<span class="bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">#${keyword}</span>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>`;
  });
  
  html += `</div></div>`;
  
  // Professional recommendations section
  html += `<div class="recommendations mt-8 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800">
    <h3 class="text-xl font-bold mb-4 text-green-800 dark:text-green-200 flex items-center gap-2">
      💡 Profesionální doporučení pro maximální prodejní úspěch
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <h4 class="font-semibold text-green-700 dark:text-green-300">🎯 Optimalizace inzerátu</h4>
        <ul class="text-sm space-y-2 text-gray-700 dark:text-gray-300">
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Použijte všechny vygenerované inzeráty na příslušných platformách</li>
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Aktualizujte inzeráty pravidelně pro lepší viditelnost</li>
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Sledujte statistiky zobrazení a upravte podle výsledků</li>
          ${!vehicleInfo.hasImages ? '<li class="flex items-start gap-2"><span class="text-red-500">⚠️</span> <strong>KRITICKÉ:</strong> Bez fotografií má inzerát 70% menší úspěšnost!</li>' : ''}
        </ul>
      </div>
      <div class="space-y-3">
        <h4 class="font-semibold text-green-700 dark:text-green-300">📸 Fotografická doporučení</h4>
        <ul class="text-sm space-y-2 text-gray-700 dark:text-gray-300">
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Minimálně 8-12 kvalitních fotografií ze všech úhlů</li>
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Detailní snímky interiéru, motoru a výbavy</li>
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Fotografie v denním světle, čisté vozidlo</li>
          <li class="flex items-start gap-2"><span class="text-green-500">✓</span> Dokumentace servisní knihy a STK</li>
        </ul>
      </div>
    </div>
  </div>`;
  
  html += `</div>`;
  
  return html;
} 