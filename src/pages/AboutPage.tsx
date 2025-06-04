
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Globe, Target, Wrench, Flame, MapPin, Users, Eye, Sparkles } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>O nás - MAI.cz</title>
        <meta name="description" content="Manifest MAI - Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
            <div className="container py-20 max-w-5xl">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-4 mb-8">
                  <Globe className="h-12 w-12 text-agent-blue animate-pulse-subtle" />
                  <h1 className="text-6xl md:text-7xl font-bold text-gray-900 tracking-tight">
                    Manifest <span className="text-transparent bg-clip-text bg-gradient-to-r from-agent-purple to-agent-blue">MAI</span>
                  </h1>
                </div>
                
                {/* Main Quote */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 blur-3xl transform -skew-y-1"></div>
                  <div className="relative bg-white/80 backdrop-blur-sm p-12 rounded-3xl border border-gray-100 shadow-xl mx-auto max-w-4xl">
                    <p className="text-3xl md:text-4xl text-gray-800 font-medium leading-relaxed">
                      „Nepotřebuješ víc nástrojů.<br />
                      <span className="text-agent-purple font-semibold">Potřebuješ systém, který myslí jako ty.</span>"
                    </p>
                  </div>
                </div>
              </div>

              {/* Intro Text */}
              <div className="text-center max-w-4xl mx-auto space-y-6">
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                  Věříme, že umělá inteligence není náhradou člověka.
                </p>
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                  Je to <span className="font-semibold text-agent-blue">rozšíření jeho pozornosti, energie a záměru.</span>
                </p>
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mt-8">
                  Proto jsme vytvořili MAI — prostor, kde si každý může sestavit vlastní tým AI agentů, 
                  kteří tvoří, komunikují a rozhodují v jeho stylu.
                </p>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="container py-20 max-w-6xl space-y-32">
            
            {/* Proč MAI vzniká */}
            <section className="relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-agent-blue to-transparent"></div>
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <Target className="h-8 w-8 text-agent-blue" />
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Proč MAI vzniká</h2>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-3 h-3 bg-agent-purple rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Protože svět je <span className="font-semibold">přehlcený informacemi</span>, ale prázdný na smysl.
                    </p>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-3 h-3 bg-agent-blue rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Protože tvůrci a podnikatelé tráví čas u <span className="font-semibold">hasičských emailů</span> místo budování vize.
                    </p>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-3 h-3 bg-agent-orange rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Protože AI může být hluk… anebo může být <span className="font-semibold text-agent-purple">filter reality laděný na tvé vlastní vědomí.</span>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Co je MAI */}
            <section className="relative">
              <div className="absolute top-0 right-1/4 w-24 h-24 bg-gradient-to-br from-agent-purple/20 to-agent-blue/20 rounded-full blur-xl"></div>
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1 space-y-8">
                  <div className="bg-gradient-to-br from-purple-50/50 to-blue-50/50 p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-4">
                      <Sparkles className="h-6 w-6 text-agent-purple" />
                      <h3 className="text-2xl font-bold text-gray-900">Platforma</h3>
                    </div>
                    <p className="text-lg text-gray-700">
                      Kde si postavíš a upravíš vlastní AI agenty – od novinářů, přes obchodníky až po systémové asistenty.
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50/50 to-green-50/50 p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-4">
                      <Users className="h-6 w-6 text-agent-blue" />
                      <h3 className="text-2xl font-bold text-gray-900">Komunita</h3>
                    </div>
                    <p className="text-lg text-gray-700">
                      Lidí, kteří chtějí tvořit vědoměji, rychleji a pravdivěji.
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50/50 to-red-50/50 p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-4">
                      <Target className="h-6 w-6 text-agent-orange" />
                      <h3 className="text-2xl font-bold text-gray-900">Obsah</h3>
                    </div>
                    <p className="text-lg text-gray-700">
                      A vzdělávání, které neprodává hype, ale vede zkušeností.
                    </p>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="flex items-center gap-4 mb-8">
                    <Wrench className="h-8 w-8 text-agent-purple" />
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Co je MAI</h2>
                  </div>
                </div>
              </div>
            </section>

            {/* Čemu věříme */}
            <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-agent-orange/30 to-agent-red/30 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-agent-purple/30 to-agent-blue/30 rounded-full blur-2xl"></div>
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-12">
                  <Flame className="h-10 w-10 text-agent-orange" />
                  <h2 className="text-4xl md:text-5xl font-bold">Čemu věříme</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <p className="text-xl leading-relaxed">
                      Věříme v <span className="font-semibold text-agent-blue">praktický klid</span> – agenti mají sloužit, ne zahlcovat.
                    </p>
                    <p className="text-xl leading-relaxed">
                      Věříme ve <span className="font-semibold text-agent-purple">vlastní styl</span> – tvůj AI tým má mluvit a jednat jako ty.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <p className="text-xl leading-relaxed">
                      Věříme v <span className="font-semibold text-agent-orange">transparentnost</span> – ukazujeme vše, co tvoříme.
                    </p>
                    <p className="text-xl leading-relaxed">
                      Věříme v <span className="font-semibold text-green-400">lidský leadership</span> – technologie je jen odraz naší energie.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Kam jdeme */}
            <section className="text-center">
              <div className="flex items-center justify-center gap-4 mb-12">
                <MapPin className="h-8 w-8 text-green-600" />
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Kam jdeme</h2>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-12">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 p-10 rounded-3xl">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">2025</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Chceme být <span className="font-semibold text-green-600">nejvlivnější AI hnutí v Česku</span> – 
                    ne skrze objem, ale skrze kvalitu vztahu mezi lidmi, AI a prací.
                  </p>
                </div>
                
                <div className="text-2xl text-gray-700 leading-relaxed">
                  <p className="mb-6">
                    Naší vizí je, aby každý podnikatel, tvůrce nebo tým měl vlastní AI systém, 
                    který mu pomáhá být <span className="font-semibold text-agent-blue">přítomnější, výkonnější a více v souladu se sebou.</span>
                  </p>
                  <p className="text-xl text-gray-600">
                    A později i globálně: <span className="font-semibold">český model, který má duši a ostrost.</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Kdo je MAI pro */}
            <section>
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-4 mb-8">
                  <Users className="h-8 w-8 text-indigo-600" />
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Kdo je MAI pro</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 bg-gradient-to-r from-agent-purple to-agent-blue rounded-full"></div>
                    <p className="text-xl text-gray-700">Pro ty, kdo chtějí <span className="font-semibold">tvořit s energií</span>, ne v chaosu.</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 bg-gradient-to-r from-agent-blue to-green-500 rounded-full"></div>
                    <p className="text-xl text-gray-700">Pro ty, kdo chtějí <span className="font-semibold">automatizovat</span>, ale neztratit lidskost.</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 bg-gradient-to-r from-agent-orange to-agent-red rounded-full"></div>
                    <p className="text-xl text-gray-700">Pro ty, kdo cítí, že AI není <span className="font-semibold">hrozba – ale páka</span>.</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full"></div>
                    <p className="text-xl text-gray-700">Pro ty, kdo chtějí <span className="font-semibold">vést, ne následovat</span>.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Závěr */}
            <section className="text-center py-20">
              <div className="flex items-center justify-center gap-4 mb-12">
                <Eye className="h-8 w-8 text-gray-600" />
                <h2 className="text-3xl font-bold text-gray-900">Závěrem</h2>
              </div>
              
              <div className="relative max-w-3xl mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-agent-purple/5 via-agent-blue/5 to-agent-orange/5 blur-3xl rounded-3xl"></div>
                <div className="relative bg-gray-900 text-white p-16 rounded-3xl">
                  <p className="text-3xl md:text-4xl leading-relaxed mb-6">
                    MAI není produkt.
                  </p>
                  <p className="text-3xl md:text-4xl leading-relaxed">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-agent-purple via-agent-blue to-agent-orange font-bold">
                      MAI je způsob, jak myslet, tvořit a žít v éře AI.
                    </span>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
