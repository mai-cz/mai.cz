import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const customerEmail = body.customer_email || '';
    const websiteUrl = body.website_url || '';
    const userId = body.user_id;

    if (!customerEmail.trim() || !websiteUrl.trim()) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email zákazníka a URL webu jsou povinné' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Validace emailu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail.trim())) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Neplatný formát emailu' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Starting sales email generation...');
    const startTime = Date.now();

    const { subject, message } = await generateSalesEmail(customerEmail, websiteUrl);
    
    const emailId = crypto.randomUUID();
    const sender = 'web@mai.cz';
    
    const { error: insertError } = await supabase
      .from('sales_emails')
      .insert({
        id: emailId,
        user_id: userId,
        customer_email: customerEmail.trim(),
        website_url: websiteUrl.trim(),
        sender: sender,
        subject: subject,
        message: message,
        sent: false,
        metadata: {
          generation_time: Date.now() - startTime,
          email_length: message.length,
          subject_length: subject.length
        }
      });

    if (insertError) {
      console.error('DB error:', insertError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při ukládání: ' + insertError.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Email saved:', emailId);

    return new Response(JSON.stringify({
      success: true,
      email_id: emailId,
      sender: sender,
      recipient: customerEmail.trim(),
      subject: subject,
      message: message,
      metadata: {
        generation_time: Date.now() - startTime,
        email_length: message.length,
        subject_length: subject.length
      }
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při generování emailu'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

async function generateSalesEmail(customerEmail: string, websiteUrl: string): Promise<{ subject: string; message: string }> {
  const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
  
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️ OPENROUTER_API_KEY not configured - using fallback email');
    return createFallbackEmail(customerEmail, websiteUrl);
  }

  const systemPrompt = `Jsi expert na cold email copywriting a prodejní komunikaci v českém jazyce.

Tvým úkolem je vytvořit MAXIMÁLNĚ KONVERZNÍ cold email, který:

🎯 KLÍČOVÉ PRINCIPY:
1. VYSOKÝ CTR - Email musí ihned zaujmout a vyvolat zvědavost
2. DOPAMIN HIT - Vzbudit okamžitý zájem a touhu kliknout na web
3. JEDNODUCHOST - Jasná, stručná, přímočará komunikace
4. DŮVĚRYHODNOST - Profesionální, ale přátelský tón
5. URGENCE - Jemná motivace k akci bez agresivity
6. HODNOTA - Jasně komunikovat benefit pro zákazníka

📋 STRUKTURA EMAILU:

PŘEDMĚT (Subject):
- 30-50 znaků
- Vzbudit zvědavost a zájem
- Personalizovaný (pokud možno)
- Vyvolat FOMO nebo hodnotu
- BEZ clickbait, ale s vysokým CTR
- Příklady dobrých předmětů:
  * "Váš nový web je připravený 🚀"
  * "Podívejte se, co jsme pro vás vytvořili"
  * "Překvapení: Váš web je hotový"
  * "Máme pro vás dárek - nový web"

TĚLO EMAILU:
1. OTEVŘENÍ (1-2 věty)
   - Přátelské oslovení
   - Okamžitě sdělit hlavní zprávu
   - Vyvolat pozitivní emoce

2. HODNOTA (2-3 věty)
   - Co jsme vytvořili
   - Jaký to má pro ně benefit
   - Proč by se měli podívat

3. CTA (1-2 věty)
   - Jasná výzva k akci
   - Odkaz na web
   - Jednoduchý další krok

4. ZÁVĚR (1 věta)
   - Přátelské ukončení
   - Nabídka pomoci nebo další komunikace

⚡ TONE OF VOICE:
- Přátelský, ale profesionální
- Nadšený, ale ne přehnaný
- Důvěryhodný a seriózní
- Optimistický a pozitivní
- Český jazyk - přirozený, ne přeložený

🚫 CO NEPOUŽÍVAT:
- Agresivní prodejní techniky
- Příliš dlouhé texty
- Složité formulace
- Clickbait nebo zavádějící informace
- Spam slova (ZDARMA, AKCE, TEĎ HNED, atd.)

✅ DŮLEŽITÉ:
- Email musí být v ČEŠTINĚ
- Maximální délka: 150-200 slov
- Jasná struktura s odstavci
- Jeden hlavní CTA
- Odkaz na web musí být viditelný
- Profesionální podpis`;

  const userPrompt = `Vytvoř prodejní cold email pro:

📧 Email zákazníka: ${customerEmail}
🌐 URL nového webu: ${websiteUrl}

Kontext:
- Vytvořili jsme pro tohoto zákazníka nový web
- Web je hotový a nasazený na uvedené URL
- Zákazník o tom ještě neví (cold email)
- Chceme, aby si web prohlédl
- Pokud se mu bude líbit, může ho zakoupit a nasadíme na jeho doménu

🎯 TVŮJ ÚKOL:
Vytvoř email, který:
1. Vzbudí okamžitý zájem a zvědavost
2. Motivuje zákazníka kliknout na odkaz a prohlédnout si web
3. Je maximálně konverzní a má vysoký CTR
4. Je jednoduchý, přátelský a důvěryhodný
5. Jasně komunikuje hodnotu a benefit
6. Obsahuje silné CTA k prohlédnutí webu

📝 VÝSTUP:
Vrať POUZE JSON ve formátu:
{
  "subject": "Předmět emailu (30-50 znaků, vysoký CTR)",
  "message": "Tělo emailu (150-200 slov, strukturované, s CTA a odkazem na web)"
}

Maximalizuj konverzi, CTR a dopamin hit! Email musí být tak dobrý, že zákazník MUSÍ kliknout na web.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Sales Agent'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.8,
        response_format: { type: 'json_object' }
      }),
      signal: AbortSignal.timeout(45000)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      console.error('AI returned empty response');
      throw new Error('AI nevrátila odpověď');
    }

    console.log(`✅ AI email generated`);
    
    const parsedResponse = JSON.parse(aiResponse);
    
    if (!parsedResponse.subject || !parsedResponse.message) {
      console.error('Invalid AI response format');
      throw new Error('Neplatný formát odpovědi');
    }
    
    return {
      subject: parsedResponse.subject.trim(),
      message: parsedResponse.message.trim()
    };

  } catch (error) {
    console.error('AI email generation error:', error.message);
    console.log('⚠️ Falling back to template email');
    return createFallbackEmail(customerEmail, websiteUrl);
  }
}

function createFallbackEmail(customerEmail: string, websiteUrl: string): { subject: string; message: string } {
  const subject = "Váš nový web je připravený 🚀";
  
  const message = `Dobrý den,

mám pro vás skvělou zprávu - vytvořili jsme pro vás nový web a je připravený k prohlédnutí!

Podívejte se na něj zde: ${websiteUrl}

Web je moderní, responzivní a optimalizovaný pro všechna zařízení. Navrhli jsme ho tak, aby co nejlépe reprezentoval vaše podnikání a přilákal nové zákazníky.

Pokud se vám bude líbit a budete mít zájem, rádi vám ho nasadíme na vaši vlastní doménu. Stačí odpovědět na tento email nebo nás kontaktovat.

Těšíme se na vaši zpětnou vazbu!

S pozdravem,
Tým Mai.cz
web@mai.cz`;

  return { subject, message };
}
