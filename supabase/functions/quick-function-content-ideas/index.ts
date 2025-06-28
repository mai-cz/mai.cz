import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { brand_niche, content_type, time_period, target_audience, brand_voice } = await req.json();

    const prompt = `Vygeneruj kreativní nápady na obsah pro brand v oblasti "${brand_niche}".

Specifikace:
- Typ obsahu: ${content_type || 'mix (social media, blog, video)'}
- Časové období: ${time_period || '1 měsíc'}
- Cílová skupina: ${target_audience || 'široká veřejnost'}
- Brand voice: ${brand_voice || 'profesionální ale přátelský'}

Pokyny pro nápady:
- Buď originální a kreativní
- Zahrň seasonal/trending témata
- Mixuj edukaivín, zábavný a promo obsah
- Použij různé formáty
- Zahrň interaktivní prvky
- Optimalizuj pro engagement
- Buď relevanní pro cílovou skupinu
- Piš v češtině

Formát odpovědi:
- Content pillardy (hlavní témata)
- Weekly content plan
- Specific post ideas (20-30)
- Content formats mix
- Hashtag strategie
- Engagement tactics
- Seasonal opportunities
- Content calendar outline
- Repurposing ideas
- Collaboration opportunities

Vytvoř komplexní content strategii s krea tivními nápady:`;

    const openRouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${Deno.env.get("OPENROUTER_API_KEY")}`,
        "HTTP-Referer": "https://mai.cz",
        "X-Title": "Mai.cz AI Assistant",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "model": "google/gemini-2.0-flash-001",
        "messages": [
          {
            "role": "system",
            "content": "Jsi kreativní dírektor a content strateg. Máš nekon Ďné nápady na originální obsah, rozumíš trendům a víš, jak vytvářet obsah, který rezonuje s auden cem. Tvé nápady často vedou k virašlnímu obsahu a vysokel engagement."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 2500,
        "temperature": 0.9
      }),
    });

    if (!openRouterResponse.ok) {
      throw new Error(`OpenRouter API error: ${openRouterResponse.status}`);
    }

    const data = await openRouterResponse.json();
    const generatedContent = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: generatedContent,
        type: 'content_ideas'
      }),
      { 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
}); 