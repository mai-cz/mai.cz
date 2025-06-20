import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Fallback price creation for testing
async function createFallbackPrices(stripe: Stripe, planId: string) {
  try {
    const planConfig = {
      starter: {
        name: "Mai.cz - Starter",
        description: "Ideální pro začátečníky a jednotlivce",
        monthlyAmount: 490 * 100, // 490 Kč převedeno na haléře pro Stripe
        yearlyAmount: 4900 * 100   // 4900 Kč převedeno na haléře pro Stripe
      },
      pro: {
        name: "Mai.cz - Pro", 
        description: "Pro pokročilé uživatele a malé týmy",
        monthlyAmount: 1490 * 100, // 1490 Kč převedeno na haléře pro Stripe
        yearlyAmount: 14900 * 100  // 14900 Kč převedeno na haléře pro Stripe
      },
      business: {
        name: "Mai.cz - Business",
        description: "Pro větší týmy a pokročilé projekty", 
        monthlyAmount: 4990 * 100, // 4990 Kč převedeno na haléře pro Stripe
        yearlyAmount: 49900 * 100  // 49900 Kč převedeno na haléře pro Stripe
      }
    };

    const config = planConfig[planId as keyof typeof planConfig];
    if (!config) throw new Error(`Unknown plan: ${planId}`);

    // Create product first
    const product = await stripe.products.create({
      name: config.name,
      description: config.description,
      metadata: {
        plan_id: planId,
        created_by: "mai_cz_fallback"
      }
    });

    // Create monthly price
    const monthlyPrice = await stripe.prices.create({
      product: product.id,
      unit_amount: config.monthlyAmount,
      currency: "czk",
      recurring: {
        interval: "month"
      },
      metadata: {
        plan_id: planId,
        billing_period: "monthly"
      }
    });

    // Create yearly price
    const yearlyPrice = await stripe.prices.create({
      product: product.id,
      unit_amount: config.yearlyAmount,
      currency: "czk", 
      recurring: {
        interval: "year"
      },
      metadata: {
        plan_id: planId,
        billing_period: "yearly"
      }
    });

    return {
      monthly: monthlyPrice.id,
      yearly: yearlyPrice.id
    };
  } catch (error) {
    console.error("Error creating fallback prices:", error);
    throw new Error(`Nepodařilo se vytvořit fallback ceny pro plán ${planId}`);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { plan_id, is_yearly = false } = await req.json();
    
    // Validace plánů
    const allowedPlans = ["starter", "pro", "business"];
    if (!allowedPlans.includes(plan_id)) {
      throw new Error("Neplatný plán");
    }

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

    // Vytvoř service klienta pro databázové operace
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    // Inicializuj Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Načti plán z databáze
    const { data: plan, error: planError } = await supabaseService
      .from('subscription_plans')
      .select('stripe_price_id_monthly, stripe_price_id_yearly, price_monthly, price_yearly')
      .eq('id', plan_id)
      .single();

    if (planError || !plan) {
      throw new Error(`Plán '${plan_id}' nebyl nalezen`);
    }

    let priceId = is_yearly 
      ? plan.stripe_price_id_yearly
      : plan.stripe_price_id_monthly;

    // Fallback: Pokud price ID neexistuje nebo je neplatné, vytvoř nové ceny
    if (!priceId || priceId.includes('placeholder') || priceId.startsWith('price_xxx') || priceId.startsWith('price_yyy')) {
      console.log(`Creating fallback prices for plan ${plan_id}`);
      const fallbackPrices = await createFallbackPrices(stripe, plan_id);
      
      // Aktualizuj databázi s novými price IDs
      await supabaseService
        .from('subscription_plans')
        .update({
          stripe_price_id_monthly: fallbackPrices.monthly,
          stripe_price_id_yearly: fallbackPrices.yearly
        })
        .eq('id', plan_id);

      priceId = is_yearly ? fallbackPrices.yearly : fallbackPrices.monthly;
      console.log(`Created and updated price IDs for ${plan_id}: monthly=${fallbackPrices.monthly}, yearly=${fallbackPrices.yearly}`);
    }

    if (!priceId) {
      throw new Error(`Stripe Price ID pro plán '${plan_id}' není nakonfigurované`);
    }

    // Zkontroluj, zda již existuje Stripe zákazník
    const customers = await stripe.customers.list({ 
      email: user.email, 
      limit: 1 
    });
    
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    }

    // Vytvoř subscription checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : user.email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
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
    });

    // Zaznamenej pending subscription
    await supabaseService.from("user_subscriptions").upsert({
      user_id: user.id,
      plan_id: plan_id,
      status: "pending",
      subscription_type: is_yearly ? "yearly" : "monthly",
      stripe_customer_id: customerId,
      metadata: {
        stripe_session_id: session.id,
        is_yearly: is_yearly
      }
    });

    console.log(`Created subscription session for user ${user.id}: ${session.id}`);

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Subscription creation error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
}); 