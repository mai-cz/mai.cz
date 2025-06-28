import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { 
      topic, 
      post_type = 'insight', 
      target_audience = '', 
      include_hashtags = false 
    } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: 'Téma příspěvku je povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API klíč není nakonfigurován');
    }

    // Post type mapping
    const postTypeMapping = {
      insight: 'osobní náhled a pozorování',
      tip: 'praktický tip a radu',
      story: 'příběh nebo zkušenost',
      question: 'otázku pro zapojování komunity',
      announcement: 'oznámení nebo novinku'
    };

    const selectedType = postTypeMapping[post_type as keyof typeof postTypeMapping] || 'profesionální příspěvek';

    const hashtagsInstruction = include_hashtags ? 
      '\n- Přidejte na konec 3-5 relevantních hashtagů v angličtině' : 
      '\n- Nepoužívejte hashtags';

    const audienceInstruction = target_audience ? 
      `\n- Cílová skupina: ${target_audience}` : '';

    const prompt = `Vytvořte profesionální LinkedIn příspěvek v češtině na téma: "${topic}"

Typ příspěvku: ${selectedType}${audienceInstruction}

Pokyny:
- Pište v češtině
- Udržte profesionální, ale přítelský ton
- Využijte storytelling kde to dává smysl
- Příspěvek by měl být 100-300 slov
- Použijte strukturu s údery a mezerami pro čitelnost
- Zapojte čtenáře otázkou nebo výzvou k interakci
- Buďte autentičtí a hodnotní${hashtagsInstruction}
- Nepoužívejte příliš obchodní jazyk
- Zaměřte se na hodnotu pro čtenáře
- Vytvořte příspěvek, který vygeneruje výrazné engagement a sdílení`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na LinkedIn marketing a vytváření profesionálních příspěvků v češtině. Specíalizujete se na obsah, který generuje vysoké engagement a buduje profesionální autoritu. Vaše příspěvky mají skvělý storytelling a přirozeně motivují k interakci.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Nepodařilo se vygenerovat LinkedIn příspěvek');
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        content: content.trim()
      }),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba'
      }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    );
  }
}); 