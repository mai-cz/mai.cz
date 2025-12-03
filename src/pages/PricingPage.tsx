import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Sparkles, Zap, Crown, Building2, Star, Coins, Rocket, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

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
        <title>Ceník - MAI.cz | AI Agenti pro váš byznys</title>
        <meta name="description" content="Transparentní ceník AI agentů. Vyberte si plán podle vašich potřeb - od Free plánu po Enterprise řešení. Nevyužité kredity se přenášejí." />
        <meta name="keywords" content="ceník, ceny, předplatné, AI agent, kredity, free plán, starter, pro, business" />
        <link rel="canonical" href="https://mai.cz/cenik" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900">
        <Navbar />
        
        {/* Hero sekce - Spotify clean */}
        <div className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Transparentní ceník</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Jednoduché cenové plány
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Vyberte si plán podle vašich potřeb. Nevyužité kredity se přenášejí.
              </p>
            </div>
          </div>
        </div>

        {/* Cenové plány - Spotify style */}
        <div className="bg-gray-50 dark:bg-gray-900 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {plans.map((plan) => {
                const IconComponent = plan.icon;
                const isPopular = plan.badge === 'Nejoblíbenější';
                const isRecommended = plan.badge === 'Nejlepší hodnota';
                
                return (
                  <Card 
                    key={plan.id} 
                    className={`relative group hover:shadow-lg transition-all duration-200 ${
                      isPopular || isRecommended ? 'ring-2 ring-blue-500 dark:ring-blue-600' : ''
                    } bg-white dark:bg-gray-900 shadow-md border-0 rounded-2xl`}
                  >
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                        <Badge 
                          className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-full"
                        >
                          {plan.badge}
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-6 pt-8">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center mb-4">
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {plan.name}
                      </CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
                        {plan.description}
                      </p>
                      
                      <div className="mb-5">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            {plan.price === 0 ? '0' : `${plan.price},-`}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 text-lg">
                            {plan.price !== 0 ? 'Kč' : ''}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                          {plan.period}
                        </p>
                      </div>

                      {/* Kredity - Spotify clean */}
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="flex items-center justify-center gap-2 mb-1.5">
                          <Coins className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          <span className="font-bold text-lg text-gray-900 dark:text-white">
                            {plan.credits.toLocaleString()}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 text-xs">kreditů</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                          {plan.creditsReset}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0 pb-6">
                      <div className="space-y-2.5">
                        {plan.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-center gap-2.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0"></div>
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                        {plan.features.length > 4 && (
                          <div className="text-center pt-2">
                            <span className="text-xs text-gray-500 dark:text-gray-400">+ {plan.features.length - 4} dalších</span>
                          </div>
                        )}
                      </div>

                      {plan.id === 'free' && (
                        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-700 dark:text-gray-300 text-center font-medium">
                            Ideální pro vyzkoušení
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* CTA tlačítko - Spotify style */}
            <div className="text-center mt-12">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 h-14 text-base rounded-full shadow-sm hover:shadow-md transition-all"
              >
                Vyzkoušet platformu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4">
                Začněte s 50 kredity zdarma
              </p>
            </div>
          </div>
        </div>

        {/* Jak fungují kredity - Spotify clean */}
        <div className="bg-white dark:bg-gray-950">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-6 sm:mb-8">
                <Coins className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Systém kreditů</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Jak fungují kredity?
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Každá AI funkce spotřebuje určitý počet kreditů podle složitosti úkolu. 
                U placených plánů se nevyužité kredity přenášejí do dalšího měsíce.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12">
              {creditExamples.map((example, index) => (
                <Card key={index} className="bg-gray-50 dark:bg-gray-900 hover:shadow-lg transition-all duration-200 shadow-md border-0 rounded-2xl group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{example.action}</h3>
                      <Badge className="bg-blue-600 text-white text-xs px-2.5 py-1 font-semibold rounded-full">
                        {example.credits}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{example.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Vysvětlení systému - Spotify clean */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-12">
              <Card className="bg-gray-50 dark:bg-gray-900 shadow-md border-0 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">Free plán</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">50 kreditů měsíčně</p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Kredity se resetují na začátku každého měsíce. Nevyužité kredity se neukládají.
                    Ideální pro vyzkoušení platformy.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 dark:bg-gray-900 shadow-md border-0 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">Placené plány</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">Kredity se přenášejí</p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Každý měsíc dostanete nové kredity + nevyužité z předchozího měsíce se přenesou.
                    Nikdy nepřijdete o zaplacené kredity.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 h-14 text-base rounded-full shadow-sm hover:shadow-md transition-all"
              >
                Vyzkoušet zdarma
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4">
                Začněte s 50 kredity zdarma, bez závazků
              </p>
            </div>
          </div>
        </div>

        {/* FAQ sekce - Spotify clean */}
        <div className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
                Často kladené otázky
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Odpovědi na nejčastější dotazy o našem ceníku a systému kreditů
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Přenášejí se nevyužité kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Ano, u všech placených plánů se nevyužité kredity přenášejí do dalšího měsíce. 
                    U free plánu se kredity resetují každý měsíc na 50 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Můžu změnit plán kdykoli?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Ano, plán můžete změnit kdykoli. Upgrade je okamžitý, downgrade se projeví 
                    na začátku dalšího fakturačního cyklu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Jak se počítají kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Každá AI funkce má přesně stanovenou spotřebu kreditů podle složitosti. 
                    Jednoduché funkce stojí 3-5 kreditů, komplexní až 15 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Nabízíte slevy na roční platbu?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Ano, při roční platbě získáte 2 měsíce zdarma. To znamená úsporu 16,7% 
                    oproti měsíční platbě.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Dodatečné otázky - Spotify clean */}
            <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Co když mi dojdou kredity?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Můžete upgradovat na vyšší plán nebo si dokoupit další kredity. 
                    Platforma vás upozorní, když se blížíte k limitu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow shadow-md border-0 rounded-2xl group">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Jak mohu zrušit předplatné?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Předplatné můžete zrušit kdykoli v nastavení účtu. Zrušení se projeví 
                    na konci aktuálního fakturačního období.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Finální CTA - Spotify clean */}
        <div className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white mb-6 sm:mb-8">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Připraveni začít?</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-6 tracking-tight">
              Vstupte do platformy ještě dnes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 max-w-2xl mx-auto">
              Zaregistrujte se a získejte 50 kreditů zdarma. Můžete začít hned a upgrade provést kdykoliv.
            </p>
            
            <div className="mb-8 sm:mb-10">
              <Button 
                onClick={() => navigate('/registrace')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-12 h-16 text-lg rounded-full shadow-sm hover:shadow-md transition-all"
              >
                Vstoupit do platformy
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Bez závazků</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Zrušte kdykoliv</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Bez skrytých poplatků</span>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default PricingPage; 