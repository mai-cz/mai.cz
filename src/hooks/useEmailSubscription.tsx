import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/sonner';

export type SubscriptionType = 'general' | 'academy' | 'business' | 'education' | 'marketing';

interface UseEmailSubscriptionOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

interface SubscriptionResult {
  success: boolean;
  message?: string;
  already_subscribed?: boolean;
}

export const useEmailSubscription = (options: UseEmailSubscriptionOptions = {}) => {
  const [isLoading, setIsLoading] = useState(false);

  const subscribe = async (
    email: string, 
    subscriptionType: SubscriptionType, 
    source?: string
  ): Promise<SubscriptionResult> => {
    if (!email || !email.includes('@')) {
      const message = 'Zadejte prosím platnou e-mailovou adresu.';
      toast.error(message);
      options.onError?.(message);
      return { success: false, message };
    }

    setIsLoading(true);

    try {
      // Nejdříve zkusíme novou unified tabulku
      const { data, error } = await supabase.functions.invoke('email-subscription', {
        body: { 
          email: email.toLowerCase().trim(), 
          subscription_type: subscriptionType,
          source 
        }
      });

      if (error) {
        console.warn('Unified subscription failed, falling back to legacy:', error);
        // Fallback na starý systém
        return await subscribeLegacy(email, subscriptionType);
      }

      const result = data as SubscriptionResult;
      
      if (result.already_subscribed) {
        toast.warning(result.message || 'Tento e-mail je již přihlášen k odběru.');
      } else {
        toast.success(result.message || 'Děkujeme za přihlášení k odběru!');
        options.onSuccess?.();
      }

      return { success: true, ...result };

    } catch (error) {
      console.error('Subscription error:', error);
      // Fallback na starý systém
      return await subscribeLegacy(email, subscriptionType);
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback na starý systém pro zpětnou kompatibilitu
  const subscribeLegacy = async (
    email: string, 
    subscriptionType: SubscriptionType
  ): Promise<SubscriptionResult> => {
    try {
      const tableName = subscriptionType === 'academy' 
        ? 'academy_newsletter' 
        : 'newsletter_subscriptions';

      // Zkontrolujeme existenci
      const { data: existingEmail, error: checkError } = await supabase
        .from(tableName)
        .select('email')
        .eq('email', email)
        .maybeSingle();
      
      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }
      
      if (existingEmail) {
        const message = 'Tento e-mail je již přihlášen k odběru.';
        toast.warning(message);
        return { success: true, message, already_subscribed: true };
      }

      // Vložíme nový email
      const { error: insertError } = await supabase
        .from(tableName)
        .insert({ email });
      
      if (insertError) {
        throw insertError;
      }
      
      const message = 'Děkujeme za přihlášení k odběru!';
      toast.success(message);
      options.onSuccess?.();
      
      return { success: true, message };

    } catch (error) {
      console.error('Legacy subscription error:', error);
      const message = 'Při přihlašování k odběru došlo k chybě. Zkuste to prosím znovu.';
      toast.error(message);
      options.onError?.(message);
      return { success: false, message };
    }
  };

  return {
    subscribe,
    isLoading
  };
}; 