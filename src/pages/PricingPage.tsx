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
    let color = 'text-gray-600';
    let bgColor = 'bg-gray-100';
    let borderColor = 'border-gray-200';

    if (plan.id === 'starter') {
      badge = 'Nejoblíbenější';
      icon = Zap;
      color = 'text-blue-600';
      bgColor = 'bg-blue-100';
      borderColor = 'border-blue-300';
    } else if (plan.id === 'pro') {
      badge = 'Nejlepší hodnota';
      icon = Star;
      color = 'text-purple-600';
      bgColor = 'bg-purple-100';
      borderColor = 'border-purple-300';
    } else if (plan.id === 'business') {
      badge = 'Enterprise';
      icon = Crown;
      color = 'text-orange-600';
      bgColor = 'bg-orange-100';
      borderColor = 'border-orange-300';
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
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <Navbar />
        
        {/* Hero sekce - kompaktní */}
        <div className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-blue-700 mb-4 shadow-sm border border-blue-100">
                <Sparkles className="h-4 w-4" />
                Transparentní ceník
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Jednoduché cenové plány
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Vyberte si plán podle vašich potřeb. Nevyužité kredity se přenášejí.
              </p>
            </div>
          </div>
        </div>

        {/* Cenové plány - kompaktní na jednu obrazovku */}
        <div className="bg-gradient-to-b from-white/80 to-white min-h-[calc(100vh-160px)] flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {plans.map((plan) => {
                const IconComponent = plan.icon;
                const isPopular = plan.badge === 'Nejoblíbenější';
                const isRecommended = plan.badge === 'Nejlepší hodnota';
                
                return (
                  <Card 
                    key={plan.id} 
                    className={`relative group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-105 ${
                      isPopular ? 'ring-2 ring-blue-400 ring-opacity-60 shadow-blue-100' : 
                      isRecommended ? 'ring-2 ring-purple-400 ring-opacity-60 shadow-purple-100' : ''
                    } ${plan.borderColor} bg-white shadow-lg hover:shadow-xl backdrop-blur-sm border-0`}
                  >
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                        <Badge 
                          className={`px-3 py-1.5 text-xs font-bold shadow-lg ${
                            isPopular ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-blue-200' :
                            isRecommended ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-purple-200' :
                            'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-emerald-200'
                          }`}
                        >
                          {plan.badge}
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-6 pt-8">
                      <div className={`w-14 h-14 mx-auto rounded-2xl ${plan.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        <IconComponent className={`h-7 w-7 ${plan.color}`} />
                      </div>
                      
                      <CardTitle className="text-xl font-bold text-gray-900 mb-1">
                        {plan.name}
                      </CardTitle>
                      <p className="text-gray-600 text-xs mb-4">
                        {plan.description}
                      </p>
                      
                      <div className="mb-4">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl md:text-5xl font-bold text-gray-900">
                            {plan.price === 0 ? '0' : `${plan.price},-`}
                          </span>
                          <span className="text-gray-600 text-xl">
                            {plan.price !== 0 ? 'Kč' : ''}
                          </span>
                        </div>
                        <p className="text-gray-500 text-sm mt-1 font-medium">
                          {plan.period}
                        </p>
                      </div>

                      {/* Kredity - kompaktní */}
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-100 shadow-inner">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Coins className="h-4 w-4 text-yellow-600" />
                          <span className="font-bold text-lg text-gray-900">
                            {plan.credits.toLocaleString()}
                          </span>
                          <span className="text-gray-600 text-xs">kreditů</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {plan.creditsReset}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0 pb-8">
                      <div className="space-y-3">
                        {plan.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-gray-700 text-sm leading-relaxed">
                              {feature}
                            </span>
                          </div>
                        ))}
                        {plan.features.length > 4 && (
                          <div className="text-center pt-2">
                            <span className="text-xs text-gray-500">+ {plan.features.length - 4} dalších funkcí</span>
                          </div>
                        )}
                      </div>

                      {plan.id === 'free' && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                          <p className="text-xs text-blue-700 text-center">
                            Ideální pro vyzkoušení
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* CTA tlačítko pod kartami */}
            <div className="text-center mt-12">
              <Button 
                onClick={() => navigate('/registrace')}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-10 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-xl"
              >
                Vyzkoušet platformu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-gray-600 text-sm mt-3">
                Začněte s 50 kredity zdarma
              </p>
            </div>
          </div>
        </div>

        {/* Jak fungují kredity - více prostoru a hloubky */}
        <div className="bg-gradient-to-br from-blue-50/20 via-white to-purple-50/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-medium text-blue-700 mb-6 shadow-sm border border-blue-100/50">
                <Coins className="h-5 w-5" />
                Systém kreditů
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Jak fungují kredity?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Každá AI funkce spotřebuje určitý počet kreditů podle složitosti úkolu. 
                U placených plánů se nevyužité kredity přenášejí do dalšího měsíce.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {creditExamples.map((example, index) => (
                <Card key={index} className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-blue-200/50 transition-all duration-500 hover:-translate-y-2 group">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors">{example.action}</h3>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-sm px-3 py-1.5 font-semibold">
                        {example.credits} kreditů
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{example.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Vysvětlení systému */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">Free plán</h3>
                      <p className="text-blue-700 font-medium">50 kreditů měsíčně</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Kredity se resetují na začátku každého měsíce. Nevyužité kredity se neukládají.
                    Ideální pro vyzkoušení platformy.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-200/50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">Placené plány</h3>
                      <p className="text-purple-700 font-medium">Kredity se přenášejí</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Každý měsíc dostanete nové kredity + nevyužité z předchozího měsíce se přenesou.
                    Nikdy nepřijdete o zaplacené kredity.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Button 
                onClick={() => navigate('/registrace')}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-xl"
              >
                Vyzkoušet zdarma
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-gray-600 text-sm mt-4">
                Začněte s 50 kredity zdarma, bez závazků
              </p>
            </div>
          </div>
        </div>

        {/* FAQ sekce - více prostoru a hloubky */}
        <div className="bg-gradient-to-br from-gray-50/50 to-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Často kladené otázky
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Odpovědi na nejčastější dotazy o našem ceníku a systému kreditů
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-blue-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-blue-700 transition-colors">
                    Přenášejí se nevyužité kredity?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ano, u všech placených plánů se nevyužité kredity přenášejí do dalšího měsíce. 
                    U free plánu se kredity resetují každý měsíc na 50 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-purple-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-purple-700 transition-colors">
                    Můžu změnit plán kdykoli?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ano, plán můžete změnit kdykoli. Upgrade je okamžitý, downgrade se projeví 
                    na začátku dalšího fakturačního cyklu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-green-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-green-700 transition-colors">
                    Jak se počítají kredity?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Každá AI funkce má přesně stanovenou spotřebu kreditů podle složitosti. 
                    Jednoduché funkce stojí 3-5 kreditů, komplexní až 15 kreditů.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-orange-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-orange-700 transition-colors">
                    Nabízíte slevy na roční platbu?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ano, při roční platbě získáte 2 měsíce zdarma. To znamená úsporu 16,7% 
                    oproti měsíční platbě.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Dodatečné otázky pro lepší pokrytí */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-blue-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-blue-700 transition-colors">
                    Co když mi dojdou kredity?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Můžete upgradovat na vyšší plán nebo si dokoupit další kredity. 
                    Platforma vás upozorní, když se blížíte k limitu.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:shadow-xl hover:border-purple-200/50 transition-all duration-500 group">
                <CardContent className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4 group-hover:text-purple-700 transition-colors">
                    Jak mohu zrušit předplatné?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Předplatné můžete zrušit kdykoli v nastavení účtu. Zrušení se projeví 
                    na konci aktuálního fakturačního období.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Vyvážené CTA na konci stránky */}
        <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-t border-blue-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-lg">
              <Sparkles className="h-4 w-4" />
              Připraveni začít?
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Vstupte do platformy ještě dnes
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Zaregistrujte se a získejte 50 kreditů zdarma. Můžete začít hned a upgrade provést kdykoliv.
            </p>
            
            <div className="mb-8">
              <Button 
                onClick={() => navigate('/registrace')}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-10 py-5 text-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-full"
              >
                Vstoupit do platformy
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-blue-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Bez závazků</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Zrušte kdykoliv</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Bez skrytých poplatků</span>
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