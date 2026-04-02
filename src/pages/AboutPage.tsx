import LayoutWrapper from "@/components/LayoutWrapper";
import { Helmet } from "react-helmet";
import { Target, Wrench, Flame, MapPin, Users, Eye, Sparkles, Heart, Rocket, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>O nás - MAI.cz</title>
        <meta name="description" content="Manifest MAI - Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty." />
        <meta property="og:title" content="O nás - MAI.cz" />
        <meta property="og:description" content="Manifest MAI - Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/ai-platform-meta.png" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <LayoutWrapper>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
        <main className="flex-grow">
          {/* Hero Section - moderní a čistý */}
          <div className="relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/10"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div>
            
            <div className="relative py-20 md:py-32">
              <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center space-y-12">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">✨</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Manifest budoucnosti AI</span>
                  </div>
                  
                  {/* Title */}
                  <div className="space-y-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                      Manifest <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MAI</span>
                    </h1>
                    
                    {/* Main Quote */}
                    <div className="relative">
                      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 p-8 md:p-12 rounded-3xl shadow-lg max-w-4xl mx-auto">
                        <div className="absolute -top-2 -left-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-20"></div>
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full opacity-30"></div>
                        
                        <p className="text-xl md:text-3xl text-gray-800 leading-relaxed">
                          „Nepotřebuješ víc nástrojů.<br />
                          <span className="font-semibold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">Potřebuješ systém, který myslí jako ty.</span>"
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Intro Text */}
                  <div className="space-y-6 max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
                    <p>Věříme, že umělá inteligence není náhradou člověka.</p>
                    <p>Je to <span className="font-semibold text-gray-900">rozšíření jeho pozornosti, energie a záměru.</span></p>
                    <p className="text-gray-600">
                      Proto jsme vytvořili MAI — prostor, kde si každý může sestavit vlastní tým AI agentů, 
                      kteří tvoří, komunikují a rozhodují v jeho stylu.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="container mx-auto px-6 py-20 max-w-6xl space-y-32">
            
            {/* Proč MAI vzniká */}
            <section className="relative">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                    <span className="text-base">🎯</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Proč MAI vzniká</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                    Svět potřebuje <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">nový přístup</span>
                  </h2>
                </div>
                
                <div className="space-y-8">
                  <div className="group p-6 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                    <div className="w-3 h-3 bg-red-500 rounded-full mb-4"></div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Protože svět je <span className="font-semibold text-gray-900">přehlcený informacemi</span>, ale prázdný na smysl.
                    </p>
                  </div>
                  
                  <div className="group p-6 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mb-4"></div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Protože tvůrci a podnikatelé tráví čas u <span className="font-semibold text-gray-900">hasičských emailů</span> místo budování vize.
                    </p>
                  </div>
                  
                  <div className="group p-6 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mb-4"></div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Protože AI může být hluk… anebo může být <span className="font-semibold text-gray-900">filter reality laděný na tvé vlastní vědomí.</span>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Co je MAI */}
            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-agent-blue rounded-xl flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Co je MAI</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-agent-purple rounded-2xl flex items-center justify-center mx-auto">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Platforma</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Kde si postavíš a upravíš vlastní AI agenty – od novinářů, přes obchodníky až po systémové asistenty.
                  </p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-agent-blue rounded-2xl flex items-center justify-center mx-auto">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Komunita</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Lidí, kteří chtějí tvořit vědoměji, rychleji a pravdivěji.
                  </p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-agent-orange rounded-2xl flex items-center justify-center mx-auto">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Obsah</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A vzdělávání, které neprodává hype, ale vede zkušeností.
                  </p>
                </div>
              </div>
            </section>

            {/* Čemu věříme */}
            <section className="bg-gray-900 text-white rounded-2xl p-8 md:p-12 shadow-sm">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-agent-orange rounded-xl flex items-center justify-center">
                    <Flame className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Čemu věříme</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-white/10 rounded-xl">
                    <Heart className="h-6 w-6 text-purple-300 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-purple-300 mb-2">Praktický klid</h4>
                      <p className="text-gray-300 leading-relaxed">Agenti mají sloužit, ne zahlcovat.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-6 bg-white/10 rounded-xl">
                    <Star className="h-6 w-6 text-blue-300 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-2">Vlastní styl</h4>
                      <p className="text-gray-300 leading-relaxed">Tvůj AI tým má mluvit a jednat jako ty.</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-white/10 rounded-xl">
                    <Eye className="h-6 w-6 text-orange-300 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-orange-300 mb-2">Transparentnost</h4>
                      <p className="text-gray-300 leading-relaxed">Ukazujeme vše, co tvoříme.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-6 bg-white/10 rounded-xl">
                    <Rocket className="h-6 w-6 text-red-300 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-300 mb-2">Lidský leadership</h4>
                      <p className="text-gray-300 leading-relaxed">Technologie je jen odraz naší energie.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Kam jdeme */}
            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-agent-purple rounded-xl flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Kam jdeme</h2>
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto space-y-8">
                {/* 2025 vision */}
                <div className="bg-gray-50 border border-gray-200 p-8 rounded-xl text-center">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <span className="text-3xl font-bold text-agent-purple">2025</span>
                    <Rocket className="h-6 w-6 text-agent-purple" />
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Chceme být <span className="font-bold text-gray-900">nejvlivnější AI hnutí v Česku</span> – 
                    ne skrze objem, ale skrze kvalitu vztahu mezi lidmi, AI a prací.
                  </p>
                </div>
                
                {/* Vision text */}
                <div className="text-center space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Naší vizí je, aby každý podnikatel, tvůrce nebo tým měl vlastní AI systém, 
                    který mu pomáhá být <span className="font-semibold text-gray-900">přítomnější, výkonnější a více v souladu se sebou.</span>
                  </p>
                  <p className="text-gray-600">
                    A později i globálně: <span className="font-semibold text-gray-800">český model, který má duši a ostrost.</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Kdo je MAI pro */}
            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-agent-blue rounded-xl flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Kdo je MAI pro</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                    <ArrowRight className="h-5 w-5 text-agent-blue flex-shrink-0" />
                    <p className="text-gray-700">Pro ty, kdo chtějí <span className="font-semibold text-gray-900">tvořit s energií</span>, ne v chaosu.</p>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                    <ArrowRight className="h-5 w-5 text-agent-purple flex-shrink-0" />
                    <p className="text-gray-700">Pro ty, kdo chtějí <span className="font-semibold text-gray-900">automatizovat</span>, ale neztratit lidskost.</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                    <ArrowRight className="h-5 w-5 text-agent-orange flex-shrink-0" />
                    <p className="text-gray-700">Pro ty, kdo cítí, že AI není <span className="font-semibold text-gray-900">hrozba – ale páka</span>.</p>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                    <ArrowRight className="h-5 w-5 text-agent-red flex-shrink-0" />
                    <p className="text-gray-700">Pro ty, kdo chtějí <span className="font-semibold text-gray-900">vést, ne následovat</span>.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Závěr */}
            <section className="bg-gray-900 text-white rounded-2xl p-12 shadow-sm text-center">
              <div className="max-w-3xl mx-auto space-y-8">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-agent-purple rounded-xl flex items-center justify-center">
                    <Eye className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Závěrem</h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-3xl font-light leading-relaxed text-gray-100">
                    MAI není produkt.
                  </p>
                  <p className="text-3xl font-bold leading-relaxed text-white">
                    MAI je způsob, jak myslet, tvořit a žít v éře AI.
                  </p>
                  
                  <div className="pt-6">
                    <Button 
                      variant="gradient" 
                      size="lg" 
                      className="text-lg px-8 py-3 rounded-full"
                      onClick={() => window.location.href = '/'}
                    >
                      Objevte naše AI agenty
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </div>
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
