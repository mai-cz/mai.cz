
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
    max_agents: -1,
    max_storage_gb: 10,
    created_at: new Date().toISOString()
  },
  {
    id: 'enterprise',
    name: 'Firemní',
    price_monthly: 0,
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
    max_storage_gb: -1,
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
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setSubscription(null);
        return;
      }

      const { data: subscription, error } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .in('status', ['active', 'trialing'])
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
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

  const createStripeCheckout = async (planId: string, isYearly: boolean = false) => {
    setIsLoading(true);
    setError(null);

    try {
      if (planId === 'enterprise') {
        toast.info('Pro firemní plán nás prosím kontaktujte přímo na +420 771 110 568 nebo ai@mai.cz');
        return;
      }

      const plan = plans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Plán nebyl nalezen');
      }

      if (planId === 'free' || planId === 'pro') {
        console.log('Creating subscription checkout for:', { 
          planId, 
          isYearly
        });

        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.access_token) {
          toast.error('Musíte být přihlášeni pro nákup předplatného');
          return;
        }

        const response = await supabase.functions.invoke('create-subscription-checkout', {
          body: JSON.stringify({
            plan_id: planId,
            is_yearly: isYearly
          }),
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          }
        });

        console.log('Subscription checkout response:', response);

        if (response.error) {
          console.error('Subscription checkout error:', response.error);
          
          let errorMessage = 'Nepodařilo se vytvořit platební session';
          
          if (response.error.message) {
            if (response.error.message.includes('STRIPE_SECRET_KEY')) {
              errorMessage = 'Platební systém není nakonfigurován. Kontaktujte podporu.';
            } else if (response.error.message.includes('Unauthorized')) {
              errorMessage = 'Nemáte oprávnění k vytvoření platby. Přihlaste se prosím.';
            } else if (response.error.message.includes('Invalid')) {
              errorMessage = 'Neplatné parametry platby. Zkuste to prosím znovu.';
            } else {
              errorMessage = response.error.message;
            }
          }
          
          toast.error(`Chyba při vytváření platby: ${errorMessage}`);
          throw new Error(errorMessage);
        }

        if (!response.data) {
          console.error('No data returned from subscription function');
          throw new Error('Serverová funkce nevrátila žádná data');
        }

        if (response.data.error) {
          console.error('Subscription function returned error:', response.data.error);
          throw new Error(response.data.error);
        }

        if (response.data.url) {
          console.log('Redirecting to Stripe Checkout URL:', response.data.url);
          toast.success('Přesměrování na platební bránu...');
          
          setTimeout(() => {
            window.location.href = response.data.url;
          }, 500);
        } else {
          console.error('No checkout URL in response:', response.data);
          throw new Error('Nepodařilo se vytvořit platební session - chybí checkout URL');
        }
      }
    } catch (err) {
      console.error('Error creating subscription checkout:', err);
      const errorMessage = err instanceof Error ? err.message : 'Došlo k chybě při vytváření platby';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentPlan = (): SubscriptionPlan => {
    if (!subscription) {
      return plans.find(p => p.id === 'free') || plans[0];
    }

    return plans.find(p => p.id === subscription.plan_id) || plans[0];
  };

  const isPlanActive = (planId: string): boolean => {
    const currentPlan = getCurrentPlan();
    return currentPlan.id === planId;
  };

  const verifySubscription = async (sessionId: string) => {
    try {
      console.log("Verifying subscription for session:", sessionId);
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error('Nejste přihlášeni');
      }

      const response = await supabase.functions.invoke("verify-subscription", {
        body: JSON.stringify({ session_id: sessionId }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        }
      });

      console.log("Verify subscription response:", response);

      if (response.error) {
        throw new Error(response.error.message || 'Chyba při ověřování předplatného');
      }

      if (response.data?.success) {
        console.log("Subscription verification successful, refreshing subscription...");
        await fetchUserSubscription();
        
        toast.success(`Předplatné bylo úspěšně aktivováno!`);
      } else {
        throw new Error(response.data?.error || "Subscription verification failed");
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
    getCurrentPlan,
    isPlanActive,
    fetchUserSubscription,
    verifySubscription
  };
}
