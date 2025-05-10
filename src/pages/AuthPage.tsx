
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isSignIn = location.pathname === "/prihlaseni";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigate("/");
      }
    };
    
    checkAuth();
  }, [navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignIn) {
        // Sign in
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        
        toast({
          title: "Přihlášení úspěšné",
          description: "Vítejte zpět!",
        });
        navigate("/");
      } else {
        // Sign up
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
      }
    } catch (error: any) {
      console.error("Authentication error:", error);
      toast({
        title: isSignIn ? "Chyba při přihlášení" : "Chyba při registraci",
        description: error.message || "Něco se pokazilo. Zkuste to prosím znovu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              {isSignIn ? "Přihlášení" : "Registrace"}
            </h1>
            <p className="text-gray-600 mt-2">
              {isSignIn 
                ? "Vítejte zpět! Přihlaste se ke svému účtu."
                : "Vytvořte si účet a začněte používat naše AI agenty."
              }
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-6">
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"
                  type="email"
                  placeholder="vas@email.cz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Heslo</Label>
                <Input 
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isSignIn ? "Přihlašování..." : "Registrace..."}
                  </>
                ) : (
                  isSignIn ? "Přihlásit se" : "Zaregistrovat se"
                )}
              </Button>
              
              <div className="text-center text-sm text-gray-500 mt-4">
                {isSignIn ? (
                  <p>
                    Nemáte účet?{" "}
                    <a href="/registrace" className="text-agent-purple hover:underline">
                      Zaregistrujte se
                    </a>
                  </p>
                ) : (
                  <p>
                    Už máte účet?{" "}
                    <a href="/prihlaseni" className="text-agent-purple hover:underline">
                      Přihlaste se
                    </a>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
