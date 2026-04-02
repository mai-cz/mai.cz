import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Cookie, Settings, Shield, BarChart3, Users, Globe, Zap } from 'lucide-react';

const CookiesPage = () => {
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
              <span className="text-base">🍪</span>
              <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Cookie Policy</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-foreground">Zásady použití cookies</h1>
            <p className="text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
              Informace o tom, jak používáme cookies a podobné technologie na platformě Mai.cz pro zajištění nejlepšího uživatelského zážitku.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Cookie className="h-6 w-6 text-orange-600" />
                  <h2 className="text-2xl font-bold text-gray-900">1. Co jsou cookies</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Cookies</strong> jsou malé textové soubory, které se ukládají do vašeho zařízení (počítač, tablet, smartphone) 
                    při návštěvě webových stránek. Umožňují nám rozpoznat vaše zařízení a zapamatovat si vaše preference.
                  </p>
                  <p>
                    <strong>Podobné technologie</strong> zahrnují také web beacons, pixel tagy, local storage a session storage, 
                    které slouží podobným účelům jako cookies.
                  </p>
                  <p>
                    Používáme cookies v souladu se směrnicí ePrivacy 2009/136/ES a platnými českými zákony.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">2. Typy cookies, které používáme</h2>
                </div>
                
                <div className="space-y-6 text-gray-700">
                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="text-lg font-semibold mb-2 text-green-700">2.1 Nezbytné cookies</h3>
                    <p className="text-sm mb-2"><strong>Účel:</strong> Zajištění základní funkčnosti platformy</p>
                    <p className="text-sm mb-2"><strong>Doba uchovávání:</strong> Session nebo 1 rok</p>
                    <p className="text-sm"><strong>Souhlas:</strong> Nevyžadován (technická nutnost)</p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm">
                      <li>Správa přihlášení a autentifikace</li>
                      <li>Bezpečnostní tokeny a CSRF ochrana</li>
                      <li>Základní nastavení jazyka a regionu</li>
                      <li>Košík a dočasné uložení dat</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="text-lg font-semibold mb-2 text-blue-700">2.2 Funkční cookies</h3>
                    <p className="text-sm mb-2"><strong>Účel:</strong> Zapamatování vašich preferencí</p>
                    <p className="text-sm mb-2"><strong>Doba uchovávání:</strong> 30 dní až 2 roky</p>
                    <p className="text-sm"><strong>Souhlas:</strong> Vyžadován</p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm">
                      <li>Uživatelské preference a nastavení</li>
                      <li>Téma rozhraní (světlé/tmavé)</li>
                      <li>Personalizace dashboardu</li>
                      <li>Historie vyhledávání a oblíbené položky</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h3 className="text-lg font-semibold mb-2 text-purple-700">2.3 Analytické cookies</h3>
                    <p className="text-sm mb-2"><strong>Účel:</strong> Analýza návštěvnosti a zlepšování služeb</p>
                    <p className="text-sm mb-2"><strong>Doba uchovávání:</strong> 26 měsíců</p>
                    <p className="text-sm"><strong>Souhlas:</strong> Vyžadován</p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm">
                      <li>Google Analytics (anonymizované IP)</li>
                      <li>Statistiky používání funkcí</li>
                      <li>Měření výkonu a chyb</li>
                      <li>A/B testování nových funkcí</li>
                    </ul>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h3 className="text-lg font-semibold mb-2 text-orange-700">2.4 Marketingové cookies</h3>
                    <p className="text-sm mb-2"><strong>Účel:</strong> Personalizované reklamy a sledování konverzí</p>
                    <p className="text-sm mb-2"><strong>Doba uchovávání:</strong> 90 dní až 2 roky</p>
                    <p className="text-sm"><strong>Souhlas:</strong> Vyžadován</p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm">
                      <li>Cílená reklama na sociálních sítích</li>
                      <li>Remarketing a retargeting</li>
                      <li>Měření efektivity reklamních kampaní</li>
                      <li>Sledování konverzí a ROI</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="h-6 w-6 text-indigo-600" />
                  <h2 className="text-2xl font-bold text-gray-900">3. Cookies třetích stran</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>Některé cookies pocházejí od externích služeb, které integrujeme:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Google Analytics</h4>
                      <p className="text-sm text-gray-600">Analýza návštěvnosti a chování uživatelů</p>
                      <p className="text-xs text-gray-500 mt-1">_ga, _gid, _gat</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">YouTube</h4>
                      <p className="text-sm text-gray-600">Vložená videa a jejich přehrávání</p>
                      <p className="text-xs text-gray-500 mt-1">VISITOR_INFO1_LIVE, YSC</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">LinkedIn</h4>
                      <p className="text-sm text-gray-600">Sledování konverzí a cílená reklama</p>
                      <p className="text-xs text-gray-500 mt-1">li_gc, lidc, bcookie</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Supabase</h4>
                      <p className="text-sm text-gray-600">Autentifikace a správa uživatelských session</p>
                      <p className="text-xs text-gray-500 mt-1">sb-access-token, sb-refresh-token</p>
                    </div>
                  </div>
                  
                  <p className="text-sm bg-blue-50 p-4 rounded-lg border border-blue-200 text-blue-800">
                    <strong>Poznámka:</strong> Cookies třetích stran se řídí zásadami ochrany soukromí příslušných poskytovatelů. 
                    Doporučujeme seznámit se s jejich pravidly.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-6 w-6 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">4. Správa souhlasu</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Váš souhlas:</strong> Při první návštěvě našich stránek se zobrazí cookie banner, 
                    kde můžete vybrat, které kategorie cookies chcete povolit.
                  </p>
                  
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-3">Možnosti správy cookies</h3>
                    <ul className="space-y-2 text-sm text-green-700">
                      <li><strong>✓ Akceptovat vše</strong> - Povolí všechny kategorie cookies</li>
                      <li><strong>✓ Pouze nezbytné</strong> - Povolí pouze technicky nutné cookies</li>
                      <li><strong>✓ Vlastní nastavení</strong> - Individuální výběr kategorií</li>
                      <li><strong>✓ Změna preferencí</strong> - Kdykoliv v nastavení účtu</li>
                    </ul>
                  </div>
                  
                  <p>
                    <strong>Odvolání souhlasu:</strong> Svůj souhlas můžete kdykoliv odvolat v nastavení svého účtu 
                    nebo vymazáním cookies ve vašem prohlížeči.
                  </p>
                  
                  <p>
                    <strong>Dopad odmítnutí:</strong> Odmítnutí nepovinných cookies může ovlivnit funkčnost některých 
                    funkcí, jako je personalizace nebo analytické vyhodnocování.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="h-6 w-6 text-yellow-600" />
                  <h2 className="text-2xl font-bold text-gray-900">5. Jak spravovat cookies v prohlížeči</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>Cookies můžete spravovat také přímo ve vašem webovém prohlížeči:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Google Chrome</h4>
                      <p className="text-sm text-gray-600">Nastavení → Ochrana soukromí a zabezpečení → Cookies a další data webů</p>
                    </div>
                    
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Mozilla Firefox</h4>
                      <p className="text-sm text-gray-600">Možnosti → Soukromí a zabezpečení → Cookies a data stránek</p>
                    </div>
                    
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Safari</h4>
                      <p className="text-sm text-gray-600">Předvolby → Soukromí → Spravovat data webových stránek</p>
                    </div>
                    
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Microsoft Edge</h4>
                      <p className="text-sm text-gray-600">Nastavení → Cookies a oprávnění webu → Správa a mazání cookies</p>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-800">
                      <strong>Upozornění:</strong> Deaktivace nebo smazání cookies může způsobit, 
                      že některé funkce webu nebudou fungovat správně.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">6. Cookies a AI platforma</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Specifické použití pro AI služby:</strong>
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li><strong>Personalizace AI odpovědí</strong> - ukládání kontextu konverzací</li>
                    <li><strong>Optimalizace modelů</strong> - anonymní data o kvalitě odpovědí</li>
                    <li><strong>Bezpečnost</strong> - detekce neobvyklého chování a ochrana před zneužitím</li>
                    <li><strong>Výkonnost</strong> - cache pro rychlejší načítání AI výstupů</li>
                  </ul>
                  
                  <p>
                    <strong>Ochrana soukromí:</strong> Osobní data z AI konverzací jsou zpracovávána 
                    v souladu s našimi zásadami ochrany soukromí a nejsou sdílena s reklamními sítěmi.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-6 w-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-900">7. Kontakt a další informace</h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Otázky ohledně cookies:</strong> Pokud máte jakékoliv dotazy k našemu používání cookies, 
                    kontaktujte nás na agent@mai.cz nebo +420 771 110 568.
                  </p>
                  
                  <p>
                    <strong>Více informací:</strong> Podrobnosti o zpracování osobních údajů najdete v našich 
                    <a href="/soukromi" className="text-blue-600 hover:text-blue-800 underline">Zásadách ochrany soukromí</a>.
                  </p>
                  
                  <p>
                    <strong>Právní rámec:</strong> Tyto zásady jsou v souladu se směrnicí ePrivacy 2009/136/ES, 
                    GDPR a českým zákonem č. 110/2019 Sb. o zpracování osobních údajů.
                  </p>
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>Datum účinnosti:</strong> {new Date().toLocaleDateString('cs-CZ')}<br />
                    <strong>Verze:</strong> 1.0<br />
                    <strong>Poslední aktualizace:</strong> {new Date().toLocaleDateString('cs-CZ')}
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

export default CookiesPage; 