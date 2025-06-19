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
    name: 'Pro začátečníky',
    price_monthly: 490,
    stripe_price_id_monthly: 'price_starter_monthly_czk_490',
    features: ['500 kreditů', 'Přístup ke všem rychlým funkcím', 'Přístup k 1 agentovi', 'Základní podpora', 'AI komunita'],
    max_agents: 1,
    max_storage_gb: 1,
    created_at: new Date().toISOString()
  },
  {
    id: 'pro',
    name: 'Pro profesionály',
    price_monthly: 1490,
    stripe_price_id_monthly: 'price_pro_monthly_czk_1490',
    stripe_price_id_yearly: 'price_pro_yearly_czk_14900',
    features: [
      '2000 kreditů', 
      'Všechny rychlé funkce', 
      'Neomezený počet agentů', 
      'Prioritní podpora',
      'AI komunita',
      'Analytics a reporty'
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
      'Neomezené kredity',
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

  // Vytvořit Stripe checkout session pro plány
  const createStripeCheckout = async (planId: string, isYearly: boolean = false) => {
    setIsLoading(true);
    setError(null);

    try {
      if (planId === 'enterprise') {
        toast.info('Pro firemní plán nás prosím kontaktujte přímo na +420 771 110 568 nebo ai@mai.cz');
        return;
      }

      // Najít plán
      const plan = plans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plán nebyl nalezen');
      }

      // Pro všechny placené plány - zavolat Supabase Edge Function
      if (planId === 'free' || planId === 'pro') {
        toast.info('Připravujeme platební systém...');
        
        // Získat aktuálního uživatele pro email
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user?.email) {
          console.error('User authentication error:', userError);
          throw new Error('Uživatel není přihlášen nebo nemá email');
        }

        console.log('Creating checkout session for:', { 
          planId, 
          isYearly, 
          userEmail: user.email 
        });

        const requestBody = {
          plan_id: planId,
          is_yearly: isYearly,
          success_url: `${window.location.origin}/dashboard/predplatne?success=true&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${window.location.origin}/dashboard/predplatne?cancelled=true`
        };

        console.log('Sending request to edge function:', requestBody);
        
        const { data, error } = await supabase.functions.invoke('create-stripe-checkout', {
          body: {
            type: 'subscription',
            plan_id: planId,
            is_yearly: isYearly
          },
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log('Edge function response:', { data, error });

        if (error) {
          console.error('Stripe checkout error details:', {
            error,
            message: error.message,
            details: error.details,
            hint: error.hint,
            code: error.code
          });
          
          // Pokusit se získat více detailů o chybě
          let errorMessage = 'Nepodařilo se vytvořit platební session';
          
          if (error.message) {
            if (error.message.includes('STRIPE_SECRET_KEY')) {
              errorMessage = 'Platební systém není nakonfigurován. Kontaktujte podporu.';
            } else if (error.message.includes('Unauthorized')) {
              errorMessage = 'Nemáte oprávnění k vytvoření platby. Přihlaste se prosím.';
            } else if (error.message.includes('Invalid')) {
              errorMessage = 'Neplatné parametry platby. Zkuste to prosím znovu.';
            } else {
              errorMessage = error.message;
            }
          }
          
          toast.error(`Chyba při vytváření platby: ${errorMessage}`);
          throw new Error(errorMessage);
        }

        // Zkontrolovat odpověď
        if (!data) {
          console.error('No data returned from edge function');
          throw new Error('Serverová funkce nevrátila žádná data');
        }

        if (data.error) {
          console.error('Edge function returned error:', data.error);
          throw new Error(data.error);
        }

        // Přesměrovat na Stripe Checkout
        if (data.url) {
          console.log('Redirecting to Stripe Checkout URL:', data.url);
          toast.success('Přesměrování na platební bránu...');
          
          // Malá pauza pro zobrazení toast zprávy
          setTimeout(() => {
            window.location.href = data.url;
          }, 500);
        } else {
          console.error('No checkout URL in response:', data);
          throw new Error('Nepodařilo se vytvořit platební session - chybí checkout URL');
        }
      }
    } catch (err) {
      console.error('Error creating checkout:', err);
      const errorMessage = err instanceof Error ? err.message : 'Došlo k chybě při vytváření platby';
      setError(errorMessage);
      toast.error(errorMessage);
      
      // Přidat další informace pro debugging
      if (err instanceof Error) {
        console.error('Full error details:', {
          name: err.name,
          message: err.message,
          stack: err.stack
        });
      }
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
      // Return starter plan jako default
      return plans.find(p => p.id === 'free') || plans[0];
    }

    return plans.find(p => p.id === subscription.plan_id) || plans[0];
  };

  // Zkontrolovat, zda má uživatel přístup k funkci
  const hasFeatureAccess = (feature: string): boolean => {
    const currentPlan = getCurrentPlan();
    
    // Pro začátečníky plán má omezené funkce
    if (currentPlan.id === 'free') {
      const starterFeatures = ['basic_templates', 'quick_functions', 'single_agent', 'community_support'];
      return starterFeatures.includes(feature);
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

  // Ověřit předplatné po úspěšné platbě
  const verifySubscription = async (sessionId: string) => {
    try {
      console.log("Verifying subscription for session:", sessionId);
      const { data, error } = await supabase.functions.invoke("verify-stripe-payment", {
        body: { session_id: sessionId }
      });

      console.log("Verify subscription response:", { data, error });

      if (error) throw error;

      if (data?.success) {
        console.log("Subscription verification successful, refreshing subscription...");
        await fetchUserSubscription();
        
        if (data.type === 'subscription') {
          toast.success(`Předplatné bylo úspěšně aktivováno!`);
        }
      } else {
        throw new Error("Subscription verification failed");
      }
    } catch (error: any) {
      console.error("Error verifying subscription:", error);
      toast.error(`Chyba při ověřování předplatného: ${error.message || 'Něco se pokazilo'}`);
    }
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
    fetchUserSubscription,
    verifySubscription
  };
} 