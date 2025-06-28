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
    const { topic, style, target_audience, include_hashtags } = await req.json();

    const prompt = `Vytvoř trendy Instagram post na téma "${topic}".

Pokyny:
- Styl: ${style || 'moderní a estetický'}
- Cílová skupina: ${target_audience || 'mladá generace 18-35 let'}
- ${include_hashtags ? 'Použij popularní a relevantní hashtags' : 'Bez hashtagů'}
- Maximálně 2200 znaků
- Použij emojis strategicky
- Buď vizuašlně atraktivní
- Zahrň storytelling
- Motivuj k akci (like, comment, share)
- Piš v češtině

Formát odpovědi:
- Záhadavý/poutavý úvod
- Hlavní obsah s příběhem
- Call-to-action
- ${include_hashtags ? 'Optimalizované hashtags (15-20)' : ''}
- Návrh na vizuál (popis v závorce)

Vytvoř Instagram-ready obsah s vysokou šancí na virášnos  :`;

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
            "content": "Jsi expert na Instagram marketing a trendů. Rozumíš tomu, co fungu je na Instagramu, jaké hashtags jsou aktuálně popularní a jak vytvářet obsah, který rezonuje s mladými lid'mi. Tvoje posty mají vysoký engagement a často se stavíají virašlními."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 1200,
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
        type: 'instagram_post'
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