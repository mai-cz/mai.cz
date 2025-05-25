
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
        
        // Zkusíme načíst roli uživatele
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .maybeSingle(); // Změněno z .single() na .maybeSingle()

        if (error) {
          console.error('Error fetching user role:', error);
          // Pokud uživatel nemá roli, nastavíme mu defaultně 'user'
          if (error.code === 'PGRST116') {
            console.log('No role found, setting default user role');
            setUserRole('user');
          } else {
            toast({
              title: "Chyba načítání role",
              description: "Nepodařilo se načíst vaši uživatelskou roli.",
              variant: "destructive",
            });
            setUserRole('user'); // Fallback na user roli
          }
        } else {
          const role = data?.role || 'user';
          console.log('User role:', role);
          setUserRole(role);
        }
      } catch (error) {
        console.error('Error:', error);
        setUserRole('user'); // Fallback na user roli
        toast({
          title: "Chyba načítání role",
          description: "Nastala neočekávaná chyba při načítání role.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserRole();

    // Naslouchání změnám autentifikace
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, session?.user?.id);
        if (event === 'SIGNED_OUT') {
          setUserRole(null);
          setIsLoading(false);
        } else if (event === 'SIGNED_IN' && session?.user) {
          setIsLoading(true);
          fetchUserRole();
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
