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
    <section className="py-24 lg:py-32 bg-white dark:bg-gray-950 relative overflow-hidden">

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Section header - Spotify style */}
          <Badge variant="outline" className="mb-10 text-blue-600 dark:text-blue-400 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-sm px-4 py-2 rounded-full">
            <GraduationCap className="h-4 w-4 mr-2" />
            AI Akademie
          </Badge>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight tracking-tight">
            Vzdělávání v AI <span className="text-blue-600 dark:text-blue-400">připravujeme</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-16 leading-relaxed max-w-3xl mx-auto">
            Chystáme komplexní AI akademii s praktickými kurzy, certifikací a přímým vedením
            <br/><strong className="text-gray-900 dark:text-white">Staňte se AI expertem s námi</strong>
          </p>

          {/* Feature preview - Spotify style */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Praktické kurzy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Od základů po pokročilé AI</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Reálné projekty</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Praktické úkoly pro praxi</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                <Award className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Certifikace</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Oficiální potvrzení</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Komunita</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Spojení s experty</p>
            </div>
          </div>

          {/* Notification signup - Spotify style */}
          {isSubmitted ? (
            <div className="max-w-2xl mx-auto bg-gray-100 dark:bg-gray-800 rounded-3xl p-12">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-600 rounded-2xl flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-extrabold mb-4 text-gray-900 dark:text-white tracking-tight">
                Děkujeme! 🎉
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Váš email byl zaregistrován. Pošleme vám zprávu, jakmile bude AI Akademie spuštěna!
              </p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 mx-auto mb-8 bg-blue-600 rounded-2xl flex items-center justify-center">
                <Bell className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-6 text-gray-900 dark:text-white tracking-tight">
                Chci vědět první
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                Zanechte nám email a získáte přednostní přístup včetně speciálních slev a exkluzivních materiálů
              </p>
              
              <form onSubmit={handleSubmit} className="mb-8">
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
                  <Input
                    type="email"
                    placeholder="vas@email.cz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 h-14 px-6 border-0 rounded-full text-base bg-white dark:bg-gray-800 shadow-sm focus:shadow-md transition-shadow"
                    disabled={isLoading}
                  />
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white h-14 px-8 rounded-full font-semibold text-base disabled:opacity-50 shadow-sm hover:shadow-md transition-all"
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
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Žádný spam</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Speciální slevy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Přednostní přístup</span>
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
