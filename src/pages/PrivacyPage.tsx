import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Eye, Database, Users, Brain, Lock, Globe, Mail } from 'lucide-react';

const PrivacyPage = () => {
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
              <span className="text-base">🛡️</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">GDPR Compliant</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-foreground">Ochrana soukromí</h1>
            <p className="text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
              Transparentní informace o tom, jak zpracováváme vaše osobní údaje v souladu s GDPR a českými zákony.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Database className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">1. Správce osobních údajů</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Správce:</strong> Mai.cz, s.r.o.<br />
                    <strong>IČO:</strong> [doplnit]<br />
                    <strong>Sídlo:</strong> Praha, Česká republika<br />
                    <strong>Kontakt:</strong> agent@mai.cz, +420 771 110 568
                  </p>
                  <p>
                    <strong>Pověřenec pro ochranu osobních údajů:</strong> agent@mai.cz
                  </p>
                  <p>
                    Toto prohlášení se vztahuje na zpracování osobních údajů v rámci platformy Mai.cz a souvisejících služeb umělé inteligence.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="h-6 w-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-900">2. Jaké údaje zpracováváme</h2>
                </div>
                
                <div className="space-y-6 text-gray-700">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">2.1 Registrační údaje</h3>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>E-mailová adresa</li>
                      <li>Jméno a příjmení</li>
                      <li>Heslo (uloženo v zašifrované podobě)</li>
                      <li>Datum registrace</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">2.2 Provozní údaje</h3>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>IP adresa a technické informace o zařízení</li>
                      <li>Údaje o používání platformy (logy, časy přihlášení)</li>
                      <li>Preference uživatele a nastavení</li>
                      <li>Historie interakcí s AI modely</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">2.3 Obsah a komunikace</h3>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Dotazy a požadavky na AI asistenty</li>
                      <li>Generované obsahy a odpovědi</li>
                      <li>Nahraná data (dokumenty, obrázky)</li>
                      <li>Zprávy a komentáře v komunitě</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="h-6 w-6 text-indigo-600" />
                  <h2 className="text-2xl font-bold text-gray-900">3. Zpracování pomocí AI modelů</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>3.1 Účel zpracování AI:</strong> Vaše data zpracováváme pomocí umělé inteligence za následujícími účely:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li><strong>Personalizace služeb</strong> - přizpůsobení obsahu a funkcí vašim potřebám</li>
                    <li><strong>Analýza chování</strong> - pochopení způsobu používání pro zlepšení platformy</li>
                    <li><strong>Optimalizace AI modelů</strong> - zdokonalování přesnosti a kvality odpovědí</li>
                    <li><strong>Detekce anomálií</strong> - ochrana před zneužitím a bezpečnostní rizika</li>
                    <li><strong>Automatické doporučení</strong> - navrhování relevantních funkcí a obsahů</li>
                  </ul>
                  
                  <p>
                    <strong>3.2 Souhlas:</strong> Registrací na platformě udělujete výslovný souhlas k tomuto zpracování v souladu s čl. 6 odst. 1 písm. a) GDPR.
                  </p>
                  
                  <p>
                    <strong>3.3 Automatizované rozhodování:</strong> AI může automaticky kategorizovat obsah nebo navrhovat akce. Máte právo na lidský zásah při důležitých rozhodnutích.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="h-6 w-6 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">4. Právní základy zpracování</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>Údaje zpracováváme na základě:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li><strong>Souhlas</strong> (čl. 6 odst. 1 písm. a GDPR) - pro AI analýzy a personalizaci</li>
                    <li><strong>Plnění smlouvy</strong> (čl. 6 odst. 1 písm. b GDPR) - pro poskytování služeb</li>
                    <li><strong>Oprávněný zájem</strong> (čl. 6 odst. 1 písm. f GDPR) - pro bezpečnost a zlepšování</li>
                    <li><strong>Právní povinnost</strong> (čl. 6 odst. 1 písm. c GDPR) - pro účetnictví a daně</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">5. Předávání údajů</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>5.1 Třetí strany:</strong> Údaje můžeme předávat pouze:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Poskytovatelům AI služeb (OpenAI, Anthropic) pro zpracování dotazů</li>
                    <li>Technickým partnerům (hosting, analytics) s adekvátní ochranou</li>
                    <li>Orgánům veřejné moci na základě právního důvodu</li>
                  </ul>
                  
                  <p>
                    <strong>5.2 Mezinárodní převody:</strong> Při předávání mimo EU zajišťujeme adekvátní ochranu prostřednictvím standardních smluvních doložek nebo rozhodnutí o adekvátnosti.
                  </p>
                  
                  <p>
                    <strong>5.3 Bez prodeje:</strong> Vaše údaje nikdy neprodáváme třetím stranám pro komerční účely.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-6 w-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-900">6. Vaše práva</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>Podle GDPR máte následující práva:</p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li><strong>Právo na přístup</strong> - informace o zpracování vašich údajů</li>
                    <li><strong>Právo na opravu</strong> - úpravu nesprávných údajů</li>
                    <li><strong>Právo na výmaz</strong> - smazání údajů při splnění podmínek</li>
                    <li><strong>Právo na omezení</strong> - pozastavení zpracování</li>
                    <li><strong>Právo na přenositelnost</strong> - export dat ve strukturovaném formátu</li>
                    <li><strong>Právo vznést námitku</strong> - zejména proti marketingovému zpracování</li>
                    <li><strong>Právo odvolat souhlas</strong> - kdykoliv bez ovlivnění již provedeného zpracování</li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">
                      <strong>Jak uplatnit práva:</strong> Kontaktujte nás na agent@mai.cz nebo přímo v nastavení účtu.
                      Odpovíme do 30 dnů.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Mail className="h-6 w-6 text-orange-600" />
                  <h2 className="text-2xl font-bold text-gray-900">7. Doba uchovávání a bezpečnost</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>7.1 Doba uchovávání:</strong>
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Registrační údaje - po dobu existence účtu + 3 roky</li>
                    <li>Provozní logy - 12 měsíců</li>
                    <li>AI interakce - 24 měsíců pro zlepšování služeb</li>
                    <li>Účetní doklady - 10 let (dle zákona o účetnictví)</li>
                  </ul>
                  
                  <p>
                    <strong>7.2 Bezpečnostní opatření:</strong>
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Šifrování dat při přenosu i ukládání</li>
                    <li>Pravidelné bezpečnostní audity</li>
                    <li>Omezený přístup pouze oprávněným osobám</li>
                    <li>Monitorování a detekce bezpečnostních incidentů</li>
                  </ul>
                  
                  <p>
                    <strong>7.3 Oznamování narušení:</strong> V případě narušení bezpečnosti vás informujeme do 72 hodin, pokud představuje vysoké riziko.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Závěrečná ustanovení</h2>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>8.1 Změny prohlášení:</strong> O významných změnách vás budeme informovat alespoň 30 dní předem.
                  </p>
                  <p>
                    <strong>8.2 Stížnosti:</strong> Máte právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.cz).
                  </p>
                  <p>
                    <strong>8.3 Kontakt:</strong> 
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800">
                      <strong>E-mail:</strong> agent@mai.cz<br />
                      <strong>Telefon:</strong> +420 771 110 568<br />
                      <strong>Poštovní adresa:</strong> Mai.cz, s.r.o., Praha, Česká republika
                    </p>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>Datum účinnosti:</strong> {new Date().toLocaleDateString('cs-CZ')}<br />
                    <strong>Verze:</strong> 1.0<br />
                    <strong>Platnost:</strong> V souladu s nařízením GDPR (EU) 2016/679 a zákonem č. 110/2019 Sb.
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

export default PrivacyPage; 