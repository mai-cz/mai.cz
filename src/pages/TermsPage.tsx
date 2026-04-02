import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Shield, AlertTriangle, Users, Brain } from 'lucide-react';

const TermsPage = () => {
  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/30">
      <Navbar />
      <main className="container px-4 py-12 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm mb-6 border border-gray-200/50 dark:border-gray-800/50">
              <span className="text-base">📄</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Právní dokumenty</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-foreground">Podmínky použití</h1>
            <p className="text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
              Tyto podmínky upravují použití platformy Mai.cz a souvisejících služeb umělé inteligence.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">1. Základní ustanovení</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>1.1 Poskytovatel služby:</strong> Mai.cz, s.r.o., IČO: [doplnit], se sídlem Praha, Česká republika
                  </p>
                  <p>
                    <strong>1.2 Předmět:</strong> Tyto Všeobecné obchodní podmínky (dále jen "VOP") upravují práva a povinnosti při používání platformy Mai.cz a souvisejících služeb umělé inteligence.
                  </p>
                  <p>
                    <strong>1.3 Platnost:</strong> Registrací na platformě nebo prvním použitím služeb vyjadřujete souhlas s těmito podmínkami. Pokud nesouhlasíte, platformu nepoužívejte.
                  </p>
                  <p>
                    <strong>1.4 Aktualizace:</strong> Vyhrazujeme si právo tyto podmínky kdykoliv změnit. O změnách budeme informovat prostřednictvím platformy nebo e-mailem.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="h-6 w-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-900">2. Využití AI modelů a zpracování dat</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>2.1 Souhlas se zpracováním:</strong> Registrací na platformě udělujete výslovný souhlas ke zpracování vašich dat prostřednictvím AI modelů za účelem poskytování a zlepšování služeb.
                  </p>
                  <p>
                    <strong>2.2 Rozsah zpracování:</strong> Vaše data mohou být využita pro:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Personalizaci služeb a obsahů</li>
                    <li>Analýzu uživatelského chování pro zlepšení funkcionalit</li>
                    <li>Trénování a optimalizaci AI modelů</li>
                    <li>Generování insights a statistik</li>
                    <li>Vývoj nových funkcí a služeb</li>
                  </ul>
                  <p>
                    <strong>2.3 Bezpečnost:</strong> Implementujeme přiměřená technická a organizační opatření k ochraně vašich dat v souladu s GDPR.
                  </p>
                  <p>
                    <strong>2.4 Vaše práva:</strong> Máte právo na přístup, opravu, výmaz či přenositelnost svých dat. Kontaktujte nás na agent@mai.cz.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-6 w-6 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">3. Povinnosti uživatele</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>3.1 Zodpovědnost za obsah:</strong> Jste plně odpovědní za veškerý obsah, který na platformě sdílíte nebo generujete.
                  </p>
                  <p>
                    <strong>3.2 Zakázané použití:</strong> Platformu nesmíte používat k:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Porušování zákonů ČR a EU</li>
                    <li>Generování škodlivého, diskriminačního nebo nepravdivého obsahu</li>
                    <li>Narušování fungování platformy nebo bezpečnosti</li>
                    <li>Porušování práv třetích stran</li>
                    <li>Komerčním využitím bez souhlasu</li>
                  </ul>
                  <p>
                    <strong>3.3 Bezpečnost účtu:</strong> Jste odpovědní za ochranu přístupových údajů a veškerou aktivitu na vašem účtu.
                  </p>
                  <p>
                    <strong>3.4 Věk uživatele:</strong> Služby jsou dostupné osobám starším 16 let. Mladší uživatelé potřebují souhlas zákonného zástupce.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-orange-600" />
                  <h2 className="text-2xl font-bold text-gray-900">4. Vyloučení odpovědnosti</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>4.1 Služby "tak jak jsou":</strong> Služby poskytujeme v jejich aktuálním stavu bez záruky funkčnosti, přesnosti nebo vhodnosti pro konkrétní účel.
                  </p>
                  <p>
                    <strong>4.2 AI výstupy:</strong> AI generované obsahy mohou obsahovat nepřesnosti. Uživatel je odpovědný za ověření a použití těchto výstupů.
                  </p>
                  <p>
                    <strong>4.3 Omezení odpovědnosti:</strong> Náš maximální závazek za škody nepřesáhne částku, kterou jste za služby zaplatili v posledních 12 měsících.
                  </p>
                  <p>
                    <strong>4.4 Nepřímé škody:</strong> Neneseme odpovědnost za nepřímé škody, ztrátu zisku, dat nebo příležitostí.
                  </p>
                  <p>
                    <strong>4.5 Třetí strany:</strong> Nejsme odpovědní za služby třetích stran integrované do platformy.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Další ustanovení</h2>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>5.1 Ukončení služeb:</strong> Můžeme ukončit poskytování služeb nebo váš účet při porušení těchto podmínek.
                  </p>
                  <p>
                    <strong>5.2 Duševní vlastnictví:</strong> Veškerá práva k platformě zůstávají naše. Výstupy AI můžete používat v souladu s těmito podmínkami.
                  </p>
                  <p>
                    <strong>5.3 Rozhodné právo:</strong> Tyto podmínky se řídí právem České republiky.
                  </p>
                  <p>
                    <strong>5.4 Řešení sporů:</strong> Spory budou řešeny smírnou cestou, případně u věcně příslušného soudu v Praze.
                  </p>
                  <p>
                    <strong>5.5 Kontakt:</strong> Pro otázky kontaktujte agent@mai.cz nebo +420 771 110 568.
                  </p>
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>Datum účinnosti:</strong> {new Date().toLocaleDateString('cs-CZ')}<br />
                    <strong>Verze:</strong> 1.0
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsPage; 