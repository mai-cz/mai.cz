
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

    const { session_id } = requestBody;
    
    console.log("Verifying subscription with session:", session_id);
    
    if (!session_id) {
      throw new Error("Session ID je povinný");
    }

    // Inicializuj Stripe
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY není nastavený");
    }
    
    const stripe = new Stripe(stripeKey, {
      apiVersion: "2023-10-16",
    });

    // Získej informace o session
    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ['subscription']
    });
    
    console.log("Retrieved session:", {
      id: session.id,
      payment_status: session.payment_status,
      mode: session.mode,
      subscription: session.subscription ? "exists" : "none"
    });
    
    if (session.payment_status !== "paid") {
      throw new Error("Platba nebyla dokončena");
    }

    if (session.mode !== "subscription") {
      throw new Error("Session není pro předplatné");
    }

    if (!session.subscription) {
      throw new Error("Stripe subscription nebyla vytvořena");
    }

    // Vytvoř Supabase service client
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const userId = session.metadata?.user_id;
    const planId = session.metadata?.plan_id;

    if (!userId || !planId) {
      throw new Error("Chybí metadata o předplatném");
    }

    console.log("Processing subscription for:", { userId, planId });

    // Získej detaily předplatného ze Stripe
    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
    
    console.log("Stripe subscription details:", {
      id: subscription.id,
      status: subscription.status,
      current_period_start: subscription.current_period_start,
      current_period_end: subscription.current_period_end
    });

    // Zkontroluj, zda předplatné již neexistuje
    const { data: existingSubscription } = await supabaseService
      .from("user_subscriptions")
      .select("*")
      .eq("stripe_subscription_id", subscription.id)
      .single();

    if (existingSubscription) {
      console.log("Subscription already exists:", existingSubscription.id);
      return new Response(JSON.stringify({ 
        success: true, 
        message: "Předplatné již bylo zpracováno",
        subscription_id: existingSubscription.id
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    // Zruš všechna existující aktivní předplatná pro uživatele
    const { error: cancelError } = await supabaseService
      .from("user_subscriptions")
      .update({ 
        status: "cancelled",
        updated_at: new Date().toISOString()
      })
      .eq("user_id", userId)
      .in("status", ["active", "trialing"]);

    if (cancelError) {
      console.error("Error cancelling existing subscriptions:", cancelError);
    }

    // Vytvoř nové předplatné v databázi
    const { data: newSubscription, error: insertError } = await supabaseService
      .from("user_subscriptions")
      .insert({
        user_id: userId,
        plan_id: planId,
        status: subscription.status,
        current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
        current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        stripe_subscription_id: subscription.id,
        stripe_customer_id: subscription.customer as string,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error creating subscription:", insertError);
      throw new Error("Nepodařilo se vytvořit předplatné v databázi");
    }

    console.log("Created subscription:", newSubscription);

    // Záznam transakce pro účetnictví
    const { error: transactionError } = await supabaseService
      .from("subscription_transactions")
      .insert({
        user_id: userId,
        subscription_id: newSubscription.id,
        stripe_session_id: session_id,
        stripe_subscription_id: subscription.id,
        amount: session.amount_total || 0,
        currency: session.currency || "czk",
        status: "completed",
        created_at: new Date().toISOString()
      });

    if (transactionError) {
      console.error("Error creating transaction record:", transactionError);
      // Don't fail the whole process for transaction logging
    }

    console.log(`Successfully activated subscription for user ${userId} with plan ${planId}`);

    return new Response(JSON.stringify({ 
      success: true, 
      message: "Předplatné bylo úspěšně aktivováno",
      subscription: newSubscription,
      plan_id: planId
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Subscription verification error:", error);
    return new Response(JSON.stringify({ 
      error: error.message || "Nepodařilo se ověřit předplatné"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
