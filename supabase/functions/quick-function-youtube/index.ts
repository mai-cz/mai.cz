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
    const { topic, video_length, target_audience, include_seo } = await req.json();

    const prompt = `Vytvoř kompletní YouTube scénář na téma "${topic}".

Specifikace videa:
- Délka: ${video_length || '5-10 minut'}
- Cílová skupina: ${target_audience || 'široká veřejnost'}
- ${include_seo ? 'Optimalizuj pro YouTube SEO' : 'Zaměř se na obsah'}

Pokyny pro scénář:
- Začni silným hookem (prvních 15 sekund)
- Strukturuj obsah do logických částí
- Zahrň engagement elementy (otázky, výzvy)
- Použij storytelling techniky
- Připrav call-to-action momenty
- Zakonči silným závěrem
- Piš v češtině

Formát odpovědi:
- Název videa (SEO optimalizovaný)
- Popis videa (pro YouTube popis)
- ${include_seo ? 'Klíčová slova a tagy' : ''}
- Hook (0-15s)
- Úvod (15-60s) 
- Hlavní obsah (strukturovaný po částech)
- Závěr a CTA
- Thumbnail návrh (popis)

Vytvoř YouTube-ready scénář s vysokou retention rate:`;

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
            "content": "Jsi expert na YouTube marketing a tvorbu obsahu. Rozumíš YouTube algoritmu, engagement metrikám a tomu, jak ucháet pozornost divake s v celou délou videa. Tvé scénáře mají vysokou retention rate a generují mnoho komentáře s a lajku."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 2000,
        "temperature": 0.7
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
        type: 'youtube_script'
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