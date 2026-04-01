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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { prompt, generation_id, user_id } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Prompt je povinný' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    
    if (!OPENROUTER_API_KEY) {
      console.error('OPENROUTER_API_KEY not configured');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'OpenRouter API klíč není nakonfigurován' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log('Generating web with Gemini Flash 3.0, prompt length:', prompt.length);

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://mai.cz',
        'X-Title': 'Mai.cz AI Webare'
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          {
            role: 'system',
            content: 'Jsi expert na tvorbu webových stránek. Vytvoř kompletní, funkční a moderní HTML stránku s inline CSS a JavaScript. Stránka musí být plně responzivní, vizuálně atraktivní a ready-to-use. Vrať pouze čistý HTML kód bez jakýchkoliv markdown bloků nebo vysvětlení.'
          },
          {
            role: 'user',
            content: `Na základě tohoto popisu vytvoř kompletní HTML stránku:\n\n${prompt}\n\nPožadavky:\n- Kompletní HTML dokument s <!DOCTYPE html>\n- Moderní, čistý design s inline CSS\n- Plně responzivní (mobile-first)\n- Použij moderní CSS (flexbox, grid, transitions)\n- Přidej interaktivní prvky s vanilla JavaScript pokud to dává smysl\n- Použij moderní fonty (Google Fonts)\n- Kvalitní UX/UI s důrazem na čitelnost\n- Bez externích závislostí (vše inline)\n\nVrať pouze HTML kód, nic jiného.`
          }
        ],
        temperature: 0.7,
        max_tokens: 8000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: `OpenRouter API error: ${response.status}` 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const responseData = await response.json();
    let htmlContent = responseData.choices?.[0]?.message?.content;

    if (!htmlContent) {
      console.error('No content in OpenRouter response');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Gemini nevrátil žádný obsah' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Očistit případné markdown bloky
    htmlContent = htmlContent.trim();
    if (htmlContent.startsWith('```html')) {
      htmlContent = htmlContent.replace(/^```html\n/, '').replace(/\n```$/, '');
    } else if (htmlContent.startsWith('```')) {
      htmlContent = htmlContent.replace(/^```\n/, '').replace(/\n```$/, '');
    }

    console.log('Web generated successfully, HTML length:', htmlContent.length);

    // Uložit HTML do Supabase Storage
    const fileName = `${generation_id || crypto.randomUUID()}.html`;
    const filePath = `generated-webs/${fileName}`;
    
    const { error: storageError } = await supabase.storage
      .from('webare-storage')
      .upload(filePath, htmlContent, {
        contentType: 'text/html',
        upsert: true
      });

    if (storageError) {
      console.error('Storage error:', storageError);
    }

    // Získat public URL
    const { data: { publicUrl } } = supabase.storage
      .from('webare-storage')
      .getPublicUrl(filePath);

    // Uložit záznam do databáze
    if (generation_id && user_id) {
      const { error: dbError } = await supabase
        .from('webare_generated_webs')
        .insert({
          id: crypto.randomUUID(),
          generation_id: generation_id,
          user_id: user_id,
          html_content: htmlContent,
          storage_path: filePath,
          public_url: publicUrl,
          html_size: htmlContent.length,
          created_at: new Date().toISOString()
        });

      if (dbError) {
        console.error('Database error:', dbError);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        html: htmlContent,
        storage_path: filePath,
        public_url: publicUrl
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error: any) {
    console.error('Error in ai-agent-webare-generate:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Neznámá chyba' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
