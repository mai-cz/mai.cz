import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BrandAnalysisResult {
  tone_summary: string;
  keywords: string[];
  cta_style: string;
  confidence_score: number;
  analysis_source: string;
  brand_essence: string;
  brand_psychology: string;
  brand_personality: string;
  brand_archetype: string;
  visual_identity_analysis: string;
  emotional_triggers: string[];
  communication_patterns: string;
  competitive_positioning: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const startTime = Date.now();

  try {
    const { user_id, force_reanalysis = false } = await req.json();
    
    if (!user_id) {
      throw new Error("User ID je povinný");
    }

    // Inicializuj Supabase client
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    // Získej existující brand context
    const { data: existingContext, error: contextError } = await supabase
      .from("user_brand_contexts")
      .select("*")
      .eq("user_id", user_id)
      .single();

    if (contextError && contextError.code !== "PGRST116") {
      throw new Error(`Chyba při načítání brand contextu: ${contextError.message}`);
    }

    // Pokud už existuje analýza a není force_reanalysis, vrať ji
    if (existingContext?.tone_summary && !force_reanalysis) {
      return new Response(JSON.stringify({
        success: true,
        analysis_result: {
          tone_summary: existingContext.tone_summary,
          keywords: existingContext.keywords || [],
          cta_style: existingContext.cta_style || "",
          confidence_score: 0.95, // Existující data považujeme za vysoce spolehlivá
          analysis_source: "existing"
        },
        processing_time_ms: Date.now() - startTime
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    // Shromaždi data pro analýzu
    const analysisData = await gatherAnalysisData(supabase, user_id, existingContext);
    
    if (!analysisData.hasData) {
      throw new Error("Žádná data k analýze nejsou k dispozici. Nahrajte dokumenty, obrázky nebo zadejte URL webu.");
    }

    // Proveď AI analýzu
    const analysisResult = await performBrandAnalysis(analysisData);

    // Ulož výsledky do databáze
    const { error: updateError } = await supabase
      .from("user_brand_contexts")
      .upsert({
        user_id: user_id,
        xml_feed_url: existingContext?.xml_feed_url,
        website_url: existingContext?.website_url,
        tone_summary: analysisResult.tone_summary,
        keywords: analysisResult.keywords,
        cta_style: analysisResult.cta_style,
        brand_essence: analysisResult.brand_essence,
        brand_psychology: analysisResult.brand_psychology,
        brand_personality: analysisResult.brand_personality,
        brand_archetype: analysisResult.brand_archetype,
        visual_identity_analysis: analysisResult.visual_identity_analysis,
        emotional_triggers: analysisResult.emotional_triggers,
        communication_patterns: analysisResult.communication_patterns,
        competitive_positioning: analysisResult.competitive_positioning,
        uploaded_documents: existingContext?.uploaded_documents || [],
        uploaded_images: existingContext?.uploaded_images || [],
        updated_at: new Date().toISOString()
      }, {
        onConflict: "user_id"
      });

    if (updateError) {
      console.error("Database update error:", updateError);
      throw new Error("Nepodařilo se uložit výsledky analýzy");
    }

    console.log(`Brand profile generated for user ${user_id}`);

    return new Response(JSON.stringify({
      success: true,
      analysis_result: analysisResult,
      processing_time_ms: Date.now() - startTime
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error("Brand profile generation error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message,
      processing_time_ms: Date.now() - (Date.now())
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});

async function gatherAnalysisData(supabase: any, userId: string, existingContext: any) {
  const data = {
    xml_feed: null as string | null,
    website_content: null as string | null,
    documents_text: [] as string[],
    images_analysis: [] as string[],
    hasData: false
  };

  // XML Feed analýza
  if (existingContext?.xml_feed_url) {
    try {
      const response = await fetch(existingContext.xml_feed_url);
      if (response.ok) {
        data.xml_feed = await response.text();
        data.hasData = true;
      }
    } catch (error) {
      console.warn(`Failed to fetch XML feed: ${error.message}`);
    }
  }

  // Website content analýza (jednoduchý scraping)
  if (existingContext?.website_url) {
    try {
      const response = await fetch(existingContext.website_url);
      if (response.ok) {
        const html = await response.text();
        // Extrahuj text z HTML (zjednodušeně)
        const textContent = html
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        
        data.website_content = textContent.substring(0, 2000); // Limit na 2000 znaků
        data.hasData = true;
      }
    } catch (error) {
      console.warn(`Failed to fetch website content: ${error.message}`);
    }
  }

  // Dokumenty (pro budoucí implementaci)
  if (existingContext?.uploaded_documents?.length > 0) {
    data.hasData = true;
    // TODO: Implementovat čtení dokumentů ze Storage
  }

  // Analýza obrázků s optimalizovanou kompresí
  if (existingContext?.uploaded_images?.length > 0) {
    try {
      console.log(`Analyzing ${existingContext.uploaded_images.length} images with optimized compression`);
      
      // Získej aktualizovaný kontext s výsledky analýzy obrázků z images_analysis_results
      if (existingContext.images_analysis_results) {
        data.images_analysis = [existingContext.images_analysis_results];
        data.hasData = true;
        console.log("Using existing image analysis results from images_analysis_results column");
      } else {
        // Analýza jednotlivých obrázků s optimalizovanou kompresí
        const imageAnalysisPromises = existingContext.uploaded_images.map(async (imageInfo: any) => {
          try {
            // Získej obrázek ze Storage
            const storagePath = imageInfo.storage_path || imageInfo.file_path;
            const { data: imageData, error: downloadError } = await supabase.storage
              .from('brand-images')
              .download(storagePath);

            if (downloadError) {
              console.warn(`Failed to download image ${imageInfo.name}: ${downloadError.message}`);
              return null;
            }

            console.log(`Downloaded image ${imageInfo.name}, size: ${imageData.size} bytes`);

            // Optimalizuj obrázek před AI analýzou
            const optimizedBase64 = await optimizeImageForAI(imageData, imageInfo.name);
            
            console.log(`Optimized image ${imageInfo.name} for AI analysis`);

            // Analýza obrázku pomocí Claude Vision
            const analysis = await analyzeImageWithAI(optimizedBase64, imageInfo.name);
            return analysis;
          } catch (error) {
            console.warn(`Error analyzing image ${imageInfo.name}: ${error.message}`);
            return null;
          }
        });

        const imageAnalyses = await Promise.all(imageAnalysisPromises);
        data.images_analysis = imageAnalyses.filter(Boolean);
        data.hasData = true;
        console.log(`Successfully analyzed ${data.images_analysis.length} images`);
        
        // Ulož analýzy do databáze pro příští použití
        if (data.images_analysis.length > 0) {
          const allImageAnalyses = data.images_analysis
            .map((analysis, index) => `**${existingContext.uploaded_images[index]?.name || 'Obrázek'}:**\n${analysis}`)
            .join('\n\n---\n\n');
          
          await supabase
            .from("user_brand_contexts")
            .update({ images_analysis_results: allImageAnalyses })
            .eq("user_id", userId);
            
          console.log("Saved image analysis results to database");
        }
      }
      
    } catch (error) {
      console.warn(`Image analysis failed: ${error.message}`);
    }
  }

  return data;
}

async function performBrandAnalysis(analysisData: any): Promise<BrandAnalysisResult> {
  // Připrav prompt pro OpenRouter API
  const contentToAnalyze = [
    analysisData.xml_feed,
    analysisData.website_content,
    ...analysisData.documents_text,
    ...analysisData.images_analysis
  ].filter(Boolean).join('\n\n');

  const prompt = `
JOB BRIEFING: Jsi top světový expert na brand psychology, neuromarketing a brand strategii. Tvá analýza má změnit život klienta - musí mít WOW efekt. Klient má cítit, že AI rozumí jeho značce lépe než on sám.

OBSAH K NEJHLUBŠÍ ANALÝZE:
${contentToAnalyze.substring(0, 10000)}

🎯 MISSION: Odkryj pravou duši značky - její nejskrytější kódy, psychologické DNA a mentální otisky v mysli zákazníků.

🧬 ULTRA-HLOUBKOVÁ ANALÝZA POŽADAVKŮ:

💎 BRAND ESSENCE (jádro duše):
- Najdi spirituální DNA značky - její nejhlubší WHY
- Co je její posláním na této planetě? Proč vůbec existuje?
- Jaká je její nejvnitřnější pravda, kterou možná ani majitel nechápe?
- Magický moment - co dělá tuto značku nezaměnitelnou v celém vesmíru?

🧠 BRAND PSYCHOLOGY (mentální moc):
- Jaké neurální dráhy v mozku zákazníků aktivuje?
- Které podvědomé touhy a strachy oslovuje?
- Jak manipuluje emocionální centra limbického systému?
- Jaké kognitivní biasy a heuristiky používá?
- V jakém mentálním stavu jsou lidé, když se setkají se značkou?

👤 BRAND PERSONALITY (duše osoby):
- Pokud by vstoupila do místnosti, jak by vypadala a chovala?
- Jaký má hlas, gesta, energii, charisma?
- Co říká jejím způsobem mluvení o jejím vzdělání, původu, hodnotách?
- Jak se chová pod stresem? V konfliktu? Při slavení?
- Jaké jsou její tajné vášně, strachy, sny?

⚡ BRAND ARCHETYPE (primal kód):
- Který ze 12 archetypů je její dominantní silou? (Nevinný, Mudrc, Hrdina, Obyčejný člověk, Milenec, Bavič, Pečovatel, Vládce, Kouzelník, Rebelka, Průzkumník, Tvůrce)
- Proč právě tento? Jaké konkrétní důkazy to potvrzují?
- Jak archetyp ovlivňuje každé rozhodnutí značky?
- Jaká je její shadow stránka tohoto archetypu?

🎨 VISUAL DNA (kód barev a tvarů):
- Psychologie každé barvy, tvaru, fontu v kontextu značky
- Co její vizuál dělá s emocemi na podvědomé úrovni?
- Jaké kulturní a biologické kódy aktivuje?
- Jak vizuál podporuje nebo sabotuje brand message?

💥 EMOTIONAL TRIGGERS (tlačítka duše):
- Které konkrétní emoce spouští a v jakém pořadí?
- Jaké jsou její "emotional hooks" pro různé typy zákazníků?
- Která čakra či emocionální centra nejsilněji aktivuje?
- Jaké pocity vyvolává před, během a po nákupu?

🗣️ COMMUNICATION DNA (řečový kód):
- Jaký je její unikátní "voice print"?
- Jaké jazykové vzorce, rytmus, tempo používá?
- Jak strukturuje myšlenky a argumenty?
- Jaké jsou její komunikační rituály a návyky?
- Co říká a hlavně co NIKDY neřekne?

🥇 COMPETITIVE ADVANTAGE (mentální pozice):
- Jakou UNIKÁTNÍ pozici obsazuje v "mental real estate" zákazníků?
- Jak se liší od všech ostatních na neurální úrovni?
- Jaké máme obranné mechanismy proti kopírování?
- V čem je nenahraditelná a proč?

PRAVIDLA ANALÝZY:
- Žádné obecnosti! Každá věta musí být laser-focused a konkrétní
- Používej psychologické, neuromarketingové a behaviorální koncepty
- Analýza musí být tak přesná, že by značku poznal i slepý
- WOW faktor - klient musí říct "Tohle jsem o sobě nevěděl!"

VÝSTUP - strict JSON format:
{
  "brand_essence": "Ultra-specifické jádro duše a posláni značky (50-80 slov)",
  "brand_psychology": "Hluboký psychologický profil s neuromarketingovými insighty (80-120 slov)",
  "brand_personality": "Detailní osobnostní profil jako reálná osoba (80-120 slov)",
  "brand_archetype": "Dominantní archetyp + konkrétní důkazy a shadow analýza (60-100 slov)",
  "visual_identity_analysis": "Psychologický rozbor vizuální identity a barevné psychologie (70-100 slov)",
  "emotional_triggers": ["specifická emoce 1", "emoce 2", "emoce 3", "emoce 4", "emoce 5", "emoce 6"],
  "communication_patterns": "Unikátní komunikační DNA a jazykové vzorce (70-100 slov)",
  "competitive_positioning": "Unique mental positioning vůči konkurenci (60-90 slov)",
  "tone_summary": "Precizní tón včetně subtilních nuancí (40-60 slov)",
  "keywords": ["ultra-relevantní", "klíčové", "termíny", "brand", "DNA", "max", "10", "slov"],
  "cta_style": "Specifický styl výzev k akci založený na archetypu a psychologii"
}

POZOR: Buď brutálně upřímný a insightful. Klient platí za pravdu, ne za pochlebování!`;

  try {
    // OpenRouter API call
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("OPENROUTER_API_KEY")}`,
        "Content-Type": "application/json",
        "HTTP-Referer": Deno.env.get("SUPABASE_URL") || "",
        "X-Title": "Mai.cz BrandMemory"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3.5-sonnet",
        messages: [{
          role: "user",
          content: prompt
        }],
        temperature: 0.2,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const result = await response.json();
    const aiResponse = result.choices[0]?.message?.content;

    // Parsuj JSON odpověď
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        tone_summary: parsed.tone_summary || "Neutrální profesionální tón",
        keywords: Array.isArray(parsed.keywords) ? parsed.keywords : [],
        cta_style: parsed.cta_style || "Informativní odkaz",
        brand_essence: parsed.brand_essence || "Univerzální značka s nejasnou identitou",
        brand_psychology: parsed.brand_psychology || "Značka nevyvolává specifické psychologické reakce",
        brand_personality: parsed.brand_personality || "Neutrální, bez výrazných charakteristik",
        brand_archetype: parsed.brand_archetype || "Neidentifikovaný archetyp",
        visual_identity_analysis: parsed.visual_identity_analysis || "Nedostatečné vizuální prvky pro analýzu",
        emotional_triggers: Array.isArray(parsed.emotional_triggers) ? parsed.emotional_triggers : ["důvěra"],
        communication_patterns: parsed.communication_patterns || "Standardní korporátní komunikace",
        competitive_positioning: parsed.competitive_positioning || "Neurčené pozicionování na trhu",
        confidence_score: 0.85,
        analysis_source: "ai_analysis"
      };
    }
    
    throw new Error("Nepodařilo se parsovat AI odpověď");

  } catch (error) {
    console.warn(`AI analysis failed: ${error.message}, using fallback`);
    
    // Fallback analýza na základě klíčových slov
    return performFallbackAnalysis(analysisData);
  }
}

function performFallbackAnalysis(analysisData: any): BrandAnalysisResult {
  const allText = [
    analysisData.xml_feed,
    analysisData.website_content,
    ...analysisData.documents_text
  ].filter(Boolean).join(' ').toLowerCase();

  // Jednoduchá analýza klíčových slov
  const words = allText.split(/\s+/).filter(word => word.length > 3);
  const wordFreq = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const keywords = Object.entries(wordFreq)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 8)
    .map(([word]) => word);

  // Jednoduché určení tónu
  let tone_summary = "Profesionální a formální";
  if (allText.includes("ahoj") || allText.includes("děkujeme")) {
    tone_summary = "Přátelský a osobní";
  }

  return {
    tone_summary,
    keywords,
    cta_style: "Informativní odkaz",
    brand_essence: "Značka s omezenými daty pro analýzu - vyžaduje více obsahu",
    brand_psychology: "Nedostatečné informace pro psychologickou analýzu",
    brand_personality: "Neurčitelná bez více kontextu",
    brand_archetype: "Neidentifikovatelný z dostupných dat",
    visual_identity_analysis: "Chybí vizuální prvky pro analýzu",
    emotional_triggers: ["neutrální"],
    communication_patterns: "Standardní komunikační vzorce",
    competitive_positioning: "Nepřesné pozicionování kvůli nedostatku dat",
    confidence_score: 0.3,
    analysis_source: "fallback_analysis"
  };
}

/**
 * Volá dedikovanou funkci analyze-brand-image pro analýzu obrázku
 */
async function callAnalyzeBrandImageFunction(userId: string, imageId: string): Promise<{success: boolean; analysis_text?: string; error?: string}> {
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    const response = await fetch(`${supabaseUrl}/functions/v1/analyze-brand-image`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_id: userId,
        image_id: imageId,
        force_reanalysis: false
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`analyze-brand-image function error: ${response.status} - ${errorText}`);
      return {
        success: false,
        error: `analyze-brand-image function error: ${response.status}`
      };
    }

    const result = await response.json();
    return result;
    
  } catch (error) {
    console.error(`Error calling analyze-brand-image function: ${error.message}`);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Optimalizuje obrázek pro AI analýzu - použije algoritmy z analyze-brand-image funkce
 */
async function optimizeImageForAI(imageBlob: Blob, fileName: string): Promise<string> {
  const maxSizeBytes = 500 * 1024; // 500KB target
  
  console.log(`Optimizing image ${fileName}, original size: ${imageBlob.size} bytes`);
  
  try {
    // Převeď Blob na ArrayBuffer
    const arrayBuffer = await imageBlob.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Detekuj MIME type
    const mimeType = detectMimeType(uint8Array, fileName);
    console.log(`Detected MIME type: ${mimeType}`);
    
    // Pokud je soubor už dostatečně malý, pouze převeď na base64
    if (imageBlob.size <= maxSizeBytes) {
      const base64 = btoa(String.fromCharCode(...uint8Array));
      console.log(`Image already optimal size: ${imageBlob.size} bytes`);
      return `data:${mimeType};base64,${base64}`;
    }
    
    // Pro větší soubory - algoritmická komprese
    const compressed = await compressImageData(uint8Array, mimeType, maxSizeBytes);
    
    console.log(`Image compressed from ${imageBlob.size} to ${compressed.byteLength} bytes`);
    
    const base64 = btoa(String.fromCharCode(...compressed));
    return `data:${mimeType};base64,${base64}`;
    
  } catch (error) {
    console.warn(`Failed to optimize image ${fileName}, using fallback:`, error);
    
    // Fallback - převeď originál na base64 s omezením velikosti
    const arrayBuffer = await imageBlob.arrayBuffer();
    let uint8Array = new Uint8Array(arrayBuffer);
    const mimeType = detectMimeType(uint8Array, fileName);
    
    // Pokud je příliš velký, zmenši ho proporcionálně
    if (uint8Array.length > maxSizeBytes) {
      const ratio = maxSizeBytes / uint8Array.length;
      const newLength = Math.floor(uint8Array.length * ratio);
      uint8Array = uint8Array.slice(0, newLength);
      console.log(`Fallback: reduced image from ${arrayBuffer.byteLength} to ${newLength} bytes`);
    }
    
    const base64 = btoa(String.fromCharCode(...uint8Array));
    return `data:${mimeType};base64,${base64}`;
  }
}

/**
 * Komprese obrazových dat algoritmicky
 */
async function compressImageData(uint8Array: Uint8Array, mimeType: string, targetSize: number): Promise<Uint8Array> {
  if (mimeType === 'image/png') {
    return compressPNG(uint8Array, targetSize);
  } else if (mimeType === 'image/jpeg') {
    return compressJPEG(uint8Array, targetSize);
  }
  
  // Fallback - zkrácení dat
  const ratio = targetSize / uint8Array.length;
  if (ratio < 1) {
    const newLength = Math.floor(uint8Array.length * ratio);
    return uint8Array.slice(0, newLength);
  }
  
  return uint8Array;
}

/**
 * PNG komprese - odstranění auxiliárních chunků
 */
function compressPNG(data: Uint8Array, targetSize: number): Uint8Array {
  // PNG signatura: 89 50 4E 47 0D 0A 1A 0A
  if (data.length < 8 || data[0] !== 0x89 || data[1] !== 0x50) {
    return data; // Není platný PNG
  }
  
  const result: number[] = [];
  
  // Zkopíruj PNG signaturu
  for (let i = 0; i < 8; i++) {
    result.push(data[i]);
  }
  
  let pos = 8;
  
  // Procházej chunky a ponechávej pouze důležité
  while (pos < data.length - 4) {
    const length = (data[pos] << 24) | (data[pos + 1] << 16) | (data[pos + 2] << 8) | data[pos + 3];
    pos += 4;
    
    const type = String.fromCharCode(data[pos], data[pos + 1], data[pos + 2], data[pos + 3]);
    
    // Ponechávej pouze podstatné chunky
    if (type === 'IHDR' || type === 'IDAT' || type === 'IEND' || type === 'PLTE') {
      for (let i = pos - 4; i < pos + 4 + length + 4 && i < data.length; i++) {
        result.push(data[i]);
      }
    }
    
    pos += 4 + length + 4;
    
    if (result.length >= targetSize) break;
  }
  
  return new Uint8Array(result);
}

/**
 * JPEG komprese - odstranění EXIF dat
 */
function compressJPEG(data: Uint8Array, targetSize: number): Uint8Array {
  if (data.length < 2 || data[0] !== 0xFF || data[1] !== 0xD8) {
    return data; // Není platný JPEG
  }
  
  const result: number[] = [];
  result.push(0xFF, 0xD8);
  
  let pos = 2;
  
  while (pos < data.length - 1) {
    if (data[pos] !== 0xFF) {
      pos++;
      continue;
    }
    
    const marker = data[pos + 1];
    
    // Přeskoč EXIF markery
    if (marker >= 0xE0 && marker <= 0xEF && marker !== 0xE0) {
      if (pos + 3 < data.length) {
        const length = (data[pos + 2] << 8) | data[pos + 3];
        pos += 2 + length;
        continue;
      }
    }
    
    result.push(data[pos]);
    if (pos + 1 < data.length) {
      result.push(data[pos + 1]);
    }
    
    pos += 2;
    
    if (marker !== 0xD8 && marker !== 0xD9 && pos + 1 < data.length) {
      const length = (data[pos] << 8) | data[pos + 1];
      for (let i = 0; i < length && pos + i < data.length; i++) {
        result.push(data[pos + i]);
      }
      pos += length;
    }
    
    if (result.length >= targetSize) break;
  }
  
  return new Uint8Array(result);
}

/**
 * Detekce MIME typu
 */
function detectMimeType(uint8Array: Uint8Array, fileName: string): string {
  if (uint8Array.length >= 3) {
    if (uint8Array[0] === 0xFF && uint8Array[1] === 0xD8 && uint8Array[2] === 0xFF) {
      return 'image/jpeg';
    }
    if (uint8Array[0] === 0x89 && uint8Array[1] === 0x50 && uint8Array[2] === 0x4E) {
      return 'image/png';
    }
    if (uint8Array[0] === 0x52 && uint8Array[1] === 0x49 && uint8Array[2] === 0x46) {
      return 'image/webp';
    }
  }
  
  const extension = fileName.toLowerCase().split('.').pop();
  switch (extension) {
    case 'png': return 'image/png';
    case 'jpg':
    case 'jpeg': return 'image/jpeg';
    case 'webp': return 'image/webp';
    case 'gif': return 'image/gif';
    default: return 'image/jpeg';
  }
}

// Upravená funkce pro kompatibilitu s novým volání
async function analyzeImageWithAI(dataUrl: string, fileName: string): Promise<string> {
  try {
    console.log(`Analyzing image: ${fileName}`);
    
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("OPENROUTER_API_KEY")}`,
        "Content-Type": "application/json",
        "HTTP-Referer": Deno.env.get("SUPABASE_URL") || "",
        "X-Title": "Mai.cz BrandMemory Image Analysis"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        messages: [{
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyzuj tento obrázek z pohledu brand identity. Popisuj barvy, styl, náladu, typografii (pokud je), logo prvky a celkový vizuální dojem. Zaměř se na charakteristiky důležité pro brand analýzu. Odpověz v češtině, stručně ale výstižně."
            },
            {
              type: "image",
              image: `data:${mimeType};base64,${base64Image}`
            }
          ]
        }],
        temperature: 0.3,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const result = await response.json();
    const analysis = result.choices[0]?.message?.content || "Nepodařilo se analyzovat obrázek";
    
    console.log(`Image analysis completed: ${fileName}`);
    return analysis;
    
  } catch (error) {
    console.warn(`Image analysis failed for ${fileName}: ${error.message}`);
    return `Obrázek ${fileName}: Automatická analýza selhala`;
  }
} 