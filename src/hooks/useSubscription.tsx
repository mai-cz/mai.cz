import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

export interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: string;
  subscription_type: string;
  current_period_start?: string;
  current_period_end?: string;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  created_at: string;
  updated_at?: string;
  cancel_at_period_end?: boolean;
  cancelled_at?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string;
  price_monthly: number;
  price_yearly?: number;
  stripe_price_id_monthly?: string;
  stripe_price_id_yearly?: string;
  features: string[];
  max_agents?: number;
  max_storage_gb?: number;
  monthly_credits?: number; // Měsíční kredity pro tento plán
  is_active: boolean;
}

const freePlan: SubscriptionPlan = {
  id: "free",
  name: "Zdarma",
  description: "Začněte zdarma s základními funkcemi",
  price_monthly: 0,
  price_yearly: 0,
  features: ["3 AI agenti", "1 GB úložiště", "Základní podpora", "Rychlé funkce"],
  max_agents: 3,
  max_storage_gb: 1,
  monthly_credits: 50, // 50 kreditů měsíčně pro free plán
  is_active: true
};

export const useSubscription = () => {
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [subscriptionPlans, setSubscriptionPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  // Načti předplatné plány z databáze
  const loadSubscriptionPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('subscription_plans' as any)
        .select('*')
        .eq('is_active', true)
        .in('id', ['free', 'starter', 'pro', 'business']) // Pouze tyto 4 plány
        .order('price_monthly');

      if (error) {
        console.error('Error loading subscription plans:', error);
        return;
      }

      // Použij pouze plány z databáze (bez duplikace free plánu)
      const plans = (data as any[]).map((plan: any) => ({
        ...plan,
        features: Array.isArray(plan.features) ? plan.features : []
      } as SubscriptionPlan));
      
      setSubscriptionPlans(plans);
    } catch (error) {
      console.error('Error loading subscription plans:', error);
    }
  };

  // Načti aktuální předplatné uživatele
  const loadSubscription = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('user_subscriptions' as any)
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching subscription:', error);
        setError('Chyba při načítání předplatného');
        return;
      }

      setSubscription(data as unknown as UserSubscription);
    } catch (error) {
      console.error('Error loading subscription:', error);
      setError('Chyba při načítání předplatného');
    } finally {
      setLoading(false);
    }
  };

  // Vytvoř Stripe checkout session
  const createSubscriptionCheckout = async (planId: string, isYearly: boolean = false) => {
    if (!user) {
      toast({
        title: "Chyba",
        description: "Musíte být přihlášeni",
        variant: "destructive"
      });
      return null;
    }

    // Validace dostupných plánů
    const allowedPlans = ["starter", "pro", "business"];
    if (!allowedPlans.includes(planId)) {
      toast({
        title: "Chyba",
        description: "Neplatný plán",
        variant: "destructive"
      });
      return null;
    }

    try {
      setLoading(true);
      
      const { data, error } = await supabase.functions.invoke('create-subscription-checkout', {
        body: {
          plan_id: planId,
          is_yearly: isYearly
        }
      });

      if (error) {
        throw new Error(error.message || 'Chyba při vytváření platby');
      }

      return data.url;
    } catch (error: any) {
      console.error('Error creating checkout:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se vytvořit platbu",
        variant: "destructive"
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Ověř úspěšnou platbu
  const verifySubscription = async (sessionId: string) => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase.functions.invoke('verify-subscription', {
        body: {
          session_id: sessionId
        }
      });

      if (error) {
        throw new Error(error.message || 'Chyba při ověřování platby');
      }

      // Znovu načti předplatné
      await loadSubscription();
      
      toast({
        title: "Úspěch!",
        description: "Vaše předplatné bylo úspěšně aktivováno",
        variant: "default"
      });

      return data;
    } catch (error: any) {
      console.error('Error verifying subscription:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se ověřit platbu",
        variant: "destructive"
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Získej aktuální plán
  const getCurrentPlan = () => {
    if (!subscription || subscription.status !== 'active') {
      return freePlan;
    }
    return subscriptionPlans.find(plan => plan.id === subscription.plan_id) || freePlan;
  };

  // Zkontroluj, zda má uživatel platné předplatné
  const hasActiveSubscription = () => {
    return subscription && subscription.status === 'active';
  };

  // Zkontroluj, zda má uživatel konkrétní plán
  const hasPlan = (planId: string) => {
    const currentPlan = getCurrentPlan();
    return currentPlan.id === planId;
  };

  // Získej maximální počet agentů pro aktuální plán
  const getMaxAgents = () => {
    const currentPlan = getCurrentPlan();
    return currentPlan.max_agents || 3;
  };

  // Zkontroluj, zda může uživatel vytvořit dalšího agenta
  const canCreateAgent = (currentAgentCount: number) => {
    const maxAgents = getMaxAgents();
    return maxAgents === -1 || currentAgentCount < maxAgents;
  };

  // Získej měsíční kredity pro aktuální plán
  const getMonthlyCredits = () => {
    const currentPlan = getCurrentPlan();
    
    // Pokud má plán nastavené monthly_credits, použij je
    if (currentPlan.monthly_credits) {
      return currentPlan.monthly_credits;
    }
    
    // Fallback podle plan ID
    switch (currentPlan.id) {
      case 'starter':
        return 500;
      case 'pro':
        return 2000;
      case 'business':
        return 10000;
      case 'free':
      default:
        return 50;
    }
  };

  // Synchronizuj kredity s aktuálním předplatným
  const syncCreditsWithSubscription = async () => {
    if (!user) return;
    
    const monthlyCredits = getMonthlyCredits();
    
    try {
      // Přímá aktualizace databáze
      const { error } = await supabase
        .from('user_credits')
        .upsert({
          user_id: user.id,
          monthly_limit: monthlyCredits,
          balance: monthlyCredits, // Reset balance na nový limit
          monthly_used: 0, // Reset měsíčního použití
          last_reset_date: new Date().toISOString().split('T')[0],
          updated_at: new Date().toISOString()
        });

      if (error) {
        console.error('Error syncing credits with subscription:', error);
      } else {
        console.log(`Synced credits for plan: ${getCurrentPlan().name}, credits: ${monthlyCredits}`);
      }
    } catch (error) {
      console.error('Error calling sync function:', error);
    }
  };

  useEffect(() => {
    loadSubscriptionPlans();
  }, []);

  useEffect(() => {
    loadSubscription();
  }, [user]);

  return {
    subscription,
    subscriptionPlans,
    loading,
    error,
    createSubscriptionCheckout,
    verifySubscription,
    getCurrentPlan,
    hasActiveSubscription,
    hasPlan,
    getMaxAgents,
    canCreateAgent,
    getMonthlyCredits,
    syncCreditsWithSubscription,
    refreshSubscription: loadSubscription,
    refreshPlans: loadSubscriptionPlans
  };
}; 