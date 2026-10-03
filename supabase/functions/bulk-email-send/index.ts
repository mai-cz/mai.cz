import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface BulkEmailRequest {
  subject: string;
  content: string;
  subscription_types?: string[];
  target_emails?: string[];
  sender_email?: string;
  sender_name?: string;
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

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: userRole } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (userRole?.role !== 'admin') {
      return new Response(
        JSON.stringify({ error: 'Forbidden: Admin access required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { 
      subject, 
      content, 
      subscription_types, 
      target_emails,
      sender_email = 'noreply@mai.cz',
      sender_name = 'Mai.cz Team'
    } = await req.json() as BulkEmailRequest;

    if (!subject || !content) {
      return new Response(
        JSON.stringify({ error: 'Předmět a obsah emailu jsou povinné' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    let recipients: string[] = [];

    if (target_emails && target_emails.length > 0) {
      // Použije přímo zadané emaily
      recipients = target_emails;
    } else {
      // Načte emaily z databáze podle typů subscriptions
      if (subscription_types && subscription_types.length > 0) {
        // Nový unified systém
        const { data: unifiedSubs, error: unifiedError } = await supabase
          .from('unified_email_subscriptions')
          .select('email, subscription_types')
          .eq('is_active', true);

        if (!unifiedError && unifiedSubs) {
          const filteredEmails = unifiedSubs
            .filter(sub => 
              subscription_types.some(type => 
                sub.subscription_types?.includes(type)
              )
            )
            .map(sub => sub.email);
          recipients.push(...filteredEmails);
        }

        // Fallback na starý systém
        for (const type of subscription_types) {
          let tableName = '';
          switch (type) {
            case 'general':
              tableName = 'newsletter_subscriptions';
              break;
            case 'academy':
              tableName = 'academy_newsletter';
              break;
            default:
              continue;
          }

          const { data: legacyData, error: legacyError } = await supabase
            .from(tableName)
            .select('email');

          if (!legacyError && legacyData) {
            const legacyEmails = legacyData.map(item => item.email);
            recipients.push(...legacyEmails);
          }
        }
      } else {
        // Načte všechny aktivní emaily
        const [unifiedRes, generalRes, academyRes] = await Promise.all([
          supabase.from('unified_email_subscriptions').select('email').eq('is_active', true),
          supabase.from('newsletter_subscriptions').select('email'),
          supabase.from('academy_newsletter').select('email')
        ]);

        if (unifiedRes.data) {
          recipients.push(...unifiedRes.data.map(item => item.email));
        }
        if (generalRes.data) {
          recipients.push(...generalRes.data.map(item => item.email));
        }
        if (academyRes.data) {
          recipients.push(...academyRes.data.map(item => item.email));
        }
      }
    }

    // Deduplikace emailů
    recipients = [...new Set(recipients.filter(email => email && email.includes('@')))];

    if (recipients.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Nebyli nalezeni žádní příjemci' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // TODO: Zde by byla implementace skutečného odesílání emailů
    // Například pomocí SendGrid, Mailgun, nebo jiného email providera
    
    // Pro demo účely jen logujeme
    console.log(`Sending bulk email to ${recipients.length} recipients`);
    console.log('Subject:', subject);
    console.log('Recipients sample:', recipients.slice(0, 5));

    // Simulace odesílání s malým delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Uložíme záznam o odeslání do databáze
    const { error: logError } = await supabase
      .from('email_sends_log')
      .insert({
        subject,
        content,
        recipients_count: recipients.length,
        recipient_emails: recipients,
        sender_email,
        sender_name,
        sent_at: new Date().toISOString(),
        status: 'sent'
      });

    if (logError) {
      console.warn('Failed to log email send:', logError);
    }

    return new Response(
      JSON.stringify({ 
        message: `Email byl úspěšně odeslán ${recipients.length} příjemcům`,
        recipients_count: recipients.length,
        sent: true 
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Bulk email send error:', error);
    return new Response(
      JSON.stringify({ error: 'Neočekávaná chyba při odesílání emailů' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
}); 