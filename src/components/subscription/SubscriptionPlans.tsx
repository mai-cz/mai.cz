import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Check, 
  Crown, 
  Zap, 
  Building2, 
  Phone,
  Mail,
  Loader2,
  Rocket,
  Star,
  Shield,
  RefreshCw
} from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useSubscription } from "@/hooks/useSubscription";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanDisplay {
  id: string;
  name: string;
  price: number;
  yearlyPrice?: number;
  period: string;
  description?: string;
  popular?: boolean;
  features: string[];
  icon: any;
  isEnterprise?: boolean;
}

export default function SubscriptionPlans() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [isYearly, setIsYearly] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const { 
    subscription, 
    subscriptionPlans, 
    loading: subscriptionLoading,
    createSubscriptionCheckout,
    verifySubscription,
    getCurrentPlan,
    hasActiveSubscription
  } = useSubscription();

  const success = searchParams.get("success");
  const sessionId = searchParams.get("session_id");

  // Zpracuj návrat z úspěšné platby
  useEffect(() => {
    if (success === "true" && sessionId) {
      verifySubscription(sessionId);
    } else if (searchParams.get("cancelled") === "true") {
      toast.error("Platba byla zrušena - žádné starosti, nic se neděje");
    }
  }, [success, sessionId, verifySubscription, searchParams]);

  const handleUpgrade = async (planId: string) => {
    if (!planId || planId === 'free') return;
    
    // Speciální zpracování pro enterprise
    if (planId === 'enterprise') {
      window.location.href = 'mailto:obchod@mai.cz?subject=Dotaz na Enterprise řešení&body=Dobrý den,%0D%0A%0D%0AZájem mám o Enterprise řešení Mai.cz. Můžeme si domluvit schůzku?%0D%0A%0D%0ADěkuji';
      return;
    }
    
    setIsLoading(planId);
    
    try {
      const checkoutUrl = await createSubscriptionCheckout(planId, isYearly);
      
      if (checkoutUrl) {
        // Přesměruj na Stripe Checkout
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error('Error during upgrade:', error);
    } finally {
      setIsLoading(null);
    }
  };

  const formatPrice = (price: number) => {
    return `${price.toLocaleString()} Kč`;
  };

  const getYearlySavings = (monthlyPrice: number, yearlyPrice?: number) => {
    if (!yearlyPrice) return 0;
    const yearlyMonthly = monthlyPrice * 12;
    return Math.round(((yearlyMonthly - yearlyPrice) / yearlyMonthly) * 100);
  };

  // Převeď plány z databáze na display formát
  const displayPlans: PlanDisplay[] = subscriptionPlans.map(plan => {
    let icon;
    let popular = false;
    let isEnterprise = false;

    switch (plan.id) {
      case 'free':
        icon = Zap;
        break;
      case 'starter':
        icon = Crown;
        break;
      case 'pro':
        icon = Rocket;
        popular = true; // Pro je nejoblíbenější
        break;
      case 'business':
        icon = Building2;
        break;
      case 'enterprise':
        icon = Star;
        isEnterprise = true;
        break;
      default:
        icon = Zap;
    }

    return {
      id: plan.id,
      name: plan.name,
      price: plan.price_monthly,
      yearlyPrice: plan.price_yearly,
      period: isYearly ? "ročně" : "měsíčně",
      description: plan.description,
      popular,
      features: plan.features,
      icon,
      isEnterprise
    };
  });

  const currentPlan = getCurrentPlan();
  const isCurrentlySubscribed = hasActiveSubscription();

  if (subscriptionLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Billing toggle - Spotify */}
      <div className="flex items-center justify-center gap-2 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-full w-fit mx-auto">
        <button
          onClick={() => setIsYearly(false)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
            !isYearly 
              ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" 
              : "text-gray-600 dark:text-gray-400"
          }`}
        >
          Měsíčně
        </button>
        <button
          onClick={() => setIsYearly(true)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all relative ${
            isYearly 
              ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm" 
              : "text-gray-600 dark:text-gray-400"
          }`}
        >
          Ročně
          <span className="ml-2 text-xs bg-green-600 text-white px-2 py-0.5 rounded-full">
            -20%
          </span>
        </button>
      </div>

      {/* Current plan info */}
      {isCurrentlySubscribed && (
        <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <Crown className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            <span className="font-medium text-gray-900 dark:text-white">
              Váš současný plán: {currentPlan.name}
            </span>
          </div>
        </div>
      )}

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {displayPlans.map((plan) => {
          const Icon = plan.icon;
          const displayPrice = isYearly && plan.yearlyPrice ? plan.yearlyPrice : plan.price;
          const savings = isYearly ? getYearlySavings(plan.price, plan.yearlyPrice) : 0;
          const isCurrentPlan = currentPlan.id === plan.id;
          const canUpgrade = !isCurrentPlan || !isCurrentlySubscribed;
          
          return (
            <Card 
              key={plan.id}
              className={`relative transition-all duration-200 hover:shadow-md flex flex-col rounded-2xl ${
                plan.popular 
                  ? "border-2 border-slate-800 dark:border-slate-600 bg-white dark:bg-gray-900" 
                  : "border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
              } ${
                isCurrentPlan
                  ? "ring-2 ring-green-600 ring-offset-2"
                  : ""
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 bg-slate-800 dark:bg-slate-700 text-white border-0 text-xs px-3 py-1">
                  Nejoblíbenější
                </Badge>
              )}
              
              {isCurrentPlan && (
                <Badge className="absolute -top-2.5 right-4 bg-green-600 text-white border-0 text-xs px-3 py-1">
                  Aktivní
                </Badge>
              )}

              <CardContent className="p-6 flex flex-col h-full">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Icon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {plan.name}
                    </h3>
                  </div>
                  
                  {plan.description && (
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {plan.description}
                    </p>
                  )}
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  {plan.isEnterprise ? (
                    <div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                        Na míru
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Individuální cenová nabídka
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline justify-center space-x-1 mb-1">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">
                          {formatPrice(displayPrice)}
                        </span>
                        {plan.id !== 'free' && (
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            / {plan.period}
                          </span>
                        )}
                      </div>
                      
                      {isYearly && savings > 0 && (
                        <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                          Ušetříte {savings}%
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-2.5 flex-grow mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2.5">
                      <Check className="h-4 w-4 text-gray-700 dark:text-gray-300 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <div className="mt-auto">
                  {plan.id === 'free' ? (
                    <Button 
                      className="w-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full h-11" 
                      variant="outline"
                      disabled
                    >
                      Současný plán
                    </Button>
                  ) : isCurrentPlan && isCurrentlySubscribed ? (
                    <Button 
                      className="w-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full h-11" 
                      variant="outline"
                      disabled
                    >
                      Váš aktivní plán
                    </Button>
                  ) : (
                    <Button
                      className={`w-full rounded-full h-11 ${
                        plan.popular 
                          ? "bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white" 
                          : "bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 text-white"
                      }`}
                      onClick={() => handleUpgrade(plan.id)}
                      disabled={!canUpgrade || isLoading === plan.id}
                    >
                      {isLoading === plan.id ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Zpracovává se...
                        </>
                      ) : (
                        <>
                          {plan.isEnterprise ? (
                            <>
                              <Mail className="mr-2 h-4 w-4" />
                              Kontaktovat nás
                            </>
                          ) : (
                            <>
                              <Crown className="mr-2 h-4 w-4" />
                              {isCurrentlySubscribed ? "Přejít na tento plán" : "Přejít na tento plán"}
                            </>
                          )}
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Simple guarantee */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
          <Shield className="h-5 w-5" />
          <span className="font-medium">30denní garance vrácení peněz</span>
        </div>
        <p className={`text-sm max-w-md mx-auto ${commonThemeClasses.textMuted}`}>
          Můžete kdykoliv změnit plán nebo zrušit předplatné
        </p>
      </div>

      {/* Clean FAQ */}
      <div className="max-w-4xl mx-auto">
        <h3 className={`text-lg font-semibold text-center mb-8 ${commonThemeClasses.headingPrimary}`}>
          Nejčastější otázky
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h4 className={`font-medium ${commonThemeClasses.headingPrimary}`}>
              Můžu kdykoliv zrušit?
            </h4>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Ano, zrušit můžete kdykoliv jedním kliknutím. Žádné výpovědní lhůty ani poplatky.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className={`font-medium ${commonThemeClasses.headingPrimary}`}>
              Jak funguje garance?
            </h4>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Pokud nebudete spokojeni do 30 dnů, vrátíme vám peníze beze slov.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className={`font-medium ${commonThemeClasses.headingPrimary}`}>
              Jsou platby bezpečné?
            </h4>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Používáme Stripe - stejnou technologii jako Netflix. Vaše údaje jsou v bezpečí.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className={`font-medium ${commonThemeClasses.headingPrimary}`}>
              Dostanu fakturu?
            </h4>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Každý měsíc dostanete fakturu e-mailem. Pro firmy nabízíme DPH faktury.
            </p>
          </div>
        </div>
      </div>

      {/* Simple contact */}
      <div className="text-center space-y-4">
        <h3 className={`text-lg font-semibold ${commonThemeClasses.headingPrimary}`}>
          Potřebujete poradit?
        </h3>
        <div className="flex items-center justify-center">
          <a 
            href="mailto:agent@mai.cz" 
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Mail className="h-4 w-4" />
            <span>agent@mai.cz</span>
          </a>
        </div>
      </div>
    </div>
  );
} 