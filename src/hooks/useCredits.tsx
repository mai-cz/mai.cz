
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { UserCredits, CreditTransaction } from "@/types/credits";

export function useCredits() {
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchCredits();
    fetchTransactions();
  }, []);

  const fetchCredits = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Since the tables don't exist yet, we'll create mock data for now
      // This will be replaced once the actual tables are created
      const mockCredits: UserCredits = {
        id: 'mock-id',
        balance: 0,
        user_id: user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      setCredits(mockCredits);
    } catch (error) {
      console.error("Error fetching credits:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Mock transactions for now
      setTransactions([]);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  const purchaseCredits = async (amount: number) => {
    try {
      setIsLoading(true);
      
      const { data, error } = await supabase.functions.invoke("create-payment", {
        body: { amount }
      });

      if (error) throw error;

      if (data?.url) {
        // Otevři Stripe checkout v novém tabu
        window.open(data.url, '_blank');
      }
    } catch (error: any) {
      console.error("Error creating payment:", error);
      toast({
        title: "Chyba při vytváření platby",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const verifyPayment = async (sessionId: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("verify-payment", {
        body: { session_id: sessionId }
      });

      if (error) throw error;

      if (data?.success) {
        await fetchCredits();
        await fetchTransactions();
        toast({
          title: "Platba úspěšná",
          description: "Kredity byly připsány na váš účet",
        });
      }
    } catch (error: any) {
      console.error("Error verifying payment:", error);
      toast({
        title: "Chyba při ověřování platby",
        description: error.message || "Něco se pokazilo",
        variant: "destructive",
      });
    }
  };

  const formatCredits = (amount: number) => {
    return `${(amount / 100).toFixed(0)} Kč`;
  };

  return {
    credits,
    transactions,
    isLoading,
    purchaseCredits,
    verifyPayment,
    formatCredits,
    refreshCredits: fetchCredits,
  };
}
