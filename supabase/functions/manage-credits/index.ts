import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CreditRequest {
  action: 'deduct' | 'add';
  amount: number;
  functionId?: string;
  description: string;
  userId?: string; // Pro admin operace
}

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Create Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get user from auth header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ success: false, error: 'Chybí autentifikace' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser(token);

    if (authError || !user) {
      return new Response(
        JSON.stringify({ success: false, error: 'Neplatná autentifikace' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const {
      action,
      amount,
      functionId,
      description,
      userId
    }: CreditRequest = await req.json();

    // Validace vstupu
    if (!action || !amount || amount <= 0) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chybí povinné parametry nebo neplatná částka' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Pro přidávání kreditů vyžaduj admin roli
    if (action === 'add') {
      const { data: userRole } = await supabaseClient
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .single();

      if (!userRole || userRole.role !== 'admin') {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Přidávat kredity mohou pouze administrátoři' 
          }),
          { 
            status: 403, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        );
      }
    }

    // Určí target user ID (pro deduct je to current user, pro add může být jiný)
    const targetUserId = action === 'deduct' ? user.id : (userId || user.id);

    // Získej aktuální zůstatek a ověř dostatek kreditů pro deduct
    if (action === 'deduct') {
      const { data: currentCredits, error: creditsError } = await supabaseClient
        .from('user_credits')
        .select('balance')
        .eq('user_id', targetUserId)
        .single();

      if (creditsError || !currentCredits) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Nepodařilo se načíst aktuální zůstatek kreditů' 
          }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        );
      }

      if (currentCredits.balance < amount) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Nedostatek kreditů pro tuto operaci' 
          }),
          { 
            status: 400, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        );
      }

      // Odečti kredity
      const newBalance = currentCredits.balance - amount;
      const { data: updatedCredits, error: updateError } = await supabaseClient
        .from('user_credits')
        .update({ 
          balance: newBalance,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', targetUserId)
        .select('balance')
        .single();

      if (updateError) {
        console.error('Update error:', updateError);
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Chyba při odečítání kreditů' 
          }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        );
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          newBalance: updatedCredits.balance,
          message: `Úspěšně odečteno ${amount} kreditů`
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );

    } else {
      // Přidej kredity
      const { data: currentCredits, error: creditsError } = await supabaseClient
        .from('user_credits')
        .select('balance')
        .eq('user_id', targetUserId)
        .single();

      let newBalance: number;
      
      if (creditsError && creditsError.code === 'PGRST116') {
        // Uživatel nemá záznam v user_credits, vytvoř ho
        const { data: newCredits, error: createError } = await supabaseClient
          .from('user_credits')
          .insert([
            {
              user_id: targetUserId,
              balance: amount
            }
          ])
          .select('balance')
          .single();

        if (createError) {
          console.error('Create error:', createError);
          return new Response(
            JSON.stringify({ 
              success: false, 
              error: 'Chyba při vytváření kreditového účtu' 
            }),
            { 
              status: 500, 
              headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            }
          );
        }

        newBalance = newCredits.balance;
      } else if (creditsError) {
        console.error('Credits error:', creditsError);
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Nepodařilo se načíst aktuální zůstatek kreditů' 
          }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        );
      } else {
        // Přidej kredity k existujícímu zůstatku
        newBalance = currentCredits.balance + amount;
        const { data: updatedCredits, error: updateError } = await supabaseClient
          .from('user_credits')
          .update({ 
            balance: newBalance,
            updated_at: new Date().toISOString()
          })
          .eq('user_id', targetUserId)
          .select('balance')
          .single();

        if (updateError) {
          console.error('Update error:', updateError);
          return new Response(
            JSON.stringify({ 
              success: false, 
              error: 'Chyba při přidávání kreditů' 
            }),
            { 
              status: 500, 
              headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            }
          );
        }

        newBalance = updatedCredits.balance;
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          newBalance: newBalance,
          message: `Úspěšně přidáno ${amount} kreditů`
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

  } catch (error) {
    console.error('Function error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Vnitřní chyba serveru' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
}); 