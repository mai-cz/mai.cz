
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export type UserRole = 'admin' | 'user';

interface UserRoleData {
  id: string;
  user_id: string;
  role: UserRole;
  created_at: string;
}

export function useUserRoles() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Načtení role aktuálního uživatele
  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        console.log('Fetching user role...');
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          console.log('No user found');
          setUserRole(null);
          setIsLoading(false);
          return;
        }

        console.log('User found:', user.id);
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .single();

        if (error && error.code !== 'PGRST116') {
          console.error('Error fetching user role:', error);
          toast({
            title: "Chyba načítání role",
            description: "Nepodařilo se načíst vaši uživatelskou roli.",
            variant: "destructive",
          });
        } else {
          const role = data?.role || 'user';
          console.log('User role:', role);
          setUserRole(role);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserRole();

    // Naslouchání změnám autentifikace
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, session?.user?.id);
        if (session?.user) {
          fetchUserRole();
        } else {
          setUserRole(null);
          setIsLoading(false);
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [toast]);

  const isAdmin = userRole === 'admin';

  return {
    userRole,
    isAdmin,
    isLoading,
  };
}
