import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export function useCredits() {
  const [credits, setCredits] = useState<any | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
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

      // Vytvoř výchozí kredity - data budou aktualizována po úspěšné platbě
      setCredits({ 
        id: '', 
        balance: 0, 
        user_id: user.id, 
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error fetching credits:", error);
      setCredits({ 
        id: '', 
        balance: 0, 
        user_id: '', 
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Zatím prázdné transakce - budou aktualizovány po platbách
      setTransactions([]);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  const purchaseCredits = async (amount: number) => {
    try {
      setIsLoading(true);
      
      const { data, error } = await supabase.functions.invoke("create-stripe-checkout", {
        body: { 
          type: 'credit',
          amount: amount
        }
      });

      if (error) throw error;

      if (data?.url) {
        // Otevři Stripe checkout v současném okně
        window.location.href = data.url;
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
      console.log("Verifying payment for session:", sessionId);
      const { data, error } = await supabase.functions.invoke("verify-stripe-payment", {
        body: { session_id: sessionId }
      });

      console.log("Verify payment response:", { data, error });

      if (error) throw error;

      if (data?.success) {
        console.log("Payment verification successful, refreshing credits...");
        await fetchCredits();
        await fetchTransactions();
        
        if (data.type === 'credit') {
          toast({
            title: "Platba úspěšná",
            description: `Kredity byly připsány na váš účet. Nový zůstatek: ${data.new_balance ? (data.new_balance / 100).toFixed(0) + ' Kč' : 'aktualizuje se...'}`,
          });
        }
      } else {
        throw new Error("Payment verification failed");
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
