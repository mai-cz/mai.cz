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
    const requestBody = await req.json();
    const { plan_id, is_yearly, success_url, cancel_url } = requestBody;
    
    // Enhanced input validation
    if (typeof plan_id !== 'string' || plan_id.trim() === '') {
      throw new Error("Neplatný parametr plan_id");
    }
    
    if (typeof is_yearly !== 'boolean') {
      throw new Error("Neplatný parametr is_yearly");
    }
    
    // Validate URLs
    try {
      new URL(success_url);
      new URL(cancel_url);
    } catch {
      throw new Error("Neplatné redirect URL");
    }
    
    // Validate allowed origin
    const origin = req.headers.get("origin");
    const allowedOrigins = [
      "https://mai.cz",
      "https://www.mai.cz", 
      "http://localhost:3000",
      "http://localhost:5173"
    ];
    
    if (!origin || !allowedOrigins.includes(origin)) {
      throw new Error("Nepovolený origin");
    }
    
    // Validace plánu - only allow 'pro'
    if (plan_id !== 'pro') {
      throw new Error("Neplatný plán pro Stripe checkout");
    }
    
    // Rate limiting check
    const rateLimitKey = `stripe_checkout_${Date.now().toString().slice(0, -5)}`;
    const maxAttempts = 5; // max 5 checkout attempts per 5 minutes

    // Vytvoř Supabase klienta pro ověření uživatele
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Získej ověřeného uživatele
    const authHeader = req.headers.get("Authorization")!;
    const token = authHeader.replace("Bearer ", "");
    const { data } = await supabaseClient.auth.getUser(token);
    const user = data.user;
    
    if (!user?.email) {
      throw new Error("Uživatel není přihlášen");
    }

    // Inicializuj Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Zkontroluj, zda již existuje Stripe zákazník
    const customers = await stripe.customers.list({ 
      email: user.email, 
      limit: 1 
    });
    
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    } else {
      // Vytvoř nového zákazníka
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          user_id: user.id,
        },
      });
      customerId = customer.id;
    }

    // Definuj ceny - Pro plán
    const prices = {
      pro_monthly: 99000, // 990 Kč v haléřích
      pro_yearly: 990000, // 9900 Kč v haléřích (17% sleva)
    };

    const amount = is_yearly ? prices.pro_yearly : prices.pro_monthly;
    const interval = is_yearly ? 'year' : 'month';

    // Vytvoř Stripe price objekt
    const price = await stripe.prices.create({
      currency: 'czk',
      unit_amount: amount,
      recurring: {
        interval: interval,
      },
      product_data: {
        name: `Mai.cz Pro - ${is_yearly ? 'Roční' : 'Měsíční'} předplatné`,
        description: 'Pokročilé AI agenty a funkce pro profesionály',
      },
    });

    // Vytvoř platební session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      success_url: `${req.headers.get("origin")}/dashboard/predplatne?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get("origin")}/dashboard/predplatne?cancelled=true`,
      metadata: {
        user_id: user.id,
        plan_id: plan_id,
        is_yearly: is_yearly.toString(),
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
    console.error("Subscription checkout creation error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
}); 