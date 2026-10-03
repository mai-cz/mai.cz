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

const smsbranaLogin = Deno.env.get('SMSBRANA_LOGIN');
const smsbranaPassword = Deno.env.get('SMSBRANA_PASSWORD');

// Funkce pro propojení AI Sales s AI Leads
async function updateLeadStatusFromEmail(customerEmail: string, websiteUrl: string, customerPhone?: string) {
  try {
    console.log('🔗 Propojuji AI Sales s AI Leads...');
    
    // Extrahuj doménu z emailu (např. honza@htsystem.cz -> htsystem.cz)
    const emailDomain = customerEmail.split('@')[1]?.toLowerCase();
    
    // Normalizuj website URL (odstraň http://, https://, www.)
    const normalizedWebsite = websiteUrl
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .toLowerCase()
      .split('/')[0]; // Vezmi jen doménu bez path
    
    // Normalizuj telefon (odstraň mezery, pomlčky)
    const normalizedPhone = customerPhone?.replace(/[\s\-]/g, '');
    
    // Hledej lead podle:
    // 1. Shoda domény z emailu s webem v leads
    // 2. Shoda webu
    // 3. Shoda telefonu
    let query = supabase
      .from('leads')
      .select('*');
    
    // Nejdřív zkus najít podle domény z emailu
    if (emailDomain) {
      const { data: leadsByEmail } = await query.ilike('website', `%${emailDomain}%`);
      
      if (leadsByEmail && leadsByEmail.length > 0) {
        console.log(`✅ Nalezen lead podle emailové domény: ${emailDomain}`);
        await updateLeadStatus(leadsByEmail[0].id);
        return;
      }
    }
    
    // Zkus najít podle webu
    if (normalizedWebsite) {
      const { data: leadsByWebsite } = await supabase
        .from('leads')
        .select('*')
        .ilike('website', `%${normalizedWebsite}%`);
      
      if (leadsByWebsite && leadsByWebsite.length > 0) {
        console.log(`✅ Nalezen lead podle webu: ${normalizedWebsite}`);
        await updateLeadStatus(leadsByWebsite[0].id);
        return;
      }
    }
    
    // Zkus najít podle telefonu
    if (normalizedPhone) {
      const { data: leadsByPhone } = await supabase
        .from('leads')
        .select('*')
        .ilike('phone', `%${normalizedPhone}%`);
      
      if (leadsByPhone && leadsByPhone.length > 0) {
        console.log(`✅ Nalezen lead podle telefonu: ${normalizedPhone}`);
        await updateLeadStatus(leadsByPhone[0].id);
        return;
      }
    }
    
    console.log('ℹ️ Lead nenalezen v databázi AI Leads');
    
  } catch (error) {
    console.error('❌ Chyba při propojování s AI Leads:', error);
  }
}

async function updateLeadStatus(leadId: string) {
  try {
    const { error } = await supabase
      .from('leads')
      .update({ 
        status: 'proposal',
        updated_at: new Date().toISOString()
      })
      .eq('id', leadId);
    
    if (error) {
      console.error('Chyba při aktualizaci lead statusu:', error);
    } else {
      console.log('✅ Lead status aktualizován na "proposal" (Nabídka)');
    }
  } catch (error) {
    console.error('Chyba při aktualizaci lead statusu:', error);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    // Never trust client-supplied user_id
    body.user_id = user.id;
    
    // Check if this is a send action
    if (body.action === 'send') {
      return await handleSendEmail(body, user.id);
    }

    // Check if this is a send SMS action
    if (body.action === 'send_sms') {
      return await handleSendSMS(body, user.id);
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

async function handleSendEmail(body: any, authUserId: string): Promise<Response> {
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

    if (emailData.user_id !== authUserId) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Forbidden' 
      }), {
        status: 403,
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

    // Propojení s AI Leads - aktualizuj status leadu na Nabídka (proposal)
    await updateLeadStatusFromEmail(emailData.customer_email, emailData.website_url, emailData.customer_phone);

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

async function handleSendSMS(body: any, authUserId: string): Promise<Response> {
  try {
    const emailId = body.email_id;
    const phoneNumber = body.phone_number;

    if (!emailId || !phoneNumber) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Email ID a telefonní číslo jsou povinné' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (!smsbranaLogin || !smsbranaPassword) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'SMSBrana API není nakonfigurováno. Kontaktujte administrátora.' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('Sending SMS:', emailId, phoneNumber);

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

    if (emailData.user_id !== authUserId) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Forbidden' 
      }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (emailData.sms_sent) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'SMS již byla odeslána' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const smsMessage = createSMSMessage(emailData.customer_email, emailData.website_url);

    console.log('Sending SMS via SMSBrana to:', phoneNumber);
    console.log('SMS message:', smsMessage);

    const smsResult = await sendSMSViaSMSBrana(phoneNumber, smsMessage);

    if (!smsResult.success) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Chyba při odesílání SMS: ' + smsResult.error 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log('SMS sent successfully via SMSBrana:', smsResult.sms_id);

    const { error: updateError } = await supabase
      .from('sales_emails')
      .update({ 
        customer_phone: phoneNumber,
        sms_sent: true, 
        sms_sent_at: new Date().toISOString(),
        sms_message: smsMessage,
        sms_id: smsResult.sms_id
      })
      .eq('id', emailId);

    if (updateError) {
      console.error('Error updating SMS status:', updateError);
    }

    return new Response(JSON.stringify({
      success: true,
      sms_id: smsResult.sms_id,
      message: 'SMS byla úspěšně odeslána',
      sms_message: smsMessage
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error sending SMS:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message || 'Chyba při odesílání SMS'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

function createSMSMessage(customerEmail: string, websiteUrl: string): string {
  const emailPrefix = customerEmail.split('@')[0].toLowerCase();
  const commonNames: { [key: string]: string } = {
    'adam': 'Adame',
    'petr': 'Petre',
    'jan': 'Jane',
    'jana': 'Jano',
    'martin': 'Martine',
    'tomas': 'Tomasi',
    'jakub': 'Jakube',
    'lukas': 'Lukasi',
    'david': 'Davide',
    'ondrej': 'Ondreji',
    'michal': 'Michale',
    'pavel': 'Pavle',
    'jiri': 'Jiri',
    'marek': 'Marku',
    'vojtech': 'Vojtechu'
  };
  
  const personalizedName = commonNames[emailPrefix];
  const greeting = personalizedName ? `Ahoj ${personalizedName.slice(0, -1)}e!` : "Ahoj!";
  
  const message = `${greeting} Vytvorili jsme pro vas novy web: ${websiteUrl}
Libi se? Do 24h jen 10.000 Kc!
Mai.cz 777896955`;

  return message;
}

async function sendSMSViaSMSBrana(phoneNumber: string, message: string): Promise<{ success: boolean; sms_id?: string; error?: string }> {
  try {
    let normalizedPhone = phoneNumber.replace(/[\s\-]/g, '');
    
    if (normalizedPhone.startsWith('+420')) {
      normalizedPhone = normalizedPhone.substring(4);
    } else if (normalizedPhone.startsWith('00420')) {
      normalizedPhone = normalizedPhone.substring(5);
    }

    const url = `https://api.smsbrana.cz/smsconnect/http.php?login=${encodeURIComponent(smsbranaLogin!)}&password=${encodeURIComponent(smsbranaPassword!)}&action=send_sms&number=${encodeURIComponent(normalizedPhone)}&message=${encodeURIComponent(message)}`;
    
    const response = await fetch(url);
    const responseText = await response.text();
    
    console.log('SMSBrana response:', responseText);

    const errMatch = responseText.match(/<err>(\d+)<\/err>/);
    const smsIdMatch = responseText.match(/<sms_id>(\d+)<\/sms_id>/);
    
    if (!errMatch) {
      return { success: false, error: 'Neplatná odpověď z SMSBrana' };
    }

    const errCode = parseInt(errMatch[1]);
    
    if (errCode !== 0) {
      const errorMessages: { [key: number]: string } = {
        1: 'Neznámá chyba',
        2: 'Neplatný login',
        3: 'Neplatné heslo',
        4: 'Neplatný čas',
        5: 'Nepovolená IP adresa',
        6: 'Neplatný název akce',
        7: 'Duplicitní požadavek',
        8: 'Chyba databáze',
        9: 'Nedostatečný kredit',
        10: 'Neplatné číslo příjemce',
        11: 'Prázdný text zprávy',
        12: 'SMS je příliš dlouhá'
      };
      
      return { 
        success: false, 
        error: errorMessages[errCode] || `Chyba ${errCode}` 
      };
    }

    const smsId = smsIdMatch ? smsIdMatch[1] : undefined;
    
    return { 
      success: true, 
      sms_id: smsId 
    };

  } catch (error) {
    console.error('SMSBrana API error:', error);
    return { 
      success: false, 
      error: error.message || 'Chyba při komunikaci s SMSBrana' 
    };
  }
}
