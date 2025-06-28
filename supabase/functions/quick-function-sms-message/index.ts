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
      message_purpose, 
      context = '', 
      tone = 'casual' 
    } = await req.json();

    if (!message_purpose) {
      return new Response(
        JSON.stringify({ error: 'Účel zprávy je povinný' }),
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

    // Purpose mapping
    const purposeMapping = {
      appointment: 'domluva schůzky',
      reminder: 'připomínka',
      confirmation: 'potvrzení',
      follow_up: 'follow-up komunikace',
      invitation: 'pozvánka',
      update: 'aktualizace informací'
    };

    // Tone mapping
    const toneMapping = {
      casual: 'neformální a přátelský',
      professional: 'profesionální a zdvořilý',
      friendly: 'přátelský a teplý',
      urgent: 'naléhavý a jasný'
    };

    const selectedPurpose = purposeMapping[message_purpose as keyof typeof purposeMapping] || message_purpose;
    const selectedTone = toneMapping[tone as keyof typeof toneMapping] || 'neformální';

    const contextInstruction = context ? 
      `\n\nKontext a detaily:\n${context}` : '';

    const prompt = `Vytvořte krátkou SMS/WhatsApp zprávu v češtině pro: ${selectedPurpose}

Ton komunikace: ${selectedTone}${contextInstruction}

Pokyny:
- Zpráva musí být krátká a výstižná (max 160 znaků)
- Pište v češtině
- Použijte vhodný ${selectedTone} ton
- Buďte jasní a konkrétní
- Vyhněte se zbytekům slovům
- Přidejte příslušné oslovení pokud je to vhodné
- U pozvánek a schůzek uvezte čas a místo
- U připomínek buďte milí ale jasní
- Nepoužívejte emoji, pokud to nevyžaduje kontext
- Zaměřte se na klíčové informace
- Zpráva musí být perfektně stručná a účinná`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Assistant'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Jste expert na krátkou mobilní komunikaci v češtině. Specíalizujete se na vytváření jasných, výstižných a účinných SMS a WhatsApp zpráv. Vaše zprávy jsou vždy perfektně krátké a přesně na míru cíli.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.5,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Nepodařilo se vygenerovat SMS zprávu');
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