import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

interface ImageGenerationRequest {
  business_context: string;
  industry: string;
  style: string;
  required_images: {
    hero: number;
    features: number;
    about: number;
    gallery: number;
  };
  generation_id: string;
  user_id: string;
}

interface ImagePurpose {
  type: 'hero' | 'feature' | 'about' | 'gallery';
  aspect_ratio: '16:9' | '1:1' | '4:3';
  description: string;
  specific_context?: string; // Konkrétní kontext pro tento obrázek
}

interface GeneratedImage {
  url: string;
  type: 'hero' | 'feature' | 'about' | 'gallery';
  aspect_ratio: string;
  prompt_used: string;
}

interface BusinessAnalysis {
  business_name: string;
  industry: string;
  services: string[];
  unique_selling_points: string[];
  target_audience: string;
  brand_personality: string;
  key_features: string[];
  location?: string;
  team_description?: string;
  visual_style_hints?: string;
  specific_products?: string[];
  company_values?: string[];
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const request: ImageGenerationRequest = await req.json();
    
    console.log(`🖼️ Generating images for ${request.generation_id}:`, request.required_images);
    
    // === KROK 1: ANALÝZA BUSINESS CONTEXTU POMOCÍ AI ===
    console.log('🧠 Analyzing business context with AI...');
    const businessAnalysis = await analyzeBusinessWithAI(request.business_context);
    console.log('✅ Business analysis:', businessAnalysis);
    
    // === KROK 2: VYTVOŘENÍ PERSONALIZOVANÝCH IMAGE PURPOSES ===
    const imagePurposes: ImagePurpose[] = [];
    
    // Hero images - personalizované pro hlavní vizuál firmy
    for (let i = 0; i < request.required_images.hero; i++) {
      imagePurposes.push({
        type: 'hero',
        aspect_ratio: '16:9',
        description: `Hero banner for ${businessAnalysis.business_name}`,
        specific_context: `${businessAnalysis.business_name}, ${businessAnalysis.industry}, ${businessAnalysis.unique_selling_points[0] || 'professional business'}`
      });
    }
    
    // Feature images - každá feature má svůj specifický kontext
    const features = businessAnalysis.key_features.slice(0, request.required_images.features);
    for (let i = 0; i < request.required_images.features; i++) {
      const feature = features[i] || businessAnalysis.services[i] || `Service ${i + 1}`;
      imagePurposes.push({
        type: 'feature',
        aspect_ratio: '1:1',
        description: `Feature: ${feature}`,
        specific_context: `${feature} for ${businessAnalysis.business_name}, ${businessAnalysis.industry}`
      });
    }
    
    // About image - personalizovaný pro tým/firmu
    if (request.required_images.about > 0) {
      imagePurposes.push({
        type: 'about',
        aspect_ratio: '4:3',
        description: `Team photo for ${businessAnalysis.business_name}`,
        specific_context: `${businessAnalysis.team_description || 'Professional team'} at ${businessAnalysis.business_name}, ${businessAnalysis.industry}${businessAnalysis.location ? `, ${businessAnalysis.location}` : ''}`
      });
    }
    
    // Gallery images - showcase různých aspektů businessu
    for (let i = 0; i < request.required_images.gallery; i++) {
      const service = businessAnalysis.services[i] || businessAnalysis.key_features[i] || `Portfolio item ${i + 1}`;
      imagePurposes.push({
        type: 'gallery',
        aspect_ratio: '16:9',
        description: `Gallery: ${service}`,
        specific_context: `${service} by ${businessAnalysis.business_name}, ${businessAnalysis.industry}, professional showcase`
      });
    }
    
    console.log(`📸 Total images to generate: ${imagePurposes.length}`);
    
    // Generuj všechny obrázky paralelně
    const imagePromises = imagePurposes.map((purpose, index) => 
      generateImage(purpose, request, index + 1)
    );
    
    const results = await Promise.all(imagePromises);
    const successfulImages = results.filter(img => img !== null);
    
    console.log(`✅ Successfully generated ${successfulImages.length}/${imagePurposes.length} images`);
    
    return new Response(
      JSON.stringify({
        success: true,
        images: successfulImages,
        total_generated: successfulImages.length,
        total_requested: imagePurposes.length
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
    
  } catch (error: any) {
    console.error('❌ Image generation error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

// Generování jednoho obrázku pomocí fal.ai Flux Pro v1.1
async function generateImage(
  purpose: ImagePurpose,
  request: ImageGenerationRequest,
  variantIndex: number
): Promise<GeneratedImage | null> {
  try {
    const FAL_API_KEY = Deno.env.get('FAL_API_KEY');
    if (!FAL_API_KEY) {
      console.error('❌ FAL_API_KEY not configured');
      return null;
    }
    
    const prompt = buildImagePrompt(purpose, request);
    console.log(`🎨 Generating image ${variantIndex}: ${prompt.substring(0, 100)}...`);
    
    // Volání fal.ai Flux Pro v1.1 (stejný pattern jako v ai-agent-grafik)
    const response = await fetch('https://fal.run/fal-ai/flux-pro/v1.1', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        image_size: purpose.aspect_ratio === '16:9' ? 'landscape_16_9' : 
                    purpose.aspect_ratio === '1:1' ? 'square' : 'portrait_4_3',
        num_inference_steps: 28,
        guidance_scale: 3.5,
        num_images: 1,
        enable_safety_checker: true,
        output_format: 'jpeg',
        sync_mode: true
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ FAL.ai error for variant ${variantIndex}:`, response.status, errorText);
      return null;
    }

    const result = await response.json();
    const imageUrl = result.images?.[0]?.url || result.url;
    
    if (!imageUrl) {
      console.error('❌ No image URL in FAL.ai response:', result);
      return null;
    }
    
    // Upload do Supabase Storage
    const storedUrl = await uploadImageToStorage(
      imageUrl, 
      `webare_${request.generation_id}_${purpose.type}_${variantIndex}.jpg`
    );
    
    if (!storedUrl) {
      console.error(`❌ Failed to upload image ${variantIndex} to storage`);
      return null;
    }
    
    console.log(`✅ Image ${variantIndex} generated and stored: ${storedUrl}`);
    
    return {
      url: storedUrl,
      type: purpose.type,
      aspect_ratio: purpose.aspect_ratio,
      prompt_used: prompt
    };
    
  } catch (error) {
    console.error(`❌ Error generating image ${variantIndex}:`, error);
    return null;
  }
}

// Upload obrázku do Supabase Storage
async function uploadImageToStorage(
  imageUrl: string, 
  fileName: string
): Promise<string | null> {
  try {
    // Download image from FAL.ai
    const response = await fetch(imageUrl);
    if (!response.ok) {
      console.error(`❌ Failed to download image: ${response.status}`);
      return null;
    }
    
    const imageBuffer = await response.arrayBuffer();
    const bytes = new Uint8Array(imageBuffer);
    
    const timestamp = Date.now();
    const uniqueFileName = `webare-images/${timestamp}_${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('public-images')
      .upload(uniqueFileName, bytes, {
        contentType: 'image/jpeg',
        cacheControl: '3600'
      });
    
    if (error) {
      console.error('❌ Storage upload error:', error);
      return null;
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('public-images')
      .getPublicUrl(uniqueFileName);
    
    return urlData?.publicUrl || null;
    
  } catch (error) {
    console.error('❌ Error uploading to storage:', error);
    return null;
  }
}

// === AI ANALÝZA BUSINESS CONTEXTU ===
async function analyzeBusinessWithAI(businessContext: string): Promise<BusinessAnalysis> {
  try {
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      console.warn('⚠️ OPENROUTER_API_KEY not configured, using fallback analysis');
      return fallbackBusinessAnalysis(businessContext);
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webare Image Generator'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-exp:free',
        messages: [
          {
            role: 'system',
            content: 'Jsi expert na analýzu business informací pro generování personalizovaných obrázků. Tvým úkolem je extrahovat KONKRÉTNÍ, SPECIFICKÉ informace o firmě - ne generic popisy! Vrať POUZE validní JSON.'
          },
          {
            role: 'user',
            content: `Analyzuj tento business kontext a extrahuj KONKRÉTNÍ informace pro generování personalizovaných obrázků:\n\n${businessContext}\n\n🎯 KRITICKÉ: Extrahuj SKUTEČNÉ, SPECIFICKÉ informace z textu, NE generic placeholder!\n\nVrať JSON:\n{\n  "business_name": "PŘESNÝ název firmy z textu",\n  "industry": "tech/restaurant/legal/healthcare/retail/finance/realestate/fitness/beauty/automotive/consulting/business",\n  "services": [\n    "KONKRÉTNÍ služba 1 (např. 'Vývoj mobilních aplikací', 'Poradenství v oblasti kybernetické bezpečnosti')",\n    "KONKRÉTNÍ služba 2",\n    "KONKRÉTNÍ služba 3"\n  ],\n  "unique_selling_points": [\n    "SPECIFICKÝ USP 1 (např. '15 let zkušeností', 'Certifikovaní odborníci', 'Nejrychlejší dodávka v ČR')",\n    "SPECIFICKÝ USP 2"\n  ],\n  "target_audience": "KONKRÉTNÍ cílová skupina (např. 'malé a střední podniky v ČR', 'rodiny s dětmi', 'IT manažeři')",\n  "brand_personality": "modern/professional/creative/luxury",\n  "key_features": [\n    "KONKRÉTNÍ feature 1 s detailem (např. 'Mobilní aplikace pro iOS a Android s offline režimem')",\n    "KONKRÉTNÍ feature 2 s detailem",\n    "KONKRÉTNÍ feature 3 s detailem",\n    "KONKRÉTNÍ feature 4 s detailem"\n  ],\n  "location": "PŘESNÁ lokace pokud je uvedena (město, adresa)",\n  "team_description": "KONKRÉTNÍ popis týmu pokud je uveden (např. 'Tým 12 certifikovaných vývojářů', 'Mladý dynamický tým průměrného věku 28 let')",\n  "visual_style_hints": "KONKRÉTNÍ vizuální nápovědy pro obrázky (např. 'moderní kancelář s velkými okny', 'útulná kavárna s dřevěným nábytkem', 'high-tech laboratoř')",\n  "specific_products": ["KONKRÉTNÍ produkty pokud jsou uvedeny"],\n  "company_values": ["KONKRÉTNÍ hodnoty firmy pokud jsou uvedeny"]\n}\n\n⚠️ DŮLEŽITÉ:\n- Pokud text obsahuje konkrétní informace, MUSÍŠ je použít!\n- Pokud něco chybí, doplň logický odhad NA ZÁKLADĚ KONTEXTU\n- NIKDY nepoužívej generic placeholder jako "Service 1", "Feature 2", "Professional team"\n- Buď SPECIFICKÝ a DETAILNÍ!\n\nVrať POUZE JSON, nic jiného.`
          }
        ],
        temperature: 0.2,
        max_tokens: 1500
      })
    });

    if (!response.ok) {
      console.warn('⚠️ OpenRouter API error, using fallback');
      return fallbackBusinessAnalysis(businessContext);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      console.warn('⚠️ No content from AI, using fallback');
      return fallbackBusinessAnalysis(businessContext);
    }

    // Očisti JSON z markdown bloků
    let jsonContent = content.trim();
    if (jsonContent.startsWith('```json')) {
      jsonContent = jsonContent.replace(/^```json\n/, '').replace(/\n```$/, '');
    } else if (jsonContent.startsWith('```')) {
      jsonContent = jsonContent.replace(/^```\n/, '').replace(/\n```$/, '');
    }

    const analysis = JSON.parse(jsonContent);
    console.log('✅ AI business analysis successful');
    return analysis;

  } catch (error) {
    console.error('❌ Error in AI analysis:', error);
    return fallbackBusinessAnalysis(businessContext);
  }
}

// Fallback analýza pokud AI selže - VYLEPŠENÁ verze s extrakcí z textu
function fallbackBusinessAnalysis(businessContext: string): BusinessAnalysis {
  const contextLower = businessContext.toLowerCase();
  
  // === EXTRAKCE NÁZVU FIRMY ===
  let businessName = 'Business';
  
  // Pokus 1: JSON parsing
  try {
    const jsonMatch = businessContext.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const data = JSON.parse(jsonMatch[0]);
      businessName = data.business_name || data.name || data.company_name || businessName;
    }
  } catch (e) {
    // Pokus 2: Regex pro kapitalizovaný název
    const nameMatch = businessContext.match(/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž\s&.,]+?)(?:\n|\.|\s-\s)/);
    if (nameMatch) {
      businessName = nameMatch[1].trim();
    }
  }
  
  // === DETEKCE INDUSTRY ===
  const industries: Record<string, string[]> = {
    tech: ['software', 'tech', 'it', 'digital', 'app', 'saas', 'technolog', 'web', 'mobilní aplikace'],
    restaurant: ['restaurant', 'food', 'café', 'bistro', 'catering', 'jídlo', 'restaurace', 'kavárna'],
    legal: ['legal', 'law', 'attorney', 'právní', 'advokát', 'právo'],
    healthcare: ['health', 'medical', 'doctor', 'clinic', 'hospital', 'zdraví', 'lékař', 'klinika'],
    retail: ['shop', 'store', 'retail', 'obchod', 'e-shop', 'eshop', 'prodej'],
    finance: ['finance', 'bank', 'investment', 'financial', 'finanční', 'banka', 'pojištění'],
    realestate: ['real estate', 'property', 'nemovitost', 'realit', 'byty', 'domy'],
    fitness: ['fitness', 'gym', 'sport', 'wellness', 'cvičení', 'posilovna'],
    beauty: ['beauty', 'salon', 'spa', 'cosmetic', 'krásy', 'kosmetik', 'kadeřnictví'],
    automotive: ['auto', 'car', 'vehicle', 'automotive', 'vozidlo', 'servis', 'baterie']
  };
  
  let detectedIndustry = 'business';
  for (const [industry, keywords] of Object.entries(industries)) {
    if (keywords.some(keyword => contextLower.includes(keyword))) {
      detectedIndustry = industry;
      break;
    }
  }
  
  // === EXTRAKCE SLUŽEB A FEATURES ===
  // Hledej bullet points, čísla, nebo klíčová slova
  const services: string[] = [];
  const keyFeatures: string[] = [];
  
  // Hledej vzory jako "- služba", "1. služba", "Nabízíme: X"
  const servicePatterns = [
    /(?:nabízíme|služby|poskytujeme)[:\s]+([^\n.]+)/gi,
    /(?:^|\n)\s*[-•*]\s*([^\n]+)/g,
    /(?:^|\n)\s*\d+\.\s*([^\n]+)/g
  ];
  
  for (const pattern of servicePatterns) {
    const matches = businessContext.matchAll(pattern);
    for (const match of matches) {
      const service = match[1].trim();
      if (service.length > 5 && service.length < 100) {
        if (services.length < 3) services.push(service);
        if (keyFeatures.length < 4) keyFeatures.push(service);
      }
    }
  }
  
  // Pokud nenašli jsme nic, použij generic ale s industry kontextem
  if (services.length === 0) {
    const industryServices: Record<string, string[]> = {
      tech: ['Vývoj webových aplikací', 'Mobilní aplikace', 'IT konzultace'],
      restaurant: ['Denní menu', 'Catering', 'Rozvoz jídla'],
      automotive: ['Prodej baterií', 'Servis vozidel', 'Diagnostika'],
      fitness: ['Skupinové lekce', 'Osobní trénink', 'Wellness'],
      beauty: ['Kadeřnické služby', 'Kosmetika', 'Manikúra'],
      business: ['Profesionální služby', 'Poradenství', 'Konzultace']
    };
    services.push(...(industryServices[detectedIndustry] || industryServices.business));
  }
  
  if (keyFeatures.length === 0) {
    keyFeatures.push(...services);
    while (keyFeatures.length < 4) {
      keyFeatures.push(`${detectedIndustry} service ${keyFeatures.length + 1}`);
    }
  }
  
  // === EXTRAKCE LOKACE ===
  const locationMatch = businessContext.match(/(?:Praha|Brno|Ostrava|Plzeň|Liberec|Olomouc|Hradec Králové|České Budějovice|Pardubice|Zlín|[A-Z][a-záčďéěíňóřšťúůýž]+\s+\d+)/);
  const location = locationMatch ? locationMatch[0] : undefined;
  
  return {
    business_name: businessName,
    industry: detectedIndustry,
    services: services,
    unique_selling_points: ['Profesionální přístup', 'Kvalitní služby'],
    target_audience: `${detectedIndustry} customers`,
    brand_personality: 'professional',
    key_features: keyFeatures,
    location: location,
    team_description: undefined,
    visual_style_hints: `${detectedIndustry} environment`,
    specific_products: [],
    company_values: []
  };
}

// VYLEPŠENÝ PROMPT ENGINEERING - MAXIMÁLNĚ PERSONALIZOVANÝ PRO KONKRÉTNÍ FIRMU
function buildImagePrompt(
  purpose: ImagePurpose,
  request: ImageGenerationRequest
): string {
  // Použij specific_context - to je klíčové!
  const specificContext = purpose.specific_context || purpose.description;
  
  const styleModifiers: Record<string, string> = {
    modern: 'minimalist, clean lines, contemporary design, fresh, modern aesthetic',
    professional: 'corporate, trustworthy, polished, business-like, professional quality',
    creative: 'artistic, unique perspective, bold composition, innovative, creative',
    luxury: 'premium feel, elegant, sophisticated, high-end, luxurious'
  };
  
  const industryVisuals: Record<string, string> = {
    tech: 'modern technology workspace, sleek devices, innovation, digital environment',
    restaurant: 'appetizing food presentation, warm ambient lighting, culinary excellence, inviting atmosphere',
    legal: 'professional law office, authoritative, trustworthy environment, legal expertise',
    healthcare: 'clean medical facility, caring professionals, health and wellness, modern equipment',
    retail: 'attractive product display, commercial setting, shopping experience, quality merchandise',
    finance: 'professional financial services, trustworthy, corporate excellence, financial security',
    realestate: 'beautiful property, architectural excellence, interior design, real estate showcase',
    fitness: 'active lifestyle, modern gym equipment, wellness, sports and fitness',
    beauty: 'spa atmosphere, beauty treatments, cosmetics, wellness and relaxation',
    automotive: 'sleek vehicles, automotive excellence, modern transportation, quality cars',
    consulting: 'business consulting environment, professional services, corporate expertise',
    business: 'professional business environment, corporate setting, office excellence'
  };
  
  const style = styleModifiers[request.style] || styleModifiers.professional;
  const industryVisual = industryVisuals[request.industry] || industryVisuals.business;
  
  // === PERSONALIZOVANÉ PROMPTY PODLE TYPU ===
  let prompt = '';
  
  if (purpose.type === 'hero') {
    // Hero: Hlavní vizuál firmy s konkrétním kontextem
    prompt = `Professional hero banner image: ${specificContext}. Visual style: ${industryVisual}, ${style}. High-quality commercial photography, wide angle, dramatic lighting, cinematic composition, photorealistic, 8k quality`;
    
  } else if (purpose.type === 'feature') {
    // Feature: Konkrétní služba/feature - NE generic ikona!
    prompt = `Professional illustration for: ${specificContext}. Visual representation: ${industryVisual}, ${style}. Clean composition, modern design, suitable for service card, professional quality`;
    
  } else if (purpose.type === 'about') {
    // About: Tým/firma s konkrétním popisem
    prompt = `Professional team photo: ${specificContext}. Setting: ${industryVisual}, ${style}. Authentic workplace environment, diverse professionals, natural lighting, candid professional setting, high-quality corporate photography`;
    
  } else if (purpose.type === 'gallery') {
    // Gallery: Showcase konkrétní služby/produktu
    prompt = `Professional showcase image: ${specificContext}. Visual style: ${industryVisual}, ${style}. Portfolio quality, commercial photography, high-resolution, professional presentation`;
  }
  
  // Kvalitativní modifikátory
  const qualityModifiers = 'professional photography, high detail, sharp focus, proper exposure, color graded, commercial quality, no text, no watermark, no logos';
  
  return `${prompt}, ${qualityModifiers}`;
}
