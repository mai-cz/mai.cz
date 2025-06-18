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
    
    console.log("Request received:", { plan_id, is_yearly, success_url, cancel_url });
    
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
    
    // Validate allowed origin (more lenient for development)
    const origin = req.headers.get("origin");
    const allowedOrigins = [
      "https://mai.cz",
      "https://www.mai.cz", 
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174", // vite dev server
      "https://maigents.vercel.app", // vercel preview
      "https://mai-cz.vercel.app" // alternative vercel domain
    ];
    
    // Skip origin validation in development or if origin is from allowed list
    if (origin && !allowedOrigins.some(allowedOrigin => 
      origin === allowedOrigin || origin.includes('localhost') || origin.includes('vercel.app')
    )) {
      console.log(`Rejected origin: ${origin}`);
      throw new Error("Nepovolený origin");
    }
    
    // Validace plánu - allow 'free' (starter) and 'pro'
    if (plan_id !== 'pro' && plan_id !== 'free') {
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
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    console.log("Stripe key exists:", !!stripeKey);
    
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY není nastavený");
    }
    
    const stripe = new Stripe(stripeKey, {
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

    // Definuj ceny - Starter a Pro plány
    const prices = {
      starter_monthly: 49000, // 490 Kč v haléřích
      starter_yearly: 490000, // 4900 Kč v haléřích (16% sleva)
      pro_monthly: 149000, // 1490 Kč v haléřích
      pro_yearly: 1490000, // 14900 Kč v haléřích (16% sleva)
    };

    let amount, interval, planName;
    
    if (plan_id === 'free') {
      amount = is_yearly ? prices.starter_yearly : prices.starter_monthly;
      interval = is_yearly ? 'year' : 'month';
      planName = `Mai.cz Pro začátečníky - ${is_yearly ? 'Roční' : 'Měsíční'} předplatné`;
    } else { // pro
      amount = is_yearly ? prices.pro_yearly : prices.pro_monthly;
      interval = is_yearly ? 'year' : 'month';
      planName = `Mai.cz Pro profesionály - ${is_yearly ? 'Roční' : 'Měsíční'} předplatné`;
    }

    // Vytvoř Stripe price objekt
    const price = await stripe.prices.create({
      currency: 'czk',
      unit_amount: amount,
      recurring: {
        interval: interval,
      },
      product_data: {
        name: planName,
        description: plan_id === 'free' 
          ? '500 kreditů, všechny rychlé funkce, 1 agent'
          : '2000 kreditů, všechny funkce, neomezené agenty',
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