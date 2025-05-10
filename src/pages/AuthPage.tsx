
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useAuth, AuthFormType } from "@/hooks/use-auth";
import { Loader2, Mail, Lock, Github, Google } from "lucide-react";

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignIn = location.pathname === "/prihlaseni";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authType, setAuthType] = useState<AuthFormType>(isSignIn ? "signin" : "signup");
  const [isMagicLink, setIsMagicLink] = useState(false);
  
  const { isLoading, signInWithPassword, signUpWithPassword, signInWithOAuth, signInWithOtp } = useAuth();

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

  useEffect(() => {
    setAuthType(isSignIn ? "signin" : "signup");
    setIsMagicLink(false);
  }, [isSignIn]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isMagicLink) {
      await signInWithOtp(email);
      return;
    }

    if (authType === "signin") {
      await signInWithPassword(email, password);
    } else {
      await signUpWithPassword(email, password);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              {authType === "signin" ? "Přihlášení" : "Registrace"}
            </h1>
            <p className="text-gray-600 mt-2">
              {authType === "signin" 
                ? "Vítejte zpět! Přihlaste se ke svému účtu."
                : "Vytvořte si účet a začněte používat naše AI agenty."
              }
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-6">
            <Tabs value={isMagicLink ? "magic" : "password"} onValueChange={(value) => setIsMagicLink(value === "magic")}>
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="password">Heslo</TabsTrigger>
                <TabsTrigger value="magic">Magický odkaz</TabsTrigger>
              </TabsList>
              
              <TabsContent value="password">
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input 
                        id="email"
                        type="email"
                        placeholder="vas@email.cz"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Heslo</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input 
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {authType === "signin" ? "Přihlašování..." : "Registrace..."}
                      </>
                    ) : (
                      authType === "signin" ? "Přihlásit se" : "Zaregistrovat se"
                    )}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="magic">
                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="magic-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input 
                        id="magic-email"
                        type="email"
                        placeholder="vas@email.cz"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Odesílání odkazu...
                      </>
                    ) : (
                      "Odeslat přihlašovací odkaz"
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            
            <div className="relative my-6">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-500">
                nebo pokračujte pomocí
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button 
                type="button" 
                variant="outline"
                className="w-full"
                onClick={() => signInWithOAuth("google")}
                disabled={isLoading}
              >
                <Google className="mr-2 h-4 w-4" />
                Google
              </Button>
              
              <Button 
                type="button" 
                variant="outline"
                className="w-full"
                onClick={() => signInWithOAuth("github")}
                disabled={isLoading}
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
            </div>
            
            <div className="text-center text-sm text-gray-500 mt-6">
              {authType === "signin" ? (
                <p>
                  Nemáte účet?{" "}
                  <a 
                    href="/registrace" 
                    className="text-agent-purple hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/registrace");
                      setAuthType("signup");
                    }}
                  >
                    Zaregistrujte se
                  </a>
                </p>
              ) : (
                <p>
                  Už máte účet?{" "}
                  <a 
                    href="/prihlaseni" 
                    className="text-agent-purple hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/prihlaseni");
                      setAuthType("signin");
                    }}
                  >
                    Přihlaste se
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
