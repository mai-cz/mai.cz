import { useState, useRef, useEffect } from "react";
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
import { motion } from "framer-motion";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const gridRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (gridRef.current) {
        const rect = gridRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const gridElement = gridRef.current;
    if (gridElement) {
      gridElement.addEventListener('mousemove', handleMouseMove);
      return () => gridElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);
  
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
    <div 
      ref={gridRef}
      className="relative overflow-hidden bg-transparent"
    >
      {/* Base grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.024)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      
      {/* Interactive highlight overlay */}
      <div 
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] opacity-0 transition-opacity duration-300"
        style={{
          maskImage: `radial-gradient(circle 250px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(circle 250px at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          opacity: mousePosition.x > 0 || mousePosition.y > 0 ? 1 : 0
        }}
      />
      
      {/* Subtle radial gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />
      
      <div className="container px-4 sm:px-6 md:px-8 relative z-10 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-20 sm:pb-24 md:pb-28">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-8 shadow-sm border border-gray-200/50 dark:border-gray-800/50"
          >
            <span className="text-base">🤖</span>
            <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Vaši noví digitální zaměstnanci</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.565rem] sm:text-[2.85rem] md:text-[3.562rem] lg:text-[3.705rem] font-semibold mb-10 leading-[1.1] tracking-[-0.03em] px-2 text-gray-950 dark:text-white"
          >
            Agent, co myslí jako ty
            <br />
            a tvoří v pozadí
          </motion.h1>
          
          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-2.5 justify-center items-stretch sm:items-center mb-16 px-4 sm:px-0"
          >
            <Button 
              onClick={handleTryFree} 
              size="lg"
              className="relative bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium h-10 px-5 text-sm rounded-md shadow-sm hover:shadow-md transition-all duration-200 w-full sm:w-auto group"
            >
              <span className="relative z-10 flex items-center justify-center">
                Vyzkoušej zdarma
                <ArrowRight className="h-3.5 w-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              onClick={() => navigate('/platforma')}
              className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 font-normal h-10 px-5 text-sm rounded-md transition-all duration-200 w-full sm:w-auto"
            >
              Proč to funguje
            </Button>
          </motion.div>

          {/* Feature badges - subtle under CTA */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-16 px-4"
          >
            {[
              { text: "AI Digitální zaměstnanci" },
              { text: "Čeština 🇨🇿" },
              { text: "Slovenčina 🇸🇰" },
              { text: "Aktivace za 30s" }
            ].map((badge, idx) => (
              <span
                key={idx}
                className="text-[12px] text-gray-500 dark:text-gray-500 font-normal"
              >
                {badge.text}
              </span>
            ))}
          </motion.div>

          {/* Demo Video Preview - Compact */}
          <div className="max-w-4xl mx-auto mb-0 px-4 sm:px-0">
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >
              <video 
                src="/preview-fast.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '16/9' }}
              >
                <img 
                  src="/platform-dashboard.png" 
                  alt="MAI.cz platforma"
                  className="w-full h-auto object-cover"
                />
              </video>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Clean Auth Modal */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border border-gray-200/30 dark:border-gray-800/30 bg-white dark:bg-gray-950 rounded-2xl p-0 shadow-xl">
          <div className="p-8">
            <DialogHeader className="text-center mb-6">
              <DialogTitle className="text-xl font-medium text-gray-900 dark:text-white mb-2 tracking-tight">
                Začněte zdarma
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-600 dark:text-gray-400">
                Vytvořte si účet a získejte přístup k AI agentům
              </DialogDescription>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-3">
                <Button
                  onClick={handleGoogleAuth}
                  className="w-full bg-white border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 h-10 rounded-full font-normal text-sm shadow-sm hover:shadow-md transition-all duration-300"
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
                  className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 rounded-md font-medium text-sm shadow-sm hover:shadow-md transition-all duration-200"
                  size="lg"
                >
                  Vytvořit účet emailem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-3">
                <div>
                  <Label htmlFor="email" className="text-[13px] font-normal text-gray-700 dark:text-gray-300">Email</Label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="vas@email.cz"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-9 h-10 text-sm rounded-lg border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="password" className="text-[13px] font-normal text-gray-700 dark:text-gray-300">Heslo</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimálně 8 znaků"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="pl-9 h-10 text-sm rounded-lg border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 h-10 rounded-md font-medium text-sm shadow-sm hover:shadow-md transition-all duration-200"
                  size="lg"
                >
                  {isRegistering ? (
                    <>
                      <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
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
                  className="w-full h-9 rounded-full font-normal text-sm"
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
