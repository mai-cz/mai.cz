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
    <section className="py-16 sm:py-20 bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          
          {/* Section header - minimalistická */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 mb-5">
            <GraduationCap className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-blue-900 dark:text-blue-100">AI Akademie</span>
          </div>
          
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight tracking-tight">
            Vzdělávání v AI <span className="text-blue-600 dark:text-blue-400">připravujeme</span>
          </h2>
          
          <p className="text-[0.9375rem] sm:text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
            Komplexní AI akademie s praktickými kurzy a certifikací
          </p>

          {/* Feature preview - kompaktní grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Praktické kurzy</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Od základů po pokročilé</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Reálné projekty</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Praktické úkoly</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Certifikace</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Oficiální potvrzení</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Komunita</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Spojení s experty</p>
            </div>
          </div>

          {/* Notification signup - kompaktní */}
          {isSubmitted ? (
            <div className="max-w-xl mx-auto bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-8">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white tracking-tight">
                Děkujeme!
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                Pošleme vám zprávu, jakmile bude AI Akademie spuštěna
              </p>
            </div>
          ) : (
            <div className="max-w-xl mx-auto">
              <form onSubmit={handleSubmit} className="mb-6">
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Input
                    type="email"
                    placeholder="vas@email.cz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 h-11 px-5 border border-gray-200 dark:border-gray-800 rounded-full text-sm bg-white dark:bg-gray-950 shadow-sm focus:shadow-md transition-shadow"
                    disabled={isLoading}
                  />
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-6 rounded-full font-semibold text-sm disabled:opacity-50 shadow-sm hover:shadow-md transition-all"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                        Registruji...
                      </>
                    ) : (
                      <>
                        <Bell className="h-3.5 w-3.5 mr-2" />
                        Chci vědět první
                      </>
                    )}
                  </Button>
                </div>
                
                {error && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-3 bg-red-50 dark:bg-red-950/30 px-3 py-2 rounded-xl border border-red-200 dark:border-red-700">{error}</p>
                )}
              </form>
              
              <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>Žádný spam</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>Speciální slevy</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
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
