import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Sparkles, Zap, Crown, Building2, Star, Coins, Rocket, ArrowRight } from 'lucide-react';
import LayoutWrapper from '@/components/LayoutWrapper';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import InteractiveGrid from '@/components/InteractiveGrid';

// Statická data převzatá z databáze
const STATIC_SUBSCRIPTION_PLANS = [
  {
    id: "free",
    name: "Zdarma",
    description: "Začněte zdarma s rychlými funkcemi",
    price_monthly: 0,
    price_yearly: 0,
    features: ["50 kreditů měsíčně", "Rychlé funkce", "AI komunita"],
    max_agents: 0,
    max_storage_gb: 1,
    is_active: true
  },
  {
    id: "starter",
    name: "Starter",
    description: "Ideální pro začátečníky a jednotlivce",
    price_monthly: 490,
    price_yearly: 4900,
    features: ["500 kreditů měsíčně", "Neomezeně rychlých funkcí", "1 AI agent", "Základní podpora", "AI komunita"],
    max_agents: 1,
    max_storage_gb: 10,
    is_active: true
  },
  {
    id: "pro",
    name: "Pro",
    description: "Pro pokročilé uživatele a malé týmy",
    price_monthly: 1490,
    price_yearly: 14900,
    features: ["2000 kreditů měsíčně", "Neomezeně rychlých funkcí", "3 AI agenti", "Základní podpora", "AI komunita", "Analýzy a reporty"],
    max_agents: 3,
    max_storage_gb: 100,
    is_active: true
  },
  {
    id: "business",
    name: "Business",
    description: "Pro větší týmy a pokročilé projekty",
    price_monthly: 4990,
    price_yearly: 49900,
    features: ["10000 kreditů měsíčně", "Neomezeně rychlých funkcí", "Neomezeně AI agentů", "Analýzy a reporty", "Prioritní podpora", "1 funkce na míru měsíčně"],
    max_agents: -1,
    max_storage_gb: 100,
    is_active: true
  }
];

const PricingPage = () => {
  const navigate = useNavigate();

  const creditExamples = [
    {
      action: 'Email tvorba',
      credits: 3,
      description: 'Rychlá funkce pro profesionální emaily'
    },
    {
      action: 'LinkedIn post',
      credits: 4,
      description: 'Generování příspěvků pro LinkedIn'
    },
    {
      action: 'Brand profil',
      credits: 10,
      description: 'Komplexní analýza vaší značky'
    },
    {
      action: 'Analýza produktu',
      credits: 8,
      description: 'AI analýza obrázků produktů'
    },
    {
      action: 'Generování inzerátů',
      credits: 12,
      description: 'Vytváření inzerátů pro marketplace'
    },
    {
      action: 'Video přepis',
      credits: 6,
      description: 'Transkripce videí s časovými značkami'
    }
  ];

  // Převod statických dat na formát očekávaný komponentou
  const plans = STATIC_SUBSCRIPTION_PLANS.map((plan) => {
    // Získej kredity z features
    const creditsFeature = plan.features.find(f => f.includes('kreditů měsíčně'));
    const credits = creditsFeature ? parseInt(creditsFeature.split(' ')[0]) : 0;

    // Určí badge a styling podle plánu
    let badge = null;
    let icon = Coins;
    let color = 'text-gray-600 dark:text-gray-400';
    let bgColor = 'bg-gray-100 dark:bg-gray-800';
    let borderColor = 'border-gray-200 dark:border-gray-700';

    if (plan.id === 'starter') {
      badge = 'Nejoblíbenější';
      icon = Zap;
      color = 'text-blue-600 dark:text-blue-400';
      bgColor = 'bg-blue-100 dark:bg-blue-900/30';
      borderColor = 'border-blue-300 dark:border-blue-600';
    } else if (plan.id === 'pro') {
      badge = 'Nejlepší hodnota';
      icon = Star;
      color = 'text-blue-600 dark:text-blue-400';
      bgColor = 'bg-blue-100 dark:bg-blue-900/30';
      borderColor = 'border-blue-300 dark:border-blue-600';
    } else if (plan.id === 'business') {
      badge = 'Enterprise';
      icon = Crown;
      color = 'text-amber-600 dark:text-amber-400';
      bgColor = 'bg-amber-100 dark:bg-amber-900/30';
      borderColor = 'border-amber-300 dark:border-amber-600';
    }

    return {
      id: plan.id,
      name: plan.name,
      description: plan.description,
      price: plan.price_monthly,
      period: plan.price_monthly === 0 ? 'navždy' : 'měsíčně',
      credits,
      creditsReset: plan.id === 'free' ? 'každý měsíc' : 'kredity se přenášejí',
      badge,
      icon,
      color,
      bgColor,
      borderColor,
      features: plan.features
    };
  });

  return (
    <>
      <Helmet>
        <title>Ceník předplatného – MAI.cz | AI Agenti pro váš byznys</title>
        <meta name="description" content="Transparentní ceník AI agentů. Vyberte si plán podle vašich potřeb – od Free plánu po Business řešení. Nevyužité kredity se přenášejí." />
        <meta name="keywords" content="ceník, ceny, předplatné, AI agent, kredity, free plán, starter, pro, business" />
        <link rel="canonical" href="https://www.mai.cz/cenik" />
        <meta property="og:title" content="Ceník předplatného – MAI.cz | AI Agenti pro váš byznys" />
        <meta property="og:description" content="Transparentní ceník AI agentů. Vyberte si plán podle vašich potřeb – od Free plánu po Business řešení. Nevyužité kredity se přenášejí." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mai.cz/cenik" />
        <meta property="og:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ceník předplatného – MAI.cz" />
        <meta name="twitter:description" content="Transparentní ceník AI agentů. Vyberte si plán podle vašich potřeb – od Free plánu po Business řešení." />
        <meta name="twitter:image" content="https://www.mai.cz/ai-platform-meta.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "MAI.cz AI Předplatné",
            "description": "Plány předplatného pro specializované AI agenty na platformě MAI.cz",
            "brand": {
              "@type": "Brand",
              "name": "MAI.cz"
            },
            "offers": {
              "@type": "AggregateOffer",
              "priceCurrency": "CZK",
              "lowPrice": "0",
              "highPrice": "3990",
              "offerCount": "4",
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Zdarma",
                  "price": "0",
                  "priceCurrency": "CZK",
                  "description": "50 kreditů měsíčně, rychlé funkce, AI komunita",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Starter",
                  "price": "490",
                  "priceCurrency": "CZK",
                  "description": "500 kreditů měsíčně, 1 AI agent, neomezeně rychlých funkcí",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Pro",
                  "price": "1490",
                  "priceCurrency": "CZK",
                  "description": "2 000 kreditů měsíčně, 3 AI agenti, prioritní podpora",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Business",
                  "price": "3990",
                  "priceCurrency": "CZK",
                  "description": "6 000 kreditů měsíčně, neomezeně agentů, dedikovaná podpora",
                  "availability": "https://schema.org/InStock"
                }
              ]
            }
          })}
        </script>
      </Helmet>
      
      <LayoutWrapper>
      <div className="min-h-screen bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
        
        {/* Hero sekce */}
        <div className="bg-transparent border-b border-gray-200/50 dark:border-gray-800/50 relative overflow-hidden">
          <InteractiveGrid />
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-14 md:py-16 relative z-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-4 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                <span className="text-base">💎</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Transparentní ceník</span>
              </div>
              <h1 className="text-[2.25rem] sm:text-4xl md:text-5xl font-semibold text-gray-950 dark:text-white mb-3.5 tracking-[-0.03em] leading-[1.1]">
                Jednoduché cenové plány
              </h1>
              <p className="text-[15px] sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-normal leading-relaxed">
                Vyberte si plán podle vašich potřeb. Nevyužité kredity se přenášejí.
              </p>
            </div>
          </div>
        </div>

        {/* Cenové plány */}
        <div className="bg-transparent py-10 sm:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {plans.map((plan) => {
                const IconComponent = plan.icon;
                const isPopular = plan.badge === 'Nejoblíbenější';
                const isRecommended = plan.badge === 'Nejlepší hodnota';
                
                return (
                  <Card 
                    key={plan.id} 
                    className={`relative group hover:shadow-md transition-all duration-200 ${
                      isPopular || isRecommended ? 'ring-1 ring-gray-900 dark:ring-white' : ''
                    } bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg`}
                  >
                    {plan.badge && (
                      <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 z-10">
                        <Badge 
                          className="px-2.5 py-1 text-[11px] font-medium bg-gray-900 dark:bg-white text-white dark:text-gray-950 rounded shadow-sm"
                        >
                          {plan.badge}
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-5 pt-6">
                      <div className="w-11 h-11 mx-auto rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center mb-3.5 shadow-sm">
                        <IconComponent className="h-5 w-5 text-white dark:text-gray-950" />
                      </div>
                      
                      <CardTitle className="text-[17px] font-semibold text-gray-950 dark:text-white mb-1.5 tracking-[-0.01em]">
                        {plan.name}
                      </CardTitle>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-4 font-normal">
                        {plan.description}
                      </p>
                      
                      <div className="mb-4">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-3xl font-semibold text-gray-950 dark:text-white tracking-[-0.02em]">
                            {plan.price === 0 ? '0' : `${plan.price},-`}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 text-[15px] font-normal">
                            {plan.price !== 0 ? 'Kč' : ''}
                          </span>
                        </div>
                        <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 font-normal">
                          {plan.period}
                        </p>
                      </div>

                      {/* Kredity */}
                      <div className="p-3 bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 rounded-md border border-gray-200/50 dark:border-gray-800/50">
                        <div className="flex items-center justify-center gap-1.5 mb-1">
                          <Coins className="h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
                          <span className="font-semibold text-base text-gray-900 dark:text-white tracking-[-0.01em]">
                            {plan.credits.toLocaleString()}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 text-[11px] font-normal">kreditů</span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center font-normal">
                          {plan.creditsReset}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0 pb-5">
                      <div className="space-y-2">
                        {plan.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-gray-900 dark:bg-white flex-shrink-0"></div>
                            <span className="text-[13px] text-gray-700 dark:text-gray-300 font-normal">
                              {feature}
                            </span>
                          </div>
                        ))}
                        {plan.features.length > 4 && (
                          <div className="text-center pt-1.5">
                            <span className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">+ {plan.features.length - 4} dalších</span>
                          </div>
                        )}
                      </div>

                      {plan.id === 'free' && (
                        <div className="mt-3.5 p-2.5 bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 rounded-md border border-gray-200/50 dark:border-gray-800/50">
                          <p className="text-[11px] text-gray-700 dark:text-gray-300 text-center font-normal">
                            Ideální pro vyzkoušení
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* CTA tlačítko */}
            <div className="text-center mt-8">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 font-medium px-8 h-10 text-[13px] rounded-md shadow-sm hover:shadow transition-all"
              >
                Vyzkoušet platformu
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] mt-2.5 font-normal">
                Začněte s 50 kredity zdarma
              </p>
            </div>
          </div>
        </div>

        {/* Jak fungují kredity */}
        <div className="bg-transparent py-10 sm:py-12 border-t border-gray-200/50 dark:border-gray-800/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 mb-3.5 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                <span className="text-base">🪙</span>
                <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Systém kreditů</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-2.5 tracking-[-0.02em]">
                Jak fungují kredity?
              </h2>
              <p className="text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Každá AI funkce spotřebuje určitý počet kreditů podle složitosti úkolu. 
                U placených plánů se nevyužité kredity přenášejí do dalšího měsíce.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {creditExamples.map((example, index) => (
                <div key={index} className="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50 hover:shadow-lg transition-all duration-300 shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-xl p-4 group">
                  {/* Decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full -mr-10 -mt-10"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-950 dark:text-white text-[15px] tracking-[-0.01em]">{example.action}</h3>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 shadow-md">
                        <Coins className="h-3 w-3 text-white dark:text-gray-900" />
                        <span className="text-white dark:text-gray-950 text-[12px] font-bold">{example.credits}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">{example.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Vysvětlení systému */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/10 rounded-xl p-5 border border-blue-200/50 dark:border-blue-800/50 shadow-sm">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-950 dark:text-blue-100 text-[16px] tracking-[-0.01em] mb-1">Free plán</h3>
                      <p className="text-blue-700 dark:text-blue-300 font-medium text-[13px]">50 kreditů měsíčně</p>
                    </div>
                  </div>
                  <p className="text-blue-800 dark:text-blue-200 text-[13px] leading-relaxed font-normal">
                    Kredity se resetují na začátku každého měsíce. Nevyužité kredity se neukládají.
                    Ideální pro vyzkoušení platformy.
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/10 rounded-xl p-5 border border-purple-200/50 dark:border-purple-800/50 shadow-sm">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-purple-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-purple-950 dark:text-purple-100 text-[16px] tracking-[-0.01em] mb-1">Placené plány</h3>
                      <p className="text-purple-700 dark:text-purple-300 font-medium text-[13px]">Kredity se přenášejí</p>
                    </div>
                  </div>
                  <p className="text-purple-800 dark:text-purple-200 text-[13px] leading-relaxed font-normal">
                    Každý měsíc dostanete nové kredity + nevyužité z předchozího měsíce se přenesou.
                    Nikdy nepřijdete o zaplacené kredity.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-950 font-semibold px-8 h-11 text-[14px] rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Vyzkoušet zdarma
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] mt-3 font-normal">
                Začněte s 50 kredity zdarma, bez závazků
              </p>
            </div>
          </div>
        </div>

        {/* FAQ sekce */}
        <div className="bg-transparent py-10 sm:py-12 border-t border-gray-200/50 dark:border-gray-800/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-2.5 tracking-[-0.02em]">
                Často kladené otázky
              </h2>
              <p className="text-[15px] text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
                Odpovědi na nejčastější dotazy o našem ceníku a systému kreditů
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Přenášejí se nevyužité kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Ano, u všech placených plánů se nevyužité kredity přenášejí do dalšího měsíce. 
                    U free plánu se kredity resetují každý měsíc na 50 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Můžu změnit plán kdykoli?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Ano, plán můžete změnit kdykoli. Upgrade je okamžitý, downgrade se projeví 
                    na začátku dalšího fakturačního cyklu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Jak se počítají kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Každá AI funkce má přesně stanovenou spotřebu kreditů podle složitosti. 
                    Jednoduché funkce stojí 3-5 kreditů, komplexní až 15 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Nabízíte slevy na roční platbu?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Ano, při roční platbě získáte 2 měsíce zdarma. To znamená úsporu 16,7% 
                    oproti měsíční platbě.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Co když mi dojdou kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Můžete upgradovat na vyšší plán nebo si dokoupit další kredity. 
                    Platforma vás upozorní, když se blížíte k limitu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-900/30 hover:shadow-md transition-shadow shadow-sm border border-gray-200/80 dark:border-gray-800/80 rounded-lg group">
                <CardContent className="p-5">
                  <h3 className="font-medium text-gray-950 dark:text-white text-[15px] mb-2 tracking-[-0.01em]">
                    Jak mohu zrušit předplatné?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] leading-relaxed font-normal">
                    Předplatné můžete zrušit kdykoli v nastavení účtu. Zrušení se projeví 
                    na konci aktuálního fakturačního období.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Finální CTA */}
        <div className="bg-transparent border-t border-gray-200/50 dark:border-gray-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-14 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-900 to-gray-800 dark:from-white dark:to-gray-50 text-white dark:text-gray-950 mb-4 shadow-sm border border-gray-800/50 dark:border-gray-200/50">
              <span className="text-base">✨</span>
              <span className="text-[12px] font-medium tracking-[-0.01em]">Připraveni začít?</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-950 dark:text-white mb-3 tracking-[-0.02em]">
              Vstupte do platformy ještě dnes
            </h2>
            <p className="text-[15px] text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto font-normal leading-relaxed">
              Zaregistrujte se a získejte 50 kreditů zdarma. Můžete začít hned a upgrade provést kdykoliv.
            </p>
            
            <div className="mb-6">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-950 font-medium px-8 h-10 text-[13px] rounded-md shadow-sm hover:shadow transition-all"
              >
                Vstoupit do platformy
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-gray-900 dark:bg-white"></div>
                <span className="text-[13px] font-normal text-gray-700 dark:text-gray-300">Bez závazků</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-gray-900 dark:bg-white"></div>
                <span className="text-[13px] font-normal text-gray-700 dark:text-gray-300">Zrušte kdykoliv</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-gray-900 dark:bg-white"></div>
                <span className="text-[13px] font-normal text-gray-700 dark:text-gray-300">Bez skrytých poplatků</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </LayoutWrapper>
    </>
  );
};

export default PricingPage; 