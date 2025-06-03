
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
    
    // Inicializuj Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Získej informace o session
    const session = await stripe.checkout.sessions.retrieve(session_id);
    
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
    const creditAmount = parseInt(session.metadata?.credit_amount || "0");

    if (!userId || !creditAmount) {
      throw new Error("Chybí metadata o transakci");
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
        message: "Platba již byla zpracována" 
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
      new_balance: newBalance
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
