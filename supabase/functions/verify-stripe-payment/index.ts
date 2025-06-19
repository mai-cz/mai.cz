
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
    console.log("Verifying payment for session:", session_id);
    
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
      metadata: session.metadata
    });
    
    if (session.payment_status !== "paid") {
      throw new Error("Platba nebyla dokončena");
    }

    // Vytvoř Supabase service client
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const userId = session.metadata?.user_id;
    const type = session.metadata?.type;

    if (!userId) {
      throw new Error("Chybí user_id v metadata");
    }

    console.log("Processing payment for:", { userId, type });

    if (type === 'credit') {
      // Zpracuj platbu za kredity
      const creditAmount = parseInt(session.metadata?.credit_amount || "0");
      if (!creditAmount) {
        throw new Error("Chybí credit_amount v metadata");
      }

      // Zkontroluj, zda transakce již nebyla zpracována
      const { data: existingTransaction } = await supabaseService
        .from("credit_transactions")
        .select("*")
        .eq("stripe_session_id", session_id)
        .eq("status", "completed")
        .single();

      if (existingTransaction) {
        return new Response(JSON.stringify({ 
          success: true, 
          message: "Platba již byla zpracována",
          type: 'credit'
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        });
      }

      // Aktualizuj transakci na completed
      await supabaseService
        .from("credit_transactions")
        .update({ status: "completed" })
        .eq("stripe_session_id", session_id);

      // Přidej kredity k uživatelskému účtu
      const { data: currentCredits } = await supabaseService
        .from("user_credits")
        .select("balance")
        .eq("user_id", userId)
        .single();

      const newBalance = (currentCredits?.balance || 0) + creditAmount;

      await supabaseService
        .from("user_credits")
        .upsert({
          user_id: userId,
          balance: newBalance
        });

      console.log(`Added ${creditAmount} credits to user ${userId}. New balance: ${newBalance}`);

      return new Response(JSON.stringify({ 
        success: true, 
        message: "Kredity byly úspěšně připsány",
        new_balance: newBalance,
        type: 'credit'
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });

    } else if (type === 'subscription') {
      // Zpracuj předplatné
      if (session.mode !== "subscription") {
        throw new Error("Session není pro předplatné");
      }

      if (!session.subscription) {
        throw new Error("Stripe subscription nebyla vytvořena");
      }

      const planId = session.metadata?.plan_id;
      if (!planId) {
        throw new Error("Chybí plan_id v metadata");
      }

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
          subscription_id: existingSubscription.id,
          type: 'subscription'
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        });
      }

      // Zruš všechna existující aktivní předplatná pro uživatele
      await supabaseService
        .from("user_subscriptions")
        .update({ 
          status: "cancelled",
          updated_at: new Date().toISOString()
        })
        .eq("user_id", userId)
        .in("status", ["active", "trialing"]);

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

      return new Response(JSON.stringify({ 
        success: true, 
        message: "Předplatné bylo úspěšně aktivováno",
        subscription: newSubscription,
        plan_id: planId,
        type: 'subscription'
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    throw new Error("Neznámý typ platby");

  } catch (error) {
    console.error("Payment verification error:", error);
    return new Response(JSON.stringify({ 
      error: error.message || "Nepodařilo se ověřit platbu"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
