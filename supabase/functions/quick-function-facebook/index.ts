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
    const { topic, tone, target_audience, include_hashtags } = await req.json();

    const prompt = `Vytvoř poutavý Facebook příspěvek na téma "${topic}".

Pokyny:
- Ton komunikace: ${tone || 'přátelský a pozitivní'}
- Cílová skupina: ${target_audience || 'široká veřejnost'}
- ${include_hashtags ? 'Zahrň relevantní hashtags' : 'Bez hashtagů'}
- Maximálně 300 znaků
- Použij emojis pro zvýšení engagement
- Zahrň call-to-action
- Buď kreativní a poutavý
- Piš v češtině

Formát odpovědi:
- Hlavní text příspěvku
- ${include_hashtags ? 'Seznam hashtagů na konci' : ''}
- Návrh na obrázek/video (popis v závorce)

Vytvoř profesionální a engagement-friendly obsah:`;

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
            "content": "Jsi expert na sociální média a marketing. Specializuješ se na vytváření poutavého obsahu pro Facebook. Tvoje odpovědi jsou kreativní, profesionální a optimalizované pro maximální engagement."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 1000,
        "temperature": 0.8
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
        type: 'facebook_post'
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