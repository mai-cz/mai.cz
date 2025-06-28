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
    const { topic, keywords, article_length, target_audience, seo_focus } = await req.json();

    const prompt = `Napiš SEO optimalizovaný blogový článek na téma "${topic}".

Specifikace:
- Délka: ${article_length || '1500-2000 slov'}
- Cílová skupina: ${target_audience || 'odborná veřejnost'}
- Hlavní klíčová slova: ${keywords || 'automaticky určit'}
- SEO fokus: ${seo_focus || 'high'}

Pokyny pro SEO:
- Použij klíčová slova přirozeně v textu
- Strukturuj s H1, H2, H3 nadpisy
- Zahrň meta description
- Použij interní a externí odkazy
- Optimalizuj pro featured snippets
- Přidej FAQ sekci
- Zahrň call-to-action
- Piš v češtině

Formát odpovědi:
- SEO titulek (60 znaků max)
- Meta description (160 znaků max)
- Struktura článku (outline)
- Úplnýadpis po sekcích
- Doporučené interní odkazy
- FAQ sekce (5 otázek)
- Call-to-action
- Návrh na obrázky (alt texty)

Vytvoř článek, který se bude rangovat vysoko v Google:`;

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
            "content": "Jsi expert na SEO copywriting a content marketing. Rozumíš tomu, jak Google algoritmus funguje, jak psát pro lidi i roboty, a jak strukturovat obsah pro maximální viditelnost ve vyhledávačích. Tvé články se pravidelně rangu je na prvních pozicích."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 3000,
        "temperature": 0.6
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
        type: 'blog_article'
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