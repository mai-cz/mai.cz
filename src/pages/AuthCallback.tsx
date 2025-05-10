
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Process the OAuth or magic link callback
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          navigate('/prihlaseni?error=callback');
          return;
        }

        if (data?.session) {
          // Successfully authenticated
          navigate('/');
        } else {
          // No session found
          navigate('/prihlaseni');
        }
      } catch (error) {
        console.error('Error processing auth callback:', error);
        navigate('/prihlaseni?error=unknown');
      }
    };

    handleAuthCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-agent-purple" />
        <h1 className="text-2xl font-medium">Přihlašování...</h1>
        <p className="text-gray-500">Budete přesměrováni na stránku.</p>
      </div>
    </div>
  );
};

export default AuthCallback;
