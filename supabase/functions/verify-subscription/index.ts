import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { 
      user_id,
      subscription_id = null,
      force_refresh = false
    } = req.method === 'GET' ? 
      Object.fromEntries(new URL(req.url).searchParams) : 
      await req.json();

    if (!user_id) {
      return new Response(
        JSON.stringify({ error: 'user_id je povinné' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          }
        }
      );
    }

    const STRIPE_SECRET_KEY = Deno.env.get('STRIPE_SECRET_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!STRIPE_SECRET_KEY || !supabaseUrl || !supabaseKey) {
      throw new Error('Chybí API klíče pro Stripe nebo Supabase');
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log(`Verifying subscription for user: ${user_id}`);

         // 1. Načti informace o uživatelově předplatném z databáze
     let { data: userSubscription, error: subError } = await supabase
      .from('user_subscriptions')
      .select(`
        *,
        subscription_plans (
          id,
          name,
          price,
          currency,
          billing_interval,
          features
        )
      `)
      .eq('user_id', user_id)
      .eq('status', 'active')
      .single();

    if (subError && subError.code !== 'PGRST116') {
      console.error('Database error:', subError);
    }

    // 2. Pokud je zadané subscription_id nebo force_refresh, ověř přímo přes Stripe
    let stripeSubscription = null;
    if (subscription_id || (userSubscription?.stripe_subscription_id && force_refresh)) {
      const targetSubscriptionId = subscription_id || userSubscription.stripe_subscription_id;
      
      try {
        const response = await fetch(`https://api.stripe.com/v1/subscriptions/${targetSubscriptionId}`, {
          headers: {
            'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
          },
        });

        if (response.ok) {
          stripeSubscription = await response.json();
        } else {
          console.error(`Stripe subscription not found: ${targetSubscriptionId}`);
        }
      } catch (error) {
        console.error('Error fetching Stripe subscription:', error);
      }
    }

         // 3. Pokud máme Stripe data, aktualizuj lokální databázi
     if (stripeSubscription) {
       const subscriptionData = {
         user_id: user_id,
         stripe_subscription_id: (stripeSubscription as any).id,
         stripe_customer_id: (stripeSubscription as any).customer,
         status: (stripeSubscription as any).status,
         current_period_start: new Date((stripeSubscription as any).current_period_start * 1000).toISOString(),
         current_period_end: new Date((stripeSubscription as any).current_period_end * 1000).toISOString(),
        cancel_at_period_end: stripeSubscription.cancel_at_period_end,
        canceled_at: stripeSubscription.canceled_at ? 
          new Date(stripeSubscription.canceled_at * 1000).toISOString() : null,
        trial_start: stripeSubscription.trial_start ? 
          new Date(stripeSubscription.trial_start * 1000).toISOString() : null,
        trial_end: stripeSubscription.trial_end ? 
          new Date(stripeSubscription.trial_end * 1000).toISOString() : null,
        metadata: stripeSubscription.metadata || {}
      };

      // Aktualizuj nebo vlož předplatné
      await supabase
        .from('user_subscriptions')
        .upsert(subscriptionData, {
          onConflict: 'user_id,stripe_subscription_id'
        });

      // Načti aktualizované data
      const { data: updatedSub } = await supabase
        .from('user_subscriptions')
        .select(`
          *,
          subscription_plans (
            id,
            name,
            price,
            currency,
            billing_interval,
            features,
            monthly_credits
          )
        `)
        .eq('user_id', user_id)
        .eq('stripe_subscription_id', stripeSubscription.id)
        .single();

      if (updatedSub) {
        userSubscription = updatedSub;
        
        // Synchronizuj kredity s novým plánem při úspěšném upgradu
        if (updatedSub.status === 'active' && updatedSub.subscription_plans?.monthly_credits) {
          const monthlyCredits = updatedSub.subscription_plans.monthly_credits;
          
          try {
            // Zavolej funkci pro synchronizaci kreditů s přenosem nevyužitých kreditů
            await supabase.rpc('sync_user_credits_with_subscription', {
              p_user_id: user_id,
              p_monthly_credits: monthlyCredits
            });
            
            console.log(`Credits synchronized for user ${user_id}: ${monthlyCredits} monthly credits`);
          } catch (creditError) {
            console.error('Error synchronizing credits:', creditError);
          }
        }
      }
    }

    // 4. Určení stavu předplatného
    let subscriptionStatus = {
      is_active: false,
      is_trial: false,
      is_canceled: false,
      is_past_due: false,
      days_remaining: null as number | null,
      trial_days_remaining: null as number | null,
      next_billing_date: null as string | null,
      cancel_at_period_end: false,
      plan: null as any
    };

    if (userSubscription) {
      const now = new Date();
      const periodEnd = new Date(userSubscription.current_period_end);
      const trialEnd = userSubscription.trial_end ? new Date(userSubscription.trial_end) : null;

      subscriptionStatus.is_active = ['active', 'trialing'].includes(userSubscription.status);
      subscriptionStatus.is_trial = userSubscription.status === 'trialing' && trialEnd && trialEnd > now;
      subscriptionStatus.is_canceled = userSubscription.status === 'canceled';
      subscriptionStatus.is_past_due = userSubscription.status === 'past_due';
      subscriptionStatus.cancel_at_period_end = userSubscription.cancel_at_period_end || false;
      subscriptionStatus.next_billing_date = userSubscription.current_period_end;

      // Vypočítej zbývající dny
      if (periodEnd > now) {
        subscriptionStatus.days_remaining = Math.ceil((periodEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      }

      if (subscriptionStatus.is_trial && trialEnd) {
        subscriptionStatus.trial_days_remaining = Math.ceil((trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      }

      subscriptionStatus.plan = userSubscription.subscription_plans;
    }

    // 5. Načti informace o Stripe zákazníkovi
    let customerInfo = null;
    if (userSubscription?.stripe_customer_id) {
      try {
        const customerResponse = await fetch(`https://api.stripe.com/v1/customers/${userSubscription.stripe_customer_id}`, {
          headers: {
            'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
          },
        });

        if (customerResponse.ok) {
          const customer = await customerResponse.json();
          customerInfo = {
            email: customer.email,
            name: customer.name,
            default_payment_method: customer.invoice_settings?.default_payment_method,
            balance: customer.balance,
            currency: customer.currency
          };
        }
      } catch (error) {
        console.error('Error fetching customer info:', error);
      }
    }

    // 6. Formátování odpovědi
    const result = {
      success: true,
      user_id: user_id,
      subscription: userSubscription ? {
        id: userSubscription.id,
        stripe_subscription_id: userSubscription.stripe_subscription_id,
        stripe_customer_id: userSubscription.stripe_customer_id,
        plan_id: userSubscription.plan_id,
        status: userSubscription.status,
        current_period_start: userSubscription.current_period_start,
        current_period_end: userSubscription.current_period_end,
        cancel_at_period_end: userSubscription.cancel_at_period_end,
        canceled_at: userSubscription.canceled_at,
        trial_start: userSubscription.trial_start,
        trial_end: userSubscription.trial_end,
        created_at: userSubscription.created_at,
        updated_at: userSubscription.updated_at
      } : null,
      subscription_status: subscriptionStatus,
      customer_info: customerInfo,
      stripe_data: force_refresh && stripeSubscription ? {
        id: stripeSubscription.id,
        status: stripeSubscription.status,
        current_period_start: stripeSubscription.current_period_start,
        current_period_end: stripeSubscription.current_period_end,
        items: stripeSubscription.items?.data || []
      } : null,
      last_verified: new Date().toISOString(),
      type: 'subscription_verification'
    };

    console.log(`Subscription verification completed for user ${user_id}: ${subscriptionStatus.is_active ? 'ACTIVE' : 'INACTIVE'}`);

    return new Response(
      JSON.stringify(result),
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