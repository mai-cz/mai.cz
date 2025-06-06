import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth, AuthFormType } from "@/hooks/use-auth";
import { Loader2, Mail, Lock, Sparkles, Heart, Zap } from "lucide-react";

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignIn = location.pathname === "/prihlaseni";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authType, setAuthType] = useState<AuthFormType>(isSignIn ? "signin" : "signup");
  
  const { isLoading, signInWithPassword, signUpWithPassword, signInWithOAuth } = useAuth();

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
  }, [isSignIn]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (authType === "signin") {
      await signInWithPassword(email, password);
    } else {
      await signUpWithPassword(email, password);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
              {authType === "signin" ? (
                <Heart className="h-8 w-8 text-white" />
              ) : (
                <Sparkles className="h-8 w-8 text-white" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {authType === "signin" ? "Vítejte zpět!" : "Začněte zdarma"}
            </h1>
            <p className="text-gray-600 text-lg">
              {authType === "signin" 
                ? "Přihlaste se a pokračujte tam, kde jste skončili"
                : "Vytvořte si účet a objevte svět AI agentů"
              }
            </p>
          </div>
          
          {/* Main Card */}
          <div className="bg-white border border-gray-200 shadow-xl rounded-2xl p-8 backdrop-blur-sm">
            {/* Google Sign-in Button - Highlighted */}
            <div className="mb-6">
              <Button 
                type="button" 
                variant="outline"
                size="lg"
                className="w-full h-12 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium shadow-sm relative overflow-hidden group"
                onClick={() => signInWithOAuth("google")}
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center justify-center">
                  <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-base">
                    {authType === "signin" ? "Přihlásit se" : "Registrovat se"} přes Google
                  </span>
                </div>
              </Button>
              {!isSignIn && (
                <p className="text-xs text-gray-500 text-center mt-2 flex items-center justify-center gap-1">
                  <Zap className="h-3 w-3" />
                  Nejrychlejší způsob registrace
                </p>
              )}
            </div>
            
            {/* Divider */}
            <div className="relative my-6">
              <Separator className="bg-gray-200" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-sm text-gray-500 font-medium">
                nebo pomocí emailu
              </span>
            </div>
            
            {/* Email/Password Form */}
            <form onSubmit={handleAuth} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Emailová adresa
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="vas@email.cz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 border-gray-200 focus:border-purple-300 focus:ring-purple-200"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Heslo
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input 
                    id="password"
                    type="password"
                    placeholder="Minimálně 6 znaků"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11 border-gray-200 focus:border-purple-300 focus:ring-purple-200"
                    required
                    minLength={6}
                  />
                </div>
                {!isSignIn && (
                  <p className="text-xs text-gray-500">
                    Heslo musí mít alespoň 6 znaků
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                className="w-full h-11 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg font-medium mt-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {authType === "signin" ? "Přihlašování..." : "Vytváří se účet..."}
                  </>
                ) : (
                  authType === "signin" ? "Přihlásit se" : "Vytvořit účet"
                )}
              </Button>
            </form>
            
            {/* Footer Links */}
            <div className="text-center text-sm text-gray-600 mt-8 space-y-2">
              {authType === "signin" ? (
                <p>
                  Nemáte ještě účet?{" "}
                  <button 
                    className="text-purple-600 hover:text-purple-700 font-medium hover:underline transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/registrace");
                      setAuthType("signup");
                    }}
                  >
                    Zaregistrujte se zdarma
                  </button>
                </p>
              ) : (
                <>
                  <p>
                    Už máte účet?{" "}
                    <button 
                      className="text-purple-600 hover:text-purple-700 font-medium hover:underline transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/prihlaseni");
                        setAuthType("signin");
                      }}
                    >
                      Přihlaste se zde
                    </button>
                  </p>
                  <p className="text-xs text-gray-500 pt-2">
                    Registrací souhlasíte s našimi podmínkami používání
                  </p>
                </>
              )}
            </div>
          </div>
          
          {/* Benefits for Registration */}
          {!isSignIn && (
            <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-100">
              <h3 className="text-sm font-medium text-gray-900 mb-3 text-center">
                Proč si vytvořit účet?
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                  <span>Přístup ke všem AI agentům</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  </div>
                  <span>Uložení oblíbených nástrojů</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                  </div>
                  <span>Personalizované doporučení</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
