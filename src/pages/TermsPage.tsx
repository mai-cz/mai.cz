import React from 'react';
import LayoutWrapper from '@/components/LayoutWrapper';
import { Shield, AlertTriangle, Users, Brain, FileText, Scale, Gavel, Lock, CheckCircle2, XCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';

const TermsPage = () => {
  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Podmínky použití – Transparentní pravidla pro bezpečné využití AI | MAI.cz</title>
        <meta name="description" content="Jasné a srozumitelné podmínky používání platformy MAI.cz. Ochrana vašich práv, transparentní zpracování dat a bezpečné využití AI služeb v souladu s EU legislativou." />
        <meta property="og:title" content="Podmínky použití – Transparentní pravidla pro bezpečné využití AI | MAI.cz" />
        <meta property="og:description" content="Jasné a srozumitelné podmínky používání platformy MAI.cz. Ochrana vašich práv, transparentní zpracování dat a bezpečné využití AI služeb v souladu s EU legislativou." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/podminky-pouziti" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      
      <LayoutWrapper>
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
          <main className="flex-grow">
            {/* Hero Section */}
            <section className="bg-transparent py-16 sm:py-20 md:py-24 relative overflow-hidden">
              {/* Subtle grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.024)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
              
              {/* Subtle radial gradient for depth */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
              
              <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-6">
                    <span className="text-base">📋</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">EU Compliant</span>
                  </div>
                  
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white mb-5 leading-[1.1] tracking-[-0.03em]">
                    Podmínky použití
                  </h1>
                  
                  <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal max-w-2xl mx-auto mb-4">
                    Transparentní pravidla pro bezpečné využití AI platformy v souladu s právem EU
                  </p>
                  
                  <p className="text-[13px] text-gray-500 dark:text-gray-500">
                    Poslední aktualizace: 3. dubna 2026
                  </p>
                </div>
              </div>
            </section>

            {/* Content Sections */}
            <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20">
              <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Section 1: Základní ustanovení */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        1. Základní ustanovení
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Identifikace poskytovatele a rozsah podmínek</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">1.1 Poskytovatel služby</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Mai Digital s.r.o.</strong>, IČO: 23980851
                      </p>
                      <ul className="mt-2 space-y-1 text-[13px]">
                        <li>• Sídlo: Školská 660/3, Nové Město (Praha 1), 110 00 Praha</li>
                        <li>• E-mail: agent@mai.cz</li>
                        <li>• Telefon: +420 777 89 69 55</li>
                        <li>• Web: https://mai.cz</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">1.2 Předmět a rozsah</h3>
                      <p>
                        Tyto <strong className="text-gray-950 dark:text-white">Všeobecné obchodní podmínky</strong> (dále jen "VOP") upravují práva a povinnosti při používání platformy MAI.cz a souvisejících služeb umělé inteligence, včetně:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4">
                        <li>✓ AI agentů pro automatizaci úkolů</li>
                        <li>✓ Rychlých funkcí (Quick Functions)</li>
                        <li>✓ Generování a analýzy obsahu</li>
                        <li>✓ Integrace s externími platformami</li>
                        <li>✓ Akademie a vzdělávacích materiálů</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">1.3 Souhlas s podmínkami</h3>
                      <p>
                        Registrací na platformě, vytvořením účtu nebo prvním použitím služeb <strong className="text-gray-950 dark:text-white">výslovně vyjadřujete souhlas</strong> s těmito podmínkami a zavazujete se je dodržovat. Pokud s podmínkami nesouhlasíte, platformu prosím nepoužívejte.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">1.4 Aktualizace podmínek</h3>
                      <p>
                        Vyhrazujeme si právo tyto podmínky kdykoliv změnit nebo aktualizovat. O <strong className="text-gray-950 dark:text-white">podstatných změnách</strong> budeme uživatele informovat:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4">
                        <li>✓ Prostřednictvím oznámení na platformě</li>
                        <li>✓ E-mailem na registrovanou adresu</li>
                        <li>✓ Minimálně 30 dní před nabytím účinnosti změn</li>
                      </ul>
                      <p className="mt-2">
                        Pokračováním v používání služeb po nabytí účinnosti změn vyjadřujete souhlas s aktualizovanými podmínkami.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">1.5 Právní rámec</h3>
                      <p>Tyto podmínky jsou v souladu s:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Nařízením EU 2016/679 (GDPR)</li>
                        <li>• Zákonem č. 110/2019 Sb. o zpracování osobních údajů</li>
                        <li>• Zákonem č. 89/2012 Sb., občanský zákoník</li>
                        <li>• Nařízením EU 2024/1689 (AI Act)</li>
                        <li>• Nařízením EU 2022/2065 (Digital Services Act)</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Section 2: AI a zpracování dat */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Brain className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        2. Využití AI systémů a zpracování dat
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Transparentní pravidla pro AI a vaše data</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">2.1 Souhlas se zpracováním AI</h3>
                      <p>
                        Registrací na platformě udělujete <strong className="text-gray-950 dark:text-white">výslovný, svobodný a informovaný souhlas</strong> ke zpracování vašich dat prostřednictvím AI modelů za účelem poskytování a zlepšování služeb. Tento souhlas můžete kdykoliv odvolat.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">2.2 Účely zpracování dat</h3>
                      <p>Vaše data zpracováváme výhradně pro tyto legitimní účely:</p>
                      <div className="mt-3 grid sm:grid-cols-2 gap-3">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Personalizace služeb a obsahu</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Zlepšování funkcionalit platformy</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Optimalizace AI modelů</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Generování analytických přehledů</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Vývoj nových funkcí</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-[13px]">Zabezpečení a prevence zneužití</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">2.3 AI systémy třetích stran</h3>
                      <p>Pro poskytování služeb využíváme tyto AI poskytovatele:</p>
                      <ul className="mt-2 space-y-2 ml-4 text-[13px]">
                        <li>• <strong className="text-gray-950 dark:text-white">OpenAI</strong> (GPT-4, GPT-4o, o1) – generování textu, analýzy</li>
                        <li>• <strong className="text-gray-950 dark:text-white">Anthropic</strong> (Claude 3.5 Sonnet) – pokročilé zpracování jazyka</li>
                        <li>• <strong className="text-gray-950 dark:text-white">Google Cloud AI</strong> (Gemini) – multimodální analýzy</li>
                      </ul>
                      <p className="mt-2">
                        Všichni poskytovatelé jsou <strong className="text-gray-950 dark:text-white">GDPR compliant</strong> a data zpracovávají v souladu s našimi pokyny a smlouvami o zpracování údajů.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">2.4 Bezpečnost a ochrana dat</h3>
                      <p>Implementujeme robustní bezpečnostní opatření:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ End-to-end šifrování komunikace (TLS 1.3)</li>
                        <li>✓ Šifrování dat v klidu (AES-256)</li>
                        <li>✓ Vícefaktorová autentizace (MFA)</li>
                        <li>✓ Pravidelné bezpečnostní audity</li>
                        <li>✓ Monitoring a detekce anomálií</li>
                        <li>✓ Řízení přístupových práv (RBAC)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">2.5 Vaše práva</h3>
                      <p>V souladu s GDPR máte právo na:</p>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Přístup k datům</strong> – získat kopii vašich osobních údajů
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Opravu</strong> – požádat o opravu nepřesných údajů
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Výmaz</strong> – požádat o smazání vašich dat ("právo být zapomenut")
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Přenositelnost</strong> – získat data ve strojově čitelném formátu
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Omezení zpracování</strong> – omezit způsob zpracování vašich dat
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Odvolání souhlasu</strong> – kdykoliv odvolat souhlas se zpracováním
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-[13px] bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg border border-blue-200 dark:border-blue-900">
                        Pro uplatnění vašich práv nás kontaktujte na <strong className="text-gray-950 dark:text-white">agent@mai.cz</strong>. Odpovíme do 30 dnů.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 3: Povinnosti uživatele */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        3. Povinnosti a odpovědnost uživatele
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Pravidla pro bezpečné a etické používání</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">3.1 Zodpovědnost za obsah</h3>
                      <p>
                        Jste <strong className="text-gray-950 dark:text-white">plně odpovědní</strong> za veškerý obsah, který na platformě zadáváte, sdílíte nebo generujete pomocí AI. To zahrnuje:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Vstupní prompty a instrukce pro AI</li>
                        <li>• Nahraná data, soubory a média</li>
                        <li>• AI generované výstupy, které dále používáte</li>
                        <li>• Komentáře a komunikaci v komunitě</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">3.2 Zakázané použití</h3>
                      <p className="mb-3">Platformu <strong className="text-gray-950 dark:text-white">nesmíte používat</strong> k následujícím účelům:</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Porušování zákonů</strong> – jakékoliv jednání v rozporu s právem ČR a EU
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Škodlivý obsah</strong> – generování násilného, diskriminačního, nenávistného nebo nepravdivého obsahu
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Dezinformace</strong> – vytváření nebo šíření záměrně zavádějících informací
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Narušování bezpečnosti</strong> – pokusy o hackování, obcházení zabezpečení nebo DDoS útoky
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Porušování práv</strong> – zásahy do autorských práv, ochranných známek nebo osobnostních práv třetích stran
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Spam a zneužití</strong> – hromadné rozesílání nevyžádaných zpráv nebo automatizované zneužívání služeb
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Neoprávněné komerční využití</strong> – reverzní inženýrství nebo konkurenční využití bez souhlasu
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">3.3 Bezpečnost účtu</h3>
                      <p>Zavazujete se:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Udržovat přihlašovací údaje v tajnosti</li>
                        <li>✓ Používat silná a jedinečná hesla</li>
                        <li>✓ Aktivovat dvoufaktorovou autentizaci (doporučeno)</li>
                        <li>✓ Neprodleně nás informovat o podezřelé aktivitě</li>
                        <li>✓ Nesdílet účet s třetími stranami</li>
                      </ul>
                      <p className="mt-2">
                        Nesete <strong className="text-gray-950 dark:text-white">plnou odpovědnost</strong> za veškerou aktivitu provedenou pod vaším účtem.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">3.4 Věk a způsobilost</h3>
                      <p>
                        Služby jsou dostupné osobám <strong className="text-gray-950 dark:text-white">starším 16 let</strong> (v souladu s GDPR). Uživatelé mladší 16 let mohou platformu používat pouze se souhlasem zákonného zástupce.
                      </p>
                      <p className="mt-2">
                        Registrací potvrzujete, že splňujete věkové požadavky a máte právní způsobilost uzavřít tuto smlouvu.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">3.5 Důsledky porušení</h3>
                      <p>V případě porušení těchto podmínek si vyhrazujeme právo:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Omezit přístup k některým funkcím</li>
                        <li>• Dočasně pozastavit váš účet</li>
                        <li>• Trvale zrušit váš účet bez náhrady</li>
                        <li>• Požadovat náhradu škody</li>
                        <li>• Postoupit věc orgánům činným v trestním řízení</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Section 4: Vyloučení odpovědnosti */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        4. Omezení odpovědnosti
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Rozsah a limity naší odpovědnosti</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.1 Služby "tak jak jsou"</h3>
                      <p>
                        Služby poskytujeme v jejich <strong className="text-gray-950 dark:text-white">aktuálním stavu</strong> ("as is") bez jakýchkoliv výslovných nebo předpokládaných záruk, včetně záruk:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Nepřetržité dostupnosti služeb</li>
                        <li>• Bezchybnosti nebo přesnosti výstupů</li>
                        <li>• Vhodnosti pro konkrétní účel</li>
                        <li>• Obchodovatelnosti</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.2 AI generované výstupy</h3>
                      <p>
                        AI generované obsahy <strong className="text-gray-950 dark:text-white">mohou obsahovat nepřesnosti, chyby nebo zastaralé informace</strong>. Uživatel je plně odpovědný za:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Ověření faktické správnosti výstupů</li>
                        <li>✓ Kontrolu právní a etické přijatelnosti</li>
                        <li>✓ Způsob použití AI výstupů</li>
                        <li>✓ Důsledky použití AI výstupů</li>
                      </ul>
                      <p className="mt-2 text-[13px] bg-orange-50 dark:bg-orange-950/30 p-3 rounded-lg border border-orange-200 dark:border-orange-900">
                        <strong className="text-gray-950 dark:text-white">Upozornění:</strong> AI výstupy nejsou právním, finančním ani zdravotnickým poradenstvím. Pro tyto účely vždy konzultujte odborníka.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.3 Omezení finanční odpovědnosti</h3>
                      <p>
                        Náš <strong className="text-gray-950 dark:text-white">maximální závazek za škody</strong> vzniklé v souvislosti s používáním služeb nepřesáhne částku, kterou jste za služby zaplatili v posledních 12 měsících, maximálně však 10 000 Kč.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.4 Vyloučení nepřímých škod</h3>
                      <p>Neneseme odpovědnost za:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Nepřímé nebo následné škody</li>
                        <li>• Ztrátu zisku nebo příjmů</li>
                        <li>• Ztrátu dat nebo informací</li>
                        <li>• Ztrátu obchodních příležitostí</li>
                        <li>• Poškození dobré pověsti</li>
                        <li>• Náklady na náhradní služby</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.5 Služby třetích stran</h3>
                      <p>
                        Nejsme odpovědní za služby, obsah nebo jednání třetích stran integrovaných do platformy (např. AI poskytovatelé, platební brány, analytické nástroje). Tyto služby se řídí vlastními podmínkami.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.6 Vyšší moc</h3>
                      <p>
                        Neneseme odpovědnost za neplnění závazků způsobené <strong className="text-gray-950 dark:text-white">vyšší mocí</strong>, včetně přírodních katastrof, kybernetických útoků, výpadků infrastruktury třetích stran nebo legislativních změn.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 5: Další ustanovení */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Scale className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        5. Závěrečná ustanovení
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Právní rámec a kontaktní informace</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.1 Ukončení služeb</h3>
                      <p>Můžeme ukončit poskytování služeb nebo váš účet v případě:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Porušení těchto podmínek</li>
                        <li>• Podezření na zneužití služeb</li>
                        <li>• Neaktivity účtu po dobu delší než 24 měsíců</li>
                        <li>• Ukončení provozu platformy (s 90denní výpovědní lhůtou)</li>
                      </ul>
                      <p className="mt-2">
                        Při ukončení máte právo na <strong className="text-gray-950 dark:text-white">export vašich dat</strong> do 30 dnů od ukončení.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.2 Duševní vlastnictví</h3>
                      <p>
                        Veškerá práva k platformě, včetně designu, kódu, ochranných známek a obsahu, zůstávají naším výhradním vlastnictvím.
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">AI výstupy:</strong> Máte právo používat AI generované výstupy pro vaše obchodní i osobní účely, pokud neporušují práva třetích stran a tyto podmínky.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.3 Rozhodné právo</h3>
                      <p>
                        Tyto podmínky se řídí <strong className="text-gray-950 dark:text-white">právem České republiky</strong> a právními předpisy Evropské unie, zejména:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Zákonem č. 89/2012 Sb., občanský zákoník</li>
                        <li>• Zákonem č. 110/2019 Sb. o zpracování osobních údajů</li>
                        <li>• Nařízením EU 2016/679 (GDPR)</li>
                        <li>• Nařízením EU 2024/1689 (AI Act)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.4 Řešení sporů</h3>
                      <p>
                        Spory budou <strong className="text-gray-950 dark:text-white">přednostně řešeny smírnou cestou</strong>. Pokud nedojde k dohodě, spory budou řešeny u věcně a místně příslušného soudu v Ostravě.
                      </p>
                      <p className="mt-2">
                        Spotřebitelé mají právo obrátit se na <strong className="text-gray-950 dark:text-white">Českou obchodní inspekci</strong> nebo využít platformu pro řešení sporů online (ODR): https://ec.europa.eu/consumers/odr
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.5 Oddělitelnost ustanovení</h3>
                      <p>
                        Pokud je některé ustanovení těchto podmínek neplatné nebo nevymahatelné, ostatní ustanovení zůstávají v plné platnosti.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.6 Kontakt</h3>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <p className="text-[13px] space-y-1">
                          <strong className="text-gray-950 dark:text-white block mb-2">Pro otázky nás kontaktujte:</strong>
                          📧 E-mail: <strong className="text-gray-950 dark:text-white">agent@mai.cz</strong><br />
                          📞 Telefon: <strong className="text-gray-950 dark:text-white">+420 777 89 69 55</strong><br />
                          🌐 Web: <strong className="text-gray-950 dark:text-white">https://mai.cz</strong><br />
                          📍 Adresa: <strong className="text-gray-950 dark:text-white">Školská 660/3, Nové Město, 110 00 Praha</strong>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                      <p className="text-[13px] text-gray-700 dark:text-gray-300">
                        <strong className="text-gray-950 dark:text-white">Datum účinnosti:</strong> 3. dubna 2026<br />
                        <strong className="text-gray-950 dark:text-white">Verze:</strong> 2.0<br />
                        <strong className="text-gray-950 dark:text-white">Poslední revize:</strong> Aktualizace v souladu s EU AI Act a DSA
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </main>
        </div>
      </LayoutWrapper>
    </>
  );
};

export default TermsPage; 