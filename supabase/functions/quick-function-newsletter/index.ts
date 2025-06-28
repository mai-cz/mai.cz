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
      key_content = '', 
      audience_type = 'subscribers', 
      call_to_action = '',
      include_personalization = false 
    } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: 'Hlavní téma newsletteru je povinné' }),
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

    // Audience type mapping
    const audienceMapping = {
      customers: 'zákazníci',
      subscribers: 'odběratelé newsletteru',
      employees: 'zaměstnanci',
      partners: 'obchodní partněři'
    };

    const selectedAudience = audienceMapping[audience_type as keyof typeof audienceMapping] || 'odběratelé';

    const keyContentInstruction = key_content ? 
      `\n\nKlíčový obsah k zahrnutí:\n${key_content}` : '';

    const ctaInstruction = call_to_action ? 
      `\n\nCall-to-action: ${call_to_action}` : '';

    const personalizationInstruction = include_personalization ? 
      '\n- Použijte personalizované oslovení [Jméno] na začátku' : 
      '\n- Použijte obecné oslovení';

    const prompt = `Vytvořte poutavý newsletter v češtině na téma: "${topic}"

Cílové publikum: ${selectedAudience}${keyContentInstruction}${ctaInstruction}

Pokyny:
- Pište v češtině
- Newsletter by měl mít 300-600 slov
- Začněte poutavým údvodem${personalizationInstruction}
- Strukturujte obsah s nadpisy a údery
- Použijte přátelský ale profesionální ton
- Přidejte hodnotu pro čtenáře
- Zahrnte konkrétní informace a příklady
- Přidejte motivující call-to-action na konec
- Použijte emojis mírně pro zajičení
- Vytvořte plán s hlavními sekcemi
- Zakončete vhodným podpisem
- Formátujte pro snadnou čitelnost v emailu
- Newsletter musí mít vysoké engagement a motivovat k akci
- Buďte kreativní a poutaví`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na email marketing a vytváření newsletterů v češtině. Specíalizujete se na obsah, který má vysoké otevírání a engagement. Vaše newslettery jsou kreativní, poutavé a motivují čtenáře k akci.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1200,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Nepodařilo se vygenerovat newsletter');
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