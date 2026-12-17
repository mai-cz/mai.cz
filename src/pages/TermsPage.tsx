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
        <link rel="canonical" href="https://www.mai.cz/podminky" />
        <meta property="og:title" content="Podmínky použití – Transparentní pravidla pro bezpečné využití AI | MAI.cz" />
        <meta property="og:description" content="Jasné a srozumitelné podmínky používání platformy MAI.cz. Ochrana vašich práv, transparentní zpracování dat a bezpečné využití AI služeb v souladu s EU legislativou." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/podminky" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Podmínky použití | MAI.cz" />
        <meta name="twitter:description" content="Pravidla používání AI platformy MAI.cz." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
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
                    Poslední aktualizace: 6. května 2026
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
                        <strong className="text-gray-950 dark:text-white">Mai Digital s.r.o.</strong>, IČO: 23980851, DIČ: CZ23980851
                      </p>
                      <ul className="mt-2 space-y-1 text-[13px]">
                        <li>• Sídlo: Školská 660/3, Nové Město (Praha 1), 110 00 Praha</li>
                        <li>• Datová schránka: z9qz4rx</li>
                        <li>• Zapsána v OR vedeném Městským soudem v Praze, oddíl C, vložka 436190</li>
                        <li>• E-mail: agent@mai.cz</li>
                        <li>• Telefon: +420 777 89 69 55</li>
                        <li>• Web: https://www.mai.cz</li>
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

                {/* Section 4: Platební podmínky */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Gavel className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        4. Platební podmínky a licence
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Ceník, platby a užívací práva</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.1 Cenové plány a fakturace</h3>
                      <p>
                        Služby poskytujeme ve <strong className="text-gray-950 dark:text-white">Free</strong> (zdarma) a <strong className="text-gray-950 dark:text-white">Premium</strong> (placených) verzích. Aktuální ceník je dostupný na webu.
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Ceny jsou uvedeny v CZK včetně DPH (21%)</li>
                        <li>• Placené služby jsou fakturovány měsíčně nebo ročně předem</li>
                        <li>• Platba probíhá bezpečnou platební bránou třetí strany</li>
                        <li>• Fakturu obdržíte e-mailem do 3 pracovních dnů</li>
                        <li>• Automatické prodloužení předplatného (lze vypnout v nastavení)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.2 Odstoupení od smlouvy (spotřebitelé)</h3>
                      <p>
                        Spotřebitelé mají právo odstoupit od smlouvy do <strong className="text-gray-950 dark:text-white">14 dnů</strong> od uzavření bez udání důvodu (§1829 občanského zákoníku).
                      </p>
                      <p className="mt-2 text-[13px] bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-lg border border-yellow-200 dark:border-yellow-900">
                        <strong className="text-gray-950 dark:text-white">Výjimka:</strong> Pokud začnete používat placenou službu před uplynutím 14 dní a výslovně s tím souhlasíte, ztrácíte právo na odstoupení (§1837 písm. l) občanského zákoníku).
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.3 Zrušení a vrácení peněz</h3>
                      <p>Měsíční předplatné:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Lze zrušit kdykoliv v nastavení účtu</li>
                        <li>• Zrušení nabude účinnosti ke konci aktuálního fakturačního období</li>
                        <li>• Nevracíme poměrnou část za nevyužité dny v běžícím období</li>
                      </ul>
                      <p className="mt-3">Roční předplatné:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Lze zrušit do 30 dnů s vrácením poměrné části (mimo první 14 dní)</li>
                        <li>• Po 30 dnech není možné vrácení peněz</li>
                        <li>• Služby zůstávají aktivní do konce zaplaceného období</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.4 Licence k používání služeb</h3>
                      <p>
                        Poskytujeme vám <strong className="text-gray-950 dark:text-white">nevýhradní, nepřenosnou, odvolatelnou licenci</strong> k používání platformy v souladu s těmito podmínkami a zvoleným tarifem.
                      </p>
                      <p className="mt-2">Co <strong className="text-gray-950 dark:text-white">můžete</strong>:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Používat služby pro osobní nebo komerční účely</li>
                        <li>✓ Vytvářet a ukládat AI výstupy</li>
                        <li>✓ Sdílet AI výstupy s ostatními (vaše odpovědnost)</li>
                        <li>✓ Používat API v rámci limitu vašeho tarifu</li>
                      </ul>
                      <p className="mt-2">Co <strong className="text-gray-950 dark:text-white">nesmíte</strong>:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✗ Vytvářet konkurenční AI platformu</li>
                        <li>✗ Provádět reverzní inženýrství</li>
                        <li>✗ Prodávat nebo sublicencovat přístup třetím stranám</li>
                        <li>✗ Obcházet technická omezení nebo limity</li>
                        <li>✗ Extrahovat data pro trénování vlastních AI modelů</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.5 Vlastnictví AI výstupů</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Vstupní obsah:</strong> Zůstává vaším výhradním vlastnictvím.
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">AI výstupy:</strong> Převádíme na vás všechna práva k výstupům generovaným na základě vašich vstupů, pokud:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Dodržujete tyto podmínky</li>
                        <li>• Výstupy neporušují práva třetích stran</li>
                        <li>• Máte aktivní předplatné (u placených funkcí)</li>
                      </ul>
                      <p className="mt-2 text-[13px] bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg border border-blue-200 dark:border-blue-900">
                        <strong className="text-gray-950 dark:text-white">Upozornění:</strong> AI výstupy mohou být podobné výstupům jiných uživatelů. Nemůžeme zaručit jedinečnost nebo ochrannou způsobilost obsahu.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">4.6 Změny cen</h3>
                      <p>
                        Vyhrazujeme si právo změnit ceny s <strong className="text-gray-950 dark:text-white">30denní předchozí notifikací</strong>. Změny se vztahují:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Na nové předplatné okamžitě</li>
                        <li>• Na stávající měsíční předplatné od příštího fakturačního období</li>
                        <li>• Na roční předplatné až po skončení ročního závazku</li>
                      </ul>
                      <p className="mt-2">
                        Pokud nesouhlasíte se změnou, můžete předplatné zrušit před nabytím účinnosti nové ceny.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 5: Vyloučení odpovědnosti */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        5. Omezení odpovědnosti
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Rozsah a limity naší odpovědnosti</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.1 Služby "tak jak jsou" a SLA</h3>
                      <p>
                        Služby poskytujeme v jejich <strong className="text-gray-950 dark:text-white">aktuálním stavu</strong> ("as is") s cílem dosáhnout dostupnosti <strong className="text-gray-950 dark:text-white">99,5% ročně</strong> (mimo plánovanou údržbu). Nevylučujeme však:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Dočasné výpadky kvůli údržbě (oznámíme 48 hodin předem)</li>
                        <li>• Technické problémy mimo naši kontrolu</li>
                        <li>• Omezení rychlosti nebo funkcionality při vysokém zatížení</li>
                        <li>• Možné nepřesnosti v AI výstupech</li>
                      </ul>
                      <p className="mt-2 text-[13px]">
                        Při nedosažení 99,5% dostupnosti v kalendářním měsíci máte nárok na poměrný kredit (ne finanční refundaci).
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.2 AI generované výstupy</h3>
                      <p>
                        AI generované obsahy <strong className="text-gray-950 dark:text-white">mohou obsahovat nepřesnosti, chyby, zastaralé informace nebo diskriminační bias</strong>. Uživatel je plně odpovědný za:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Ověření faktické správnosti výstupů</li>
                        <li>✓ Kontrolu právní a etické přijatelnosti</li>
                        <li>✓ Dodržení autorských práv při použití výstupů</li>
                        <li>✓ Způsob použití a důsledky použití AI výstupů</li>
                        <li>✓ Ujištění, že výstupy neporušují práva třetích stran</li>
                      </ul>
                      <p className="mt-2 text-[13px] bg-orange-50 dark:bg-orange-950/30 p-3 rounded-lg border border-orange-200 dark:border-orange-900">
                        <strong className="text-gray-950 dark:text-white">Kritické upozornění:</strong> AI výstupy nejsou právním, finančním, zdravotnickým ani daňovým poradenstvím. Pro tyto účely vždy konzultujte kvalifikovaného odborníka. Neneseme odpovědnost za rozhodnutí učiněná na základě AI výstupů.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.3 Omezení finanční odpovědnosti</h3>
                      <p>
                        V maximálním rozsahu povoleném zákonem platí:
                      </p>
                      <div className="mt-3 space-y-2 ml-4">
                        <p className="text-[13px]">
                          <strong className="text-gray-950 dark:text-white">Pro spotřebitele:</strong> Naše odpovědnost za škodu způsobenou porušením smlouvy nebo nedbalostí je omezena na vyšší z těchto částek:
                        </p>
                        <ul className="space-y-1 ml-4 text-[13px]">
                          <li>• Částka zaplacená za služby v posledních 12 měsících</li>
                          <li>• 50 000 Kč</li>
                        </ul>
                        <p className="text-[13px] mt-2">
                          <strong className="text-gray-950 dark:text-white">Pro podnikatele:</strong> Maximální náhrada je omezena na částku zaplacenou za služby v posledních 12 měsících, max. 25 000 Kč.
                        </p>
                      </div>
                      <p className="mt-2 text-[13px]">
                        Tato omezení se <strong className="text-gray-950 dark:text-white">nevztahují</strong> na škody způsobené úmyslně nebo hrubou nedbalostí, ani na újmu na zdraví.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.4 Vyloučení nepřímých škod</h3>
                      <p>V maximálním rozsahu povoleném zákonem neneseme odpovědnost za:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Nepřímé, následné nebo náhodné škody</li>
                        <li>• Ušlý zisk, ztrátu příjmů nebo obchodních příležitostí</li>
                        <li>• Ztrátu nebo poškození dat (doporučujeme zálohy)</li>
                        <li>• Poškození dobré pověsti nebo goodwillu</li>
                        <li>• Náklady na získání náhradních služeb</li>
                        <li>• Ztráty vyplývající z rozhodnutí na základě AI výstupů</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.5 Služby a obsah třetích stran</h3>
                      <p>
                        Nejsme odpovědní za služby, obsah, dostupnost nebo jednání třetích stran integrovaných do platformy:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• AI poskytovatelé (OpenAI, Anthropic, Google)</li>
                        <li>• Platební brány a procesory</li>
                        <li>• Externí API a integrace</li>
                        <li>• Odkazy na webové stránky třetích stran</li>
                      </ul>
                      <p className="mt-2 text-[13px]">
                        Tyto služby se řídí vlastními podmínkami. Doporučujeme si je přečíst.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.6 Vyšší moc a mimořádné události</h3>
                      <p>
                        Neneseme odpovědnost za neplnění závazků způsobené <strong className="text-gray-950 dark:text-white">vyšší mocí nebo mimořádnými událostmi</strong> mimo naši přiměřenou kontrolu:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Přírodní katastrofy, pandemie, válečné konflikty</li>
                        <li>• Kybernetické útoky, DDoS, ransomware</li>
                        <li>• Výpadky infrastruktury třetích stran (AWS, hosting, AI API)</li>
                        <li>• Legislativní změny, vládní nařízení, soudní příkazy</li>
                        <li>• Stávky, výluky, energetické blackouty</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">5.7 Reklamace a záruky</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Pro spotřebitele:</strong> Máte právo uplatnit reklamaci vad služby do 24 měsíců od uzavření smlouvy (§2165 občanského zákoníku). Reklamaci vyřídíme do 30 dnů.
                      </p>
                      <p className="mt-2">
                        Pokud vada znemožňuje řádné užívání služby, máte právo na:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Bezplatné odstranění vady</li>
                        <li>• Přiměřenou slevu z ceny</li>
                        <li>• Odstoupení od smlouvy (při podstatném porušení)</li>
                      </ul>
                      <p className="mt-2 text-[13px]">
                        Reklamace zasílejte na: <strong className="text-gray-950 dark:text-white">agent@mai.cz</strong>
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 6: Další ustanovení */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Scale className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        6. Závěrečná ustanovení
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Právní rámec a kontaktní informace</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.1 Ukončení služeb</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Vámi:</strong> Můžete kdykoliv zrušit účet v nastavení nebo kontaktováním podpory. Zrušení nabude účinnosti ke konci fakturačního období.
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">Námi:</strong> Můžeme ukončit nebo pozastavit váš účet v těchto případech:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Porušení těchto podmínek nebo zákona (okamžitě bez náhrady)</li>
                        <li>• Opakované podezření na zneužití služeb (po upozornění)</li>
                        <li>• Neuhrazení platby po dobu 30 dnů (pozastavení)</li>
                        <li>• Neaktivita účtu po dobu delší než 24 měsíců (s upozorněním 30 dnů předem)</li>
                        <li>• Ukončení provozu platformy (s 90denní výpovědní lhůtou a poměrným vrácením peněz)</li>
                      </ul>
                      <p className="mt-2">
                        Při ukončení máte právo na <strong className="text-gray-950 dark:text-white">export vašich dat</strong> do 30 dnů. Po této lhůtě můžeme data trvale smazat.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.2 Duševní vlastnictví</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Platforma MAI.cz:</strong> Veškerá práva k platformě, včetně zdrojového kódu, designu, uživatelského rozhraní, log, ochranných známek ("MAI", "MAI.cz"), dokumentace a marketingového obsahu, jsou naším výhradním vlastnictvím a jsou chráněny:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Autorským zákonem č. 121/2000 Sb.</li>
                        <li>• Zákonem o ochranných známkách č. 441/2003 Sb.</li>
                        <li>• Mezinárodními úmluvami (Bernská, WIPO)</li>
                      </ul>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">Váš obsah:</strong> Zachováváte si všechna práva k obsahu, který na platformu nahrajete. Poskytujete nám pouze omezenou licenci k jeho zpracování za účelem poskytování služeb.
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">AI výstupy:</strong> Převádíme na vás všechna práva k AI generovaným výstupům vytvořeným na základě vašich vstupů, pokud:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Dodržujete tyto podmínky</li>
                        <li>✓ Máte aktivní předplatné (u placených funkcí)</li>
                        <li>✓ Výstupy neporušují práva třetích stran</li>
                      </ul>
                      <p className="mt-2 text-[13px] bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-lg border border-yellow-200 dark:border-yellow-900">
                        <strong className="text-gray-950 dark:text-white">Upozornění k AI výstupům:</strong> AI může generovat podobný obsah pro různé uživatele. Nemůžeme zaručit jedinečnost, originalitu ani právní ochrannou způsobilost AI výstupů. Za ověření a právní ochranu výstupů odpovídáte vy.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.3 Rozhodné právo a jurisdikce</h3>
                      <p>
                        Tyto podmínky se řídí a vykládají v souladu s <strong className="text-gray-950 dark:text-white">právním řádem České republiky</strong> a právními předpisy Evropské unie, zejména:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Zákonem č. 89/2012 Sb., občanský zákoník</li>
                        <li>• Zákonem č. 121/2000 Sb., autorský zákon</li>
                        <li>• Zákonem č. 110/2019 Sb. o zpracování osobních údajů</li>
                        <li>• Nařízením EU 2016/679 (GDPR)</li>
                        <li>• Nařízením EU 2024/1689 (AI Act)</li>
                        <li>• Nařízením EU 2022/2065 (Digital Services Act)</li>
                        <li>• Směrnicí 2011/83/EU (spotřebitelská práva)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.4 Řešení sporů</h3>
                      <p>
                        Vyzываme k <strong className="text-gray-950 dark:text-white">přednostnímu řešení sporů smírnou cestou</strong>. Pokud nedojde k dohodě do 30 dnů:
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">Pro podnikatele:</strong> Věcně a místně příslušný soud v Praze.
                      </p>
                      <p className="mt-2">
                        <strong className="text-gray-950 dark:text-white">Pro spotřebitele:</strong> Máte právo obrátit se na:
                      </p>
                      <ul className="mt-2 space-y-2 ml-4 text-[13px]">
                        <li>
                          • <strong className="text-gray-950 dark:text-white">Českou obchodní inspekci</strong><br />
                          <span className="text-[12px]">Štěpánská 567/15, 120 00 Praha 2 | www.coi.cz | podatelna@coi.cz</span>
                        </li>
                        <li>
                          • <strong className="text-gray-950 dark:text-white">Online řešení sporů EU (ODR)</strong><br />
                          <span className="text-[12px]">https://ec.europa.eu/consumers/odr</span>
                        </li>
                        <li>
                          • Místně příslušný soud podle vašeho bydliště
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.5 Export kontrola a sankce</h3>
                      <p>
                        AI technologie podléhají exportním kontrolám. Souhlasíte, že služby nebudete používat:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• V zemích pod sankcemi EU nebo USA</li>
                        <li>• Pro osoby na sankčních seznamech</li>
                        <li>• Pro účely vývoje zbraní nebo vojenské technologie</li>
                        <li>• V rozporu s exportními nařízeními ČR a EU</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.6 Oddělitelnost ustanovení</h3>
                      <p>
                        Pokud je některé ustanovení těchto podmínek shledáno neplatným, nezákonným nebo nevymahatelným, ostatní ustanovení zůstávají v plné platnosti a účinnosti. Neplatné ustanovení bude nahrazeno platným ustanovením s nejbližším právním a ekonomickým účinkem.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.7 Celá dohoda</h3>
                      <p>
                        Tyto podmínky spolu s našimi <strong className="text-gray-950 dark:text-white">Zásadami ochrany osobních údajů</strong> a <strong className="text-gray-950 dark:text-white">Cookie Policy</strong> tvoří úplnou dohodu mezi vámi a Mai Digital s.r.o. ohledně používání služeb a nahrazují všechny předchozí nebo souběžné dohody.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">6.8 Kontakt a podpora</h3>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <p className="text-[13px] space-y-1">
                          <strong className="text-gray-950 dark:text-white block mb-2">Pro otázky, podporu nebo právní záležitosti nás kontaktujte:</strong>
                          📧 E-mail: <strong className="text-gray-950 dark:text-white">agent@mai.cz</strong><br />
                          📞 Telefon: <strong className="text-gray-950 dark:text-white">+420 777 89 69 55</strong> (Po-Pá 9-17h)<br />
                          🌐 Web: <strong className="text-gray-950 dark:text-white">https://www.mai.cz</strong><br />
                          📍 Sídlo: <strong className="text-gray-950 dark:text-white">Školská 660/3, Nové Město, 110 00 Praha</strong><br />
                          🏢 IČO: <strong className="text-gray-950 dark:text-white">23980851</strong> | DIČ: CZ23980851<br />
                          📬 Datová schránka: <strong className="text-gray-950 dark:text-white">z9qz4rx</strong><br />
                          🏦 Společnost zapsaná v OR vedeném MS v Praze, odd. C, vl. 436190
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                      <p className="text-[13px] text-gray-700 dark:text-gray-300">
                        <strong className="text-gray-950 dark:text-white">Datum účinnosti:</strong> 6. května 2026<br />
                        <strong className="text-gray-950 dark:text-white">Verze:</strong> 3.0<br />
                        <strong className="text-gray-950 dark:text-white">Poslední revize:</strong> Komplexní aktualizace v souladu s EU AI Act, DSA, spotřebitelskými právy a finančními podmínkami<br />
                        <strong className="text-gray-950 dark:text-white">Archiv předchozích verzí:</strong> Dostupný na vyžádání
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