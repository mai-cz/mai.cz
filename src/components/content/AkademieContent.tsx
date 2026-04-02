import { useState } from "react";
import { GraduationCap, Bell, CheckCircle, Loader2, Lock, Star, User, TrendingUp, Target, Zap, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEmailSubscription } from "@/hooks/useEmailSubscription";

const AkademieContent = () => {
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

    setError("");
    await subscribe(email, 'academy', 'akademie-content');
  };

  return (
    <div className="py-6 bg-transparent relative overflow-hidden">
      <div className="relative z-10">
        {/* Compact Intro */}
        <div className="mb-8">
          <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            Akademie zaměřená na praktické využití AI v práci a podnikání. Žádná zbytečná teorie - 
            pouze ověřené postupy s jasným ROI.
          </p>

          {/* Feature highlights */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700">
              <Target className="h-3 w-3 text-blue-600 dark:text-blue-400" />
              <span className="text-[11px] font-medium text-gray-700 dark:text-gray-300">Jasný ROI</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700">
              <Zap className="h-3 w-3 text-purple-600 dark:text-purple-400" />
              <span className="text-[11px] font-medium text-gray-700 dark:text-gray-300">Okamžitá aplikace</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700">
              <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
              <span className="text-[11px] font-medium text-gray-700 dark:text-gray-300">Business zaměření</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700">
              <Brain className="h-3 w-3 text-orange-600 dark:text-orange-400" />
              <span className="text-[11px] font-medium text-gray-700 dark:text-gray-300">Praktické nástroje</span>
            </div>
          </div>
        </div>

        {/* Course preview with overlay */}
        <div className="mb-8 relative">
          <div className="filter blur-[1px] opacity-50">
            <div className="grid md:grid-cols-3 gap-4">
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
                <Card key={index} className="overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm rounded-lg">
                  <div className="aspect-[16/9] bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                    <img 
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border-0 text-[11px] rounded">
                        {course.roi}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`text-[11px] rounded ${
                        course.level === "Business" ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-0" : 
                          course.level === "Intermediate" ? "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 border-0" :
                          "bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 border-0"}`}
                      >
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        <span className="text-[11px] font-medium">{course.rating}</span>
                      </div>
                    </div>
                    
                    <CardTitle className="text-[15px] font-medium leading-tight">{course.title}</CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 text-[13px] mt-1.5 leading-relaxed">{course.description}</p>
                  </CardHeader>

                  <CardContent className="p-4 pt-2">
                    <div className="flex items-center gap-3 text-[12px] text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{course.instructor}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap className="h-3 w-3" />
                        <span>{course.students} studentů</span>
                      </div>
                    </div>
                    
                    <Button className="w-full h-8 text-[13px] rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100">
                      Zobrazit kurz
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Clean overlay */}
          <div className="absolute inset-0 bg-white/40 dark:bg-gray-950/40 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-800 text-center max-w-md mx-4">
              <div className="w-11 h-11 mx-auto mb-3 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <Lock className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              </div>
              <h3 className="text-base font-semibold text-gray-950 dark:text-white mb-2 leading-tight tracking-[-0.02em]">
                Kurzy v přípravě
              </h3>
              <p className="text-[12px] text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Připravujeme praktické AI kurzy. Buďte první, kdo získá přístup.
              </p>
              <div className="inline-flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 text-[11px]">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                Spuštění už brzy
              </div>
            </div>
          </div>
        </div>

        {/* Notification signup */}
        <div className="text-center">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 md:p-8 border border-gray-200 dark:border-gray-800 relative overflow-hidden">
            <div className="relative z-10">
              {isSubmitted ? (
                // Success state
                <div className="text-center">
                  <div className="w-11 h-11 mx-auto mb-3 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-950 dark:text-white leading-tight tracking-[-0.02em]">
                    Děkujeme!
                  </h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
                    Váš email byl úspěšně zaregistrován. Pošleme vám zprávu s přednostním přístupem, 
                    jakmile bude AI Akademie spuštěna!
                  </p>
                </div>
              ) : (
                // Registration form
                <>
                  <div className="w-11 h-11 mx-auto mb-4 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2 text-gray-950 dark:text-white leading-tight tracking-[-0.02em]">
                    Získejte přednostní přístup
                  </h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-5 max-w-2xl mx-auto leading-relaxed">
                    Zanechte nám svůj email a budete první, kdo získá přístup k praktickým AI kurzům
                  </p>
                  
                  <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-2 mb-3">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="vas@email.cz"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError("");
                          }}
                          className="w-full h-9 px-3 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-[13px]"
                          disabled={isLoading}
                        />
                      </div>
                      <Button 
                        type="submit"
                        disabled={isLoading || !email.trim()}
                        className="h-9 px-4 rounded-md font-medium text-[13px] disabled:opacity-50 bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm transition-all duration-200"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                            Registruji...
                          </>
                        ) : (
                          "Chci přístup"
                        )}
                      </Button>
                    </div>
                    
                    {error && (
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-2 mb-3">
                        <p className="text-red-600 dark:text-red-400 text-[11px] font-medium">{error}</p>
                      </div>
                    )}
                  </form>
                  
                  <div className="flex flex-wrap justify-center gap-3 mt-4 text-[11px] text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400" />
                      <span>Žádný spam</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400" />
                      <span>Speciální slevy</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400" />
                      <span>Exkluzivní materiály</span>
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