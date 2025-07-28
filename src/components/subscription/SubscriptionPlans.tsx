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
    <div className="space-y-8">
      {/* Billing toggle */}
      <div className="flex items-center justify-center space-x-1 p-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl w-fit mx-auto border border-gray-200/60 dark:border-gray-700/60 shadow-lg">
        <button
          onClick={() => setIsYearly(false)}
          className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
            !isYearly 
              ? "bg-white dark:bg-gray-700 shadow-lg text-gray-900 dark:text-white scale-105" 
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          Měsíčně
        </button>
        <button
          onClick={() => setIsYearly(true)}
          className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative ${
            isYearly 
              ? "bg-white dark:bg-gray-700 shadow-lg text-gray-900 dark:text-white scale-105" 
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          Ročně
          <span className="ml-2 text-xs bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-1 rounded-full">
            -20%
          </span>
        </button>
      </div>

      {/* Current plan info */}
      {isCurrentlySubscribed && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-200/60 dark:border-blue-800/60 rounded-2xl p-4 text-center backdrop-blur-sm">
          <div className="flex items-center justify-center space-x-2">
            <Crown className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-blue-900 dark:text-blue-100">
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
              className={`relative transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 flex flex-col backdrop-blur-sm ${
                plan.popular 
                  ? "border-2 border-blue-400/60 dark:border-blue-400/60 shadow-2xl shadow-blue-500/20 transform scale-105 bg-white/80 dark:bg-gray-900/80" 
                  : "border border-gray-200/60 dark:border-gray-700/60 bg-white/60 dark:bg-gray-900/60"
              } ${
                isCurrentPlan
                  ? "ring-2 ring-green-400/60 dark:ring-green-400/60 ring-offset-2 ring-offset-white/50 dark:ring-offset-gray-900/50"
                  : ""
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0 shadow-lg">
                  Nejoblíbenější
                </Badge>
              )}
              
              {isCurrentPlan && (
                <Badge className="absolute -top-3 right-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 shadow-lg">
                  Aktivní
                </Badge>
              )}

                              <CardContent className="p-8 flex flex-col h-full">
                {/* Header */}
                <div className="text-center space-y-2 mb-6">
                  <div className="flex items-center justify-center space-x-2">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    <h3 className={`text-xl font-bold ${commonThemeClasses.headingPrimary}`}>
                      {plan.name}
                    </h3>
                  </div>
                  
                  {plan.description && (
                    <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                      {plan.description}
                    </p>
                  )}
                </div>

                {/* Pricing */}
                <div className="text-center space-y-1 mb-6">
                  {plan.isEnterprise ? (
                    <div className="space-y-2">
                      <p className={`text-3xl font-bold ${commonThemeClasses.headingPrimary}`}>
                        Na míru
                      </p>
                      <p className={`text-sm ${commonThemeClasses.textMuted}`}>
                        Individuální cenová nabídka
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline justify-center space-x-1">
                        <span className={`text-3xl font-bold ${commonThemeClasses.headingPrimary}`}>
                          {formatPrice(displayPrice)}
                        </span>
                        {plan.id !== 'free' && (
                          <span className={`text-sm ${commonThemeClasses.textMuted}`}>
                            / {plan.period}
                          </span>
                        )}
                      </div>
                      
                      {isYearly && savings > 0 && (
                        <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                          Ušetříte {savings}%
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 flex-grow mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <span className={`text-sm ${commonThemeClasses.headingPrimary}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <div className="mt-auto">
                  {plan.id === 'free' ? (
                    <Button 
                      className="w-full" 
                      variant="outline"
                      disabled
                    >
                      Současný plán
                    </Button>
                  ) : isCurrentPlan && isCurrentlySubscribed ? (
                    <Button 
                      className="w-full" 
                      variant="outline"
                      disabled
                    >
                      Váš aktivní plán
                    </Button>
                  ) : (
                    <Button
                      className={`w-full ${
                        plan.popular 
                          ? "bg-blue-600 hover:bg-blue-700 text-white" 
                          : plan.isEnterprise
                          ? "bg-purple-600 hover:bg-purple-700 text-white"
                          : "bg-stone-600 hover:bg-stone-700 text-white"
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
                              {isCurrentlySubscribed ? "Přejít na tento plán" : "Vyzkoušet plán"}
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
        <div className="flex items-center justify-center gap-6">
          <a 
            href="mailto:agent@mai.cz" 
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Mail className="h-4 w-4" />
            <span>agent@mai.cz</span>
          </a>
          <a 
            href="tel:+420771110568" 
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Phone className="h-4 w-4" />
            <span>+420 771 110 568</span>
          </a>
        </div>
      </div>
    </div>
  );
} 