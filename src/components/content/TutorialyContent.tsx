import { useState } from "react";
import { BookOpen, Sparkles, Video, Download, FileText, Zap, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

const TutorialyContent = () => {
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
    <div className="py-16 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden rounded-2xl">
      {/* Dekorativní gradient v pozadí */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100/60 to-emerald-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-emerald-100/40 to-green-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-sm mb-8 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">Demo Agenti</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-black">
            Připravuje se
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Pracujeme na ukázkách výstupů našich AI agentů. Brzy si budete moct prohlédnout reálné příklady jejich práce.
          </p>

          {/* Coming soon features */}
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-12">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-700">Ukázky výstupů agentů</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <span className="text-sm text-gray-700">Reálné příklady práce</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              <span className="text-sm text-gray-700">Detailní analýzy</span>
            </div>
          </div>
        </div>

        {/* Preview Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {[
            { 
              icon: Video, 
              title: "Video ukázky", 
              description: "Sledujte agenty v akci",
              color: "from-green-500 to-emerald-500"
            },
            { 
              icon: FileText, 
              title: "Výstupy agentů", 
              description: "Reálné výsledky práce",
              color: "from-emerald-500 to-blue-500"
            },
            { 
              icon: Zap, 
              title: "Analýzy výkonu", 
              description: "Měření efektivity agentů",
              color: "from-blue-500 to-cyan-500"
            }
          ].map((item, index) => (
            <Card key={index} className="group relative overflow-hidden bg-white border border-slate-100 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-green-50 to-emerald-50 border-green-100">
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Děkujeme! 🎉
                  </h3>
                  <p className="text-gray-600">
                    Váš email byl úspěšně zaregistrován. Pošleme vám zprávu, jakmile budou ukázky agentů dostupné!
                  </p>
                </div>
              ) : (
                <>
                  <Sparkles className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Buďte první, kdo uvidí demo
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Zanechte nám svůj email a pošleme vám oznámení, jakmile budou ukázky agentů dostupné.
                  </p>
                  <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="vas@email.cz"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-medium"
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
                      <p className="text-red-500 text-sm mb-4">{error}</p>
                    )}
                  </form>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TutorialyContent; 