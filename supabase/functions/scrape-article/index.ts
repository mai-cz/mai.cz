import "jsr:@supabase/functions-js/edge-runtime.d.ts";

interface ScrapeRequest {
  url: string;
}

// CORS headers pro všechny odpovědi
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req: Request) => {
  // Zpracování OPTIONS requestu pro CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  // Kontrola HTTP metody
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Metoda musí být POST' }),
      { 
        status: 405, 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders 
        } 
      }
    );
  }

  try {
    // Parsování JSON těla requestu
    const body: ScrapeRequest = await req.json();
    
    if (!body.url) {
      return new Response(
        JSON.stringify({ error: 'URL je povinný parametr' }),
        { 
          status: 400, 
          headers: { 
            'Content-Type': 'application/json',
            ...corsHeaders 
          } 
        }
      );
    }

    // Validace URL
    try {
      new URL(body.url);
    } catch {
      return new Response(
        JSON.stringify({ error: 'Neplatná URL adresa' }),
        { 
          status: 400, 
          headers: { 
            'Content-Type': 'application/json',
            ...corsHeaders 
          } 
        }
      );
    }

    console.log('Posílám request na webhook s URL:', body.url);

    // Volání externí webhook API
    const webhookResponse = await fetch('https://agenti.mai.cz/webhook/novy-clanek-z-webu', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: body.url
      })
    });

    if (!webhookResponse.ok) {
      const errorText = await webhookResponse.text();
      console.error('Webhook chyba:', errorText);
      
      return new Response(
        JSON.stringify({ 
          error: `Webhook odpověděl s chybou ${webhookResponse.status}`,
          details: errorText 
        }),
        { 
          status: 500, 
          headers: { 
            'Content-Type': 'application/json',
            ...corsHeaders 
          } 
        }
      );
    }

    // Pokus o parsování odpovědi
    let webhookResult;
    try {
      webhookResult = await webhookResponse.json();
    } catch {
      webhookResult = { message: 'Webhook odpověděl úspěšně' };
    }

    console.log('Webhook úspěšná odpověď:', webhookResult);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Článek je zpracováván z poskytnuté URL',
        webhookResponse: webhookResult
      }),
      { 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders 
        } 
      }
    );

  } catch (error) {
    console.error('Chyba v edge funkci:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Interní chyba serveru', 
        details: error.message 
      }),
      { 
        status: 500, 
        headers: { 
          'Content-Type': 'application/json',
          ...corsHeaders 
        } 
      }
    );
  }
}); 