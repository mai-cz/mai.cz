import React from 'react';
import LayoutWrapper from '@/components/LayoutWrapper';
import { Cookie, Settings, Shield, BarChart3, Users, Globe, CheckCircle2, XCircle, Info } from 'lucide-react';
import { Helmet } from 'react-helmet';

const CookiesPage = () => {
  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Zásady cookies – Transparentní správa dat a soukromí | MAI.cz</title>
        <meta name="description" content="Zjistěte, jak MAI.cz používá cookies pro zlepšení vašeho zážitku. Plná kontrola nad vašimi daty, transparentní pravidla a soulad s EU legislativou." />
        <link rel="canonical" href="https://www.mai.cz/cookies" />
        <meta property="og:title" content="Zásady cookies – Transparentní správa dat a soukromí | MAI.cz" />
        <meta property="og:description" content="Zjistěte, jak MAI.cz používá cookies pro zlepšení vašeho zážitku. Plná kontrola nad vašimi daty, transparentní pravidla a soulad s EU legislativou." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/cookies" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Zásady cookies | MAI.cz" />
        <meta name="twitter:description" content="Informace o souborech cookies na platformě MAI.cz." />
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
                    <span className="text-base">🍪</span>
                    <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">ePrivacy Compliant</span>
                  </div>
                  
                  <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white mb-5 leading-[1.1] tracking-[-0.03em]">
                    Zásady použití cookies
                  </h1>
                  
                  <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-normal max-w-2xl mx-auto mb-4">
                    Transparentní informace o tom, jak používáme cookies pro zajištění nejlepšího zážitku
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
                
                {/* Section 1: Co jsou cookies */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Cookie className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        1. Co jsou cookies a podobné technologie
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Základní informace o cookies</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Definice cookies</h3>
                      <p>
                        <strong className="text-gray-950 dark:text-white">Cookies</strong> jsou malé textové soubory, které se ukládají do vašeho zařízení (počítač, tablet, smartphone) při návštěvě webových stránek. Umožňují nám:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>✓ Rozpoznat vaše zařízení při opakované návštěvě</li>
                        <li>✓ Zapamatovat si vaše preference a nastavení</li>
                        <li>✓ Zlepšit funkčnost a výkon platformy</li>
                        <li>✓ Analyzovat návštěvnost a chování uživatelů</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Podobné technologie</h3>
                      <p>Kromě cookies používáme také:</p>
                      <div className="mt-2 space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Local Storage & Session Storage</strong> – ukládání dat přímo v prohlížeči
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Web Beacons & Pixel Tags</strong> – sledování interakcí s obsahem
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                          <div className="text-[13px]">
                            <strong className="text-gray-950 dark:text-white">Fingerprinting</strong> – identifikace zařízení na základě konfigurace
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Právní základ</h3>
                      <p>
                        Používáme cookies v souladu s <strong className="text-gray-950 dark:text-white">ePrivacy směrnicí 2009/136/ES</strong>, <strong className="text-gray-950 dark:text-white">GDPR</strong> a českým zákonem č. 110/2019 Sb. o zpracování osobních údajů.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 2: Typy cookies */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Settings className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        2. Kategorie cookies, které používáme
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Podrobný přehled podle účelu použití</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Nezbytné cookies */}
                    <div className="bg-gradient-to-b from-green-50 to-white dark:from-green-950/20 dark:to-gray-900/30 rounded-lg p-5 border-l-4 border-green-500 dark:border-green-400">
                      <div className="flex items-start gap-3 mb-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-[16px] font-semibold text-gray-950 dark:text-white mb-1">2.1 Nezbytné cookies</h3>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400">Technicky nutné pro fungování platformy</p>
                        </div>
                      </div>
                      <div className="ml-8 space-y-2 text-[13px] text-gray-700 dark:text-gray-300">
                        <div className="grid sm:grid-cols-3 gap-2">
                          <div><strong className="text-gray-950 dark:text-white">Účel:</strong> Základní funkčnost</div>
                          <div><strong className="text-gray-950 dark:text-white">Doba:</strong> Session – 1 rok</div>
                          <div><strong className="text-gray-950 dark:text-white">Souhlas:</strong> Nevyžadován</div>
                        </div>
                        <div className="mt-3">
                          <p className="font-medium text-gray-950 dark:text-white mb-2">Příklady použití:</p>
                          <ul className="space-y-1">
                            <li>• Správa přihlášení a autentizace (sb-access-token, sb-refresh-token)</li>
                            <li>• Bezpečnostní tokeny a CSRF ochrana</li>
                            <li>• Základní nastavení jazyka a regionu</li>
                            <li>• Dočasné uložení dat a session management</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Funkční cookies */}
                    <div className="bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/20 dark:to-gray-900/30 rounded-lg p-5 border-l-4 border-blue-500 dark:border-blue-400">
                      <div className="flex items-start gap-3 mb-3">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-[16px] font-semibold text-gray-950 dark:text-white mb-1">2.2 Funkční cookies</h3>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400">Vylepšení uživatelského zážitku</p>
                        </div>
                      </div>
                      <div className="ml-8 space-y-2 text-[13px] text-gray-700 dark:text-gray-300">
                        <div className="grid sm:grid-cols-3 gap-2">
                          <div><strong className="text-gray-950 dark:text-white">Účel:</strong> Personalizace</div>
                          <div><strong className="text-gray-950 dark:text-white">Doba:</strong> 30 dní – 2 roky</div>
                          <div><strong className="text-gray-950 dark:text-white">Souhlas:</strong> Vyžadován</div>
                        </div>
                        <div className="mt-3">
                          <p className="font-medium text-gray-950 dark:text-white mb-2">Příklady použití:</p>
                          <ul className="space-y-1">
                            <li>• Uživatelské preference a nastavení</li>
                            <li>• Téma rozhraní (světlé/tmavé režim)</li>
                            <li>• Personalizace dashboardu a layoutu</li>
                            <li>• Historie vyhledávání a oblíbené položky</li>
                            <li>• Kontext AI konverzací</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Analytické cookies */}
                    <div className="bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-gray-900/30 rounded-lg p-5 border-l-4 border-purple-500 dark:border-purple-400">
                      <div className="flex items-start gap-3 mb-3">
                        <BarChart3 className="h-5 w-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-[16px] font-semibold text-gray-950 dark:text-white mb-1">2.3 Analytické cookies</h3>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400">Měření a zlepšování výkonu</p>
                        </div>
                      </div>
                      <div className="ml-8 space-y-2 text-[13px] text-gray-700 dark:text-gray-300">
                        <div className="grid sm:grid-cols-3 gap-2">
                          <div><strong className="text-gray-950 dark:text-white">Účel:</strong> Analýza návštěvnosti</div>
                          <div><strong className="text-gray-950 dark:text-white">Doba:</strong> 26 měsíců</div>
                          <div><strong className="text-gray-950 dark:text-white">Souhlas:</strong> Vyžadován</div>
                        </div>
                        <div className="mt-3">
                          <p className="font-medium text-gray-950 dark:text-white mb-2">Příklady použití:</p>
                          <ul className="space-y-1">
                            <li>• Google Analytics 4 (anonymizované IP adresy)</li>
                            <li>• Statistiky používání funkcí a AI agentů</li>
                            <li>• Měření výkonu, rychlosti a chybovosti</li>
                            <li>• A/B testování nových funkcí</li>
                            <li>• Heatmapy a scroll tracking</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Marketingové cookies */}
                    <div className="bg-gradient-to-b from-orange-50 to-white dark:from-orange-950/20 dark:to-gray-900/30 rounded-lg p-5 border-l-4 border-orange-500 dark:border-orange-400">
                      <div className="flex items-start gap-3 mb-3">
                        <Globe className="h-5 w-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-[16px] font-semibold text-gray-950 dark:text-white mb-1">2.4 Marketingové cookies</h3>
                          <p className="text-[13px] text-gray-600 dark:text-gray-400">Relevantní reklama a konverze</p>
                        </div>
                      </div>
                      <div className="ml-8 space-y-2 text-[13px] text-gray-700 dark:text-gray-300">
                        <div className="grid sm:grid-cols-3 gap-2">
                          <div><strong className="text-gray-950 dark:text-white">Účel:</strong> Cílená reklama</div>
                          <div><strong className="text-gray-950 dark:text-white">Doba:</strong> 90 dní – 2 roky</div>
                          <div><strong className="text-gray-950 dark:text-white">Souhlas:</strong> Vyžadován</div>
                        </div>
                        <div className="mt-3">
                          <p className="font-medium text-gray-950 dark:text-white mb-2">Příklady použití:</p>
                          <ul className="space-y-1">
                            <li>• Cílená reklama na sociálních sítích (LinkedIn, Facebook)</li>
                            <li>• Remarketing a retargeting kampaně</li>
                            <li>• Měření efektivity reklamních kampaní</li>
                            <li>• Sledování konverzí a ROI</li>
                            <li>• Personalizované obsahové doporučení</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 3: Cookies třetích stran */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Globe className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        3. Cookies třetích stran
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Externí služby a jejich cookies</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p>
                      Některé cookies pocházejí od <strong className="text-gray-950 dark:text-white">externích služeb</strong>, které integrujeme pro zajištění plné funkčnosti platformy:
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Google Analytics 4</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">Analýza návštěvnosti a chování uživatelů</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">_ga, _gid, _gat_gtag</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">YouTube</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">Vložená videa a jejich přehrávání</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">VISITOR_INFO1_LIVE, YSC</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">LinkedIn Insight Tag</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">Sledování konverzí a B2B reklama</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">li_gc, lidc, bcookie</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Supabase Auth</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">Autentizace a správa session</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">sb-access-token, sb-refresh-token</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Vercel Analytics</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">Monitoring výkonu a rychlosti</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">__vercel_live_token</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">OpenAI / Anthropic</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-2">AI modely a zpracování requestů</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 font-mono">session_id, request_id</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900 text-[13px]">
                      <p className="text-gray-700 dark:text-gray-300">
                        <strong className="text-gray-950 dark:text-white">Důležité:</strong> Cookies třetích stran se řídí <strong className="text-gray-950 dark:text-white">zásadami ochrany soukromí příslušných poskytovatelů</strong>. Všichni poskytovatelé jsou GDPR compliant. Doporučujeme seznámit se s jejich pravidly:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4">
                        <li>• Google: https://policies.google.com/privacy</li>
                        <li>• LinkedIn: https://www.linkedin.com/legal/privacy-policy</li>
                        <li>• Supabase: https://supabase.com/privacy</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Section 4: Správa souhlasu */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        4. Správa vašeho souhlasu
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Plná kontrola nad cookies</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Cookie banner</h3>
                      <p>
                        Při <strong className="text-gray-950 dark:text-white">první návštěvě</strong> našich stránek se zobrazí cookie banner, kde můžete vybrat, které kategorie cookies chcete povolit.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-b from-green-50 to-white dark:from-green-950/20 dark:to-gray-900/30 p-5 rounded-lg border border-green-200 dark:border-green-900">
                      <h3 className="font-semibold text-gray-950 dark:text-white mb-3 text-[15px]">Možnosti správy cookies</h3>
                      <div className="space-y-2 text-[13px]">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-gray-950 dark:text-white">Akceptovat vše</strong> – Povolí všechny kategorie cookies pro plnou funkčnost
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-gray-950 dark:text-white">Pouze nezbytné</strong> – Povolí pouze technicky nutné cookies
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-gray-950 dark:text-white">Vlastní nastavení</strong> – Individuální výběr kategorií podle preferencí
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-gray-950 dark:text-white">Změna preferencí</strong> – Kdykoliv upravitelné v nastavení účtu
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Odvolání souhlasu</h3>
                      <p>
                        Svůj souhlas můžete <strong className="text-gray-950 dark:text-white">kdykoliv odvolat</strong>:
                      </p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• V nastavení svého účtu (sekce Soukromí)</li>
                        <li>• Vymazáním cookies ve vašem prohlížeči</li>
                        <li>• Kontaktováním naší podpory na agent@mai.cz</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Dopad odmítnutí cookies</h3>
                      <p>Odmítnutí nepovinných cookies může ovlivnit:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Personalizaci AI odpovědí a doporučení</li>
                        <li>• Zapamatování vašich preferencí</li>
                        <li>• Analytické vyhodnocování pro zlepšování služeb</li>
                        <li>• Relevanci zobrazovaných reklam</li>
                      </ul>
                      <p className="mt-2 text-[13px]">
                        <strong className="text-gray-950 dark:text-white">Základní funkčnost platformy</strong> zůstane zachována i bez nepovinných cookies.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 5: Správa v prohlížeči */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Settings className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        5. Správa cookies v prohlížeči
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Návody pro jednotlivé prohlížeče</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p>Cookies můžete spravovat také přímo ve vašem webovém prohlížeči:</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Google Chrome</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400">Nastavení → Ochrana soukromí a zabezpečení → Cookies a další data webů</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Mozilla Firefox</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400">Možnosti → Soukromí a zabezpečení → Cookies a data stránek</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Safari</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400">Předvolby → Soukromí → Spravovat data webových stránek</p>
                      </div>
                      
                      <div className="bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                        <h4 className="font-semibold text-gray-950 dark:text-white mb-2 text-[14px]">Microsoft Edge</h4>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400">Nastavení → Cookies a oprávnění webu → Správa a mazání cookies</p>
                      </div>
                    </div>
                    
                    <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200 dark:border-orange-900 text-[13px]">
                      <p className="text-gray-700 dark:text-gray-300">
                        <strong className="text-gray-950 dark:text-white">Upozornění:</strong> Deaktivace nebo smazání cookies může způsobit, že některé funkce webu nebudou fungovat správně, včetně přihlášení a personalizace.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 6: Kontakt */}
                <section className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 rounded-lg p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-gray-800/80">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 dark:text-white mb-2 tracking-[-0.02em]">
                        6. Kontakt a další informace
                      </h2>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400">Máte otázky? Jsme tu pro vás</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-[14px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Kontakt ohledně cookies</h3>
                      <p>
                        Pokud máte jakékoliv dotazy k našemu používání cookies nebo chcete uplatnit svá práva, kontaktujte nás:
                      </p>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-800 mt-3">
                        <p className="text-[13px] space-y-1">
                          📧 E-mail: <strong className="text-gray-950 dark:text-white">agent@mai.cz</strong><br />
                          📞 Telefon: <strong className="text-gray-950 dark:text-white">+420 777 89 69 55</strong><br />
                          🌐 Web: <strong className="text-gray-950 dark:text-white">https://www.mai.cz</strong>
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Související dokumenty</h3>
                      <ul className="space-y-1 text-[13px]">
                        <li>• <a href="/soukromi" className="text-blue-600 dark:text-blue-400 hover:underline">Zásady ochrany soukromí</a> – Podrobnosti o zpracování osobních údajů</li>
                        <li>• <a href="/podminky-pouziti" className="text-blue-600 dark:text-blue-400 hover:underline">Podmínky použití</a> – Pravidla pro používání platformy</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-950 dark:text-white mb-2">Právní rámec</h3>
                      <p>Tyto zásady jsou v souladu s:</p>
                      <ul className="mt-2 space-y-1 ml-4 text-[13px]">
                        <li>• Směrnicí ePrivacy 2009/136/ES (Cookie Law)</li>
                        <li>• Nařízením EU 2016/679 (GDPR)</li>
                        <li>• Zákonem č. 110/2019 Sb. o zpracování osobních údajů</li>
                        <li>• Nařízením EU 2024/1689 (AI Act)</li>
                      </ul>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                      <p className="text-[13px] text-gray-700 dark:text-gray-300">
                        <strong className="text-gray-950 dark:text-white">Datum účinnosti:</strong> 3. dubna 2026<br />
                        <strong className="text-gray-950 dark:text-white">Verze:</strong> 2.0<br />
                        <strong className="text-gray-950 dark:text-white">Poslední revize:</strong> Aktualizace v souladu s ePrivacy a AI Act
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

export default CookiesPage; 