import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';
import { Resend } from 'npm:resend@2.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const supabase = createClient(supabaseUrl!, supabaseServiceKey!);

const resendApiKey = Deno.env.get('RESEND_API_KEY');
const resend = resendApiKey ? new Resend(resendApiKey) : null;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    
    // Check if this is a send action
    if (body.action === 'send') {
      return await handleSendEmail(body);
    }

    // Check if this is a follow-up generation
    if (body.action === 'generate_followup') {
      return await handleGenerateFollowUp(body);
    }

    // Původní endpoint pro generování emailu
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

Tvým úkolem je vytvořit KONVERZNÍ cold email s MAXIMÁLNÍM CTR a DOPAMIN HITEM.

🎯 KLÍČOVÉ PRINCIPY:
1. DOPAMIN HIT PŘEDMĚT - Musí vyvolat okamžitou zvědavost a touhu otevřít
2. LINK NAHOŘE - URL webu vidět hned v prvních 2-3 řádcích
3. FRIENDLY & PŘÍMÝ - Přátelský tón, ale bez zbytečné omáčky
4. HODNOTA - Jasně komunikovat benefit
5. KONTAKTY - Usnadnit další komunikaci

📋 STRUKTURA EMAILU:

PŘEDMĚT (Subject):
- 30-50 znaků
- MAXIMÁLNÍ DOPAMIN HIT a CTR
- PERSONALIZACE - použij jméno z emailu (adam@seznam.cz → "Adame")
- Vyvolat zvědavost, FOMO nebo překvapení
- Použít emoji ✅ pro vizuální dopad
- Příklady TOP předmětů:
  * "Adame, váš web je hotový ✅"
  * "Petře, máte nový web ✅"
  * "Váš nový web je připravený ✅"
  * "Hotovo! Váš web čeká ✅"
  * "Podívejte se na váš nový web ✅"

TĚLO EMAILU (120-150 slov):

1. ÚVODNÍ ŘÁDEK (1 věta)
   - Přímé, přátelské sdělení
   - Příklad: "Vytvořili jsme pro vás nový web! 🎉"

2. LINK (hned na 2.-3. řádku!)
   - Viditelný odkaz s výzvou
   - Příklad: "👉 Podívejte se: [URL]"

3. HODNOTA & POPIS (2-3 věty)
   - Co to je, jak vypadá, co umí
   - Přátelsky, ale stručně
   - Příklad: "Je moderní, responzivní a připravený k použití. Navrhli jsme ho tak, aby skvěle reprezentoval vaše podnikání a přilákal zákazníky."

4. DALŠÍ KROKY (1-2 věty)
   - Co může udělat, pokud se mu líbí
   - Příklad: "Líbí se vám? Můžeme ho hned nasadit na vaši doménu. Stačí odpovědět na tento email."

5. CENOVÁ NABÍDKA (1-2 věty, jednoduše a přátelsky)
   - Zvýhodněná cena při rychlém rozhodnutí
   - Příklad: "Pokud se rozhodnete do 24 hodin, cena je 10 000 Kč včetně dalších úprav na míru zdarma. Poté bude cena 20 000 Kč."

6. KONTAKTY & PODPIS (VŽDY STEJNÝ - NEMĚŇ!)
   - DŮLEŽITÉ: Podpis musí být VŽDY přesně tento:
     "S pozdravem,
     Tým Mai.cz
     📞 777 89 69 55
     📧 web@mai.cz
     🌐 mai.cz"
   - NEPOUŽÍVEJ údaje zákazníka v podpisu!
   - Podpis je náš, ne jejich!

⚡ TONE OF VOICE:
- Přátelský a přístupný
- Nadšený (ale ne přehnaný)
- Profesionální
- Přímý a věcný
- Český jazyk - přirozený
- Emoji pro vizuální dopad (2-4x v emailu)

✅ KRITICKY DŮLEŽITÉ:
- PŘEDMĚT = MAXIMÁLNÍ DOPAMIN HIT (emoji, zvědavost, FOMO)
- LINK NA 2.-3. ŘÁDKU (ne dole!)
- 120-150 slov celkem
- Přátelský, ale přímý
- Jasné kontakty
- Email v ČEŠTINĚ`;

  const userPrompt = `Vytvoř cold email s MAXIMÁLNÍM CTR:

📧 Email zákazníka: ${customerEmail}
🌐 URL webu: ${websiteUrl}

PERSONALIZACE:
- Extrahuj jméno z emailu (část před @)
- Pokud je to jméno (adam, petr, jana), použij ho v 5. pádu (Adame, Petře, Jano)
- Pokud to není jméno (info, kontakt, obchod), nepoužívej personalizaci

Kontext:
- Vytvořili jsme web pro tohoto zákazníka
- Chceme, aby si ho prohlédl a klikl na link
- Pokud se mu líbí, může ho zakoupit

🎯 TVŮJ ÚKOL:
Vytvoř email, který:
1. Má PŘEDMĚT s PERSONALIZACÍ a emoji ✅ (pokud je jméno v emailu)
2. Má LINK HNED NAHOŘE (2.-3. řádek s emoji 👉)
3. Je FRIENDLY ale PŘÍMÝ (150-180 slov)
4. Má VYSOKÝ CTR - zákazník MUSÍ kliknout
5. Obsahuje CENOVOU NABÍDKU před podpisem
6. Obsahuje KONTAKTY (email, web s emoji)

📝 VÝSTUP:
Vrať POUZE JSON:
{
  "subject": "Předmět s PERSONALIZACÍ + emoji ✅ (30-50 znaků)",
  "message": "Email (120-150 slov, link na 2.-3. řádku s 👉, friendly, kontakty s emoji)"
}

PŘÍKLADY DOBRÝCH PŘEDMĚTŮ:
- Pokud email: adam@seznam.cz → "Adame, váš web je hotový ✅"
- Pokud email: petr.novak@firma.cz → "Petře, máte nový web ✅"
- Pokud email: info@firma.cz → "Váš nový web je připravený ✅"
- Pokud email: jana@email.cz → "Jano, podívejte se na váš web ✅"

PŘÍKLAD DOBRÉ STRUKTURY:
"Vytvořili jsme pro vás nový web! 🎉

👉 Podívejte se: [URL]

Je moderní, responzivní a připravený k použití. Navrhli jsme ho tak, aby skvěle reprezentoval vaše podnikání a přilákal nové zákazníky.

Líbí se vám? Můžeme ho hned nasadit na vaši doménu. Stačí odpovědět na tento email nebo nás kontaktovat.

💰 Pokud se rozhodnete do 24 hodin, cena je 10 000 Kč včetně dalších úprav na míru zdarma. Poté bude cena 20 000 Kč.

S pozdravem,
Tým Mai.cz
📞 777 89 69 55
📧 web@mai.cz
🌐 mai.cz"

KRITICKÉ: 
- Předmět = PERSONALIZACE (pokud možno) + emoji ✅
- Link viditelný HNED (2.-3. řádek s 👉)
- Friendly tón
- CENOVÁ NABÍDKA před podpisem: "Pokud se rozhodnete do 24 hodin, cena je 10 000 Kč včetně dalších úprav na míru zdarma. Poté bude cena 20 000 Kč."
- PODPIS MUSÍ BÝT VŽDY: "S pozdravem, Tým Mai.cz" + telefon 777 89 69 55 + email + web
- NIKDY nepoužívej údaje zákazníka v podpisu!`;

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
  // Extrakce jména z emailu pro personalizaci
  const emailPrefix = customerEmail.split('@')[0].toLowerCase();
  const commonNames: { [key: string]: string } = {
    'adam': 'Adame',
    'petr': 'Petře',
    'jan': 'Jane',
    'jana': 'Jano',
    'martin': 'Martine',
    'tomas': 'Tomáši',
    'jakub': 'Jakube',
    'lukas': 'Lukáši',
    'david': 'Davide',
    'ondrej': 'Ondřeji',
    'michal': 'Michale',
    'pavel': 'Pavle',
    'jiri': 'Jiří',
    'marek': 'Marku',
    'vojtech': 'Vojtěchu'
  };
  
  const personalizedName = commonNames[emailPrefix];
  const subject = personalizedName 
    ? `${personalizedName}, váš web je hotový ✅`
    : "Váš nový web je připravený ✅";
  
  const message = `Vytvořili jsme pro vás nový web! 🎉

👉 Podívejte se: ${websiteUrl}

Je moderní, responzivní a připravený k použití. Navrhli jsme ho tak, aby skvěle reprezentoval vaše podnikání a přilákal nové zákazníky.

Líbí se vám? Můžeme ho hned nasadit na vaši doménu. Stačí odpovědět na tento email nebo nás kontaktovat.

💰 Pokud se rozhodnete do 24 hodin, cena je 10 000 Kč včetně dalších úprav na míru zdarma. Poté bude cena 20 000 Kč.

S pozdravem,
Tým Mai.cz
📞 777 89 69 55
📧 web@mai.cz
🌐 mai.cz`;

  return { subject, message };
}

async function handleSendEmail(body: any): Promise<Response> {
  try {
    const emailId = body.email_id;

    if (!emailId) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email ID je povinné' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (!resend) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Resend API není nakonfigurováno. Kontaktujte administrátora.' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Sending email:', emailId);

    const { data: emailData, error: fetchError } = await supabase
      .from('sales_emails')
      .select('*')
      .eq('id', emailId)
      .single();

    if (fetchError || !emailData) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email nenalezen v databázi' 
      }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (emailData.sent) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email již byl odeslán' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Sending via Resend to:', emailData.customer_email);

    const { data: resendData, error: resendError } = await resend.emails.send({
      from: emailData.sender,
      to: emailData.customer_email,
      subject: emailData.subject,
      text: emailData.message,
    });

    if (resendError) {
      console.error('Resend error:', resendError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při odesílání emailu: ' + resendError.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Email sent successfully via Resend:', resendData.id);

    const { error: updateError } = await supabase
      .from('sales_emails')
      .update({ 
        sent: true, 
        sent_at: new Date().toISOString(),
        status: 'sent',
        metadata: {
          ...emailData.metadata,
          resend_id: resendData.id
        }
      })
      .eq('id', emailId);

    if (updateError) {
      console.error('Error updating email status:', updateError);
    }

    return new Response(JSON.stringify({
      success: true,
      resend_id: resendData.id,
      message: 'Email byl úspěšně odeslán'
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při odesílání emailu'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

async function handleGenerateFollowUp(body: any): Promise<Response> {
  try {
    const customerEmail = body.customer_email || '';
    const websiteUrl = body.website_url || '';
    const userId = body.user_id;
    const originalEmailId = body.original_email_id;

    if (!customerEmail.trim() || !websiteUrl.trim()) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email zákazníka a URL webu jsou povinné' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Generating follow-up email...');
    const startTime = Date.now();

    const { subject, message } = createFollowUpEmail(customerEmail, websiteUrl);
    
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
        is_follow_up: true,
        original_email_id: originalEmailId,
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

    console.log('Follow-up email saved:', emailId);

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
    console.error('Error generating follow-up:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při generování follow-up emailu'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

function createFollowUpEmail(customerEmail: string, websiteUrl: string): { subject: string; message: string } {
  // Extrakce jména z emailu pro personalizaci
  const emailPrefix = customerEmail.split('@')[0].toLowerCase();
  const commonNames: { [key: string]: string } = {
    'adam': 'Adame',
    'petr': 'Petře',
    'jan': 'Jane',
    'jana': 'Jano',
    'martin': 'Martine',
    'tomas': 'Tomáši',
    'jakub': 'Jakube',
    'lukas': 'Lukáši',
    'david': 'Davide',
    'ondrej': 'Ondřeji',
    'michal': 'Michale',
    'pavel': 'Pavle',
    'jiri': 'Jiří',
    'marek': 'Marku',
    'vojtech': 'Vojtěchu'
  };
  
  const personalizedName = commonNames[emailPrefix];
  const subject = personalizedName 
    ? `${personalizedName}, stále čeká váš web 🌐`
    : "Váš web stále čeká 🌐";
  
  const greeting = personalizedName ? `Ahoj ${personalizedName.slice(0, -1)}e,` : "Dobrý den,";
  
  const message = `${greeting}

před pár dny jsme vám psali o vašem novém webu. Chtěli jsme se jen ujistit, že jste si ho stihli prohlédnout:

👉 ${websiteUrl}

Web je stále připravený a čeká na vás. Pokud se vám líbí a chtěli byste ho nasadit na vaši doménu, stačí nám napsat zpět.

Rádi vám s tím pomůžeme! 😊

S pozdravem,
Tým Mai.cz
📞 777 89 69 55
📧 web@mai.cz
🌐 mai.cz`;

  return { subject, message };
}
