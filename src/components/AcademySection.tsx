import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Bell, CheckCircle, Loader2, BookOpen, Award, Users, Target, Sparkles } from "lucide-react";
import { useEmailSubscription } from "@/hooks/useEmailSubscription";

const AcademySection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const { subscribe, isLoading } = useEmailSubscription({
    onSuccess: () => {
      setIsSubmitted(true);
      setEmail("");
      setError("");
    },
    onError: (errorMessage) => {
      setError(errorMessage);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError("Zadejte prosím platný email");
      return;
    }

    setError("");
    await subscribe(email, 'academy', 'academy-section');
  };

  return (
    <section className="py-20 lg:py-24 bg-gradient-to-br from-purple-50/40 via-white to-violet-100/50 dark:from-violet-950/20 dark:via-background dark:to-purple-950/10 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_600px_at_80%_200px,#8b5cf6,transparent)]"></div>
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_400px_at_20%_80%,#a855f7,transparent)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Section header */}
          <Badge variant="outline" className="mb-8 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-950/30 text-sm px-4 py-2">
            <GraduationCap className="h-4 w-4 mr-2" />
            AI Akademie
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Vzdělávání v AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-violet-700 dark:from-purple-400 dark:to-violet-400">připravujeme</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Chystáme komplexní AI akademii s praktickými kurzy, certifikací a přímým vedením. 
            <strong>Staňte se AI expertem s námi.</strong>
          </p>

          {/* Simple feature preview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="text-center group">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Praktické kurzy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Od základů po pokročilé AI</p>
            </div>
            
            <div className="text-center group">
              <div className="w-14 h-14 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Reálné projekty</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Praktické úkoly pro praxi</p>
            </div>
            
            <div className="text-center group">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Certifikace</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Oficiální potvrzení</p>
            </div>
            
            <div className="text-center group">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Komunita</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Spojení s experty</p>
            </div>
          </div>

          {/* Clean notification signup */}
          {isSubmitted ? (
            <div className="max-w-2xl mx-auto bg-white/80 dark:bg-card/80 backdrop-blur-sm rounded-3xl p-12 border border-emerald-200 dark:border-emerald-700 shadow-xl">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Děkujeme! 🎉
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Váš email byl zaregistrován. Pošleme vám zprávu, jakmile bude AI Akademie spuštěna!
              </p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Bell className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Chci vědět první
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                Zanechte nám email a získáte přednostní přístup včetně speciálních slev a exkluzivních materiálů.
              </p>
              
              <form onSubmit={handleSubmit} className="mb-8">
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                  <Input
                    type="email"
                    placeholder="vas@email.cz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-6 py-4 border-2 border-purple-200 dark:border-purple-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-base bg-white/90 dark:bg-background/90 backdrop-blur-sm"
                    disabled={isLoading}
                  />
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-8 py-4 rounded-2xl font-semibold text-base h-auto disabled:opacity-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Registruji...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Chci vědět první
                      </>
                    )}
                  </Button>
                </div>
                
                {error && (
                  <p className="text-red-500 dark:text-red-400 text-sm mt-4 bg-red-50 dark:bg-red-950/30 px-4 py-3 rounded-2xl border border-red-200 dark:border-red-700 max-w-lg mx-auto">{error}</p>
                )}
              </form>
              
              <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Žádný spam</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Speciální slevy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Přednostní přístup</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
