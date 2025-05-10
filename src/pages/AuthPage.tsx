
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertTriangle } from "lucide-react";

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isSignIn = location.pathname === "/prihlaseni";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [supabaseConnected, setSupabaseConnected] = useState(true);

  useEffect(() => {
    // Check if Supabase is properly configured
    setSupabaseConnected(isSupabaseConfigured());
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!supabaseConnected) {
      toast({
        title: "Chyba připojení",
        description: "Supabase není správně nakonfigurován. Přečtěte si upozornění výše.",
        variant: "destructive",
      });
      return;
    }
    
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
          
          {!supabaseConnected && (
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle>Supabase není připojen</AlertTitle>
              <AlertDescription>
                <p className="mb-2">Pro funkční autentizaci je třeba připojit váš projekt k Supabase.</p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Klikněte na zelené tlačítko Supabase v pravém horním rohu rozhraní</li>
                  <li>Připojte nebo vytvořte svůj Supabase projekt</li>
                  <li>Po připojení by měla autentizace fungovat správně</li>
                </ol>
              </AlertDescription>
            </Alert>
          )}
          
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
                disabled={isLoading || !supabaseConnected}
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
