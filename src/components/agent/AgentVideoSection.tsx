import React, { useState, useEffect } from "react";
import { Play, Car, Calculator, MessageCircle, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface AgentVideoSectionProps {
  videoUrl: string;
  agentName: string;
  agent?: any;
}

const AgentVideoSection = ({ videoUrl, agentName, agent }: AgentVideoSectionProps) => {
  const navigate = useNavigate();
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isVideoError, setIsVideoError] = useState(false);
  
  // Kontrola, zda je URL videa platná
  useEffect(() => {
    if (!videoUrl || !videoUrl.includes('youtube.com/embed/')) {
      setIsVideoError(true);
    } else {
      setIsVideoError(false);
    }
  }, [videoUrl]);
  
  // Funkce pro načtení videa
  const handleVideoLoad = () => {
    setIsVideoLoading(false);
  };
  
  // Funkce pro zachycení chyby videa
  const handleVideoError = () => {
    setIsVideoError(true);
  };

  // Specialized showcase for Monstera Agent
  if (agent?.slug === 'monstera') {
    const monsteraSteps = [
      {
        step: "01",
        title: "Nahrajte fotku nebo URL",
        description: "Stačí vyfotit produkt nebo zkopírovat odkaz z internetového obchodu",
        icon: Car,
        image: "/analzya-produktu.png"
      },
      {
        step: "02", 
        title: "AI analyzuje produkt",
        description: "Pokročilá AI rozpozná kategorii, vlastnosti a vytvoří strategii obsahu",
        icon: Calculator,
        image: "/cenove-odhady.png"
      },
      {
        step: "03",
        title: "Vygeneruje obsah pro všechny platformy",
        description: "Posty pro Instagram, inzerát na Bazoš, Meta reklamu i blogový článek",
        icon: MessageCircle,
        image: "/facebook-instagram.png"
      },
      {
        step: "04",
        title: "Konzistentní brand messaging",
        description: "Všechen obsah je přizpůsoben vašemu stylu a identitě značky",
        icon: FileText,
        image: "/brand-messaging.png"
      }
    ];

    return (
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-6 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 px-4 py-2">
                <Play className="h-4 w-4 mr-2" />
                Jak to funguje
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Z fotky k{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  marketingu
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Podívejte se, jak jednoduše vytvoříte kompletní marketingový balíček z jediné fotografie. 
                Monstera Agent zvládne vše - od analýzy po hotový obsah.
              </p>
            </motion.div>

            {/* Process Steps */}
            <div className="space-y-16">
              {monsteraSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                        {step.step}
                      </div>
                      <div className="h-px bg-gradient-to-r from-green-500 to-emerald-500 flex-1"></div>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="flex items-center gap-4 text-green-600 dark:text-green-400 mb-8">
                      <CheckCircle className="h-6 w-6" />
                      <span className="text-lg font-medium">
                        {index === 0 && "Podporuje obrázky i URL z jakéhokoli e-shopu"}
                        {index === 1 && "Rozpozná 1000+ kategorií produktů a služeb"}
                        {index === 2 && "Vytvoří obsah pro 15+ různých platforem"}
                        {index === 3 && "Adaptuje se na váš tón a styl komunikace"}
                      </span>
                    </div>

                    {index === monsteraSteps.length - 1 && (
                      <Button 
                        size="lg"
                        onClick={() => navigate('/dashboard/monstera')}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3"
                      >
                        Vyzkoušet Monstera Agent
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    )}
                  </div>

                  {/* Visual */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50">
                      <CardContent className="p-0">
                        <div className="relative h-80 overflow-hidden">
                          <img 
                            src={step.image} 
                            alt={step.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          
                          {/* Icon overlay */}
                          <div className="absolute bottom-6 left-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                              <step.icon className="h-8 w-8 text-white" />
                            </div>
                          </div>

                          {/* Step indicator */}
                          <div className="absolute top-6 right-6">
                            <div className="bg-white/90 dark:bg-gray-800/90 rounded-full px-4 py-2 flex items-center gap-2">
                              <span className="text-sm font-bold text-gray-900 dark:text-white">Krok {step.step}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-center mt-20"
            >
              <div className="bg-gradient-to-r from-green-50 to-emerald-50/30 dark:from-green-900/10 dark:to-emerald-900/5 rounded-3xl p-8 lg:p-12">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Připraveni na marketing autopilot?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  Celý proces zabere méně než 2 minuty. Žádné složité nastavování - prostě nahrajte fotku a máte hotovo.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => navigate('/dashboard/monstera')}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3"
                  >
                    🌱 Spustit Monstera Agent
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/agenti')}
                    className="border-green-300 text-green-600 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/20 px-8 py-3"
                  >
                    📚 Prohlédnout všechny agenty
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Specialized showcase for Reality & Auto Asistent
  if (agent?.slug === 'reality-auto-asistent') {
    const showcaseSteps = [
      {
        step: "01",
        title: "Nahrajte fotku vozidla",
        description: "Stačí vyfotit auto nebo zkopírovat URL inzerátu",
        icon: Car,
        image: "/automoto-agent.png"
      },
      {
        step: "02", 
        title: "AI analyzuje a odhadne",
        description: "Pokročilá AI rozpozná značku, model, stav a odhadne cenu",
        icon: Calculator,
        image: "/cenove-odhady.png"
      },
      {
        step: "03",
        title: "Odpověď za 30 sekund",
        description: "Hotová odpověď, inzerát nebo dokument připraven k použití",
        icon: MessageCircle,
        image: "/odpovedi-zajemcum.png"
      },
      {
        step: "04",
        title: "Hotové dokumenty",
        description: "Kupní smlouvy, pojistná hlášení i servisní zprávy",
        icon: FileText,
        image: "/kupni-smlouva.png"
      }
    ];

    return (
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-6 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800 px-4 py-2">
                <Play className="h-4 w-4 mr-2" />
                Jak to funguje
              </Badge>
              
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Od fotky k{" "}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  hotovému řešení
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Podívejte se, jak jednoduše a rychle vyřešíte běžné úkoly v automobilovém a realitním businessu. 
                Žádné složité nastavování - prostě to funguje.
              </p>
            </motion.div>

            {/* Process Steps */}
            <div className="space-y-16">
              {showcaseSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                        {step.step}
                      </div>
                      <div className="h-px bg-gradient-to-r from-purple-500 to-blue-500 flex-1"></div>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="flex items-center gap-4 text-green-600 dark:text-green-400 mb-8">
                      <CheckCircle className="h-6 w-6" />
                      <span className="text-lg font-medium">
                        {index === 0 && "Podporuje všechny formáty obrázků a URL"}
                        {index === 1 && "98% přesnost rozpoznání značky a modelu"}
                        {index === 2 && "Průměrná rychlost odpovědi 28 sekund"}
                        {index === 3 && "Právně ošetřené podle platné legislativy"}
                      </span>
                    </div>

                    {index === showcaseSteps.length - 1 && (
                      <Button 
                        size="lg"
                        onClick={() => navigate('/dashboard/rychle-funkce?kategorie=auto-moto')}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3"
                      >
                        Vyzkoušet zdarma
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    )}
                  </div>

                  {/* Visual */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-gray-200/50 dark:border-gray-700/50">
                      <CardContent className="p-0">
                        <div className="relative h-80 overflow-hidden">
                          <img 
                            src={step.image} 
                            alt={step.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          
                          {/* Icon overlay */}
                          <div className="absolute bottom-6 left-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                              <step.icon className="h-8 w-8 text-white" />
                            </div>
                          </div>

                          {/* Step indicator */}
                          <div className="absolute top-6 right-6">
                            <div className="bg-white/90 dark:bg-gray-800/90 rounded-full px-4 py-2 flex items-center gap-2">
                              <span className="text-sm font-bold text-gray-900 dark:text-white">Krok {step.step}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-center mt-20"
            >
              <div className="bg-gradient-to-r from-gray-50 to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 rounded-3xl p-8 lg:p-12">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Připraveni vyzkoušet?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  Celý proces zabere méně než minutu. Žádná registrace, žádné nastavování - prostě to funguje.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => navigate('/dashboard/rychle-funkce?funkce=pricing-estimation')}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3"
                  >
                    🧠 Vyzkoušet cenové odhady
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/dashboard/rychle-funkce?funkce=vehicle-listing')}
                    className="border-purple-300 text-purple-600 hover:bg-purple-50 dark:border-purple-700 dark:text-purple-400 dark:hover:bg-purple-900/20 px-8 py-3"
                  >
                    🚗 Vytvořit inzerát vozidla
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Default video section for other agents
  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Video ukázka</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Podívejte se na praktickou ukázku toho, jak agent řeší reálné problémy vašeho byznysu
        </p>
      </div>
      <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-xl bg-white/80 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700 relative aspect-video flex items-center justify-center">
        {!isVideoError && (
          <iframe
            src={videoUrl}
            title={`${agentName} - Ukázka funkcí`}
            className="w-full h-full absolute inset-0 z-10"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={handleVideoLoad}
            onError={handleVideoError}
          />
        )}
        
        {(isVideoLoading || isVideoError) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
            {isVideoError ? (
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6">
                  <Play className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Video ukázka připravujeme
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Zatím si můžete prohlédnout funkce a vyzkoušet agenta zdarma
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Načítání videa...</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AgentVideoSection;
