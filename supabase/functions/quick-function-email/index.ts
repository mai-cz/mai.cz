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
    const { original_email, response_tone = 'professional', key_points = '' } = await req.json();

    if (!original_email) {
      return new Response(
        JSON.stringify({ error: 'Původní email je povinný' }),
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

    // Ton mapping
    const toneMapping = {
      professional: 'profesionální a zdvořilý',
      friendly: 'přátelský a neformální',
      formal: 'formální a oficiální',
      brief: 'stručný a výstižný',
      detailed: 'detailní a vyčerpávající'
    };

    const selectedTone = toneMapping[response_tone as keyof typeof toneMapping] || 'profesionální';

    const prompt = `Vytvořte ${selectedTone} odpověď na následující email v češtině:

===PŮVODNÍ EMAIL===
${original_email}
===KONEC EMAILU===

${key_points ? `\nKlíčové body k zmínění:\n${key_points}\n` : ''}
Pokyny:
- Odpovězte v příslušném tonu (${selectedTone})
- Udržte odpověď relevantní a užitečnou
- Použijte vhodné oslovení a zakončení
- Pište v češtině
- Nepoužívejte předmět emailu, jen obsah odpovědi
- Buďte konkrétní a jasní`;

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
            content: 'Jste profesionální asistent pro psaní emailových odpovědí v češtině. Vytváříte kvalitní, relevantní a vhodně formulované odpovědi na emaily.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Nepodařilo se vygenerovat odpověď na email');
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