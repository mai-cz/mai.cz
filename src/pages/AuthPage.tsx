import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth, AuthFormType } from "@/hooks/use-auth";
import { Loader2, Mail, Lock, Sparkles, Heart, Zap, CheckCircle, AlertCircle, Info } from "lucide-react";

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignIn = location.pathname === "/prihlaseni";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authType, setAuthType] = useState<AuthFormType>(isSignIn ? "signin" : "signup");
  
  const { isLoading, authMessage, clearAuthMessage, signInWithPassword, signUpWithPassword, signInWithOAuth } = useAuth();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigate("/dashboard");
      }
    };
    
    checkAuth();
  }, [navigate]);

  useEffect(() => {
    setAuthType(isSignIn ? "signin" : "signup");
    // Clear messages when switching between signin/signup
    clearAuthMessage();
  }, [isSignIn]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (authType === "signin") {
      await signInWithPassword(email, password);
    } else {
      await signUpWithPassword(email, password);
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4" />;
      case 'error':
        return <AlertCircle className="h-4 w-4" />;
      case 'info':
        return <Info className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getAlertVariant = (type: string) => {
    return type === 'error' ? 'destructive' : 'default';
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Header Section - Spotify */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-slate-800 dark:bg-slate-700 flex items-center justify-center shadow-sm">
              {authType === "signin" ? (
                <Heart className="h-7 w-7 text-white" />
              ) : (
                <Sparkles className="h-7 w-7 text-white" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {authType === "signin" ? "Vítejte zpět" : "Začněte zdarma"}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {authType === "signin" 
                ? "Přihlaste se a pokračujte tam, kde jste skončili"
                : "Vytvořte si účet a objevte svět AI agentů"
              }
            </p>
          </div>
          
          {/* Main Card - Spotify */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm rounded-2xl p-8">
            {/* Google Sign-in Button - Spotify */}
            <div className="mb-6">
              <Button 
                type="button" 
                variant="outline"
                size="lg"
                className="w-full h-12 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-medium rounded-full transition-colors"
                onClick={() => signInWithOAuth("google")}
                disabled={isLoading}
              >
                <div className="flex items-center justify-center">
                  <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-sm font-medium">
                    Pokračovat s Google
                  </span>
                </div>
              </Button>
              {!isSignIn && (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                  Nejrychlejší způsob registrace
                </p>
              )}
            </div>
            
            {/* Divider - Spotify */}
            <div className="relative my-6">
              <Separator className="bg-gray-200 dark:border-gray-800" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 px-3 text-xs text-gray-500 dark:text-gray-400">
                nebo pomocí emailu
              </span>
            </div>
            
            {/* Email/Password Form - Spotify */}
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-900 dark:text-white">
                  Email
                </Label>
                <Input 
                  id="email"
                  type="email"
                  placeholder="vas@email.cz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-slate-700 dark:focus:border-slate-500 rounded-lg"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-900 dark:text-white">
                  Heslo
                </Label>
                <Input 
                  id="password"
                  type="password"
                  placeholder="Minimálně 8 znaků"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-slate-700 dark:focus:border-slate-500 rounded-lg"
                  required
                  minLength={8}
                />
                {!isSignIn && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Heslo musí mít alespoň 8 znaků
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                className="w-full h-11 bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white shadow-sm font-medium mt-6 rounded-full"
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

            {/* Auth Message - Spotify */}
            {authMessage && (
              <div className="mt-6">
                <Alert 
                  variant={getAlertVariant(authMessage.type)}
                  className={`border rounded-xl ${
                    authMessage.type === 'success' 
                      ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30' 
                      : authMessage.type === 'error'
                      ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30'
                      : 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50'
                  }`}
                >
                  {getAlertIcon(authMessage.type)}
                  <AlertTitle className={`text-sm font-semibold ${
                    authMessage.type === 'success' 
                      ? 'text-green-800 dark:text-green-300'
                      : authMessage.type === 'error'
                      ? 'text-red-800 dark:text-red-300'
                      : 'text-gray-800 dark:text-gray-300'
                  }`}>
                    {authMessage.title}
                  </AlertTitle>
                  <AlertDescription className={`text-sm ${
                    authMessage.type === 'success' 
                      ? 'text-green-700 dark:text-green-400'
                      : authMessage.type === 'error'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-gray-700 dark:text-gray-400'
                  }`}>
                    {authMessage.description}
                    {authMessage.type === 'success' && authType === 'signup' && (
                      <div className="mt-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-green-200 dark:border-green-800">
                        <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
                          Co dělat dále:
                        </p>
                        <ol className="text-sm text-green-700 dark:text-green-400 space-y-1 list-decimal list-inside">
                          <li>Otevřete svou emailovou schránku</li>
                          <li>Najděte email od MAI platformy</li>
                          <li>Klikněte na odkaz pro aktivaci</li>
                          <li>Vraťte se zpět a přihlaste se</li>
                        </ol>
                        <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-800">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate("/prihlaseni")}
                            className="w-full text-green-700 border-green-300 hover:bg-green-50 dark:text-green-300 dark:border-green-700 dark:hover:bg-green-900/20 rounded-full h-9"
                          >
                            Přejít na přihlášení
                          </Button>
                        </div>
                      </div>
                    )}
                    {authMessage.type === 'error' && authMessage.title === 'Účet již existuje' && (
                      <div className="mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate("/prihlaseni")}
                          className="w-full text-red-700 border-red-300 hover:bg-red-50 dark:text-red-300 dark:border-red-700 dark:hover:bg-red-900/20 rounded-full h-9"
                        >
                          Přejít na přihlášení
                        </Button>
                      </div>
                    )}
                  </AlertDescription>
                </Alert>
              </div>
            )}
            
            {/* Footer Links - Spotify */}
            <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-8 space-y-2">
              {authType === "signin" ? (
                <p>
                  Nemáte ještě účet?{" "}
                  <button 
                    className="text-slate-800 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium hover:underline transition-colors"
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
                      className="text-slate-800 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium hover:underline transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/prihlaseni");
                        setAuthType("signin");
                      }}
                    >
                      Přihlaste se zde
                    </button>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 pt-2">
                    Registrací souhlasíte s našimi podmínkami používání
                  </p>
                </>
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
