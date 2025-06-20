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
    const { session_id } = await req.json();
    
    if (!session_id) {
      throw new Error("Session ID je povinný");
    }

    // Inicializuj Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Získej checkout session z Stripe
    const session = await stripe.checkout.sessions.retrieve(session_id);
    
    if (!session) {
      throw new Error("Session nebyla nalezena");
    }

    if (session.payment_status !== "paid") {
      throw new Error("Platba nebyla dokončena");
    }

    // Získej subscription z Stripe
    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
    
    if (!subscription) {
      throw new Error("Předplatné nebylo nalezeno");
    }

    // Vytvoř service client pro zápis do DB
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const userId = session.metadata?.user_id;
    if (!userId) {
      throw new Error("User ID nebylo nalezeno v metadatech");
    }

    // Aktualizuj user_subscriptions tabulku
    const { data, error } = await supabaseService
      .from("user_subscriptions")
      .upsert({
        user_id: userId,
        plan_id: session.metadata?.plan_id || "starter",
        status: "active",
        subscription_type: session.metadata?.is_yearly === "true" ? "yearly" : "monthly",
        stripe_customer_id: session.customer as string,
        stripe_subscription_id: subscription.id,
        current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
        current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        started_at: new Date().toISOString(),
        metadata: {
          stripe_session_id: session_id,
          is_yearly: session.metadata?.is_yearly === "true"
        }
      }, {
        onConflict: "user_id"
      });

    if (error) {
      console.error("Database error:", error);
      throw new Error("Nepodařilo se aktualizovat předplatné v databázi");
    }

    // Zaznamenej transakci
    await supabaseService.from("subscription_transactions").insert({
      user_id: userId,
      subscription_id: data?.[0]?.id,
      event_type: "subscription_created",
      status: "completed",
      amount: session.amount_total,
      currency: session.currency,
      stripe_event_id: session.id,
      metadata: {
        plan_id: session.metadata?.plan_id,
        is_yearly: session.metadata?.is_yearly === "true"
      }
    });

    console.log(`Subscription verified for user ${userId}: ${subscription.id}`);

    return new Response(JSON.stringify({
      success: true,
      subscription_id: subscription.id,
      plan_id: session.metadata?.plan_id,
      status: "active"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Subscription verification error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
}); 