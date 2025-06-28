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
    const { product_service, ad_platform, target_audience, budget_range, campaign_goal } = await req.json();

    const prompt = `Vytvoř efektivní reklamní kampaň pro "${product_service}".

Specifikace kampa ně:
- Platforma: ${ad_platform || 'Google Ads / Facebook Ads'}
- Cílová skupina: ${target_audience || 'široká veřejnost'}
- Rozpočet: ${budget_range || 'střední'}
- Cíl kampa ně: ${campaign_goal || 'zvýšení prodeje'}

Pokyny pro reklamu:
- Vytvoř attention-grabbing headlines
- Použij výkonné CTA
- Zahrň social proof
- Optimalizuj pro conversion
- Targetuj správnou audience
- Použij emotional triggers
- Testuj různé varianty
- Piš v češtině

Formát odpovědi:
- Hlavní headline (30 znaků)
- Podnadpis (90 znaků)
- Popis (150 znaků)
- CTA button text
- Targeting doporučení
- Keywords pro Google
- A/B test varianty (3x)
- Vizuašlní návrhy
- Budget rozdělení
- Performance metriky

Vytvoř reklamu s vysokou conversion rate:`;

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
            "content": "Jsi expert na digitální reklamu a performance marketing. Rozumíš Google Ads, Facebook Ads, targeting strategies a tomu, jak vytvářet reklamy s vysokou conversion rate. Tvé kampa ně generují výrazný ROAS."
          },
          {
            "role": "user",
            "content": prompt
          }
        ],
        "max_tokens": 1500,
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
        type: 'advertisement'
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