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
    const { topic, trend_type, target_audience, video_style } = await req.json();

    const prompt = `Vytvoř virašni ná na TikTok video na téma "${topic}".

Specifikace:
- Typ trendu: ${trend_type || 'zábavný/edukační'}
- Cílová skupina: ${target_audience || 'Gen Z (16-25 let)'}
- Styl videa: ${video_style || 'rychlý, dynamický'}

Pokyny:
- Video délka: 15-60 sekund
- Začni hookem v prvních 3 sekundach
- Použij aktuální TikTok trendy
- Buď autentický a relatable
- Zahrň interaktivní elementy
- Optimalizuj pro FYP algoritmus
- Použij populární zvuky/muziku
- Piš v češtině (ale moderně)

Formát odpovědi:
- Hook (první 3 sekundy)
- Scénář po sekundách
- Text overlay návrhy
- Doporučená hudba/zvuk
- Hashtags strategie
- Engagement výzvy (comments/duets)
- Vizuašlní efekty návrhy
- Thumbnail frame

Vytvoř TikTok nápad s virašním potenciálem:`;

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
            "content": "Jsi expert na TikTok trends a viral marketing. Rozumíš tomu, co funguje na TikToku - rychlý obsah, autentické emotion, aktuální trendy, a jak um zacháet pozornost mladých lidí. Tvé návrhy často dosahují milionů zobrazení."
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
        type: 'tiktok_idea'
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