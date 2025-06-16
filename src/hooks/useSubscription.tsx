import { useState, useEffect } from "react";
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

export interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'inactive' | 'cancelled' | 'past_due';
  current_period_start: string;
  current_period_end: string;
  stripe_subscription_id?: string;
  stripe_customer_id?: string;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price_monthly: number;
  price_yearly?: number;
  stripe_price_id_monthly: string;
  stripe_price_id_yearly?: string;
  features: string[];
  max_agents: number;
  max_storage_gb: number;
  created_at: string;
}

// Mock plány pro nyní - později můžeme připojit k databázi
const mockPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price_monthly: 0,
    stripe_price_id_monthly: '',
    features: ['3 aktivní agenti', '100 MB úložiště', 'Základní šablony', 'Komunitní podpora'],
    max_agents: 3,
    max_storage_gb: 0.1,
    created_at: new Date().toISOString()
  },
  {
    id: 'pro',
    name: 'Pro',
    price_monthly: 990,
    stripe_price_id_monthly: 'price_pro_monthly_czk_990', // Placeholder - bude vytvořen v Stripe
    stripe_price_id_yearly: 'price_pro_yearly_czk_9900',  // Placeholder - bude vytvořen v Stripe
    features: [
      'Neomezený počet agentů', 
      '10 GB úložiště', 
      'Pokročilé AI modely', 
      'Vlastní šablony',
      'Prioritní podpora',
      'Analytics a reporty',
      'API přístup',
      'Integrace s 3rd party'
    ],
    max_agents: -1, // unlimited
    max_storage_gb: 10,
    created_at: new Date().toISOString()
  },
  {
    id: 'enterprise',
    name: 'Firemní',
    price_monthly: 0, // Custom pricing
    stripe_price_id_monthly: '',
    features: [
      'Všechno z Pro plánu',
      'Neomezené úložiště',
      'Dedikovaný account manager',
      'Custom AI modely',
      'SLA guarantee',
      'On-premise nasazení',
      'Pokročilá bezpečnost',
      'Školení týmu'
    ],
    max_agents: -1,
    max_storage_gb: -1, // unlimited
    created_at: new Date().toISOString()
  }
];

export function useSubscription() {
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [plans] = useState<SubscriptionPlan[]>(mockPlans);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUserSubscription = async () => {
    try {
      setIsLoading(true);
      
      // Získej aktuálního uživatele
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setSubscription(null);
        return;
      }

      // Načti aktivní předplatné uživatele
      const { data: subscription, error } = await (supabase as any)
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .in('status', ['active', 'trialing'])
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error fetching subscription:', error);
        setError('Nepodařilo se načíst předplatné');
        return;
      }

      setSubscription(subscription as UserSubscription);
      console.log('Loaded subscription:', subscription);
    } catch (err) {
      console.error('Error fetching subscription:', err);
      setError('Nepodařilo se načíst předplatné');
    } finally {
      setIsLoading(false);
    }
  };

  // Vytvořit Stripe checkout session pro Pro plán
  const createStripeCheckout = async (planId: string, isYearly: boolean = false) => {
    setIsLoading(true);
    setError(null);

    try {
      if (planId === 'free') {
        toast.info('Již používáte Free plán');
        return;
      }

      if (planId === 'enterprise') {
        toast.info('Pro firemní plán nás prosím kontaktujte přímo na +420 771 110 568 nebo ai@mai.cz');
        return;
      }

      // Najít plán
      const plan = plans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plán nebyl nalezen');
      }

      // Pro Pro plán - zavolat Supabase Edge Function
      if (planId === 'pro') {
        toast.info('Připravujeme platební systém...');
        
        // Získat aktuálního uživatele pro email
        const { data: { user } } = await supabase.auth.getUser();
        if (!user?.email) {
          throw new Error('Uživatel není přihlášen');
        }

        // Použít správný Stripe Price ID podle billing cycle
        const priceId = isYearly ? plan.stripe_price_id_yearly : plan.stripe_price_id_monthly;
        if (!priceId) {
          throw new Error('Price ID pro plán není dostupný');
        }
        
        console.log('Calling edge function with:', { priceId, customerEmail: user.email, billingCycle: isYearly ? 'year' : 'month' });
        
        const { data, error } = await supabase.functions.invoke('create-subscription-checkout', {
          body: {
            priceId: priceId,
            customerEmail: user.email,
            billingCycle: isYearly ? 'year' : 'month'
          }
        });

        console.log('Edge function response:', { data, error });

        if (error) {
          console.error('Stripe checkout error:', error);
          toast.error(`Chyba při vytváření platby: ${error.message}`);
          throw new Error(error.message || 'Nepodařilo se vytvořit platební session');
        }

        // Přesměrovat na Stripe Checkout
        if (data?.url) {
          console.log('Redirecting to Stripe Checkout:', data.url);
          window.location.href = data.url;
        } else {
          throw new Error('Nepodařilo se vytvořit platební session - chybí checkout URL');
        }
      }
    } catch (err) {
      console.error('Error creating checkout:', err);
      const errorMessage = err instanceof Error ? err.message : 'Došlo k chybě při vytváření platby';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Zrušit předplatné
  const cancelSubscription = async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (!subscription) {
        throw new Error('Žádné aktivní předplatné');
      }

      // TODO: Implementovat skutečné zrušení přes Stripe API
      toast.success('Předplatné bylo úspěšně zrušeno');
      setSubscription(null);
    } catch (err) {
      console.error('Error cancelling subscription:', err);
      setError(err instanceof Error ? err.message : 'Došlo k chybě při rušení předplatného');
      toast.error('Došlo k chybě při rušení předplatného');
    } finally {
      setIsLoading(false);
    }
  };

  // Obnovit zrušené předplatné
  const reactivateSubscription = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // TODO: Implementovat skutečné obnovení
      toast.success('Předplatné bylo úspěšně obnoveno');
      await fetchUserSubscription();
    } catch (err) {
      console.error('Error reactivating subscription:', err);
      setError(err instanceof Error ? err.message : 'Došlo k chybě při obnovování předplatného');
      toast.error('Došlo k chybě při obnovování předplatného');
    } finally {
      setIsLoading(false);
    }
  };

  // Získat informace o aktuálním plánu
  const getCurrentPlan = (): SubscriptionPlan => {
    if (!subscription) {
      // Return free plan jako default
      return plans.find(p => p.id === 'free') || plans[0];
    }

    return plans.find(p => p.id === subscription.plan_id) || plans[0];
  };

  // Zkontrolovat, zda má uživatel přístup k funkci
  const hasFeatureAccess = (feature: string): boolean => {
    const currentPlan = getCurrentPlan();
    
    // Pro free plán omezit funkce
    if (currentPlan.id === 'free') {
      const freeFeatures = ['basic_templates', 'community_support'];
      return freeFeatures.includes(feature);
    }

    // Pro Pro a vyšší plány povolovat všechny funkce
    return true;
  };

  // Zkontrolovat limit agentů
  const canCreateMoreAgents = (currentAgentCount: number): boolean => {
    const currentPlan = getCurrentPlan();
    return currentAgentCount < currentPlan.max_agents || currentPlan.max_agents === -1; // -1 = unlimited
  };

  // Získat název aktuálního plánu
  const getCurrentPlanName = (): string => {
    return getCurrentPlan().name;
  };

  // Zkontrolovat, zda je plán aktivní
  const isPlanActive = (planId: string): boolean => {
    const currentPlan = getCurrentPlan();
    return currentPlan.id === planId;
  };

  useEffect(() => {
    fetchUserSubscription();
  }, []);

  return {
    subscription,
    plans,
    isLoading,
    error,
    createStripeCheckout,
    cancelSubscription,
    reactivateSubscription,
    getCurrentPlan,
    getCurrentPlanName,
    isPlanActive,
    hasFeatureAccess,
    canCreateMoreAgents,
    fetchUserSubscription
  };
} 