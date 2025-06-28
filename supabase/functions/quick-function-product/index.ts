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
    const { product_name, product_features, target_audience, price_range, unique_selling_points } = await req.json();

    const prompt = `Vytvoř přesvědčivý popis produktu pro e-shop: "${product_name}".

Informace o produktu:
- Hlavní vlastnosti: ${product_features || 'neuvedeno'}
- Cílová skupina: ${target_audience || 'obecná veřejnost'}
- Cenová kategorie: ${price_range || 'střední'}
- Unique selling points: ${unique_selling_points || 'kvalita a spolehlivost'}

Pokyny pro popis:
- Zaměř se na výlhody, ne jen vlastnosti
- Použij emotionální triggery
- Zahrň social proof elementy
- Vytvoř urgency a scarcity
- Optimalizuj pro konverze
- Použij persuasive copywriting techniky
- Zahrň SEO klíčová slova
- Piš v češtině

Formát odpovědi:
- Hlavní titulek (hook)
- Krátký popis (100 slov)
- Podrobný popis (300-500 slov)
- Bullet points s výhodami
- Technické specifikace
- Social proof (testimonials)
- Záruka a return policy
- Urgency CTA
- SEO meta description

Vytvoř popis, který konvertuje navs te enitele na zákazníky:`;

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
            "content": "Jsi expert na e-commerce copywriting a conversion optimization. Rozumíš tomu, jak psát popis a produktu s, které přesvědčí zákazníky ke koupi. Znass psychologii nákupu, persuasive writing techniky a jak strukturovat informace pro maximální dopad."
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
        type: 'product_description'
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