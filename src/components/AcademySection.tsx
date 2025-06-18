import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Bell, CheckCircle, Loader2, BookOpen, Award, Users, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const AcademySection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError("Zadejte prosím platný email");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const { error: supabaseError } = await supabase
        .from('academy_newsletter')
        .insert([{ email }]);

      if (supabaseError) {
        throw supabaseError;
      }

      setIsSubmitted(true);
      setEmail("");
    } catch (err: any) {
      if (err.code === '23505') {
        setError("Tento email už je zaregistrovaný");
      } else {
        setError("Nastala chyba, zkuste to prosím znovu");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-violet-50 via-purple-50/50 to-indigo-50/30 dark:from-violet-950/30 dark:via-purple-950/20 dark:to-indigo-950/20 relative overflow-hidden">
      {/* Dekorativní gradient v pozadí - odlišný od rychlých funkcí */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-200/60 to-purple-200/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-200/40 to-indigo-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-violet-100/30 to-purple-100/20 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced section header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/90 dark:bg-muted/90 backdrop-blur-sm shadow-lg mb-10 border border-violet-200 dark:border-violet-700">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-base font-bold text-gray-800 dark:text-foreground">AI Akademie MAI.cz</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-violet-900 to-purple-800 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent">
              Připravuje se...
            </span>
          </h2>
          
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Pracujeme na komplexní AI akademii s certifikovanými kurzy, praktickými projekty a odborným vedením. 
                          <br/><span className="font-semibold text-violet-800 dark:text-violet-400">Staňte se AI expertem s námi.</span>
          </p>

          {/* Enhanced feature preview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
            <div className="bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-violet-100 dark:border-violet-700">
              <div className="w-10 h-10 bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-foreground mb-2 text-sm">Odborné kurzy</h3>
              <p className="text-xs text-gray-600 dark:text-muted-foreground">Od základů po pokročilé techniky</p>
            </div>
            
            <div className="bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-violet-100 dark:border-violet-700">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-foreground mb-2 text-sm">Praktické projekty</h3>
              <p className="text-xs text-gray-600 dark:text-muted-foreground">Reálné úkoly pro vaši praxi</p>
            </div>
            
            <div className="bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-violet-100 dark:border-violet-700">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Award className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-foreground mb-2 text-sm">Certifikace</h3>
              <p className="text-xs text-gray-600 dark:text-muted-foreground">Oficiální potvrzení dovedností</p>
            </div>
            
            <div className="bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-violet-100 dark:border-violet-700">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-foreground mb-2 text-sm">Komunita</h3>
              <p className="text-xs text-gray-600 dark:text-muted-foreground">Spojení s ostatními studenty</p>
            </div>
          </div>
        </div>

        {/* Enhanced notification signup */}
        <div className="text-center">
          <div className="bg-white/95 dark:bg-card/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-violet-200 dark:border-violet-700 shadow-xl max-w-4xl mx-auto relative overflow-hidden">
            {/* Dekorativní pozadí - upravené barvy */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-violet-200/40 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-200/40 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-to-br from-indigo-200/30 to-transparent rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              {isSubmitted ? (
                // Success state
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900 dark:text-foreground">
                    Děkujeme! 🎉
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Váš email byl úspěšně zaregistrován. Pošleme vám zprávu, jakmile bude AI Akademie spuštěna!
                  </p>
                </div>
              ) : (
                // Registration form
                <>
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Bell className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-foreground">
                    Získejte přednostní přístup
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Zanechte nám svůj email a budete první, kdo získá přístup k AI akademii včetně speciálních slev pro časné registrace a exkluzivních materiálů.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="vas@email.cz"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-6 py-3 border-2 border-violet-200 dark:border-violet-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-base bg-white/80 dark:bg-background/80 backdrop-blur-sm"
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold text-base h-auto disabled:opacity-50 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Registruji...
                          </>
                        ) : (
                          "Chci vědět první"
                        )}
                      </Button>
                    </div>
                    
                    {error && (
                      <p className="text-red-500 dark:text-red-400 text-sm mb-4 bg-red-50 dark:bg-red-950/30 px-3 py-2 rounded-lg border border-red-200 dark:border-red-700">{error}</p>
                    )}
                  </form>
                  
                                      <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-gray-600 dark:text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="font-medium">Žádný spam</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="font-medium">Speciální slevy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="font-medium">Exkluzivní obsah</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="font-medium">Přednostní přístup</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
