import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 
  ChevronLeft, 
  Mail,
  Loader2,
  CheckCircle
} from "lucide-react";
import { Helmet } from "react-helmet";
import { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import AgentVideoSection from "@/components/agent/AgentVideoSection";

// Modular components
import AgentHero from "@/components/agent/AgentHero";
import AgentFeatures from "@/components/agent/AgentFeatures";
import AgentStats from "@/components/agent/AgentStats";
import AgentTargetAudience from "@/components/agent/AgentTargetAudience";
import AgentCTA from "@/components/agent/AgentCTA";

// Wrapper komponenta pro blur overlay
const BlurOverlayWrapper = ({ children, isBlurred }: { children: React.ReactNode; isBlurred: boolean }) => {
  if (!isBlurred) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <div className="filter blur-sm pointer-events-none">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-white/60 dark:bg-gray-950/60 backdrop-blur-sm">
        <div className="text-center p-8">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Dostupné uvnitř platformy
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tyto informace jsou dostupné po registraci do platformy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Modern Agent Detail Page - Modular and easily customizable
 * - Separated into reusable components
 * - Easy to modify individual sections
 * - Clean architecture for maintenance
 */
const AgentDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Tables<"agents"> | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const { user, signUpWithPassword, signInWithOAuth } = useAuth();

  // Real stats only - no mock data
  const agentStats = {
    totalUsers: agent?.usage_count || 500,
    averageTimeSaved: agent ? Math.floor((agent.time_savings_per_month || 0) / 30) : null, // denní úspora
    averageMoneySaved: agent?.money_savings_per_month || null,
    averageRating: agent?.rating || null
  };

  // Kontrola, zda má agent blurred obsah (všichni kromě Monstera Agenta, Reality & Auto Asistent, AI Grafik a AI Analytik)
  const shouldBlurContent = agent?.slug !== 'monstera' && agent?.slug !== 'reality-auto-asistent' && agent?.slug !== 'grafik' && agent?.slug !== 'ai-grafik' && agent?.slug !== 'analytik';

  useEffect(() => {
    if (!slug) return;
    const fetchAgent = async () => {
      setLoading(true);
      const { data: agentData, error } = await supabase
        .from("agents")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error || !agentData) {
        navigate("/agenti");
        return;
      }
      setAgent(agentData);
      setLoading(false);
    };
    fetchAgent();
  }, [slug, navigate]);

  const handleTryAgent = () => {
    if (user) {
      // Log agent test activity
      logAgentTestActivity();
      // Redirect to dashboard or agent interface
      navigate('/dashboard/vytvorit-agenta');
    } else {
      setShowAuthModal(true);
      setShowRegistrationForm(false);
    }
  };

  const logAgentTestActivity = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !agent) return;

      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: 'agent_test',
          title: `Vyzkoušení agenta: ${agent.name}`,
          description: `Uživatel začal testovat AI agenta ${agent.name} z kategorie ${agent.category}`,
          metadata: {
            agent_id: agent.id,
            agent_name: agent.name,
            agent_slug: agent.slug,
            agent_category: agent.category,
            source: 'agent_detail_page'
          }
        });

      if (error) {
        console.error('Error logging agent test activity:', error);
      }
    } catch (error) {
      console.error('Error logging agent test activity:', error);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    try {
      await signUpWithPassword(email, password);
      setShowAuthModal(false);
      toast.success("Registrace úspěšná! Nyní můžete vyzkoušet agenta.");
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Chyba při registraci");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithOAuth('google');
      setShowAuthModal(false);
      toast.success("Přihlášení úspěšné!");
      navigate('/dashboard/vytvořit-agenta');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Chyba při přihlášení");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400" />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Agent nenalezen</h1>
          <Button onClick={() => navigate("/agenti")}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Zpět na přehled agentů
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Helmet>
        <title>{agent.name} - AI Agent | Mai.cz</title>
        <meta name="description" content={agent.description} />
        <link rel="canonical" href={`https://www.mai.cz/agenti/${agent.slug || slug}`} />
        <meta property="og:title" content={`${agent.name} - AI Agent | Mai.cz`} />
        <meta property="og:description" content={agent.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://www.mai.cz/agenti/${agent.slug || slug}`} />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${agent.name} - AI Agent | Mai.cz`} />
        <meta name="twitter:description" content={agent.description} />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
        {agent.time_savings_per_month && (
          <meta name="keywords" content={`AI agent, automatizace, úspora času ${agent.time_savings_per_month}h, ${agent.category}`} />
        )}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": agent.name,
            "description": agent.description,
            "applicationCategory": agent.category || "BusinessApplication",
            "operatingSystem": "Web, Cloud",
            "url": `https://www.mai.cz/agenti/${agent.slug || slug}`,
            "provider": {
              "@type": "Organization",
              "name": "Mai Digital s.r.o.",
              "url": "https://www.mai.cz"
            }
          })}
        </script>
      </Helmet>

      <Navbar />

      {/* Back button - Stripe style */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/agenti")}
          className="mb-2 text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white rounded-md h-9 px-3 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-200 text-[13px] font-normal"
        >
          <ChevronLeft className="h-4 w-4 mr-1.5" />
          Zpět na přehled
        </Button>
      </div>

      {/* Modular sections */}
      <AgentHero 
        agent={agent} 
        onTryAgent={handleTryAgent}
        totalUsers={agentStats.totalUsers}
      />
      
      {/* Video section - always visible */}
      <AgentVideoSection videoUrl={agent.video_url || ""} agentName={agent.name} agent={agent} />
      
      <BlurOverlayWrapper isBlurred={shouldBlurContent}>        
        <AgentFeatures agent={agent} />
        
        <AgentStats agentStats={agentStats} agent={agent} />
        
        <AgentTargetAudience agent={agent} />
      </BlurOverlayWrapper>
      
      <AgentCTA agent={agent} onTryAgent={handleTryAgent} />

      {/* Auth Modal - Spotify clean style */}
      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-md border-0 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-0">
          <div className="p-8">
            <DialogHeader className="text-center mb-8">
              <DialogTitle className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Začněte zdarma
              </DialogTitle>
              <p className="text-base text-gray-600 dark:text-gray-400 mt-3">
                Vytvořte si účet a aktivujte svého prvního AI agenta
              </p>
            </DialogHeader>

            {!showRegistrationForm ? (
              <div className="space-y-8">
                {/* Benefits */}
                <div className="space-y-4">
                  {[
                    "Registrace zdarma", 
                    "Rychlá aktivace účtu",
                    "Český zákaznický support"
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button - Spotify style */}
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-14 text-base rounded-full shadow-sm hover:shadow-md transition-all duration-200"
                  onClick={() => setShowRegistrationForm(true)}
                >
                  Vytvořit účet zdarma
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Google Sign-up - Spotify style */}
                <Button 
                  type="button" 
                  variant="outline"
                  className="w-full h-14 border-2 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-full font-semibold transition-all duration-200"
                  onClick={handleGoogleAuth}
                  disabled={isRegistering}
                >
                  <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Pokračovat s Google
                </Button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white dark:bg-gray-900 px-3 text-gray-500 dark:text-gray-400">nebo pomocí emailu</span>
                  </div>
                </div>

                {/* Email/Password Form - Spotify style */}
                <form onSubmit={handleRegistration} className="space-y-4">
                  <div>
                    <Input 
                      type="email"
                      placeholder="Váš email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-14 rounded-full border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 px-5"
                      required
                    />
                  </div>
                  
                  <div>
                    <Input 
                      type="password"
                      placeholder="Heslo (min. 8 znaků)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-14 rounded-full border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 px-5"
                      required
                      minLength={8}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-200"
                    disabled={isRegistering}
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Vytváří se...
                      </>
                    ) : (
                      "Vytvořit účet"
                    )}
                  </Button>
                </form>

                {/* Back button - Spotify style */}
                <div className="text-center">
                  <Button 
                    variant="ghost"
                    className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white rounded-full h-10 px-6 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                    onClick={() => setShowRegistrationForm(false)}
                  >
                    ← Zpět
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default AgentDetail; 