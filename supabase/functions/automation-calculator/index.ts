import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};
// Funkce pro extrakci JSON z odpovědi
function extractJSON(text) {
  // Zkusí najít JSON v textu různými způsoby
  const jsonPatterns = [
    // Čistý JSON
    /^\s*\{[\s\S]*\}\s*$/,
    // JSON v markdown code blocích
    /```(?:json)?\s*\n?([\s\S]*?)\n?```/,
    // JSON mezi specifickými značkami
    /<json>([\s\S]*?)<\/json>/,
    // JSON na začátku/konci s okolním textem
    /\{[\s\S]*?\}/
  ];
  for (const pattern of jsonPatterns){
    const match = text.match(pattern);
    if (match) {
      try {
        const jsonStr = match[1] || match[0];
        return JSON.parse(jsonStr.trim());
      } catch (e) {
        continue;
      }
    }
  }
  // Pokud nic nefunguje, zkusí parsovat celý text
  try {
    return JSON.parse(text.trim());
  } catch (e) {
    throw new Error('Nepodařilo se extrahovat validní JSON z odpovědi AI');
  }
}
// Funkce pro validaci a normalizaci dat
function validateAndNormalizeData(data) {
  const normalized = {};
  // Validace a normalizace číselných hodnot (0-1)
  normalized.f_tech = Math.max(0, Math.min(1, parseFloat(data.f_tech || data.technical_feasibility || data.tech || 0.5)));
  normalized.h_human = Math.max(0, Math.min(1, parseFloat(data.h_human || data.human_factor || data.human || 0.5)));
  normalized.p_physical = Math.max(0, Math.min(1, parseFloat(data.p_physical || data.physical_factor || data.physical || 0.5)));
  // Normalizace work_type
  const workType = (data.work_type || data.type || data.category || '').toLowerCase();
  normalized.work_type = workType.includes('knowledge') || workType.includes('mental') || workType.includes('cognitive') ? 'knowledge' : workType.includes('physical') || workType.includes('manual') ? 'physical' : 'knowledge';
  // Normalizace arrays
  normalized.threatened_tasks = Array.isArray(data.threatened_tasks) ? data.threatened_tasks : Array.isArray(data.threatened) ? data.threatened : Array.isArray(data.risks) ? data.risks : typeof data.threatened_tasks === 'string' ? [
    data.threatened_tasks
  ] : [
    'Automatizovatelné úkoly nebyly specifikovány'
  ];
  normalized.resilient_tasks = Array.isArray(data.resilient_tasks) ? data.resilient_tasks : Array.isArray(data.resilient) ? data.resilient : Array.isArray(data.safe) ? data.safe : typeof data.resilient_tasks === 'string' ? [
    data.resilient_tasks
  ] : [
    'Odolné úkoly nebyly specifikovány'
  ];
  // Normalizace summary
  normalized.summary = data.summary || data.description || data.analysis || 'Shrnutí analýzy není dostupné.';
  // Normalizace suggested_agent
  const agent = data.suggested_agent || data.agent || data.recommendation || {};
  normalized.suggested_agent = {
    name: agent.name || agent.title || 'AI asistent',
    description: agent.description || 'Doporučený AI nástroj pro automatizaci',
    slug: agent.slug || 'ai-asistent'
  };
  return normalized;
}
// Funkce pro výpočet risk score s lepším škálováním
function calculateRiskScore(f_tech, h_human, p_physical, work_type) {
  // Základní skóre začíná s technickou proveditelností (hlavní faktor)
  let baseScore = f_tech * 60; // Max 60 bodů z technické proveditelnosti
  // Přičteme inverzní lidský faktor (čím méně lidský prvek, tím vyšší riziko)
  baseScore += (1 - h_human) * 25; // Max 25 bodů
  // Fyzické úkoly jsou obecně méně automatizovatelné
  if (work_type === 'physical') {
    baseScore = baseScore * (1 - p_physical * 0.4); // Fyzická práce snižuje skóre až o 40%
  } else {
    // Znalostní práce - fyzická složka není tak důležitá
    baseScore += (1 - p_physical) * 15; // Max 15 bodů za nefyzickou práci
  }
  // Bonus/malus podle typu práce
  if (work_type === 'knowledge') {
    baseScore = Math.min(100, baseScore * 1.1); // +10% pro znalostní práci
  } else if (work_type === 'physical') {
    baseScore = Math.max(5, baseScore * 0.7); // -30% pro fyzickou práci, minimum 5%
  }
  // Zajištění rozumného rozsahu 5-95%
  const finalScore = Math.max(5, Math.min(95, Math.round(baseScore)));
  console.log(`Risk score calculation: f_tech=${f_tech}, h_human=${h_human}, p_physical=${p_physical}, work_type=${work_type} -> ${finalScore}%`);
  return finalScore;
}
Deno.serve(async (req)=>{
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: corsHeaders
    });
  }
  try {
    const { jobDescription } = await req.json();
    if (!jobDescription || typeof jobDescription !== 'string') {
      return new Response(JSON.stringify({
        error: 'Job description is required'
      }), {
        status: 400,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      });
    }
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const supabase = createClient(supabaseUrl, supabaseKey);
    // Call OpenRouter API for analysis
    const openrouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
    if (!openrouterApiKey) {
      throw new Error('OpenRouter API key not configured');
    }
    // Model lze změnit zde - defaultně Claude 3.5 Sonnet
    // Alternativy: 'google/gemini-2.0-flash-001', 'openai/gpt-4o', 'openai/gpt-4o-mini', 'google/gemini-2.5-flash-preview-05-20'
    //const selectedModel = 'google/gemini-2.0-flash-lite-001';
    //const selectedModel = 'openai/gpt-4.1-mini';
    const selectedModel = 'google/gemini-2.5-flash-preview-05-20';
    const prompt = `
Jsi expert na analýzu pracovních pozic a automatizaci. Proveď detailní analýzu automatizačního potenciálu pro následující popis práce:

"${jobDescription}"

MUSÍŠ vrátit POUZE validní JSON objekt s těmito klíči (bez dalšího textu):

{
  "f_tech": číslo 0-1 (technická proveditelnost automatizace, 0=nemožná, 1=plně automatizovatelná),
  "h_human": číslo 0-1 (důležitost lidského faktoru, 0=není potřeba, 1=kritický lidský prvek),
  "p_physical": číslo 0-1 (fyzická náročnost, 0=čistě digitální, 1=vysoce fyzická),
  "work_type": "knowledge" nebo "physical",
  "threatened_tasks": ["úkol 1", "úkol 2", ...] - konkrétní automatizovatelné úkoly,
  "resilient_tasks": ["úkol 1", "úkol 2", ...] - úkoly zůstávající lidské,
  "summary": "2-3 věty shrnující riziko automatizace",
  "suggested_agent": {
    "name": "Název AI nástroje",
    "description": "Popis nástroje",
    "slug": "nazev-nastroje"
  }
}

Vrať POUZE tento JSON objekt, nic jiného.
`;
    console.log(`Using model: ${selectedModel}`);
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openrouterApiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Calculator'
      },
      body: JSON.stringify({
        model: selectedModel,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 2000
      })
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenRouter API error (${response.status}):`, errorText);
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }
    const aiResponse = await response.json();
    console.log('AI Response:', JSON.stringify(aiResponse, null, 2));
    if (!aiResponse.choices || !aiResponse.choices[0] || !aiResponse.choices[0].message) {
      throw new Error('Neplatná struktura odpovědi z AI');
    }
    const content = aiResponse.choices[0].message.content;
    console.log('AI Content:', content);
    let analysisData;
    try {
      analysisData = extractJSON(content);
      console.log('Extracted JSON:', JSON.stringify(analysisData, null, 2));
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      console.error('Parse error:', parseError);
      // Fallback: vytvoř základní analýzu
      analysisData = {
        f_tech: 0.5,
        h_human: 0.5,
        p_physical: 0.5,
        work_type: 'knowledge',
        threatened_tasks: [
          'Rutinní úkoly',
          'Opakující se procesy'
        ],
        resilient_tasks: [
          'Kreativní rozhodování',
          'Interpersonální komunikace'
        ],
        summary: 'Analýza nebyla dokončena z důvodu technických problémů. Doporučujeme konzultaci s odborníkem.',
        suggested_agent: {
          name: 'Obecný AI asistent',
          description: 'Univerzální AI nástroj',
          slug: 'ai-asistent'
        }
      };
    }
    // Validace a normalizace dat
    try {
      analysisData = validateAndNormalizeData(analysisData);
      console.log('Normalized data:', JSON.stringify(analysisData, null, 2));
    } catch (normError) {
      console.error('Failed to normalize data:', normError);
      throw new Error('Chyba při zpracování dat z AI');
    }
    // Calculate risk score using improved algorithm
    const riskScore = calculateRiskScore(analysisData.f_tech, analysisData.h_human, analysisData.p_physical, analysisData.work_type);
    console.log(`Final calculated risk score: ${riskScore}%`);
    // Prepare data for database
    const automationAnalysis = {
      job_description: jobDescription,
      risk_score: riskScore,
      f_tech: analysisData.f_tech,
      h_human: analysisData.h_human,
      p_physical: analysisData.p_physical,
      threatened_tasks: analysisData.threatened_tasks || [],
      resilient_tasks: analysisData.resilient_tasks || [],
      summary: analysisData.summary || 'Analýza nedostupná',
      agent_name: analysisData.suggested_agent?.name || null,
      agent_slug: analysisData.suggested_agent?.slug || null
    };
    // Save to database
    const { data, error } = await supabase.from('automation_analysis').insert(automationAnalysis).select('id').single();
    if (error) {
      console.error('Database error:', error);
      throw new Error('Failed to save analysis');
    }
    console.log(`Analysis saved with ID: ${data.id}`);
    // Return response with analysis ID
    return new Response(JSON.stringify({
      success: true,
      analysisId: data.id,
      ...automationAnalysis,
      suggestedAgent: analysisData.suggested_agent || null,
      modelUsed: selectedModel
    }), {
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Function error:', error);
    return new Response(JSON.stringify({
      error: 'Chyba při analýze',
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