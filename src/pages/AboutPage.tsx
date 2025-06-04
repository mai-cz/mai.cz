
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
          <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-6 py-24 max-w-4xl">
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-4 mb-10">
                  <Globe className="h-10 w-10 text-slate-600" />
                  <h1 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight">
                    Manifest <span className="font-medium text-slate-700">MAI</span>
                  </h1>
                </div>
                
                {/* Main Quote */}
                <div className="relative mb-16">
                  <div className="bg-slate-50 border border-slate-200 p-10 md:p-12 rounded-2xl mx-auto max-w-3xl">
                    <p className="text-2xl md:text-3xl text-gray-800 font-light leading-relaxed">
                      „Nepotřebuješ víc nástrojů.<br />
                      <span className="font-medium text-slate-700">Potřebuješ systém, který myslí jako ty.</span>"
                    </p>
                  </div>
                </div>

                {/* Intro Text */}
                <div className="space-y-6 max-w-3xl mx-auto">
                  <p className="text-xl text-gray-700 leading-relaxed font-light">
                    Věříme, že umělá inteligence není náhradou člověka.
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Je to <span className="font-medium text-slate-700">rozšíření jeho pozornosti, energie a záměru.</span>
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mt-8">
                    Proto jsme vytvořili MAI — prostor, kde si každý může sestavit vlastní tým AI agentů, 
                    kteří tvoří, komunikují a rozhodují v jeho stylu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="container mx-auto px-6 py-20 max-w-5xl space-y-24">
            
            {/* Proč MAI vzniká */}
            <section className="grid md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="h-6 w-6 text-slate-600" />
                  <h2 className="text-3xl font-light text-gray-900">Proč MAI vzniká</h2>
                </div>
              </div>
              <div className="md:col-span-8 space-y-8">
                <div className="border-l-2 border-slate-200 pl-8">
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Protože svět je <span className="font-medium">přehlcený informacemi</span>, ale prázdný na smysl.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Protože tvůrci a podnikatelé tráví čas u <span className="font-medium">hasičských emailů</span> místo budování vize.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Protože AI může být hluk… anebo může být <span className="font-medium text-slate-700">filter reality laděný na tvé vlastní vědomí.</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Co je MAI */}
            <section className="grid md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-8 order-2 md:order-1">
                <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-5 w-5 text-slate-600" />
                      <h3 className="text-lg font-medium text-gray-900">Platforma</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Kde si postavíš a upravíš vlastní AI agenty – od novinářů, přes obchodníky až po systémové asistenty.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-5 w-5 text-slate-600" />
                      <h3 className="text-lg font-medium text-gray-900">Komunita</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Lidí, kteří chtějí tvořit vědoměji, rychleji a pravdivěji.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="h-5 w-5 text-slate-600" />
                      <h3 className="text-lg font-medium text-gray-900">Obsah</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      A vzdělávání, které neprodává hype, ale vede zkušeností.
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4 order-1 md:order-2">
                <div className="flex items-center gap-3 mb-6">
                  <Wrench className="h-6 w-6 text-slate-600" />
                  <h2 className="text-3xl font-light text-gray-900">Co je MAI</h2>
                </div>
              </div>
            </section>

            {/* Čemu věříme */}
            <section className="bg-gray-900 text-white rounded-2xl p-12 md:p-16 relative overflow-hidden mx-auto">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-600/30 to-slate-700/30 rounded-full blur-3xl"></div>
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-12">
                  <Flame className="h-6 w-6 text-slate-300" />
                  <h2 className="text-3xl font-light">Čemu věříme</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 text-lg leading-relaxed">
                  <div className="space-y-6">
                    <p>Věříme v <span className="font-medium text-slate-200">praktický klid</span> – agenti mají sloužit, ne zahlcovat.</p>
                    <p>Věříme ve <span className="font-medium text-slate-200">vlastní styl</span> – tvůj AI tým má mluvit a jednat jako ty.</p>
                  </div>
                  <div className="space-y-6">
                    <p>Věříme v <span className="font-medium text-slate-200">transparentnost</span> – ukazujeme vše, co tvoříme.</p>
                    <p>Věříme v <span className="font-medium text-slate-200">lidský leadership</span> – technologie je jen odraz naší energie.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Kam jdeme */}
            <section className="text-center">
              <div className="flex items-center justify-center gap-3 mb-12">
                <MapPin className="h-6 w-6 text-slate-600" />
                <h2 className="text-3xl font-light text-gray-900">Kam jdeme</h2>
              </div>
              
              <div className="max-w-3xl mx-auto space-y-12">
                <div className="bg-slate-50 border border-slate-200 p-10 rounded-2xl">
                  <h3 className="text-2xl font-medium text-gray-900 mb-6">2025</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Chceme být <span className="font-medium text-slate-700">nejvlivnější AI hnutí v Česku</span> – 
                    ne skrze objem, ale skrze kvalitu vztahu mezi lidmi, AI a prací.
                  </p>
                </div>
                
                <div className="text-lg text-gray-700 leading-relaxed space-y-6">
                  <p>
                    Naší vizí je, aby každý podnikatel, tvůrce nebo tým měl vlastní AI systém, 
                    který mu pomáhá být <span className="font-medium text-slate-700">přítomnější, výkonnější a více v souladu se sebou.</span>
                  </p>
                  <p className="text-base text-gray-600">
                    A později i globálně: <span className="font-medium">český model, který má duši a ostrost.</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Kdo je MAI pro */}
            <section>
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Users className="h-6 w-6 text-slate-600" />
                  <h2 className="text-3xl font-light text-gray-900">Kdo je MAI pro</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">Pro ty, kdo chtějí <span className="font-medium">tvořit s energií</span>, ne v chaosu.</p>
                  <p className="text-lg text-gray-700 leading-relaxed">Pro ty, kdo chtějí <span className="font-medium">automatizovat</span>, ale neztratit lidskost.</p>
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">Pro ty, kdo cítí, že AI není <span className="font-medium">hrozba – ale páka</span>.</p>
                  <p className="text-lg text-gray-700 leading-relaxed">Pro ty, kdo chtějí <span className="font-medium">vést, ne následovat</span>.</p>
                </div>
              </div>
            </section>

            {/* Závěr */}
            <section className="text-center py-16">
              <div className="flex items-center justify-center gap-3 mb-12">
                <Eye className="h-6 w-6 text-slate-600" />
                <h2 className="text-2xl font-light text-gray-900">Závěrem</h2>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <div className="bg-gray-900 text-white p-12 rounded-2xl">
                  <p className="text-2xl md:text-3xl font-light leading-relaxed mb-4">
                    MAI není produkt.
                  </p>
                  <p className="text-2xl md:text-3xl font-medium leading-relaxed text-slate-200">
                    MAI je způsob, jak myslet, tvořit a žít v éře AI.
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
