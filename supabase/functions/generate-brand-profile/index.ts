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

  // Analýza obrázků
  if (existingContext?.uploaded_images?.length > 0) {
    try {
      console.log(`Analyzing ${existingContext.uploaded_images.length} images`);
      const imageAnalysisPromises = existingContext.uploaded_images.map(async (imageInfo: any) => {
        try {
          // Získej obrázek ze Storage
          // imageInfo může mít storage_path nebo file_path
          const storagePath = imageInfo.storage_path || imageInfo.file_path;
          const { data: imageData, error: downloadError } = await supabase.storage
            .from('brand-images')
            .download(storagePath);

          if (downloadError) {
            console.warn(`Failed to download image ${imageInfo.name}: ${downloadError.message}`);
            return null;
          }

          // Převeď na base64 pro AI analýzu
          const arrayBuffer = await imageData.arrayBuffer();
          const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
          const mimeType = imageInfo.name.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';

          // Analýza obrázku pomocí Claude Vision
          const analysis = await analyzeImageWithAI(base64, mimeType, imageInfo.name);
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
Proveď analýzu následujícího obsahu (textový obsah + analýza obrázků) a extrahuj klíčové charakteristiky značky:

OBSAH K ANALÝZE:
${contentToAnalyze.substring(0, 5000)}

POKYNY:
1. Určete tón komunikace na základě textu i vizuálních prvků (Profesionální a formální, Přátelský a osobní, Energický a motivující, atd.)
2. Najděte klíčová slova z textů i z popisu vizuálních prvků (max 10 nejdůležitějších)
3. Identifikujte styl výzev k akci (Urgentní a akční, Pozvání k akci, Informativní odkaz, atd.)
4. Vezměte v úvahu i vizuální charakteristiky z analýzy obrázků (barvy, styl, nálada)

FORMÁT ODPOVĚDI (JSON):
{
  "tone_summary": "popis tónu komunikace včetně vizuálních aspektů",
  "keywords": ["klíčové", "slovo", "seznam"],
  "cta_style": "styl výzev k akci"
}
`;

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
        model: "anthropic/claude-3-haiku",
        messages: [{
          role: "user",
          content: prompt
        }],
        temperature: 0.3,
        max_tokens: 500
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
    confidence_score: 0.6,
    analysis_source: "fallback_analysis"
  };
}

async function analyzeImageWithAI(base64Image: string, mimeType: string, fileName: string): Promise<string> {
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