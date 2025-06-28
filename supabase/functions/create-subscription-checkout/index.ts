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
      plan_id,
      price_id = null,
      success_url,
      cancel_url,
      customer_email = null,
      trial_days = 0,
      metadata = {}
    } = await req.json();

    if (!user_id || !plan_id || !success_url || !cancel_url) {
      return new Response(
        JSON.stringify({ error: 'user_id, plan_id, success_url a cancel_url jsou povinné' }),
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

    console.log(`Creating subscription checkout for user: ${user_id}, plan: ${plan_id}`);

    // 1. Načti informace o plánu z databáze
    const { data: plan, error: planError } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('id', plan_id)
      .single();

    if (planError || !plan) {
      throw new Error('Plán předplatného nebyl nalezen');
    }

    // 2. Načti nebo vytvoř Stripe zákazníka
    let stripeCustomerId = null;
    
    // Zkus najít existujícího zákazníka
    const { data: existingCustomer } = await supabase
      .from('stripe_customers')
      .select('stripe_customer_id')
      .eq('user_id', user_id)
      .single();

    if (existingCustomer) {
      stripeCustomerId = existingCustomer.stripe_customer_id;
    } else {
      // Vytvoř nového Stripe zákazníka
      const customerResponse = await fetch('https://api.stripe.com/v1/customers', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email: customer_email || '',
          metadata: JSON.stringify({ user_id: user_id }),
        }),
      });

      if (!customerResponse.ok) {
        throw new Error('Nepodařilo se vytvořit Stripe zákazníka');
      }

      const customer = await customerResponse.json();
      stripeCustomerId = customer.id;

      // Ulož zákazníka do databáze
      await supabase
        .from('stripe_customers')
        .insert({
          user_id: user_id,
          stripe_customer_id: stripeCustomerId,
          email: customer_email
        });
    }

    // 3. Určení price_id pro Stripe
    let finalPriceId = price_id;
    
    if (!finalPriceId) {
      // Pokud není price_id zadané, zkus najít existující nebo vytvoř nové
      if (plan.stripe_price_id) {
        finalPriceId = plan.stripe_price_id;
      } else {
        // Vytvoř nový Stripe produkt a cenu
        console.log('Creating new Stripe product and price...');
        
        // Vytvoř produkt
        const productResponse = await fetch('https://api.stripe.com/v1/products', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            name: plan.name,
            description: plan.description || '',
            metadata: JSON.stringify({ plan_id: plan_id }),
          }),
        });

        if (!productResponse.ok) {
          throw new Error('Nepodařilo se vytvořit Stripe produkt');
        }

        const product = await productResponse.json();

        // Vytvoř cenu
        const priceResponse = await fetch('https://api.stripe.com/v1/prices', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            product: product.id,
            unit_amount: (plan.price * 100).toString(), // Převod na censy
            currency: plan.currency || 'czk',
            recurring: JSON.stringify({
              interval: plan.billing_interval || 'month',
              interval_count: plan.billing_interval_count || 1,
            }),
            metadata: JSON.stringify({ plan_id: plan_id }),
          }),
        });

        if (!priceResponse.ok) {
          throw new Error('Nepodařilo se vytvořit Stripe cenu');
        }

        const priceData = await priceResponse.json();
        finalPriceId = priceData.id;

        // Ulož price_id do databáze
        await supabase
          .from('subscription_plans')
          .update({ 
            stripe_product_id: product.id,
            stripe_price_id: finalPriceId 
          })
          .eq('id', plan_id);
      }
    }

         // 4. Vytvoř Stripe Checkout Session
     const checkoutParams = new URLSearchParams({
       customer: stripeCustomerId!,
      'line_items[0][price]': finalPriceId,
      'line_items[0][quantity]': '1',
      mode: 'subscription',
      success_url: success_url,
      cancel_url: cancel_url,
      'metadata[user_id]': user_id,
      'metadata[plan_id]': plan_id,
      allow_promotion_codes: 'true',
      billing_address_collection: 'required',
      'subscription_data[metadata][user_id]': user_id,
      'subscription_data[metadata][plan_id]': plan_id,
    });

    // Přidej trial pokud je specifikován
    if (trial_days > 0) {
      checkoutParams.append('subscription_data[trial_period_days]', trial_days.toString());
    }

    // Přidej metadata
    Object.entries(metadata).forEach(([key, value]) => {
      checkoutParams.append(`metadata[${key}]`, String(value));
      checkoutParams.append(`subscription_data[metadata][${key}]`, String(value));
    });

    const checkoutResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: checkoutParams,
    });

    if (!checkoutResponse.ok) {
      const errorData = await checkoutResponse.json();
      console.error('Stripe checkout error:', errorData);
      throw new Error(`Nepodařilo se vytvořit checkout session: ${errorData.error?.message || 'Neznámá chyba'}`);
    }

    const checkoutSession = await checkoutResponse.json();

    // 5. Ulož checkout session do databáze pro tracking
    await supabase
      .from('checkout_sessions')
      .insert({
        user_id: user_id,
        plan_id: plan_id,
        stripe_session_id: checkoutSession.id,
        stripe_customer_id: stripeCustomerId,
        price_id: finalPriceId,
        amount: plan.price,
        currency: plan.currency || 'czk',
        trial_days: trial_days,
        status: 'pending',
        metadata: metadata
      });

    console.log(`Checkout session created: ${checkoutSession.id}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        checkout_url: checkoutSession.url,
        session_id: checkoutSession.id,
        customer_id: stripeCustomerId,
        price_id: finalPriceId,
        plan: {
          id: plan.id,
          name: plan.name,
          price: plan.price,
          currency: plan.currency || 'czk',
          billing_interval: plan.billing_interval || 'month'
        },
        trial_days: trial_days,
        type: 'checkout_session'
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