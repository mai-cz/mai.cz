import React from 'react';
import LayoutWrapper from '@/components/LayoutWrapper';
import { Shield, Eye, Database, Users, Brain, Lock, Globe, Mail, AlertCircle, FileText, Clock } from 'lucide-react';
import { Helmet } from 'react-helmet';

const PrivacyPage = () => {
  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const lastUpdated = "3. dubna 2026";

  return (
    <>
      <Helmet>
        <title>Ochrana soukromí | MAI.cz</title>
        <meta name="description" content="Zásady ochrany osobních údajů v souladu s GDPR, AI Act a dalšími předpisy EU. Transparentní informace o zpracování vašich dat." />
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
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50 mb-6">
                    <span className="text-base">🛡️</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">GDPR Compliant</span>
                  </div>
                  
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white leading-[1.1] tracking-[-0.03em] mb-5">
                    Ochrana soukromí
                  </h1>
                  
                  <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal mb-4">
                    Transparentní informace o tom, jak zpracováváme vaše osobní údaje v souladu s GDPR, AI Act a dalšími předpisy EU.
                  </p>
                  
                  <p className="text-[13px] text-gray-500 dark:text-gray-500">
                    Poslední aktualizace: {lastUpdated}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 max-w-4xl">
            <div className="space-y-8">
              
              {/* 1. Správce údajů */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Database className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">1. Správce osobních údajů</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="mb-2"><strong className="text-gray-950 dark:text-white">Správce:</strong> Mai Digital s.r.o.</p>
                    <p className="mb-2"><strong className="text-gray-950 dark:text-white">IČO:</strong> 23980851</p>
                    <p className="mb-2"><strong className="text-gray-950 dark:text-white">Sídlo:</strong> Školská 660/3, Nové Město (Praha 1), 110 00 Praha</p>
                    <p className="mb-2"><strong className="text-gray-950 dark:text-white">E-mail:</strong> agent@mai.cz</p>
                    <p><strong className="text-gray-950 dark:text-white">Telefon:</strong> +420 777 89 69 55</p>
                  </div>
                  
                  <p>
                    Toto prohlášení o ochraně osobních údajů se vztahuje na zpracování osobních údajů v rámci platformy MAI.cz a všech souvisejících služeb umělé inteligence, které poskytujeme.
                  </p>
                </div>
              </section>

              {/* 2. Jaké údaje zpracováváme */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Eye className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">2. Jaké osobní údaje zpracováváme</h2>
                </div>
                
                <div className="space-y-5 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">2.1 Identifikační a kontaktní údaje</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>E-mailová adresa (povinná pro registraci)</li>
                      <li>Jméno a příjmení (volitelné)</li>
                      <li>Telefonní číslo (volitelné)</li>
                      <li>Heslo (ukládáno v zašifrované podobě pomocí bcrypt)</li>
                      <li>Datum a čas registrace</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">2.2 Technické a provozní údaje</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>IP adresa a geolokační údaje (země, město)</li>
                      <li>Informace o zařízení (typ, operační systém, prohlížeč)</li>
                      <li>Údaje o používání platformy (časy přihlášení, aktivita)</li>
                      <li>Cookies a podobné technologie (viz Cookie Policy)</li>
                      <li>Logy a záznamy o chybách pro technickou podporu</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">2.3 Obsah a komunikace s AI</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>Dotazy a požadavky zadané AI agentům</li>
                      <li>Generované odpovědi a výstupy AI</li>
                      <li>Nahraná data (dokumenty, obrázky, soubory)</li>
                      <li>Preference a nastavení AI agentů</li>
                      <li>Historie konverzací a interakcí</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">2.4 Platební a fakturační údaje</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>Fakturační údaje (jméno, adresa, IČO, DIČ)</li>
                      <li>Historie plateb a objednávek</li>
                      <li>Platební údaje (zpracovávány externím poskytovatelem)</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 3. Účely a právní základy */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <FileText className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">3. Účely a právní základy zpracování</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>Vaše osobní údaje zpracováváme na následujících právních základech podle čl. 6 GDPR:</p>
                  
                  <div className="space-y-3">
                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-2">a) Plnění smlouvy (čl. 6 odst. 1 písm. b)</p>
                      <p>Poskytování služeb AI platformy, správa uživatelského účtu, zpracování dotazů AI agenty, technická podpora</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-2">b) Souhlas (čl. 6 odst. 1 písm. a)</p>
                      <p>Marketingová komunikace, personalizace služeb, analýza chování pro zlepšování AI modelů, cookies</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-2">c) Oprávněný zájem (čl. 6 odst. 1 písm. f)</p>
                      <p>Bezpečnost platformy, prevence podvodů, zlepšování služeb, technická optimalizace, analytics</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-2">d) Právní povinnost (čl. 6 odst. 1 písm. c)</p>
                      <p>Účetnictví, daňové povinnosti, archivace faktur, plnění zákonných požadavků</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. AI zpracování */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Brain className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">4. Zpracování pomocí AI (AI Act compliance)</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 border border-blue-200/50 dark:border-blue-800/50">
                    <p className="text-blue-900 dark:text-blue-200">
                      <strong>Důležité:</strong> Používáme AI systémy s omezeným rizikem podle EU AI Act. Máte právo být informováni o automatizovaném zpracování a právo na lidský zásah.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">4.1 Účely AI zpracování</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>Generování textů, obrázků a dalšího obsahu na základě vašich požadavků</li>
                      <li>Personalizace odpovědí a doporučení podle vašeho stylu</li>
                      <li>Analýza a kategorizace nahraného obsahu</li>
                      <li>Automatické návrhy a optimalizace výstupů</li>
                      <li>Detekce nevhodného obsahu a bezpečnostní monitoring</li>
                      <li>Zlepšování přesnosti a kvality AI modelů</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">4.2 Automatizované rozhodování</h3>
                    <p>
                      Nepoužíváme plně automatizované rozhodování s právními nebo významnými důsledky podle čl. 22 GDPR. 
                      AI může navrhovat akce, ale konečné rozhodnutí vždy zůstává na vás. Máte právo požádat o lidský přezkum jakéhokoli AI výstupu.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">4.3 Trénování AI modelů</h3>
                    <p>
                      Vaše konverzace a interakce můžeme použít k vylepšování našich AI modelů, ale pouze s vaším souhlasem. 
                      Před použitím pro trénování anonymizujeme data a odstraňujeme osobní identifikátory. Můžete kdykoli odvolat souhlas.
                    </p>
                  </div>
                </div>
              </section>

              {/* 5. Předávání údajů */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Globe className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">5. Předávání osobních údajů</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">5.1 Zpracovatelé v EU</h3>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li>Supabase (hosting databáze, EU servery)</li>
                      <li>Vercel (hosting aplikace, EU servery)</li>
                      <li>Platební brána (zpracování plateb)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium text-gray-950 dark:text-white mb-3">5.2 Mezinárodní převody (mimo EU)</h3>
                    <p className="mb-2">
                      Pro poskytování AI služeb předáváme některá data mimo EU. Zajišťujeme adekvátní ochranu:
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 ml-2">
                      <li><strong>OpenAI (USA)</strong> - Standardní smluvní doložky EU, Privacy Shield Framework</li>
                      <li><strong>Anthropic (USA)</strong> - Standardní smluvní doložky EU</li>
                      <li><strong>Google Cloud AI (USA)</strong> - Rozhodnutí o adekvátnosti, standardní doložky</li>
                    </ul>
                  </div>

                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p><strong className="text-gray-950 dark:text-white">Záruka:</strong> Vaše údaje nikdy neprodáváme třetím stranám. Předáváme je pouze zpracovatelům nezbytným pro poskytování služeb a vždy s adekvátní ochranou.</p>
                  </div>
                </div>
              </section>

              {/* 6. Vaše práva */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Users className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">6. Vaše práva podle GDPR</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>Máte následující práva, která můžete kdykoli uplatnit:</p>
                  
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo na přístup</p>
                      <p className="text-[13px]">Informace o zpracování vašich údajů</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo na opravu</p>
                      <p className="text-[13px]">Úprava nesprávných nebo neúplných údajů</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo na výmaz</p>
                      <p className="text-[13px]">Smazání údajů ("právo být zapomenut")</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo na omezení</p>
                      <p className="text-[13px]">Pozastavení zpracování</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo na přenositelnost</p>
                      <p className="text-[13px]">Export dat ve strukturovaném formátu</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo vznést námitku</p>
                      <p className="text-[13px]">Proti zpracování na základě oprávněného zájmu</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo odvolat souhlas</p>
                      <p className="text-[13px]">Kdykoli bez ovlivnění legality předchozího zpracování</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">✓ Právo podat stížnost</p>
                      <p className="text-[13px]">U Úřadu pro ochranu osobních údajů</p>
                    </div>
                  </div>

                  <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4 border border-green-200/50 dark:border-green-800/50 mt-4">
                    <p className="text-green-900 dark:text-green-200">
                      <strong>Jak uplatnit práva:</strong> Kontaktujte nás na agent@mai.cz nebo přímo v nastavení účtu. 
                      Odpovíme do 30 dnů (v složitých případech do 60 dnů s vysvětlením).
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. Doba uchovávání */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Clock className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">7. Doba uchovávání údajů</h2>
                </div>
                
                <div className="space-y-3 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-1">Registrační údaje</p>
                    <p>Po dobu existence účtu + 3 roky po zrušení (pro vyřízení případných reklamací)</p>
                  </div>

                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-1">Provozní logy a technická data</p>
                    <p>12 měsíců (pro bezpečnost a technickou podporu)</p>
                  </div>

                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-1">AI konverzace a interakce</p>
                    <p>24 měsíců (pro zlepšování služeb, s možností dřívějšího smazání na požádání)</p>
                  </div>

                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-1">Účetní a daňové doklady</p>
                    <p>10 let (zákonná povinnost podle zákona o účetnictví č. 563/1991 Sb.)</p>
                  </div>

                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-1">Marketingové souhlasy</p>
                    <p>Do odvolání souhlasu nebo 5 let od posledního kontaktu</p>
                  </div>
                </div>
              </section>

              {/* 8. Bezpečnost */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Lock className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">8. Bezpečnost a ochrana údajů</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>Implementovali jsme přiměřená technická a organizační opatření:</p>
                  
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">🔒 Šifrování</p>
                      <p className="text-[13px]">TLS 1.3 pro přenos, AES-256 pro ukládání</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">🔐 Autentizace</p>
                      <p className="text-[13px]">Silná hesla, 2FA, session management</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">🛡️ Firewall & DDoS</p>
                      <p className="text-[13px]">Ochrana proti útokům a neoprávněnému přístupu</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">📊 Monitoring</p>
                      <p className="text-[13px]">24/7 sledování bezpečnostních incidentů</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">🔍 Audity</p>
                      <p className="text-[13px]">Pravidelné bezpečnostní přezkumy</p>
                    </div>

                    <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                      <p className="font-medium text-gray-950 dark:text-white mb-1">👥 Přístupová práva</p>
                      <p className="text-[13px]">Omezený přístup pouze oprávněným osobám</p>
                    </div>
                  </div>

                  <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4 border border-orange-200/50 dark:border-orange-800/50 mt-4">
                    <div className="flex gap-2">
                      <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-orange-900 dark:text-orange-200 font-medium mb-1">Oznamování narušení bezpečnosti</p>
                        <p className="text-orange-800 dark:text-orange-300 text-[13px]">
                          V případě narušení bezpečnosti údajů vás informujeme do 72 hodin, pokud představuje vysoké riziko pro vaše práva a svobody. 
                          Současně oznámíme incident Úřadu pro ochranu osobních údajů.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 9. Kontakt a stížnosti */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Mail className="h-5 w-5 text-white dark:text-gray-900" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-950 dark:text-white tracking-[-0.01em]">9. Kontakt a podání stížnosti</h2>
                </div>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200/80 dark:border-gray-800/80">
                    <p className="font-medium text-gray-950 dark:text-white mb-3">Kontaktujte nás ohledně ochrany údajů:</p>
                    <p className="mb-1"><strong>E-mail:</strong> agent@mai.cz</p>
                    <p className="mb-1"><strong>Telefon:</strong> +420 777 89 69 55</p>
                    <p><strong>Poštovní adresa:</strong> Mai Digital s.r.o., Školská 660/3, Nové Město, 110 00 Praha</p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 border border-blue-200/50 dark:border-blue-800/50">
                    <p className="text-blue-900 dark:text-blue-200 font-medium mb-2">Právo podat stížnost</p>
                    <p className="text-blue-800 dark:text-blue-300 text-[13px] mb-2">
                      Pokud se domníváte, že zpracování vašich osobních údajů porušuje GDPR, máte právo podat stížnost u dozorového úřadu:
                    </p>
                    <p className="text-blue-900 dark:text-blue-200 text-[13px]">
                      <strong>Úřad pro ochranu osobních údajů</strong><br />
                      Pplk. Sochora 27, 170 00 Praha 7<br />
                      Web: www.uoou.cz<br />
                      E-mail: posta@uoou.cz<br />
                      Telefon: +420 234 665 111
                    </p>
                  </div>
                </div>
              </section>

              {/* 10. Závěrečná ustanovení */}
              <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                <h2 className="text-xl font-semibold text-gray-950 dark:text-white mb-5 tracking-[-0.01em]">10. Závěrečná ustanovení</h2>
                
                <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                  <div>
                    <p className="font-medium text-gray-950 dark:text-white mb-2">Změny tohoto prohlášení</p>
                    <p>
                      Vyhrazujeme si právo aktualizovat toto prohlášení. O významných změnách vás budeme informovat e-mailem 
                      nebo oznámením na platformě alespoň 30 dní předem. Doporučujeme pravidelně kontrolovat tuto stránku.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium text-gray-950 dark:text-white mb-2">Platné právní předpisy</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Nařízení (EU) 2016/679 (GDPR)</li>
                      <li>Zákon č. 110/2019 Sb., o zpracování osobních údajů</li>
                      <li>Zákon č. 480/2004 Sb., o některých službách informační společnosti</li>
                      <li>EU AI Act (Nařízení o umělé inteligenci)</li>
                      <li>Digital Services Act (DSA)</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4 border border-green-200/50 dark:border-green-800/50 mt-6">
                    <p className="text-green-900 dark:text-green-200 text-[13px]">
                      <strong>Datum poslední aktualizace:</strong> {lastUpdated}<br />
                      <strong>Verze:</strong> 2.0<br />
                      <strong>Účinnost:</strong> Toto prohlášení je platné od data poslední aktualizace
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

export default PrivacyPage;
