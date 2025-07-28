import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SubscriptionRequest {
  email: string;
  subscription_type: 'general' | 'academy' | 'business' | 'education' | 'marketing';
  source?: string; // Odkud přišla registrace (footer, academy-page, etc.)
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { email, subscription_type, source } = await req.json() as SubscriptionRequest;

    if (!email || !email.includes('@')) {
      return new Response(
        JSON.stringify({ error: 'Neplatný email' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Zkontrolujeme, jestli email už existuje pro daný typ
    const { data: existingSubscription, error: checkError } = await supabase
      .from('unified_email_subscriptions')
      .select('id, subscription_types')
      .eq('email', email.toLowerCase().trim())
      .maybeSingle();

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('Error checking existing subscription:', checkError);
      return new Response(
        JSON.stringify({ error: 'Chyba při kontrole existence emailu' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    if (existingSubscription) {
      // Email už existuje, zkontrolujeme typy
      const currentTypes = existingSubscription.subscription_types || [];
      
      if (currentTypes.includes(subscription_type)) {
        return new Response(
          JSON.stringify({ 
            message: 'Email už je přihlášen k tomuto typu newsletteru',
            already_subscribed: true 
          }),
          { 
            status: 200, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }

      // Přidáme nový typ k existujícím
      const updatedTypes = [...currentTypes, subscription_type];
      
      const { error: updateError } = await supabase
        .from('unified_email_subscriptions')
        .update({ 
          subscription_types: updatedTypes,
          updated_at: new Date().toISOString()
        })
        .eq('id', existingSubscription.id);

      if (updateError) {
        console.error('Error updating subscription:', updateError);
        return new Response(
          JSON.stringify({ error: 'Chyba při aktualizaci subscription' }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }

      return new Response(
        JSON.stringify({ 
          message: 'Email byl úspěšně přidán k novému typu newsletteru',
          updated: true 
        }),
        { 
          status: 200, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Email neexistuje, vytvoříme nový záznam
    const { error: insertError } = await supabase
      .from('unified_email_subscriptions')
      .insert({
        email: email.toLowerCase().trim(),
        subscription_types: [subscription_type],
        source: source || 'website',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (insertError) {
      console.error('Error inserting subscription:', insertError);
      return new Response(
        JSON.stringify({ error: 'Chyba při vytváření subscription' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Migrace do starých tabulek pro zpětnou kompatibilitu
    try {
      if (subscription_type === 'general') {
        await supabase
          .from('newsletter_subscriptions')
          .insert({ email: email.toLowerCase().trim() });
      } else if (subscription_type === 'academy') {
        await supabase
          .from('academy_newsletter')
          .insert({ email: email.toLowerCase().trim() });
      }
    } catch (migrationError) {
      // Logujeme, ale nepřerušujeme proces - hlavní subscription už byl vytvořen
      console.warn('Migration to legacy tables failed:', migrationError);
    }

    return new Response(
      JSON.stringify({ 
        message: 'Email byl úspěšně přihlášen k odběru',
        created: true 
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(
      JSON.stringify({ error: 'Neočekávaná chyba serveru' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
}); 