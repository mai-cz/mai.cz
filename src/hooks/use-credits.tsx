import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './use-auth';
import { useToast } from './use-toast';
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
  const { toast } = useToast();
  const { hasActiveSubscription, getMonthlyCredits, getCurrentPlan } = useSubscription();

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
      const { data, error } = await supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code === 'PGRST116') {
        // Kredity neexistují - this should be handled by useAuth hook
        // For now, set empty state and let useAuth create credits
        console.log('No credits found for user - credits should be created by auth system');
        setCredits(null);
        setError('Kredity se právě vytvářejí...');
      } else if (error) {
        throw error;
      } else {
        const existingCredits = data as UserCredits;
        
        // Pro všechny uživatele: zkontroluj měsíční reset
        const currentPlan = getCurrentPlan();
        const lastResetDate = new Date(existingCredits.last_reset_date || '2000-01-01');
        const currentDate = new Date();
        const startOfCurrentMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        
        // Pokud nebyl reset tento měsíc, resetuj kredity
        if (lastResetDate < startOfCurrentMonth) {
          const planCredits = getMonthlyCredits();
          
          if (currentPlan.id === 'free') {
            console.log('Resetting monthly credits for free user');
            
            const { data: updatedCredits, error: updateError } = await supabase
              .from('user_credits')
              .update({
                balance: planCredits, // Free: pouze nové kredity
                monthly_used: 0,
                last_reset_date: new Date().toISOString().split('T')[0],
                updated_at: new Date().toISOString()
              })
              .eq('user_id', user.id)
              .select('*')
              .single();

            if (updateError) {
              console.error('Error resetting monthly credits:', updateError);
              setCredits(existingCredits);
            } else {
              console.log('Monthly credits reset successfully:', updatedCredits);
              setCredits(updatedCredits as UserCredits);
              creditsCache.set(cacheKey, updatedCredits as UserCredits);
            }
          } else {
            // Placené plány: přenést nevyužité kredity + přidat nové
            console.log('Resetting monthly credits for paid user with rollover');
            
            const remainingCredits = existingCredits.balance; // Nevyužité kredity
            const newBalance = remainingCredits + planCredits; // Přenést + nové
            
            const { data: updatedCredits, error: updateError } = await supabase
              .from('user_credits')
              .update({
                balance: newBalance,
                monthly_used: 0,
                last_reset_date: new Date().toISOString().split('T')[0],
                updated_at: new Date().toISOString()
              })
              .eq('user_id', user.id)
              .select('*')
              .single();

            if (updateError) {
              console.error('Error resetting monthly credits with rollover:', updateError);
              setCredits(existingCredits);
            } else {
              console.log(`Monthly credits reset with rollover: ${remainingCredits} + ${planCredits} = ${newBalance}`);
              setCredits(updatedCredits as UserCredits);
              creditsCache.set(cacheKey, updatedCredits as UserCredits);
            }
          }
        } else {
          setCredits(existingCredits);
          creditsCache.set(cacheKey, existingCredits);
        }
      }
    } catch (err) {
      console.error('Error loading credits:', err);
      setError(err instanceof Error ? err.message : 'Chyba při načítání kreditů');
    } finally {
      setLoading(false);
    }
  }, [user, getCurrentPlan, getMonthlyCredits]);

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
      // Zkus použít edge funkci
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

        if (!data.success) {
          return { success: false, error: data.error };
        }

        // Aktualizuj lokální stav
        if (credits) {
          const updatedCredits = { ...credits, balance: data.newBalance };
          setCredits(updatedCredits);
          // Invalidate cache after credit deduction
          creditsCache.set(`credits_${user.id}`, updatedCredits);
        }

        return { success: true, newBalance: data.newBalance };
      } catch (edgeError) {
        console.warn('Edge function not available, using fallback:', edgeError);
        
        // Fallback: Přímé odečtení z databáze
        const newBalance = credits.balance - amount;
        
        const { data: updatedCredits, error: updateError } = await supabase
          .from('user_credits')
          .update({ 
            balance: newBalance,
            updated_at: new Date().toISOString()
          })
          .eq('user_id', user.id)
          .select('*')
          .single();

        if (updateError) {
          throw updateError;
        }

        // Aktualizuj lokální stav
        setCredits(updatedCredits as UserCredits);
        // Update cache after fallback credit deduction
        creditsCache.set(`credits_${user.id}`, updatedCredits as UserCredits);

        return { success: true, newBalance: newBalance };
      }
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
      // Zkus použít edge funkci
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

        if (!data.success) {
          return { success: false, error: data.error };
        }

        // Pokud přidáváme kredity současnému uživateli, aktualizuj stav
        if (userId === user?.id && credits) {
          setCredits(prev => prev ? { ...prev, balance: data.newBalance } : null);
        }

        return { success: true, newBalance: data.newBalance };
      } catch (edgeError) {
        console.warn('Edge function not available, using fallback:', edgeError);
        
        // Fallback: Přímé přidání do databáze
        const { data: currentCredits, error: fetchError } = await supabase
          .from('user_credits')
          .select('balance')
          .eq('user_id', userId)
          .single();

        let newBalance: number;

        if (fetchError && fetchError.code === 'PGRST116') {
          // Uživatel nemá kredity, vytvoř záznam
          const { data: newCredits, error: createError } = await supabase
            .from('user_credits')
            .insert([
              {
                user_id: userId,
                balance: amount
              }
            ])
            .select('balance')
            .single();

          if (createError) {
            throw createError;
          }

          newBalance = newCredits.balance;
        } else if (fetchError) {
          throw fetchError;
        } else {
          // Přidej kredity k existujícímu zůstatku
          newBalance = currentCredits.balance + amount;
          const { error: updateError } = await supabase
            .from('user_credits')
            .update({ 
              balance: newBalance,
              updated_at: new Date().toISOString()
            })
            .eq('user_id', userId);

          if (updateError) {
            throw updateError;
          }
        }

        // Pokud přidáváme kredity současnému uživateli, aktualizuj stav
        if (userId === user?.id && credits) {
          setCredits(prev => prev ? { ...prev, balance: newBalance } : null);
        }

        return { success: true, newBalance: newBalance };
      }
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

  // Synchronizace kreditů podle plánu
  const syncCreditsWithPlan = async () => {
    if (!user) return;
    
    try {
      const planCredits = getMonthlyCredits();
      const currentPlan = getCurrentPlan();
      
      // Získej současný stav
      const { data: currentCredits } = await supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (!currentCredits) {
        // Vytvoř nový záznam
        const { data: newCredits, error } = await supabase
          .from('user_credits')
          .insert({
            user_id: user.id,
            balance: planCredits,
            monthly_limit: planCredits,
            monthly_used: 0,
            last_reset_date: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString()
          })
          .select('*')
          .single();

        if (error) {
          console.error('Error creating credits:', error);
          return false;
        }

        setCredits(newCredits as UserCredits);
        console.log(`Credits created: ${planCredits} credits`);
        return true;
      } else {
        if (currentPlan.id === 'free') {
          // Free plán: reset na 50 kreditů
          const { data: updatedCredits, error } = await supabase
            .from('user_credits')
            .update({
              balance: 50,
              monthly_limit: 50,
              monthly_used: 0,
              last_reset_date: new Date().toISOString().split('T')[0],
              updated_at: new Date().toISOString()
            })
            .eq('user_id', user.id)
            .select('*')
            .single();

          if (error) {
            console.error('Error resetting free credits:', error);
            return false;
          }

          setCredits(updatedCredits as UserCredits);
          console.log('Free credits reset to 50');
          return true;
        } else {
          // Placené plány: reset s přenosem nevyužitých kreditů
          const remainingCredits = currentCredits.balance;
          const newBalance = remainingCredits + planCredits;
          
          const { data: updatedCredits, error } = await supabase
            .from('user_credits')
            .update({
              balance: newBalance,
              monthly_limit: planCredits,
              monthly_used: 0,
              last_reset_date: new Date().toISOString().split('T')[0],
              updated_at: new Date().toISOString()
            })
            .eq('user_id', user.id)
            .select('*')
            .single();

          if (error) {
            console.error('Error resetting credits with rollover:', error);
            return false;
          }

          setCredits(updatedCredits as UserCredits);
          console.log(`Credits reset with rollover: ${remainingCredits} + ${planCredits} = ${newBalance}`);
          return true;
        }
      }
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