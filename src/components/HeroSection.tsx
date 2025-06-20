import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Sparkles, Globe, Zap, Users, ArrowRight, Loader2, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/use-auth";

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
      navigate(`/hledat?q=${encodeURIComponent(searchQuery)}`);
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
    }
  };

  return (
    <div className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      {/* Premium minimalistic gradient background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Ultra minimalistic premium gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50/30 to-blue-50/20 dark:from-zinc-950 dark:via-zinc-900/95 dark:to-slate-900/98"></div>
        
        {/* Subtle depth layers */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-blue-50/15 via-transparent to-transparent dark:from-blue-950/20 dark:via-transparent dark:to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-purple-50/10 via-transparent to-transparent dark:from-purple-950/15 dark:via-transparent dark:to-transparent"></div>
        
        {/* Barely visible highlights */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-blue-50/20 to-transparent dark:from-blue-400/3 dark:to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-l from-purple-50/15 to-transparent dark:from-purple-400/3 dark:to-transparent rounded-full blur-3xl"></div>
        
        {/* Minimalistic grid overlay */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwN2NmZiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')]"></div>
      </div>
      
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-800/80 backdrop-blur-sm border border-gray-200 dark:border-zinc-700/50 mb-6">
            <Sparkles className="h-4 w-4 text-black dark:text-zinc-300" />
            <span className="text-sm font-medium text-black dark:text-zinc-300">Už nemusíš všechno dělat sám.</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-agent-purple via-agent-blue to-agent-purple dark:from-blue-400 dark:via-blue-500 dark:to-blue-600 bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">Agent, co myslí jako ty.</span>
            <br /> 
            <span className="relative text-gray-900 dark:text-foreground">
              A tvoří v pozadí.
              <span className="absolute -right-8 top-0 text-xl md:text-2xl lg:text-3xl -rotate-12 text-agent-orange dark:text-amber-400"></span>
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto md:text-2xl">
            Nepotřebuješ víc nástrojů. Potřebuješ systém, který ti uleví – a přitom ví, co dělá.
          </p>
          
          {/* Improved search and CTA layout */}
          <div className="max-w-2xl mx-auto mb-12">
            {/* Search bar */}
            <form onSubmit={handleSearch} className="relative mb-6">
              <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 dark:text-muted-foreground" />
              </div>
              <Input 
                type="text" 
                placeholder="Co chceš dnes pustit z hlavy?" 
                className="pl-14 pr-4 py-6 text-lg border-2 border-gray-200 dark:border-border/60 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 shadow-lg rounded-2xl bg-white/90 dark:bg-background/90 backdrop-blur-sm transition-all duration-300 hover:border-gray-300 dark:hover:border-border"
                value={searchQuery} 
                onChange={e => setSearchQuery(e.target.value)} 
              />
            </form>
            
            {/* CTA Button - separated and prominent */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={handleTryFree} 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white font-bold px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Vyzkoušej zdarma
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                onClick={() => navigate('/platforma')}
                className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 dark:border-border dark:hover:border-muted-foreground dark:text-foreground dark:hover:bg-accent font-semibold px-8 py-6 text-lg rounded-2xl transition-all duration-300"
              >
                Proč to funguje
              </Button>
            </div>
          </div>
          
          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-purple-100 dark:border-blue-700/50 rounded-full shadow-sm">
              <Zap className="h-4 w-4 text-agent-purple dark:text-blue-400" />
              <span className="text-sm text-gray-700 dark:text-muted-foreground">100+ AI agentů</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-blue-100 dark:border-blue-700/50 rounded-full shadow-sm">
              <Globe className="h-4 w-4 text-agent-blue dark:text-blue-400" />
              <span className="text-sm text-gray-700 dark:text-muted-foreground">Čeština</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-orange-100 dark:border-blue-700/50 rounded-full shadow-sm">
              <Users className="h-4 w-4 text-agent-orange dark:text-blue-400" />
              <span className="text-sm text-gray-700 dark:text-muted-foreground">1000+ uživatelů</span>
            </div>
          </div>
          

        </div>
      </div>

      {/* Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border-0 bg-transparent p-0">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-300">
                Vytvořte si účet a získejte přístup k AI agentům
              </DialogDescription>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-4">
                <Button
                  onClick={handleGoogleAuth}
                  className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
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
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">nebo</span>
                  </div>
                </div>
                
                <Button
                  onClick={() => setShowRegistrationForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  Vytvořit účet emailem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="vas@email.cz"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 h-11 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">Heslo</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimálně 8 znaků"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="pl-10 h-11 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11"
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
                  className="w-full"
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
