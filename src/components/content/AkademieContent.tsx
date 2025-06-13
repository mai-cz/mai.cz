import { useState } from "react";
import { GraduationCap, Bell, CheckCircle, Loader2, Lock, Star, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";

const AkademieContent = () => {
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-100/60 to-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-100/40 to-purple-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-sm mb-8 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">AI Akademie</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-black">
            V přípravě
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Pracujeme na kompletní AI akademii s kurzy, certifikacemi a praktickými návody. 
            Buďte první, kdo se dozví o spuštění!
          </p>

          {/* Coming soon features */}
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-12">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-700">Kurzy od expertů</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <span className="text-sm text-gray-700">Praktické projekty</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              <span className="text-sm text-gray-700">Oficiální certifikace</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
              <span className="text-sm text-gray-700">Komunitní podpora</span>
            </div>
          </div>
        </div>

        {/* Mock kurzy s blur efektem */}
        <div className="mb-16 relative">
          <div className="filter blur-sm">
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  title: "Úvod do AI pro začátečníky",
                  description: "Základy umělé inteligence a jak ji využít v každodenním životě",
                  instructor: "Jan Novák",
                  students: "1,240",
                  rating: "4.8",
                  level: "Začátečník",
                  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600"
                },
                {
                  title: "ChatGPT pro firmy",
                  description: "Praktické využití ChatGPT v businessu a automatizaci procesů",
                  instructor: "Marie Svobodová",
                  students: "892",
                  rating: "4.9",
                  level: "Středně pokročilý",
                  image: "https://images.unsplash.com/photo-1686191128892-34a291ad7786?ixlib=rb-4.0.3&w=600"
                },
                {
                  title: "AI nástroje pro kreativce",
                  description: "Revoluce v designu, psaní a vytváření obsahu pomocí AI",
                  instructor: "Tomáš Černý",
                  students: "567",
                  rating: "4.7",
                  level: "Pokročilý",
                  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&w=600"
                }
              ].map((course, index) => (
                <Card key={index} className="overflow-hidden bg-white border border-gray-200">
                  <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden">
                    <img 
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`
                        ${course.level === "Začátečník" ? "bg-green-50 text-green-700 border-green-200" : 
                          course.level === "Středně pokročilý" ? "bg-blue-50 text-blue-700 border-blue-200" :
                          "bg-purple-50 text-purple-700 border-purple-200"}`}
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
                    
                    <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white">
                      Zobrazit kurz
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Overlay s zámkem */}
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 text-center max-w-md mx-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Lock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Kurzy v přípravě
              </h3>
              <p className="text-gray-600 mb-6">
                Naše AI akademie se připravuje. Kurzy budou brzy k dispozici!
              </p>
              <Badge className="bg-purple-50 text-purple-700 border-purple-200 px-4 py-2">
                Spuštění brzy
              </Badge>
            </div>
          </div>
        </div>

        {/* Notification signup */}
        <div className="text-center">
          <div className="bg-white rounded-3xl p-10 md:p-16 border border-slate-100 shadow-lg max-w-4xl mx-auto relative overflow-hidden">
            {/* Dekorativní pozadí */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/50 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-100/50 to-transparent rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              {isSubmitted ? (
                // Success state
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                    Děkujeme! 🎉
                  </h3>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Váš email byl úspěšně zaregistrován. Pošleme vám zprávu, jakmile bude AI Akademie spuštěna!
                  </p>
                </div>
              ) : (
                // Registration form
                <>
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                    <Bell className="h-10 w-10 text-purple-600" />
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                    Získejte přednostní přístup
                  </h3>
                  <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Zanechte nám svůj email a budete první, kdo získá přístup k AI akademii včetně speciálních slev a exkluzivních materiálů.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="vas@email.cz"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-2xl font-medium text-lg h-auto disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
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
                  
                  <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-600">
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
                      <span>Exkluzivní obsah</span>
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