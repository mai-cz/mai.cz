import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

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
      user_id, 
      message,
      conversation_history = []
    } = await req.json();

    if (!user_id || !message) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'user_id a message jsou povinné' 
        }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    // Supabase setup
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');

    if (!supabaseUrl || !supabaseKey || !OPENROUTER_API_KEY) {
      throw new Error('Chybí API klíče');
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log(`[data-context-chat] Processing for user: ${user_id}`);

    // 1. Načti soubory uživatele (ignoruj chyby pokud tabulka je prázdná)
    const { data: files } = await supabase
      .from('user_files')
      .select('*')
      .eq('user_id', user_id)
      .order('created_at', { ascending: false })
      .limit(10);

    // 2. Načti URLs (ignoruj chyby pokud tabulka je prázdná)
    const { data: urls } = await supabase
      .from('user_urls')
      .select('*')
      .eq('user_id', user_id)
      .order('created_at', { ascending: false })
      .limit(10);

    // 3. Načti texty (ignoruj chyby pokud tabulka je prázdná)
    const { data: texts } = await supabase
      .from('user_texts')
      .select('*')
      .eq('user_id', user_id)
      .order('created_at', { ascending: false })
      .limit(10);

    // 4. Načti brand context (ignoruj chyby)
    const { data: brandContext } = await supabase
      .from('user_brand_contexts')
      .select('*')
      .eq('user_id', user_id)
      .maybeSingle();

    // 5. Načti personalizaci (ignoruj chyby)
    const { data: personalization } = await supabase
      .from('user_onboarding')
      .select('business_type, communication_style, target_customers')
      .eq('user_id', user_id)
      .maybeSingle();

    console.log(`[data-context-chat] Context loaded - Files: ${files?.length || 0}, URLs: ${urls?.length || 0}, Texts: ${texts?.length || 0}`);

    // 6. Sestav kontext pro AI
    let contextParts: string[] = [];

    // Přidej soubory
    if (files && files.length > 0) {
      contextParts.push(`\n=== NAHRANÉ SOUBORY (${files.length}) ===`);
      files.forEach((file, index) => {
        contextParts.push(`\nSoubor ${index + 1}: ${file.name}`);
        if (file.extracted_text) {
          contextParts.push(`Obsah: ${file.extracted_text.substring(0, 1000)}...`);
        }
      });
    }

    // Přidej URLs
    if (urls && urls.length > 0) {
      contextParts.push(`\n=== NAHRANÉ URL ADRESY (${urls.length}) ===`);
      urls.forEach((url, index) => {
        contextParts.push(`\nURL ${index + 1}: ${url.url}`);
        if (url.title) contextParts.push(`Název: ${url.title}`);
        if (url.content) {
          contextParts.push(`Obsah: ${url.content.substring(0, 1000)}...`);
        }
      });
    }

    // Přidej texty
    if (texts && texts.length > 0) {
      contextParts.push(`\n=== NAHRANÉ TEXTY (${texts.length}) ===`);
      texts.forEach((text, index) => {
        contextParts.push(`\nText ${index + 1}:`);
        if (text.title) contextParts.push(`Název: ${text.title}`);
        contextParts.push(`Obsah: ${text.content.substring(0, 1000)}...`);
      });
    }

    // Přidej brand profil
    if (brandContext) {
      contextParts.push(`\n=== AI PROFIL ===`);
      if (brandContext.company_name) {
        contextParts.push(`Název: ${brandContext.company_name}`);
      }
      if (brandContext.industry) {
        contextParts.push(`Odvětví: ${brandContext.industry}`);
      }
      if (brandContext.description) {
        contextParts.push(`Popis: ${brandContext.description}`);
      }
      if (brandContext.tone_summary) {
        contextParts.push(`Tón komunikace: ${brandContext.tone_summary}`);
      }
      if (brandContext.keywords && brandContext.keywords.length > 0) {
        contextParts.push(`Klíčová slova: ${brandContext.keywords.join(', ')}`);
      }
      if (brandContext.target_audience) {
        contextParts.push(`Cílová skupina: ${brandContext.target_audience}`);
      }
      if (brandContext.values) {
        contextParts.push(`Hodnoty: ${brandContext.values}`);
      }
      
      // Pokud je tam analysis_result, přidej i ten
      if (brandContext.analysis_result && brandContext.analysis_result.brand_profile) {
        contextParts.push(`\nStrategický brand profil: ${brandContext.analysis_result.brand_profile.substring(0, 1000)}...`);
      }
    }

    // Přidej personalizaci
    if (personalization) {
      contextParts.push(`\n=== PERSONALIZACE ===`);
      if (personalization.business_type) {
        contextParts.push(`Typ podnikání: ${personalization.business_type}`);
      }
      if (personalization.communication_style) {
        contextParts.push(`Styl komunikace: ${personalization.communication_style}`);
      }
      if (personalization.target_customers) {
        contextParts.push(`Cíloví zákazníci: ${personalization.target_customers}`);
      }
    }

    const fullContext = contextParts.join('\n');

    // 7. Sestav prompt pro AI
    const systemPrompt = `Jsi AI asistent který pomáhá uživateli porozumět jeho nahraným datům a profilu.

DŮLEŽITÉ POKYNY:
- Odpovídej POUZE na základě poskytnutého kontextu níže
- Pokud informace v kontextu nejsou, řekni to upřímně
- Buď konkrétní a cituj konkrétní části dat
- Odpovídej v češtině
- Buď přátelský a užitečný
- Pokud se uživatel ptá na produkty/služby, hledej je v nahraných souborech a textech
- Pokud se ptá na styl komunikace, koukni do AI profilu

KONTEXT UŽIVATELE:
${fullContext}

${fullContext.length === 0 ? '\n⚠️ UPOZORNĚNÍ: Uživatel ještě nenahrál žádná data. Informuj ho o tom a vysvětli, co může nahrát.' : ''}`;

    // 8. Zavolej OpenRouter API
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversation_history,
      { role: 'user', content: message }
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz Data Context Chat'
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-exp:free',
        messages: messages,
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
      throw new Error('Nepodařilo se vygenerovat odpověď');
    }

    // 9. Vrať odpověď
    return new Response(
      JSON.stringify({ 
        success: true, 
        response: aiResponse,
        context_used: {
          files_count: files?.length || 0,
          urls_count: urls?.length || 0,
          texts_count: texts?.length || 0,
          has_profile: !!brandContext,
          has_personalization: !!personalization
        }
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
    console.error('[data-context-chat] Error:', error);
    console.error('[data-context-chat] Error stack:', error.stack);
    console.error('[data-context-chat] Error details:', JSON.stringify(error, null, 2));
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Nastala neočekávaná chyba',
        error_details: error.toString(),
        context_used: {
          files_count: 0,
          urls_count: 0,
          texts_count: 0,
          has_profile: false,
          has_personalization: false
        }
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
