import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Sparkles, Zap, Crown, Building2, Star, Coins, Loader2, Rocket, ArrowRight } from 'lucide-react';
import { useSubscription } from '@/hooks/useSubscription';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

const PricingPage = () => {
  const { subscriptionPlans, loading: subscriptionLoading, getMonthlyCredits } = useSubscription();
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
    }
  ];

  if (subscriptionLoading) {
    return (
      <>
        <Helmet>
          <title>Ceník - MAI.cz | AI Agenti pro váš byznys</title>
          <meta name="description" content="Transparentní ceník AI agentů. Vyberte si plán podle vašich potřeb - od Free plánu po Enterprise řešení. Nevyužité kredity se přenášejí." />
        </Helmet>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="flex items-center justify-center pt-32">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
          <Footer />
        </div>
      </>
    );
  }

  // Převeď plány z databáze na display formát
  const plans = subscriptionPlans.map(plan => {
    let icon;
    let badge = null;
    let color = 'text-gray-600';
    let bgColor = 'bg-gray-50';
    let borderColor = 'border-gray-200';

    switch (plan.id) {
      case 'free':
        icon = Star;
        color = 'text-gray-600';
        bgColor = 'bg-gray-50';
        borderColor = 'border-gray-200';
        break;
      case 'starter':
        icon = Zap;
        badge = 'Nejpopulárnější';
        color = 'text-blue-600';
        bgColor = 'bg-blue-50';
        borderColor = 'border-blue-200';
        break;
      case 'pro':
        icon = Rocket;
        badge = 'Doporučujeme';
        color = 'text-purple-600';
        bgColor = 'bg-purple-50';
        borderColor = 'border-purple-200';
        break;
      case 'business':
        icon = Building2;
        badge = 'Enterprise';
        color = 'text-emerald-600';
        bgColor = 'bg-emerald-50';
        borderColor = 'border-emerald-200';
        break;
      default:
        icon = Star;
    }

    // Získej kredity pro daný plán - správné množství podle plánu
    let credits;
    switch (plan.id) {
      case 'free':
        credits = 50;
        break;
      case 'starter':
        credits = 500;
        break;
      case 'pro':
        credits = 2000;
        break;
      case 'business':
        credits = 10000;
        break;
      default:
        credits = plan.monthly_credits || getMonthlyCredits();
    }

    return {
      id: plan.id,
      name: plan.name,
      description: plan.description || (plan.id === 'free' ? 'Pro začátečníky' : 
                   plan.id === 'starter' ? 'Pro jednotlivce' : 
                   plan.id === 'pro' ? 'Pro profesionály' : 'Pro týmy a firmy'),
      price: plan.price_monthly,
      period: plan.price_monthly === 0 ? 'navždy' : 'měsíčně',
      credits,
      creditsReset: plan.id === 'free' ? 'každý měsíc' : 'kredity se přenášejí',
      badge,
      icon,
      color,
      bgColor,
      borderColor,
      features: plan.features.length > 0 ? plan.features : (
        plan.id === 'free' ? [
          `${credits} kreditů měsíčně`,
          'Základní rychlé funkce',
          'Komunitní přístup',
          'Email podpora'
        ] : plan.id === 'starter' ? [
          `${credits} kreditů měsíčně`,
          'Všechny rychlé funkce',
          'AI agenti (Monstera)',
          'Moje značka profil',
          'Prioritní podpora',
          'Nevyužité kredity se přenášejí'
        ] : plan.id === 'pro' ? [
          `${credits} kreditů měsíčně`,
          'Všechny funkce Starter',
          'Pokročilé AI analýzy',
          'Bulk operace',
          'API přístup',
          'Vlastní brand nastavení',
          'Týmová spolupráce (až 3 uživatelé)',
          'Nevyužité kredity se přenášejí'
        ] : [
          `${credits} kreditů měsíčně`,
          'Všechny funkce Pro',
          'Neomezený počet uživatelů',
          'Dedikovaný account manager',
          'SLA 99.9% uptime',
          'Vlastní integrace',
          'White-label možnosti',
          'Pokročilé reporty a analytiky',
          'Nevyužité kredity se přenášejí'
        ]
      )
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
                const isPopular = plan.badge === 'Nejpopulárnější';
                const isRecommended = plan.badge === 'Doporučujeme';
                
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
                onClick={() => navigate('/ucet')}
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

        {/* Jak fungují kredity */}
        <div className="bg-gray-50 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full text-sm font-medium text-yellow-700 mb-6">
                <Coins className="h-4 w-4" />
                Kreditový systém
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Jak fungují kredity?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Jednoduché a transparentní. Každá AI funkce má jasně stanovenou cenu v kreditech.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Levý sloupec - vysvětlení */}
              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Star className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Free plán</h3>
                      <p className="text-sm text-gray-600">50 kreditů každý měsíc</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    Kredity se resetují na začátku každého měsíce. Nevyužité kredity se neukládají.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Crown className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Placené plány</h3>
                      <p className="text-sm text-gray-600">Kredity se přenášejí</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    Každý měsíc dostanete nové kredity + nevyužité z předchozího měsíce se přenesou.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-6 border border-emerald-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Příklad (Starter plán):</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Měsíc 1:</span>
                      <span className="font-medium">500 kreditů</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Využijete:</span>
                      <span className="text-red-600">-200 kreditů</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Zůstane:</span>
                      <span className="font-medium">300 kreditů</span>
                    </div>
                    <hr className="my-2 border-emerald-200" />
                    <div className="flex justify-between">
                      <span className="text-gray-600">Měsíc 2:</span>
                      <span className="font-medium">300 + 500 = 800 kreditů</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pravý sloupec - příklady cen */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Příklady cen funkcí
                </h3>
                <div className="space-y-4">
                  {creditExamples.map((example, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">
                          {example.action}
                        </h4>
                        <div className="flex items-center gap-1">
                          <Coins className="h-4 w-4 text-yellow-600" />
                          <span className="font-bold text-gray-900">
                            {example.credits}
                          </span>
                          <span className="text-gray-600 text-sm">kr</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {example.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                  <p className="text-sm text-center text-gray-700">
                    <strong>Tip:</strong> Starter plán pokryje cca 125 emailů nebo 62 LinkedIn postů měsíčně
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA sekce */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Připraveni začít?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Zaregistrujte se a získejte 50 kreditů zdarma. Můžete začít hned a upgrade provést kdykoliv.
            </p>
            
            <div className="mb-8">
              <Button 
                onClick={() => navigate('/ucet')}
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Vyzkoušet zdarma
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4 text-blue-100">
              <CheckCircle className="h-5 w-5" />
              <span>Bez závazků</span>
              <span className="text-blue-300">•</span>
              <CheckCircle className="h-5 w-5" />
              <span>Zrušte kdykoliv</span>
              <span className="text-blue-300">•</span>
              <CheckCircle className="h-5 w-5" />
              <span>Bez skrytých poplatků</span>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default PricingPage; 