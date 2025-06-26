import { useState } from "react";
import { GraduationCap, Bell, CheckCircle, Loader2, Lock, Star, User, TrendingUp, Target, Zap, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";

const AkademieContent = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Enhanced email validation
    if (!email.trim()) {
      setError("Zadejte prosím váš email");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Zadejte prosím platný email");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      console.log('Attempting to insert email:', email.trim().toLowerCase());
      
      const { data, error: supabaseError } = await supabase
        .from('academy_newsletter')
        .insert([{ email: email.trim().toLowerCase() }])
        .select();

      console.log('Supabase response:', { data, error: supabaseError });

      if (supabaseError) {
        console.error('Supabase error details:', {
          code: supabaseError.code,
          message: supabaseError.message,
          details: supabaseError.details,
          hint: supabaseError.hint
        });
        
        if (supabaseError.code === '23505') {
          setError("Tento email už je zaregistrovaný pro akademii");
          toast({
            title: "Email už existuje",
            description: "Tento email už je zaregistrovaný v našem seznamu čekatelů",
            variant: "destructive"
          });
        } else if (supabaseError.code === '42501') {
          setError("Chyba oprávnění. Kontaktujte prosím administrátora");
          toast({
            title: "Chyba oprávnění", 
            description: "Nastala chyba s přístupovými právy. Kontaktujte prosím podporu",
            variant: "destructive"
          });
        } else {
          setError(`Chyba při registraci (${supabaseError.code}). Zkuste to prosím znovu za chvíli`);
          toast({
            title: "Chyba při registraci", 
            description: `Nastala technická chyba: ${supabaseError.message}`,
            variant: "destructive"
          });
        }
        return;
      }

      console.log('Successfully inserted email:', data);
      setIsSubmitted(true);
      setEmail("");
      toast({
        title: "Úspěšně zaregistrováno!",
        description: "Pošleme vám zprávu, jakmile bude AI Akademie spuštěna",
      });
      
    } catch (err: any) {
      console.error('Unexpected error:', err);
      setError("Nastala neočekávaná chyba. Zkuste to prosím znovu");
      toast({
        title: "Neočekávaná chyba",
        description: "Zkuste prosím obnovit stránku a zkusit znovu",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-16 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 relative overflow-hidden rounded-2xl">
      {/* Subtle gradient background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/60 to-purple-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-100/40 to-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Premium section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm shadow-sm mb-8 border border-blue-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-gray-900">
            Praktické AI pro váš business
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Akademie zaměřená na praktické využití AI v práci a podnikání. Žádná zbytečná teorie - 
            pouze ověřené postupy s jasným ROI a okamžitě použitelnými výstupy pro váš vlastní byznys.
          </p>

          {/* Premium feature highlights */}
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-12">
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-sm border border-blue-100">
              <Target className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Jasný ROI</span>
            </div>
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-sm border border-purple-100">
              <Zap className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Okamžitá aplikace</span>
            </div>
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-sm border border-green-100">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-gray-700">Business zaměření</span>
            </div>
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-sm border border-orange-100">
              <Brain className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium text-gray-700">Praktické nástroje</span>
            </div>
          </div>
        </div>

        {/* Premium course preview with clean overlay */}
        <div className="mb-16 relative">
          <div className="filter blur-[1px] opacity-60">
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  title: "AI Automatizace pro firmy",
                  description: "Praktické nasazení AI nástrojů pro zvýšení efektivity a snížení nákladů",
                  instructor: "Jan Dvořák",
                  students: "1,240",
                  rating: "4.9",
                  level: "Business",
                  roi: "+150% efektivita",
                  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600"
                },
                {
                  title: "ChatGPT pro podnikatele",
                  description: "Kompletní průvodce využitím ChatGPT pro růst vašeho byznysu",
                  instructor: "Marie Nováková",
                  students: "892",
                  rating: "4.8",
                  level: "Intermediate",
                  roi: "ROI 300%",
                  image: "https://images.unsplash.com/photo-1686191128892-34a291ad7786?ixlib=rb-4.0.3&w=600"
                },
                {
                  title: "AI nástroje pro marketing",
                  description: "Revolutionize váš marketing s AI - od tvorby obsahu po analýzy",
                  instructor: "Tomáš Svoboda",
                  students: "567",
                  rating: "4.9",
                  level: "Advanced",
                  roi: "+200% konverze",
                  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600"
                }
              ].map((course, index) => (
                <Card key={index} className="overflow-hidden bg-white border border-gray-200 shadow-sm">
                  <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden">
                    <img 
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
                        {course.roi}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`
                        ${course.level === "Business" ? "bg-blue-100 text-blue-700 border-blue-200" : 
                          course.level === "Intermediate" ? "bg-purple-100 text-purple-700 border-purple-200" :
                          "bg-orange-100 text-orange-700 border-orange-200"}`}
                      >
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        <span className="text-xs font-medium">{course.rating}</span>
                      </div>
                    </div>
                    
                    <CardTitle className="text-lg">{course.title}</CardTitle>
                    <p className="text-gray-600 text-sm mt-2">{course.description}</p>
                  </CardHeader>

                  <CardContent className="pt-2">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{course.instructor}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap className="h-3 w-3" />
                        <span>{course.students} studentů</span>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                      Zobrazit kurz
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Clean premium overlay */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-white/50 text-center max-w-lg mx-4">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <Lock className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Kurzy v přípravě
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Připravujeme kompletní katalog praktických AI kurzů zaměřených na okamžité 
                business výsledky. Buďte první, kdo získá přístup.
              </p>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-medium px-6 py-3 rounded-full border border-blue-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Spuštění už brzy
              </div>
            </div>
          </div>
        </div>

        {/* Premium notification signup */}
        <div className="text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 md:p-16 border border-white/50 shadow-xl max-w-4xl mx-auto relative overflow-hidden">
            {/* Subtle decorative background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/30 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              {isSubmitted ? (
                // Success state
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                    Děkujeme! 🎉
                  </h3>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Váš email byl úspěšně zaregistrován. Pošleme vám zprávu s přednostním přístupem, 
                    jakmile bude AI Akademie spuštěna!
                  </p>
                </div>
              ) : (
                // Registration form
                <>
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
                    <Bell className="h-10 w-10 text-blue-600" />
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                    Získejte přednostní přístup
                  </h3>
                  <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Zanechte nám svůj email a budete první, kdo získá přístup k praktickým AI kurzům 
                    včetně speciálních slev pro časné registrace a exkluzivních business materiálů.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="vas@email.cz"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError(""); // Clear error on typing
                          }}
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isSubmitting || !email.trim()}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-medium text-lg h-auto disabled:opacity-50 shadow-lg hover:shadow-xl transition-all duration-200"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                            Registruji...
                          </>
                        ) : (
                          "Chci přednostní přístup"
                        )}
                      </Button>
                    </div>
                    
                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                        <p className="text-red-600 text-sm font-medium">{error}</p>
                      </div>
                    )}
                  </form>
                  
                  <div className="flex flex-wrap justify-center gap-8 mt-8 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Žádný spam, jen kvalitní obsah</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Speciální slevy pro časné registrace</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span>Exkluzivní business materiály</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AkademieContent; 