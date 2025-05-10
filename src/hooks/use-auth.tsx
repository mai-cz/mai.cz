
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Provider } from "@supabase/supabase-js";

export type AuthFormType = "signin" | "signup";

interface UseAuthProps {
  redirectTo?: string;
}

export function useAuth({ redirectTo = "/" }: UseAuthProps = {}) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  // Email/password authentication
  const signInWithPassword = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      toast({
        title: "Přihlášení úspěšné",
        description: "Vítejte zpět!",
      });
      navigate(redirectTo);
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast({
        title: "Chyba při přihlášení",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Sign up with email/password
  const signUpWithPassword = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
        }
      });

      if (error) throw error;

      toast({
        title: "Registrace úspěšná",
        description: data.user?.identities?.length === 0 
          ? "Váš účet již existuje. Zkuste se přihlásit." 
          : "Zkontrolujte svůj e-mail pro dokončení registrace.",
      });
      
      if (data.user?.identities?.length !== 0) {
        navigate("/prihlaseni");
      }
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast({
        title: "Chyba při registraci",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // OAuth authentication
  const signInWithOAuth = async (provider: Provider) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;
      
      // No toast here as the user is redirected to the provider
    } catch (error: any) {
      console.error("OAuth authentication error:", error);
      toast({
        title: `Chyba při přihlášení s ${provider}`,
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  // Magic link
  const signInWithOtp = async (email: string) => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;
      
      toast({
        title: "Odkaz odeslán",
        description: "Zkontrolujte svůj email pro přihlašovací odkaz.",
      });
    } catch (error: any) {
      console.error("Magic link error:", error);
      toast({
        title: "Chyba při odesílání odkazu",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({
        title: "Odhlášení úspěšné",
        description: "Byl jste úspěšně odhlášen",
      });
      navigate("/");
    } catch (error: any) {
      console.error("Error signing out:", error);
      toast({
        title: "Chyba při odhlášení",
        description: "Nastala chyba při odhlášení. Prosím zkuste to znovu.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    signInWithPassword,
    signUpWithPassword,
    signInWithOAuth,
    signInWithOtp,
    signOut,
  };
}
