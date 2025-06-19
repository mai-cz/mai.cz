
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let requestBody;
    try {
      const text = await req.text();
      console.log("Request text:", text);
      
      if (!text || text.trim() === '') {
        throw new Error("Request body is empty");
      }
      
      requestBody = JSON.parse(text);
      console.log("Parsed request body:", requestBody);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      return new Response(JSON.stringify({ 
        error: "Invalid JSON in request body",
        details: parseError.message 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const { plan_id, is_yearly } = requestBody;
    
    console.log("Request received:", { plan_id, is_yearly });
    
    // Validace vstupů
    if (!plan_id || !['free', 'pro'].includes(plan_id)) {
      throw new Error("Neplatný plán pro předplatné");
    }
    
    if (typeof is_yearly !== 'boolean') {
      throw new Error("Neplatný parametr is_yearly");
    }
    
    // Vytvoř Supabase klienta pro ověření uživatele
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Získej ověřeného uživatele
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("Chybí autorizační hlavička");
    }
    
    const token = authHeader.replace("Bearer ", "");
    const { data, error: userError } = await supabaseClient.auth.getUser(token);
    if (userError || !data.user?.email) {
      throw new Error("Uživatel není přihlášen nebo nemá email");
    }
    
    const user = data.user;
    console.log("User authenticated:", { userId: user.id, email: user.email });

    // Inicializuj Stripe
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY není nastavený");
    }
    
    const stripe = new Stripe(stripeKey, {
      apiVersion: "2023-10-16",
    });

    // Zkontroluj/vytvoř Stripe zákazníka
    const customers = await stripe.customers.list({ 
      email: user.email, 
      limit: 1 
    });
    
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          user_id: user.id,
        },
      });
      customerId = customer.id;
    }

    // Definuj ceny pro předplatné
    const prices = {
      free_monthly: 49000, // 490 Kč v haléřích
      free_yearly: 490000, // 4900 Kč v haléřích (16% sleva)
      pro_monthly: 149000, // 1490 Kč v haléřích
      pro_yearly: 1490000, // 14900 Kč v haléřích (16% sleva)
    };

    let unitAmount, interval, planName;
    
    if (plan_id === 'free') {
      unitAmount = is_yearly ? prices.free_yearly : prices.free_monthly;
      interval = is_yearly ? 'year' : 'month';
      planName = `Mai.cz Pro začátečníky - ${is_yearly ? 'Roční' : 'Měsíční'} předplatné`;
    } else {
      unitAmount = is_yearly ? prices.pro_yearly : prices.pro_monthly;
      interval = is_yearly ? 'year' : 'month';
      planName = `Mai.cz Pro profesionály - ${is_yearly ? 'Roční' : 'Měsíční'} předplatné`;
    }

    // Vytvoř Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'czk',
            unit_amount: unitAmount,
            recurring: {
              interval: interval,
            },
            product_data: {
              name: planName,
              description: plan_id === 'free' 
                ? '500 kreditů, všechny rychlé funkce, 1 agent'
                : '2000 kreditů, všechny funkce, neomezené agenty',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${req.headers.get("origin")}/payment-success?success=true&session_id={CHECKOUT_SESSION_ID}&type=subscription`,
      cancel_url: `${req.headers.get("origin")}/dashboard/predplatne?cancelled=true`,
      metadata: {
        user_id: user.id,
        plan_id: plan_id,
        is_yearly: is_yearly.toString(),
        type: 'subscription'
      },
      subscription_data: {
        metadata: {
          user_id: user.id,
          plan_id: plan_id,
        },
      },
      allow_promotion_codes: true,
      billing_address_collection: 'required',
    });

    console.log(`Created subscription checkout for user ${user.id}: ${session.id}`);

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error(`Subscription checkout creation error:`, error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
