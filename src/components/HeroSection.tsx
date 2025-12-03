import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Sparkles, Globe, Zap, Users, ArrowRight, Loader2, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/use-auth";
import { heroColorSchemes, combineThemeClasses } from "@/lib/hero-themes";
import { logErrorToDatabase } from "@/utils/errorLogging";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleTryFree = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      setShowAuthModal(true);
      setShowRegistrationForm(false);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setShowAuthModal(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'auth_error',
        message: 'User registration failed',
        context: 'HeroSection.handleRegistration',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined
      });
    } finally {
      setIsRegistering(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithOAuth("google");
      setShowAuthModal(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Google auth error:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'auth_error',
        message: 'Google authentication failed',
        context: 'HeroSection.handleGoogleAuth',
        error_details: error,
        stack_trace: error instanceof Error ? error.stack : undefined
      });
    }
  };

  return (
    <div className="relative overflow-hidden pt-0 pb-16 md:pb-24 lg:pb-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      
      <div className="container px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 pt-16 sm:pt-20 md:pt-28 lg:pt-36 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-8 sm:mb-10">
            <Sparkles className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Už nemusíš všechno dělat sám</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-6 sm:mb-8 leading-[1.1] sm:leading-[1.05] tracking-tight px-2">
            <span className="text-blue-600 dark:text-blue-400">Agent, co myslí jako ty</span>
            <br /> 
            <span className="text-gray-900 dark:text-white">
              A tvoří v pozadí
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 leading-relaxed max-w-3xl mx-auto px-2">
            Nepotřebuješ víc nástrojů. Potřebuješ systém, který ti uleví – a přitom ví, co dělá
          </p>
          
          {/* Vzdušné Spotify-style CTA - Mobile optimized */}
          <div className="max-w-3xl mx-auto mb-16 space-y-5 px-4 sm:px-0">
            {/* CTA Buttons - Mobile friendly */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
              <Button 
                onClick={handleTryFree} 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-14 sm:h-14 px-8 sm:px-10 text-base rounded-full shadow-sm hover:shadow-md transition-all w-full sm:w-auto"
              >
                Vyzkoušej zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/platforma')}
                className="border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 font-semibold h-14 sm:h-14 px-8 sm:px-10 text-base rounded-full transition-all w-full sm:w-auto"
              >
                Proč to funguje
              </Button>
            </div>
            
            {/* Search bar - Mobile optimized */}
            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 sm:pl-5 pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <Input 
                type="text" 
                placeholder="Hledej funkci nebo agenta..." 
                className="pl-12 sm:pl-14 pr-4 h-12 sm:h-14 text-sm sm:text-base border-0 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 focus:bg-white dark:focus:bg-gray-800 shadow-sm hover:shadow-md transition-all"
                value={searchQuery} 
                onChange={e => setSearchQuery(e.target.value)} 
              />
            </form>
          </div>
          
          {/* Feature badges - Mobile optimized */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-3xl mx-auto px-4">
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Zap className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs sm:text-sm text-gray-900 dark:text-white font-medium">100+ AI Funkcí</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Globe className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs sm:text-sm text-gray-900 dark:text-white font-medium">Čeština 🇨🇿</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Globe className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs sm:text-sm text-gray-900 dark:text-white font-medium">Slovenčina 🇸🇰</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Users className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs sm:text-sm text-gray-900 dark:text-white font-medium">AI Komunita</span>
            </div>
          </div>
          

        </div>
      </div>

      {/* Spotify-style Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border-0 bg-white dark:bg-gray-900 rounded-3xl p-0">
          <div className="p-10">
            <DialogHeader className="text-center mb-8">
              <DialogTitle className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-base text-gray-600 dark:text-gray-400">
                Vytvořte si účet a získejte přístup k AI agentům
              </DialogDescription>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-4">
                <Button
                  onClick={handleGoogleAuth}
                  className="w-full bg-white border-2 border-gray-200 text-gray-900 hover:border-gray-300 hover:bg-gray-50 h-14 rounded-full font-semibold"
                  size="lg"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Pokračovat s Google
                </Button>
                
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 font-medium">nebo</span>
                  </div>
                </div>
                
                <Button
                  onClick={() => setShowRegistrationForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-14 rounded-full font-semibold shadow-sm hover:shadow-md transition-all"
                  size="lg"
                >
                  Vytvořit účet emailem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-5">
                <div>
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-900 dark:text-white">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="vas@email.cz"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 h-12 rounded-xl border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-900 dark:text-white">Heslo</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimálně 8 znaků"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="pl-10 h-12 rounded-xl border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-14 rounded-full font-semibold shadow-sm hover:shadow-md transition-all"
                  size="lg"
                >
                  {isRegistering ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Vytváří se účet...
                    </>
                  ) : (
                    "Vytvořit účet"
                  )}
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowRegistrationForm(false)}
                  variant="ghost"
                  className="w-full h-12 rounded-full font-semibold"
                >
                  Zpět
                </Button>
              </form>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HeroSection;
