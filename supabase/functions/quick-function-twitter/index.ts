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
    const { topic, tone, include_hashtags, thread_length } = await req.json();

    const prompt = `Vytvoř ${thread_length === 'single' ? 'jeden výstižný tweet' : 'Twitter thread (2-5 tweetů)'} na téma "${topic}".

Pokyny:
- Ton: ${tone || 'profesionální ale příjemný'}
- Maximálně 280 znaků na tweet
- ${include_hashtags ? 'Použij relevantní hashtags' : 'Bez hashtagů'}
- Buď výstižný a na bod
- Použij emožis strídmě
- Vytvoř engagement (otázky, výzvy)
- Buď originální a zaujmi
- Piš v češtině

${thread_length === 'thread' ? `
Pokud vytváříš thread:
- Začni silou otázkou nebo tezí
- Každý tweet musí být samostatně smysluplný
- Použij číslování (1/n, 2/n...)
- Ukonti silou pointou nebo call-to-action` : ''}

Formát odpovědi:
${thread_length === 'thread' ? '- Tweet 1/n\n- Tweet 2/n\n- atd.' : '- Hlavní tweet'}
- ${include_hashtags ? 'Doporučené hashtags' : ''}
- Návrh na připojený obrázek/GIF (popis)

Vytvoř viral-ready obsah pro X/Twitter:`;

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
            "content": "Jsi expert na Twitter/X marketing. Rozumíš tomu, co na této platformě funguje - krátké, výstižné sdělení s vysokým dopadem. Tvoříš obsah, který generuje retweets, like a komentáře."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 800,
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
        type: 'twitter_post'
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