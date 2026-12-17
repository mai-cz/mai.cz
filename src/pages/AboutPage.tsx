import LayoutWrapper from "@/components/LayoutWrapper";
import { Helmet } from "react-helmet";
import { Target, Wrench, Flame, MapPin, Users, Eye, Sparkles, Heart, Rocket, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>O nás – Digitální zaměstnanci pro váš byznys | MAI.cz</title>
        <meta name="description" content="Agent, co myslí jako ty. Digitální zaměstnanci pro váš byznys. Neřešíš. Nepíšeš. Netlačíš. Tvoříš. Poznejte tým a vizi platformy MAI.cz." />
        <link rel="canonical" href="https://www.mai.cz/o-nas" />
        <meta property="og:title" content="O nás – Digitální zaměstnanci pro váš byznys | MAI.cz" />
        <meta property="og:description" content="Agent, co myslí jako ty. Digitální zaměstnanci pro váš byznys. Neřešíš. Nepíšeš. Netlačíš. Tvoříš." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/o-nas" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="O nás – MAI.cz" />
        <meta name="twitter:description" content="Digitální zaměstnanci pro váš byznys. Neřešíš. Nepíšeš. Netlačíš. Tvoříš." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "O nás – MAI.cz",
            "url": "https://www.mai.cz/o-nas",
            "mainEntity": {
              "@type": "Organization",
              "@id": "https://mai.cz/#organization",
              "name": "Mai Digital s.r.o.",
              "url": "https://www.mai.cz",
              "description": "Digitální zaměstnanci a specializovaní AI agenti pro automatizaci byznys procesů.",
              "sameAs": [
                "https://www.linkedin.com/in/agentmai/",
                "https://www.youtube.com/@agentmai",
                "https://www.prodejomat.cz",
                "https://licencex.cz"
              ],
              "owns": [
                {
                  "@type": "Product",
                  "name": "Prodejomat.cz",
                  "url": "https://www.prodejomat.cz"
                },
                {
                  "@type": "Product",
                  "name": "LicenceX.cz",
                  "url": "https://licencex.cz"
                }
              ],
              "founder": {
                "@type": "Person",
                "@id": "https://mai.cz/#founder",
                "name": "Ing. Mai Duc Anh",
                "givenName": "Duc Anh",
                "familyName": "Mai",
                "honorificPrefix": "Ing.",
                "alternateName": ["Mai Duc Anh", "Agent Mai"],
                "jobTitle": "Zakladatel",
                "url": "https://www.mai.cz/kontakt",
                "sameAs": [
                  "https://www.linkedin.com/in/agentmai/",
                  "https://www.youtube.com/@agentmai"
                ]
              }
            }
          })}
        </script>
      </Helmet>
      
      <LayoutWrapper>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative overflow-hidden bg-transparent">
            {/* Subtle grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.024)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
            
            {/* Subtle radial gradient for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
            
            <div className="relative py-16 sm:py-20 md:py-24 z-10">
              <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-4xl">
                <div className="text-center space-y-8">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">🤖</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">O MAI</span>
                  </div>
                  
                  {/* Title */}
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em] mb-4">
                    Agent, co myslí jako ty
                  </h1>
                  
                  {/* Intro Text */}
                  <div className="space-y-4 max-w-2xl mx-auto">
                    <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      Neřešíš. Nepíšeš. Netlačíš. Tvoříš.
                    </p>
                    <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                      MAI je platforma AI agentů, kteří pracují v pozadí a přizpůsobují se tvému stylu. 
                      Od marketingu po analýzy – vše automaticky, v tvé značce.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 max-w-5xl space-y-16">
            
            {/* Co děláme */}
            <section className="relative">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-4">
                  <span className="text-base">⚡</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Co děláme</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Digitální zaměstnanci pro váš byznys
                </h2>
                <p className="text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                  Vytváříme AI agenty, kteří pracují v pozadí a šetří vám desítky hodin měsíčně
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-9 h-9 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                    <span className="text-base">📈</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Marketing na autopilotu</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Z jedné fotky produktu vytvoříme posty pro všechny platformy
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-9 h-9 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                    <span className="text-base">📊</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Analýzy za minuty</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    AI analytik zpracuje data a vytvoří reporty připravené k prezentaci
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200/80 dark:border-gray-800/80">
                  <div className="w-9 h-9 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                    <span className="text-base">🎨</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">Profesionální vizuály</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    AI grafik vytvoří scroll-stopping obsah za zlomek ceny designéra
                  </p>
                </div>
              </div>
            </section>

            {/* Jak to funguje */}
            <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-4">
                  <span className="text-base">🔄</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Jak to funguje</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                  Jednoduché. Rychlé. Automatické.
                </h2>
              </div>
              
              <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <div className="text-center space-y-2.5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mx-auto shadow-sm">
                    <span className="text-lg font-semibold text-white dark:text-gray-900">1</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Vyber agenta</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Marketing, analýzy, grafika nebo vlastní
                  </p>
                </div>
                
                <div className="text-center space-y-2.5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mx-auto shadow-sm">
                    <span className="text-lg font-semibold text-white dark:text-gray-900">2</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Nastav styl</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Tón, značka, pravidla – vše podle tebe
                  </p>
                </div>
                
                <div className="text-center space-y-2.5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center mx-auto shadow-sm">
                    <span className="text-lg font-semibold text-white dark:text-gray-900">3</span>
                  </div>
                  <h3 className="text-[14px] font-medium text-gray-950 dark:text-white tracking-[-0.01em]">Nech pracovat</h3>
                  <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    Agent dělá, co má – ty jen kontroluješ
                  </p>
                </div>
              </div>
            </section>

            {/* Proč MAI */}
            <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-4">
                  <span className="text-base">💡</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Proč MAI</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Protože čas je tvůj největší kapitál
                </h2>
                <p className="text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                  A my ti ho vracíme zpátky
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                <div className="p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">⚡</span>
                    <div>
                      <h4 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Bez rutiny</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Opakující se úkoly dělají agenti, ty se věnuješ strategii
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">🎯</span>
                    <div>
                      <h4 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Tvůj styl</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Agenti se učí tvému tónu a přístupu, ne naopak
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">💰</span>
                    <div>
                      <h4 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Úspora nákladů</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Jeden agent = zlomek ceny lidského specialisty
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">🚀</span>
                    <div>
                      <h4 className="text-[14px] font-medium text-gray-950 dark:text-white mb-1 tracking-[-0.01em]">Škálování</h4>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                        Přidej agenty podle potřeby, bez náborů a školení
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Pro koho je MAI */}
            <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-4">
                  <span className="text-base">👥</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Pro koho je MAI</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
                  Pro ty, kdo chtějí růst
                </h2>
                <p className="text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                  Bez přepracování a s více prostoru pro to, co je důležité
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-3.5 max-w-3xl mx-auto">
                <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <ArrowRight className="h-4 w-4 text-gray-900 dark:text-white mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                    <span className="font-medium text-gray-950 dark:text-white">Podnikatelé</span>, kteří chtějí škálovat bez najímání velkého týmu
                  </p>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <ArrowRight className="h-4 w-4 text-gray-900 dark:text-white mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                    <span className="font-medium text-gray-950 dark:text-white">Marketéři</span>, kteří potřebují produkovat víc obsahu rychleji
                  </p>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <ArrowRight className="h-4 w-4 text-gray-900 dark:text-white mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                    <span className="font-medium text-gray-950 dark:text-white">Tvůrci</span>, kteří chtějí automatizovat administrativu a soustředit se na tvorbu
                  </p>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <ArrowRight className="h-4 w-4 text-gray-900 dark:text-white mt-0.5 flex-shrink-0" />
                  <p className="text-[13px] text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                    <span className="font-medium text-gray-950 dark:text-white">Týmy</span>, které hledají efektivní způsob, jak delegovat rutinní práci
                  </p>
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80 text-center">
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">✨</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Začněte dnes</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white tracking-[-0.02em]">
                  Vyzkoušejte MAI zdarma
                </h2>
                
                <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                  Bez kreditky. Bez závazků. Jen ty a tvůj první AI agent.
                </p>
                
                <div className="pt-2">
                  <Button 
                    className="h-9 px-4 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[14px] font-medium shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] transition-all duration-200"
                    onClick={() => window.location.href = '/agenti'}
                  >
                    Prozkoumat agenty
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      </LayoutWrapper>
    </>
  );
};

export default AboutPage;
