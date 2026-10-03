import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './use-auth';
import { useSubscription } from './useSubscription';
import { Database } from '@/integrations/supabase/types';
import { creditsCache } from '@/utils/performance-utils';

export type UserCredits = Database['public']['Tables']['user_credits']['Row'];

export interface CreditTransaction {
  id: string;
  user_id: string;
  amount: number; // Pozitivní = přidání, negativní = odečtení
  type: 'debit' | 'credit' | 'refund' | 'bonus';
  description: string;
  function_id?: string; // ID funkce která kredity spotřebovala
  created_at: string;
}

export const useCredits = () => {
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const { getMonthlyCredits } = useSubscription();

  // Načti aktuální zůstatek kreditů
  const loadCredits = useCallback(async () => {
    if (!user) {
      setCredits(null);
      setLoading(false);
      return;
    }

    // Check cache first
    const cacheKey = `credits_${user.id}`;
    const cachedCredits = creditsCache.get(cacheKey);
    if (cachedCredits) {
      setCredits(cachedCredits);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      // Server-side ensure + monthly reset (no direct client writes to balance)
      const { data, error } = await (supabase as any).rpc('ensure_monthly_credits_for_me');

      if (error) {
        throw error;
      }

      const existingCredits = data as UserCredits;
      setCredits(existingCredits);
      creditsCache.set(cacheKey, existingCredits);
      setError(null);
    } catch (err) {
      console.error('Error loading credits:', err);
      setError(err instanceof Error ? err.message : 'Chyba při načítání kreditů');
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Zkontroluj jestli má uživatel dostatek kreditů
  const hasCredits = (requiredAmount: number): boolean => {
    if (!credits) return false;
    
    // Jednoduchá kontrola zůstatku
    return credits.balance >= requiredAmount;
  };

  // Odeči kredity za funkci (volá edge funkci)
  const deductCredits = async (
    amount: number,
    functionId: string,
    description: string
  ): Promise<{ success: boolean; newBalance?: number; error?: string }> => {
    if (!user) {
      return { success: false, error: 'Uživatel není přihlášen' };
    }

    if (!hasCredits(amount)) {
      return { 
        success: false, 
        error: `Nedostatek kreditů. Zbývá: ${credits?.balance || 0} kreditů` 
      };
    }

    try {
      const { data, error } = await supabase.functions.invoke('manage-credits', {
        body: {
          action: 'deduct',
          amount,
          functionId,
          description,
        },
      });

      if (error) {
        throw error;
      }

      if (!data?.success) {
        return { success: false, error: data?.error || 'Nepodařilo se odečíst kredity' };
      }

      if (credits) {
        const updatedCredits = { ...credits, balance: data.newBalance };
        setCredits(updatedCredits);
        creditsCache.set(`credits_${user.id}`, updatedCredits);
      }

      return { success: true, newBalance: data.newBalance };
    } catch (err) {
      console.error('Error deducting credits:', err);
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Chyba při odečítání kreditů' 
      };
    }
  };

  // Přidej kredity (pouze pro admin)
  const addCredits = async (
    amount: number,
    userId: string,
    description: string = 'Manuální přidání administrátorem'
  ): Promise<{ success: boolean; newBalance?: number; error?: string }> => {
    try {
      const { data, error } = await supabase.functions.invoke('manage-credits', {
        body: {
          action: 'add',
          amount,
          userId,
          description,
        },
      });

      if (error) {
        throw error;
      }

      if (!data?.success) {
        return { success: false, error: data?.error || 'Nepodařilo se přidat kredity' };
      }

      if (userId === user?.id && credits) {
        setCredits(prev => prev ? { ...prev, balance: data.newBalance } : null);
      }

      return { success: true, newBalance: data.newBalance };
    } catch (err) {
      console.error('Error adding credits:', err);
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Chyba při přidávání kreditů' 
      };
    }
  };

  // Formátuj kredity na částku v Kč
  const formatCreditsAsCurrency = (creditAmount: number): string => {
    if (typeof creditAmount !== 'number' || isNaN(creditAmount)) {
      return '0.0 Kč';
    }
    const czk = creditAmount * 0.1; // 1 kredit = 0.1 Kč
    return `${czk.toFixed(1)} Kč`;
  };

  // Převeď Kč na kredity
  const convertCzkToCredits = (czk: number): number => {
    return Math.round(czk * 10); // 1 Kč = 10 kreditů
  };

  // Synchronizace kreditů podle plánu (server-side RPC)
  const syncCreditsWithPlan = async () => {
    if (!user) return;
    
    try {
      const planCredits = getMonthlyCredits();
      const { error } = await supabase.rpc('sync_user_credits_with_subscription', {
        p_user_id: user.id,
        p_monthly_credits: planCredits,
      });

      if (error) {
        console.error('Error syncing credits with plan:', error);
        return false;
      }

      await loadCredits();
      return true;
    } catch (error) {
      console.error('Error in syncCreditsWithPlan:', error);
      return false;
    }
  };

  // Cache user ID to avoid unnecessary reloads
  const [lastUserId, setLastUserId] = useState<string | null>(null);
  
  // Načti kredity pouze když se změní user ID, ne při každé změně user objektu
  useEffect(() => {
    const currentUserId = user?.id || null;
    if (currentUserId !== lastUserId) {
      setLastUserId(currentUserId);
      loadCredits();
    }
  }, [user?.id, lastUserId, loadCredits]);

  return {
    credits,
    loading,
    error,
    hasCredits,
    deductCredits,
    addCredits,
    formatCreditsAsCurrency,
    convertCzkToCredits,
    syncCreditsWithPlan,
    refetchCredits: loadCredits,
  };
}; 