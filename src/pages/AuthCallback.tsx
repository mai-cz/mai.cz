
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { createInitialCreditsForUser } from "@/utils/credit-utils";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Check if there's an error in the URL
        const errorParam = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');
        
        if (errorParam) {
          console.error('Auth error from URL:', errorParam, errorDescription);
          setError(errorDescription || errorParam);
          setIsProcessing(false);
          return;
        }

        // Process the OAuth or magic link callback
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          setError(error.message || 'Došlo k chybě při přihlašování.');
          setIsProcessing(false);
          return;
        }

        if (data?.session) {
          // Successfully authenticated - check if this is a new user and create credits
          const user = data.session.user;
          if (user) {
            const creditsResult = await createInitialCreditsForUser(user.id);
            if (!creditsResult.success) {
              console.error('Failed to create initial credits:', creditsResult.error);
            }
          }
          
          navigate('/dashboard');
        } else {
          // No session found
          setError('Přihlášení se nezdařilo. Zkuste to prosím znovu.');
          setIsProcessing(false);
          setTimeout(() => navigate('/prihlaseni'), 3000);
        }
      } catch (error: any) {
        console.error('Error processing auth callback:', error);
        setError(error?.message || 'Došlo k neočekávané chybě při přihlašování.');
        setIsProcessing(false);
      }
    };

    handleAuthCallback();
  }, [navigate, searchParams]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {isProcessing ? (
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-agent-purple" />
          <h1 className="text-2xl font-medium">Přihlašování...</h1>
          <p className="text-gray-500">Budete přesměrováni na stránku.</p>
        </div>
      ) : error ? (
        <div className="w-full max-w-md">
          <Alert variant="destructive" className="mb-4">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle>Chyba přihlášení</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          
          <div className="text-center mt-4">
            <p className="text-gray-500 mb-4">Za chvíli budete přesměrováni na přihlašovací stránku.</p>
            <button 
              onClick={() => navigate('/prihlaseni')}
              className="bg-agent-purple text-white px-4 py-2 rounded-lg hover:bg-agent-purple/90"
            >
              Přejít na přihlášení
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AuthCallback;
