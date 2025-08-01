import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Brain, AlertTriangle, TrendingUp, Sparkles, Zap, Search, CheckCircle, Mail, Lock } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import AutomationStats from "@/components/AutomationStats";
import { Helmet } from "react-helmet";

const AutomationCalculator = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [showEmailOverlay, setShowEmailOverlay] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const analysisSteps = [
    { 
      icon: Search, 
      title: "Analyzuji popis práce",
      description: "Rozebírám jednotlivé úkoly a odpovědnosti"
    },
    { 
      icon: Brain, 
      title: "Vyhodnocuji automatizaci",
      description: "Porovnávám s databází AI technologií"
    },
    { 
      icon: Zap, 
      title: "Počítám rizikové skóre",
      description: "Aplikuji algoritmus hodnocení rizik"
    },
    { 
      icon: CheckCircle, 
      title: "Generuji doporučení",
      description: "Připravuji konkrétní návrhy a tipy"
    }
  ];

  const commonProfessions = [
    {
      title: "Programátor webových aplikací",
      description: "Jsem full-stack vývojář pracující na webových aplikacích. Vyvíjím frontend v Reactu, backend v Node.js, spravuji databáze a nasazuji aplikace na cloud servery. Denně píšu kód, debuguji chyby, optimalizuji výkon a komunikuji s klienty o technických požadavcích."
    },
    {
      title: "Účetní pro malé podniky a živnostníky",
      description: "Starám se o vedení účetnictví pro malé firmy a živnostníky. Zpracovávám faktury, vedí účetní deník, připravuji daňová přiznání, komunikuji s finančním úřadem a poradím klientům v daňových otázkách. Měsíčně zpracuji asi 200 dokladů a vedu evidenci pro 15 klientů."
    },
    {
      title: "Marketingový specialista, PPC",
      description: "Specializuji se na online marketing a PPC kampaně. Spravuji Google Ads, Facebook reklamy, analyzuji data v Google Analytics, optimalizuji konverze a ROI. Denně kontroluji výkonnost kampaní, upravuji nabídky a klíčová slova, připravuji reporty pro klienty."
    },
    {
      title: "YouTuber/Influencer",
      description: "Vytvářím obsah pro YouTube a sociální sítě. Natáčím videa, píšu scénáře, stříhám v Premiere Pro, optimalizuji thumbnaily a titulky pro SEO. Komunikuji s fanoušky, spolupracuji s brands na sponzorovaném obsahu a analyzuji metriky výkonnosti. Týdně vydám 3-4 videa a spravuji Instagram, TikTok."
    },
    {
      title: "Kadeřnice, pánský střih",
      description: "Jsem kadeřnice specializující se na pánské účesy. Stříhám vlasy, holím, upravuji vousy a knír. Konzultuji s klienty o vhodném stylu, doporučuji péči o vlasy a používám profesionální nástroje. Denně obslouží 8-12 klientů a vedu rezervační systém."
    },
    {
      title: "HR pro logistickou firmu",
      description: "Pracuji jako HR specialista v logistické společnosti. Starám se o nábor řidičů a skladníků, vedí personální agendu, organizuji školení, řeším pracovní konflikty a komunikuji s úřady práce. Spravuji dokumenty pro 150 zaměstnanců a koordinuji směnové plány."
    },
    {
      title: "Projektový manažer ve stavebnictví",
      description: "Řídi stavební projekty od přípravy po dokončení. Koordinuji subdodavatele, sleduji harmonogramy, kontroluji rozpočty, komunikuji s investory a úřady. Denně vedu porady, řeším technické problémy a aktualizuji projektovou dokumentaci."
    },
    {
      title: "Fotbalista",
      description: "Jsem profesionální fotbalista. Denně trénuji techniku, kondici a taktiku. Účastním se zápasů, regeneračních aktivit a mediálních povinností. Komunikuji s trenéry, fyzioterapeuty a fanoušky. Udržuji si sportovní formu a rozvíjím herní dovednosti."
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setAnalysisStep((prev) => (prev + 1) % analysisSteps.length);
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  const handleProfessionClick = (profession: typeof commonProfessions[0]) => {
    setJobDescription(profession.description);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!jobDescription.trim()) {
      toast.error("Prosím zadejte popis vaší práce");
      return;
    }

    if (jobDescription.trim().length < 10) {
      toast.error("Popis práce musí být delší než 10 znaků");
      return;
    }

    setIsLoading(true);
    setAnalysisStep(0);

    try {
      const { data, error } = await supabase.functions.invoke('automation-calculator', {
        body: { jobDescription: jobDescription.trim() }
      });

      if (error) {
        throw error;
      }

      if (data.success && data.analysisId) {
        await new Promise(resolve => setTimeout(resolve, 2500));
        toast.success("Analýza dokončena!");
        setAnalysisId(data.analysisId);
        setShowEmailOverlay(true);
      } else {
        throw new Error(data.error || 'Neočekávaná chyba');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error("Chyba při analýze práce. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(false);
      setAnalysisStep(0);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userEmail.trim()) {
      toast.error("Prosím zadejte svůj email");
      return;
    }

    setIsSubmittingEmail(true);

    try {
      // Uložení emailu přímo k analýze
      const { error } = await supabase
        .from('automation_analysis_emails')
        .insert([
          {
            analysis_id: analysisId,
            email: userEmail.trim()
          }
        ])
        .select()
        .single();

      if (error && error.code !== '23505') { // Ignore duplicate email error for same analysis
        throw error;
      }
      
      toast.success("Email úspěšně uložen!");
      setShowEmailOverlay(false);
      navigate(`/ai-hrozi/vysledek/${analysisId}`);
    } catch (error) {
      console.error('Error saving email:', error);
      toast.error("Chyba při ukládání emailu. Zkuste to prosím znovu.");
    } finally {
      setIsSubmittingEmail(false);
    }
  };

  if (isLoading) {
    return (
      <>
              <Helmet>
        <title>AI Hrozí? | Kalkulačka automatizace práce - MAI.cz</title>
        <meta name="description" content="🚨 Zjisti okamžitě, jestli AI nahradí tvou práci! Pokročilá analýza risku automatizace + konkrétní doporučení. ⚡ Výsledek za 30 sekund!" />
        
        {/* Open Graph */}
        <meta property="og:title" content="🚨 AI Hrozí? | Zjisti, jestli nahradí tvou práci!" />
        <meta property="og:description" content="Pokročilá kalkulačka automatizace ti řekne, jak moc je tvoje práce ohrožená AI. Získej analýzu risku + konkrétní kroky co dělat." />
        <meta property="og:image" content={`/meta-img-ai-hrozi.png`} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MAI.cz" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🚨 AI Hrozí? | Zjisti, jestli nahradí tvou práci!" />
        <meta name="twitter:description" content="Pokročilá kalkulačka automatizace ti řekne, jak moc je tvoje práce ohrožená AI. Získej analýzu risku + konkrétní kroky co dělat." />
        <meta name="twitter:image" content={`/meta-img-ai-hrozi.png`} />
          
          {/* Additional meta tags */}
          <meta name="author" content="MAI.cz" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={window.location.href} />
        </Helmet>
        
        <Navbar />
        <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-br from-purple-50/50 to-blue-50/30 rounded-full blur-3xl opacity-60 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-50/40 to-purple-50/20 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="text-center max-w-lg mx-auto px-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
            >
              <div className="mb-6">
                <motion.div
                  key={analysisStep}
                  initial={{ scale: 0.5, opacity: 0, rotateY: -90 }}
                  animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center"
                >
                  {(() => {
                    const IconComponent = analysisSteps[analysisStep].icon;
                    return <IconComponent className="h-8 w-8 text-purple-600" />;
                  })()}
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={analysisStep}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {analysisSteps[analysisStep].title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {analysisSteps[analysisStep].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center items-center gap-2 mb-4">
                {analysisSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      index === analysisStep ? 'bg-purple-600' : 'bg-gray-200'
                    }`}
                    animate={index === analysisStep ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analýza může trvat několik sekund...
              </div>
            </motion.div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>AI Hrozí? | Kalkulačka automatizace práce - MAI.cz</title>
        <meta name="description" content="🚨 Zjisti okamžitě, jestli AI nahradí tvou práci! Pokročilá analýza risku automatizace + konkrétní doporučení. ⚡ Výsledek za 30 sekund!" />
        
        {/* Open Graph */}
        <meta property="og:title" content="🚨 AI Hrozí? | Zjisti, jestli nahradí tvou práci!" />
        <meta property="og:description" content="Pokročilá kalkulačka automatizace ti řekne, jak moc je tvoje práce ohrožená AI. Získej analýzu risku + konkrétní kroky co dělat." />
        <meta property="og:image" content={`/meta-img-ai-hrozi.png`} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MAI.cz" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🚨 AI Hrozí? | Zjisti, jestli nahradí tvou práci!" />
        <meta name="twitter:description" content="Pokročilá kalkulačka automatizace ti řekne, jak moc je tvoje práce ohrožená AI. Získej analýzu risku + konkrétní kroky co dělat." />
        <meta name="twitter:image" content={`/meta-img-ai-hrozi.png`} />
        
        {/* Additional meta tags */}
        <meta name="author" content="MAI.cz" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50/50 relative overflow-hidden">
        {/* Moderní pozadí s hloubkou */}
        <div className="absolute inset-0 -z-10">
          {/* Hlavní gradient bubliny */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, x: 100 }}
            animate={{ scale: 1, opacity: 0.4, x: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute top-20 right-10 w-[40rem] h-[40rem] bg-gradient-to-br from-red-100/60 via-orange-100/40 to-yellow-100/30 rounded-full blur-3xl"
          />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, x: -100 }}
            animate={{ scale: 1, opacity: 0.3, x: 0 }}
            transition={{ duration: 3, delay: 0.5, ease: "easeOut" }}
            className="absolute bottom-20 left-10 w-[35rem] h-[35rem] bg-gradient-to-tr from-purple-100/50 to-pink-100/30 rounded-full blur-3xl"
          />
          
          {/* Jemné geometrické tvary */}
          <motion.div
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 0.1, rotate: 0 }}
            transition={{ duration: 4, delay: 1 }}
            className="absolute top-1/4 left-1/3 w-32 h-32 border border-orange-200 rounded-lg transform rotate-12"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.08, scale: 1 }}
            transition={{ duration: 3, delay: 1.5 }}
            className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-red-200/30 to-orange-200/30 rounded-full"
          />
          
          {/* Jemný grid pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgb3BhY2l0eT0iMC4wMyIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')] opacity-50"></div>
        </div>

        <div className="container mx-auto px-6 py-20 lg:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 px-6 py-3 rounded-full text-sm font-semibold mb-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </motion.div>
              <span className="text-red-700">⚡ AI Analyzátor rizik</span>
            </motion.div>
            
            {/* Hlavní nadpis */}
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold mb-8 text-gray-900 tracking-tight"
            >
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                AI Hrozí?
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl text-gray-700 mb-4 max-w-4xl mx-auto leading-relaxed font-medium"
            >
              Zjisti <span className="text-red-600 font-semibold">okamžitě</span>, jestli AI nahradí tvou práci
            </motion.p>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed"
            >
              ⚡ Pokročilá analýza risku automatizace + konkrétní kroky co dělat. <br/>
              <span className="font-semibold text-orange-600">Výsledek za 30 sekund!</span>
            </motion.p>

            {/* Hlavní karta formuláře */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Card className="max-w-3xl mx-auto mb-20 border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-700 hover:scale-[1.02]">
                <CardHeader className="text-center pb-8 pt-10">
                  <CardTitle className="text-3xl text-gray-900 mb-4 font-bold">
                    🎯 Popište svou práci
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
                    Zadejte co nejpodrobnější popis vaší práce, úkolů a odpovědností. 
                    <br/>Čím více detailů, tím přesnější bude analýza.
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="px-10 pb-10">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <motion.div
                      whileFocus={{ scale: 1.01 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <Textarea
                        placeholder="Např. 'Jsem účetní v malém e-shopu. Starám se o vedení účetnictví, fakturaci, daňové přiznání a komunikaci s dodavateli. Denně zpracovávám asi 50 faktur a připravujem měsíční reporty pro vedení.'"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        className="min-h-[160px] text-lg border-2 border-gray-200 focus:border-red-400 focus:ring-red-100 transition-all duration-500 rounded-xl px-6 py-4 bg-gray-50/50 backdrop-blur-sm"
                        disabled={isLoading}
                      />
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-400 to-orange-400 rounded-full animate-pulse"></div>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full py-6 text-xl font-bold bg-gradient-to-r from-red-500 via-orange-500 to-red-600 hover:from-red-600 hover:via-orange-600 hover:to-red-700 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-xl relative overflow-hidden group"
                        disabled={isLoading || !jobDescription.trim()}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <AlertTriangle className="mr-3 h-6 w-6" />
                        🚨 Spustit analýzu rizika
                      </Button>
                    </motion.div>
                    
                    {/* Nejčastější profese */}
                    <div className="mt-6">
                      <div className="text-center mb-4">
                        <h4 className="text-sm font-semibold text-gray-800 mb-2">
                          📌 Nejčastější profese
                        </h4>
                        <p className="text-xs text-gray-600">
                          Klikněte pro rychlé vyplnění
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {commonProfessions.map((profession, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => handleProfessionClick(profession)}
                            className="text-left p-3 bg-gray-50 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-300"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full flex-shrink-0"></div>
                              <span className="text-xs font-medium text-gray-900 leading-tight">
                                {profession.title}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Informace o analýze */}
                    <div className="text-center space-y-4 mt-6">
                      <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                        📊 Naše AI analyzuje technickou proveditelnost, lidský faktor a míru rutinnosti vaší práce.
                      </p>
                      
                      <div className="bg-gray-50 rounded-lg p-4 text-left">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3">Co získáte po analýze:</h4>
                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-green-500 mt-0.5">✅</span>
                            <span>Dozvíš se, kolik % tvé práce lze nahradit</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-green-500 mt-0.5">✅</span>
                            <span>Uvidíš, které části práce jsou nejvíce ohrožené</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-green-500 mt-0.5">✅</span>
                            <span>Získáš návrh konkrétního AI agenta</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Statistiky */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mb-16"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Již analyzovali svou práci
                </h2>
                <p className="text-gray-600">
                  Připojte se k tisícům lidí, kteří zjistili, jak AI ovlivní jejich kariéru
                </p>
              </div>
              <AutomationStats />
            </motion.div>

            {/* Info karty */}
            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {[
                {
                  icon: AlertTriangle,
                  title: "Ohrožené úkoly",
                  description: "Identifikujeme části vaší práce, které mohou být automatizovány",
                  color: "text-orange-500",
                  delay: 0
                },
                {
                  icon: TrendingUp,
                  title: "Odolné úkoly", 
                  description: "Ukážeme, které vaše schopnosti zůstávají nezastupitelné",
                  color: "text-green-500",
                  delay: 0.1
                },
                {
                  icon: Brain,
                  title: "AI doporučení",
                  description: "Navrhneme konkrétní AI nástroje pro zvýšení produktivity",
                  color: "text-blue-500",
                  delay: 0.2
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.1 + item.delay }}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <Card className="border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-center h-full">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <item.icon className={`h-8 w-8 ${item.color} mx-auto mb-4`} />
                    </motion.div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {showEmailOverlay && (
        <Dialog open={showEmailOverlay} onOpenChange={() => {}}>
          <DialogContent className="sm:max-w-md mx-auto" onPointerDownOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()}>
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm -z-10" />
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <DialogHeader className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  Analýza dokončena!
                </DialogTitle>
                <p className="text-gray-600 mt-2">
                  Pro zobrazení výsledků zadejte svůj email
                </p>
              </DialogHeader>
              
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Emailová adresa
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="email"
                      type="email"
                      placeholder="vas@email.cz"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="pl-10 h-12 border-gray-200 focus:border-purple-300 focus:ring-purple-200 text-base"
                      required
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold text-base rounded-xl"
                  disabled={isSubmittingEmail}
                >
                  {isSubmittingEmail ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Ukládám...
                    </>
                  ) : (
                    "Zobrazit výsledky"
                  )}
                </Button>
              </form>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                Výsledky vám také zašleme emailem
              </p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default AutomationCalculator;
