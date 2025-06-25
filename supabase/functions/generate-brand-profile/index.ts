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
  brand_essence: string;
  brand_psychology: string;
  brand_personality: string;
  brand_archetype: string;
  visual_identity_analysis: string;
  emotional_triggers: string[];
  communication_patterns: string;
  competitive_positioning: string;
}

interface BrandProfileRequest {
  user_id: string;
  force_reanalysis?: boolean;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { user_id, force_reanalysis = false }: BrandProfileRequest = await req.json();

    if (!user_id) {
      return new Response(
        JSON.stringify({ success: false, error: 'user_id is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false }
    });

    console.log(`Starting brand profile generation for user: ${user_id}, force_reanalysis: ${force_reanalysis}`);

    // Načti existující kontext
    const { data: existingContext, error: contextError } = await supabase
      .from('user_brand_contexts')
      .select('*')
      .eq('user_id', user_id)
      .single();

    if (contextError && contextError.code !== 'PGRST116') {
      throw new Error(`Failed to fetch user context: ${contextError.message}`);
    }

    if (!existingContext) {
      return new Response(
        JSON.stringify({ success: false, error: 'No brand context found for user' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // KLÍČOVÁ OPRAVA: Vždy při force_reanalysis znovu sestav images_analysis_results
    if (force_reanalysis && existingContext?.uploaded_images?.length > 0) {
      console.log("Force reanalysis: rebuilding images_analysis_results from uploaded_images");
      
      const allImageAnalyses = existingContext.uploaded_images
        .filter((img: any) => img.analyzed && img.analysis_text)
        .map((img: any) => `**${img.name}:**\n${img.analysis_text}`)
        .join('\n\n---\n\n');
      
      console.log(`Rebuilding analysis from ${existingContext.uploaded_images.length} images, result length: ${allImageAnalyses.length}`);
      
      // Aktualizuj databázi s přeskládanou analýzou
      await supabase
        .from("user_brand_contexts")
        .update({ images_analysis_results: allImageAnalyses })
        .eq("user_id", user_id);
        
      console.log("Successfully updated images_analysis_results column");
    }

    // Shromaždi data pro analýzu
    const analysisData = await gatherAnalysisData(supabase, user_id, existingContext, force_reanalysis);
    
    if (!analysisData.hasData) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'No data available for analysis. Please upload website URL, documents, or images first.' 
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Gathered analysis data, starting AI analysis...');

    // Provedi brand analýzu pomocí AI
    const analysisResult = await performBrandAnalysis(analysisData);

    console.log('AI analysis completed, saving to database...');

    // Ulož výsledky do databáze
    const { data: savedData, error: saveError } = await supabase
      .from('user_brand_contexts')
      .update({
        ...analysisResult,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', user_id)
      .select()
      .single();

    if (saveError) {
      console.error('Error saving analysis results:', saveError);
      throw new Error(`Failed to save analysis results: ${saveError.message}`);
    }

    console.log('Brand profile generation completed successfully');

    return new Response(
      JSON.stringify({ 
        success: true, 
        analysis_result: analysisResult,
        processing_time_ms: Date.now() - new Date().getTime()
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in generate-brand-profile:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Internal server error' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});

/**
 * Shromáždí data pro analýzu značky z různých zdrojů
 */
async function gatherAnalysisData(supabase: any, userId: string, existingContext: any, forceReanalysis: boolean = false) {
  const data: any = {
    xml_feed: '',
    website_content: '',
    documents_text: [],
    images_analysis: [],
    hasData: false
  };

  // RSS/XML feed analýza
  if (existingContext?.rss_url) {
    try {
      console.log(`Fetching RSS feed: ${existingContext.rss_url}`);
      const response = await fetch(existingContext.rss_url);
      if (response.ok) {
        const xmlContent = await response.text();
        data.xml_feed = xmlContent.substring(0, 5000); // Limit velikosti
        data.hasData = true;
        console.log(`RSS feed fetched successfully: ${data.xml_feed.length} characters`);
      }
    } catch (error) {
      console.warn(`Failed to fetch RSS feed: ${error.message}`);
    }
  }

  // Website content analýza
  if (existingContext?.website_url) {
    try {
      console.log(`Fetching website content: ${existingContext.website_url}`);
      // Pro teď jen placeholder - v budoucnu implementovat web scraping
      data.website_content = `Analyzovaná webová stránka: ${existingContext.website_url}`;
      if (existingContext.website_content) {
        data.website_content += `\n\n${existingContext.website_content.substring(0, 3000)}`;
      }
      if (data.website_content.length > 50) {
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

  // Analýza obrázků - použij aktualizované images_analysis_results
  if (existingContext?.uploaded_images?.length > 0) {
    try {
      console.log(`Processing ${existingContext.uploaded_images.length} images`);
      
      if (existingContext.images_analysis_results && existingContext.images_analysis_results.length > 0) {
        data.images_analysis = [existingContext.images_analysis_results];
        data.hasData = true;
        console.log("Using images_analysis_results from database");
      } else {
        console.log("No images_analysis_results found, would need to trigger analyze-brand-image");
        // Pro teď jen fallback
        data.images_analysis = [`Analýza ${existingContext.uploaded_images.length} nahraných obrázků`];
        data.hasData = true;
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
        competitive_positioning: parsed.competitive_positioning || "Neurčené pozicionování na trhu"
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
    ...analysisData.documents_text,
    ...analysisData.images_analysis
  ].filter(Boolean).join(' ').toLowerCase();

  // Základní klíčová slova pro fallback
  const detectedKeywords = [];
  if (allText.includes('technolog')) detectedKeywords.push('technologie');
  if (allText.includes('inovac')) detectedKeywords.push('inovace');
  if (allText.includes('kvalit')) detectedKeywords.push('kvalita');
  if (allText.includes('služeb')) detectedKeywords.push('služby');
  if (allText.includes('zákazník')) detectedKeywords.push('zákaznický-servis');
  
  return {
    tone_summary: "Profesionální a věcný tón s důrazem na fakta a kvalitu služeb",
    keywords: detectedKeywords.length > 0 ? detectedKeywords : ['kvalita', 'spolehlivost', 'profesionalita'],
    cta_style: "Přímé výzvy k akci s důrazem na výhody a konkrétní kroky",
    brand_essence: "Značka zaměřená na poskytování kvalitních řešení s důrazem na profesionální přístup a spokojenost zákazníků",
    brand_psychology: "Oslovuje zákazníky hledající spolehlivost a profesionalitu. Aktivuje potřebu bezpečí a důvěry při rozhodování o nákupu",
    brand_personality: "Zkušený profesionál s technickým zaměřením, který klade důraz na detaily a kvalitu výsledků. Komunikuje jasně a věcně",
    brand_archetype: "Mudrc - spoléhá na znalosti a expertízu jako hlavní diferenciátor. Poskytuje informace a vzdělává zákazníky",
    visual_identity_analysis: "Konzervativní vizuální styl s důrazem na čitelnost a profesionalitu. Používá neutrální barvy pro vzbuzení důvěry",
    emotional_triggers: ["důvěra", "bezpečí", "kvalita", "expertíza", "spolehlivost"],
    communication_patterns: "Faktický a informativní způsob komunikace. Používá odborné termíny vysvětlené srozumitelným způsobem",
    competitive_positioning: "Pozicionuje se jako expertní řešení s důrazem na kvalitu a spolehlivost služeb. Differenciuje se prostřednictvím znalostí"
  };
} 