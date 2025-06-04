
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Globe, Target, Wrench, Flame, MapPin, Users, Eye } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>O nás - MAI.cz</title>
        <meta name="description" content="Manifest MAI - Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow container py-12 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Globe className="h-8 w-8 text-agent-blue" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Manifest MAI</h1>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-agent-purple">
              <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
                „Nepotřebuješ víc nástrojů. Potřebuješ systém, který myslí jako ty."
              </p>
            </div>
          </div>

          {/* Intro */}
          <div className="mb-16 text-center">
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Věříme, že umělá inteligence není náhradou člověka.<br />
              Je to rozšíření jeho pozornosti, energie a záměru.<br />
              Proto jsme vytvořili MAI — prostor, kde si každý může sestavit vlastní tým AI agentů, 
              kteří tvoří, komunikují a rozhodují v jeho stylu.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-16">
            {/* Proč MAI vzniká */}
            <section className="bg-gradient-to-br from-gray-50 to-blue-50/30 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Target className="h-6 w-6 text-agent-blue" />
                <h2 className="text-2xl font-bold text-gray-900">Proč MAI vzniká</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-agent-purple text-lg">•</span>
                  <span>Protože svět je přehlcený informacemi, ale prázdný na smysl.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-purple text-lg">•</span>
                  <span>Protože tvůrci a podnikatelé tráví čas u hasičských emailů místo budování vize.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-purple text-lg">•</span>
                  <span>Protože AI může být hluk… anebo může být filter reality laděný na tvé vlastní vědomí.</span>
                </li>
              </ul>
            </section>

            {/* Co je MAI */}
            <section className="bg-gradient-to-br from-purple-50/30 to-gray-50 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="h-6 w-6 text-agent-purple" />
                <h2 className="text-2xl font-bold text-gray-900">Co je MAI</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-agent-blue text-lg">•</span>
                  <span>Platforma, kde si postavíš a upravíš vlastní AI agenty – od novinářů, přes obchodníky až po systémové asistenty.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-blue text-lg">•</span>
                  <span>Komunita lidí, kteří chtějí tvořit vědoměji, rychleji a pravdivěji.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-blue text-lg">•</span>
                  <span>Obsah a vzdělávání, které neprodává hype, ale vede zkušeností.</span>
                </li>
              </ul>
            </section>

            {/* Čemu věříme */}
            <section className="bg-gradient-to-br from-orange-50/30 to-red-50/30 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Flame className="h-6 w-6 text-agent-orange" />
                <h2 className="text-2xl font-bold text-gray-900">Čemu věříme</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-agent-orange text-lg">•</span>
                  <span>Věříme v praktický klid – agenti mají sloužit, ne zahlcovat.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-orange text-lg">•</span>
                  <span>Věříme ve vlastní styl – tvůj AI tým má mluvit a jednat jako ty.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-orange text-lg">•</span>
                  <span>Věříme v transparentnost – ukazujeme vše, co tvoříme.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agent-orange text-lg">•</span>
                  <span>Věříme v lidský leadership – technologie je jen odraz naší energie.</span>
                </li>
              </ul>
            </section>

            {/* Kam jdeme */}
            <section className="bg-gradient-to-br from-green-50/30 to-blue-50/30 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">Kam jdeme</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-lg">•</span>
                  <span>V roce 2025 chceme být nejvlivnější AI hnutí v Česku – ne skrze objem, ale skrze kvalitu vztahu mezi lidmi, AI a prací.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-lg">•</span>
                  <span>Naší vizí je, aby každý podnikatel, tvůrce nebo tým měl vlastní AI systém, který mu pomáhá být přítomnější, výkonnější a více v souladu se sebou.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 text-lg">•</span>
                  <span>A později i globálně: český model, který má duši a ostrost.</span>
                </li>
              </ul>
            </section>

            {/* Kdo je MAI pro */}
            <section className="bg-gradient-to-br from-indigo-50/30 to-purple-50/30 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-6 w-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">Kdo je MAI pro</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 text-lg">•</span>
                  <span>Pro ty, kdo chtějí tvořit s energií, ne v chaosu.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 text-lg">•</span>
                  <span>Pro ty, kdo chtějí automatizovat, ale neztratit lidskost.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 text-lg">•</span>
                  <span>Pro ty, kdo cítí, že AI není hrozba – ale páka.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 text-lg">•</span>
                  <span>Pro ty, kdo chtějí vést, ne následovat.</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Závěr */}
          <div className="mt-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Eye className="h-6 w-6 text-gray-600" />
              <h2 className="text-2xl font-bold text-gray-900">Závěrem</h2>
            </div>
            <div className="bg-gray-900 text-white p-8 rounded-3xl">
              <p className="text-xl leading-relaxed">
                MAI není produkt.<br />
                <span className="text-agent-purple font-semibold">MAI je způsob, jak myslet, tvořit a žít v éře AI.</span>
              </p>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
