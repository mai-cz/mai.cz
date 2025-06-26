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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
              {authType === "signin" ? (
                <Heart className="h-8 w-8 text-white" />
              ) : (
                <Sparkles className="h-8 w-8 text-white" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {authType === "signin" ? "Vítejte zpět!" : "Začněte zdarma"}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              {authType === "signin" 
                ? "Přihlaste se a pokračujte tam, kde jste skončili"
                : "Vytvořte si účet a objevte svět AI agentů"
              }
            </p>
          </div>
          
          {/* Main Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100/50 dark:border-gray-700 shadow-[0_20px_50px_rgba(0,0,0,0.08),0_6px_20px_rgba(0,0,0,0.04)] dark:shadow-xl rounded-2xl p-8 backdrop-blur-sm transform hover:shadow-[0_25px_60px_rgba(0,0,0,0.12),0_8px_25px_rgba(0,0,0,0.06)] transition-all duration-300">
            {/* Google Sign-in Button - Highlighted */}
            <div className="mb-6">
              <Button 
                type="button" 
                variant="outline"
                size="lg"
                className="w-full h-12 border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium shadow-md hover:shadow-lg relative overflow-hidden group transition-all duration-200"
                onClick={() => signInWithOAuth("google")}
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-500/10 dark:to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center justify-center">
                  <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-base">
                    Pokračovat s Google
                  </span>
                </div>
              </Button>
              {!isSignIn && (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2 flex items-center justify-center gap-1">
                  <Zap className="h-3 w-3" />
                  Nejrychlejší způsob registrace
                </p>
              )}
            </div>
            
            {/* Divider */}
            <div className="relative my-6">
              <Separator className="bg-gray-200 dark:bg-gray-700" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 px-3 text-sm text-gray-500 dark:text-gray-400 font-medium">
                nebo pomocí emailu
              </span>
            </div>
            
            {/* Email/Password Form */}
            <form onSubmit={handleAuth} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Emailová adresa
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="vas@email.cz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 border-gray-200 focus:border-blue-300 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500/20"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Heslo
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input 
                    id="password"
                    type="password"
                    placeholder="Minimálně 8 znaků"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11 border-gray-200 focus:border-blue-300 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500/20"
                    required
                    minLength={8}
                  />
                </div>
                {!isSignIn && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Heslo musí mít alespoň 8 znaků
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white shadow-lg font-medium mt-6"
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

            {/* Auth Message - Inline Alert */}
            {authMessage && (
              <div className="mt-6">
                <Alert 
                  variant={getAlertVariant(authMessage.type)}
                  className={`border-2 ${
                    authMessage.type === 'success' 
                      ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20' 
                      : authMessage.type === 'error'
                      ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20'
                      : 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20'
                  }`}
                >
                  {getAlertIcon(authMessage.type)}
                  <AlertTitle className={`${
                    authMessage.type === 'success' 
                      ? 'text-green-800 dark:text-green-300'
                      : authMessage.type === 'error'
                      ? 'text-red-800 dark:text-red-300'
                      : 'text-blue-800 dark:text-blue-300'
                  }`}>
                    {authMessage.title}
                  </AlertTitle>
                  <AlertDescription className={`${
                    authMessage.type === 'success' 
                      ? 'text-green-700 dark:text-green-400'
                      : authMessage.type === 'error'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-blue-700 dark:text-blue-400'
                  }`}>
                    {authMessage.description}
                    {authMessage.type === 'success' && authType === 'signup' && (
                      <div className="mt-3 p-3 bg-white/80 dark:bg-gray-800/80 rounded-lg border border-green-200 dark:border-green-700">
                        <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-2">
                          Co dělat dále:
                        </p>
                        <ol className="text-sm text-green-700 dark:text-green-400 space-y-1 list-decimal list-inside">
                          <li>Otevřete svou emailovou schránku</li>
                          <li>Najděte email od MAI platformy</li>
                          <li>Klikněte na odkaz pro aktivaci</li>
                          <li>Vraťte se zpět a přihlaste se</li>
                        </ol>
                        <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-700">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate("/prihlaseni")}
                            className="w-full text-green-700 border-green-300 hover:bg-green-100 dark:text-green-300 dark:border-green-600 dark:hover:bg-green-900/20"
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
                          className="w-full text-red-700 border-red-300 hover:bg-red-100 dark:text-red-300 dark:border-red-600 dark:hover:bg-red-900/20"
                        >
                          Přejít na přihlášení
                        </Button>
                      </div>
                    )}
                  </AlertDescription>
                </Alert>
              </div>
            )}
            
            {/* Footer Links */}
            <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-8 space-y-2">
              {authType === "signin" ? (
                <p>
                  Nemáte ještě účet?{" "}
                  <button 
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium hover:underline transition-colors"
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
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium hover:underline transition-colors"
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
