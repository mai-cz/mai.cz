import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Provider, User } from "@supabase/supabase-js";
import { validatePassword, validateEmail, checkRateLimit, getRateLimitResetTime, sanitizeInput } from "@/utils/security";
import { createInitialCreditsForUser, ensureUserHasCredits } from "@/utils/credit-utils";

export type AuthFormType = "signin" | "signup";

interface UseAuthProps {
  redirectTo?: string;
}

export type AuthMessage = {
  type: 'success' | 'error' | 'info';
  title: string;
  description: string;
} | null;

export function useAuth({ redirectTo = "/" }: UseAuthProps = {}) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authMessage, setAuthMessage] = useState<AuthMessage>(null);
  
  // Check for user on mount
  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (!error && data?.user) {
        setUser(data.user);
        
        // Ensure user has credits
        const creditsResult = await ensureUserHasCredits(data.user.id);
        if (!creditsResult.success) {
          console.error('Failed to ensure user has credits:', creditsResult.error);
        }
      }
    };
    
    getUser();
    
    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        
        // Ensure user has credits when they sign in
        if (session?.user && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED')) {
          const creditsResult = await ensureUserHasCredits(session.user.id);
          if (!creditsResult.success) {
            console.error('Failed to ensure user has credits:', creditsResult.error);
          }
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);
  
  // Clear auth message
  const clearAuthMessage = useCallback(() => {
    setAuthMessage(null);
  }, []);
  
  // Email/password authentication
  const signInWithPassword = async (email: string, password: string) => {
    // Clear any previous messages
    setAuthMessage(null);
    
    // Sanitize inputs
    const cleanEmail = sanitizeInput(email.toLowerCase());
    const cleanPassword = sanitizeInput(password);
    
    // Check rate limiting
    const rateLimitKey = `login_${cleanEmail}_${Date.now().toString().slice(0, -5)}`; // 5-minute window
    if (!checkRateLimit(rateLimitKey, 5, 5 * 60 * 1000)) {
      const resetTime = getRateLimitResetTime(rateLimitKey, 5 * 60 * 1000);
      toast({
        title: "Příliš mnoho pokusů",
        description: `Zkuste to znovu za ${resetTime} minut.`,
        variant: "destructive",
      });
      return;
    }
    
    // Validate email
    const emailValidation = validateEmail(cleanEmail);
    if (!emailValidation.isValid) {
      toast({
        title: "Neplatný email",
        description: emailValidation.errors[0],
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (error) throw error;
      
      // Kontrola zda není uživatel zablokovaný
      if (data.user) {
        const { data: userRole, error: roleError } = await supabase
          .from('user_roles')
          .select('is_blocked')
          .eq('user_id', data.user.id)
          .single();
          
        if (roleError && roleError.code !== 'PGRST116') {
          console.error('Error checking user block status:', roleError);
        } else if (userRole && (userRole as any).is_blocked) {
          // Uživatel je zablokovaný - odhlásíme ho
          await supabase.auth.signOut();
          toast({
            title: "Přístup zablokován",
            description: "Váš účet byl zablokován administrátorem. Kontaktujte podporu pro další informace.",
            variant: "destructive",
          });
          return;
        }
      }
      
      setUser(data.user);
      
      toast({
        title: "Přihlášení úspěšné",
        description: "Vítejte zpět!",
      });
      navigate("/dashboard");
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast({
        title: "Chyba při přihlášení",
        description: error.message || "Neplatné přihlašovací údaje.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Sign up with email/password
  const signUpWithPassword = async (email: string, password: string) => {
    // Clear any previous messages
    setAuthMessage(null);
    
    // Sanitize inputs
    const cleanEmail = sanitizeInput(email.toLowerCase());
    const cleanPassword = sanitizeInput(password);
    
    // Check rate limiting
    const rateLimitKey = `signup_${cleanEmail}_${Date.now().toString().slice(0, -5)}`; // 5-minute window
    if (!checkRateLimit(rateLimitKey, 3, 5 * 60 * 1000)) {
      const resetTime = getRateLimitResetTime(rateLimitKey, 5 * 60 * 1000);
      toast({
        title: "Příliš mnoho pokusů",
        description: `Zkuste to znovu za ${resetTime} minut.`,
        variant: "destructive",
      });
      return;
    }
    
    // Validate email
    const emailValidation = validateEmail(cleanEmail);
    if (!emailValidation.isValid) {
      toast({
        title: "Neplatný email",
        description: emailValidation.errors[0],
        variant: "destructive",
      });
      return;
    }
    
    // Validate password
    const passwordValidation = validatePassword(cleanPassword);
    if (!passwordValidation.isValid) {
      toast({
        title: "Slabé heslo",
        description: passwordValidation.errors[0],
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPassword,
        options: {
          emailRedirectTo: `${window.location.origin}/ucet/callback`,
        }
      });

      if (error) throw error;

      // Check if user already exists
      if (data.user?.identities?.length === 0) {
        setAuthMessage({
          type: 'error',
          title: "Účet již existuje",
          description: "Váš účet již existuje. Zkuste se přihlásit."
        });
        return;
      }

      // For new registrations with email confirmation enabled
      if (data.user && !data.session) {
        setAuthMessage({
          type: 'success',
          title: "Registrace úspěšná!",
          description: "Zkontrolujte svůj e-mail a klikněte na odkaz pro dokončení registrace."
        });
        return;
      }

      // For new registrations when already confirmed (e.g., development)
      if (data.user && data.session) {
        setUser(data.user);
        
        // Create initial credits for new user
        const creditsResult = await createInitialCreditsForUser(data.user.id);
        if (!creditsResult.success) {
          console.error('Failed to create initial credits:', creditsResult.error);
        }
        
        toast({
          title: "Registrace úspěšná",
          description: "Vítejte! Můžete začít používat platformu.",
        });
        navigate("/dashboard");
      }
    } catch (error: any) {
      console.error("Authentication error:", error);
      setAuthMessage({
        type: 'error',
        title: "Chyba při registraci",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu."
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
          redirectTo: `${window.location.origin}/ucet/callback`,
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

  // Sign out
  const signOut = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      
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
    user,
    isLoading,
    authMessage,
    clearAuthMessage,
    signInWithPassword,
    signUpWithPassword,
    signInWithOAuth,
    signOut,
  };
}
