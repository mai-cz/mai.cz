import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Check, 
  Crown, 
  Zap, 
  Building2, 
  ArrowRight,
  Phone,
  Mail
} from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useSubscription } from "@/hooks/useSubscription";
import PaymentSuccess from "./PaymentSuccess";
import { commonThemeClasses, themeColors } from "@/lib/theme-colors";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanDisplay {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: PlanFeature[];
  icon: any;
}

export default function SubscriptionPlans() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [isYearly, setIsYearly] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const { createStripeCheckout, getCurrentPlan, isPlanActive, isLoading: subscriptionLoading } = useSubscription();

  const currentPlan = getCurrentPlan();
  
  // Zkontroluj, zda je potřeba zobrazit PaymentSuccess
  const success = searchParams.get("success");
  const cancelled = searchParams.get("cancelled");
  
  if (success === "true" || cancelled === "true") {
    return <PaymentSuccess />;
  }

  const plansDisplay: PlanDisplay[] = [
    {
      id: "free",
      name: "Pro začátečníky",
      price: isYearly ? "4900 Kč" : "490 Kč",
      period: isYearly ? "rok" : "měsíc",
      description: "Ideální pro začátečníky",
      icon: Zap,
      features: [
        { text: "500 kreditů", included: true },
        { text: "Přístup ke všem rychlým funkcím", included: true },
        { text: "Přístup k 1 agentovi", included: true },
        { text: "Základní podpora", included: true },
        { text: "AI komunita", included: true },
        { text: "Prioritní podpora", included: false }
      ]
    },
    {
      id: "pro",
      name: "Pro profesionály",
      price: isYearly ? "14900 Kč" : "1490 Kč",
      period: isYearly ? "rok" : "měsíc",
      description: "Pro pokročilé uživatele",
      popular: true,
      icon: Crown,
      features: [
        { text: "2000 kreditů", included: true },
        { text: "Všechny rychlé funkce", included: true },
        { text: "Neomezený počet agentů", included: true },
        { text: "Prioritní podpora", included: true },
        { text: "AI komunita", included: true },
        { text: "Analytics a reporty", included: true }
      ]
    },
    {
      id: "enterprise",
      name: "Firemní",
      price: "Na míru",
      period: "",
      description: "Řešení pro firmy",
      icon: Building2,
      features: [
        { text: "Všechno z Pro plánu", included: true },
        { text: "Neomezené kredity", included: true },
        { text: "Dedikovaný support", included: true },
        { text: "Custom AI modely", included: true },
        { text: "SLA guarantee", included: true },
        { text: "On-premise nasazení", included: true }
      ]
    }
  ];

  const handlePlanSelect = async (planId: string) => {
    setIsLoading(planId);
    
    try {
      if (planId === "enterprise") {
        toast.success("Přesměrování na kontakt...");
        const contactSection = document.getElementById("enterprise-contact");
        contactSection?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      
      await createStripeCheckout(planId, isYearly);
      
    } catch (error) {
      toast.error("Došlo k chybě. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(null);
    }
  };

  if (subscriptionLoading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className={`max-w-5xl mx-auto space-y-12 ${commonThemeClasses.pageContainer}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className={`text-4xl font-bold ${commonThemeClasses.headingPrimary}`}>Jednoduché ceny</h1>
        <p className={`text-xl ${commonThemeClasses.textMuted}`}>
          Začněte zdarma, upgradujte když potřebujete více
        </p>
        <Badge variant="outline" className="text-sm px-3 py-1">
          Aktuální plán: {currentPlan.name}
        </Badge>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <span className={isYearly ? commonThemeClasses.textMuted : commonThemeClasses.headingPrimary}>
            Měsíčně
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              isYearly ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isYearly ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={isYearly ? commonThemeClasses.headingPrimary : commonThemeClasses.textMuted}>
            Ročně
            <Badge variant="secondary" className="ml-2 text-xs">
              16% sleva
            </Badge>
          </span>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plansDisplay.map((plan) => {
          const IconComponent = plan.icon;
          const isCurrentPlan = isPlanActive(plan.id);
          
          return (
            <Card
              key={plan.id}
              className={`relative transition-all duration-200 ${
                plan.popular 
                  ? `border-2 ${themeColors.variants.highlightBorders.blue} shadow-lg` 
                  : `${commonThemeClasses.card} hover:border-accent-foreground/20`
              } ${isCurrentPlan ? `${themeColors.variants.highlights.blue}` : `${commonThemeClasses.cardHover}`}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-600 dark:bg-blue-500 text-white px-3 py-1">
                    Nejpopulárnější
                  </Badge>
                </div>
              )}

              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  {/* Plan Header */}
                  <div className="space-y-2">
                    <IconComponent className={`h-8 w-8 mx-auto ${
                      plan.id === 'free' ? commonThemeClasses.textMuted :
                      plan.id === 'pro' ? commonThemeClasses.headingPrimary : 'text-blue-600 dark:text-blue-400'
                    }`} />
                    <h3 className={`text-2xl font-bold ${commonThemeClasses.headingPrimary}`}>{plan.name}</h3>
                    <p className={commonThemeClasses.textMuted}>{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="space-y-1">
                    <div className={`text-4xl font-bold ${commonThemeClasses.headingPrimary}`}>
                      {plan.price}
                    </div>
                    {plan.period && (
                      <div className={commonThemeClasses.textMuted}>/ {plan.period}</div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 text-left">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                          feature.included ? themeColors.variants.highlights.green : "bg-muted"
                        }`}>
                          <Check className={`w-2.5 h-2.5 ${
                            feature.included ? "text-green-600 dark:text-green-400" : commonThemeClasses.textMuted
                          }`} />
                        </div>
                        <span className={`text-sm ${
                          feature.included ? commonThemeClasses.headingPrimary : commonThemeClasses.textMuted
                        }`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="pt-4">
                    {isCurrentPlan ? (
                      <Button variant="outline" className="w-full" disabled>
                        Aktuální plán
                      </Button>
                    ) : plan.id === "enterprise" ? (
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => handlePlanSelect(plan.id)}
                        disabled={isLoading === plan.id}
                      >
                        {isLoading === plan.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            Kontaktovat
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    ) : (
                      <Button 
                        className={`w-full ${
                          plan.popular 
                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                        }`}
                        onClick={() => handlePlanSelect(plan.id)}
                        disabled={isLoading === plan.id}
                      >
                        {isLoading === plan.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : plan.popular ? (
                          `Vybrat Pro profesionály`
                        ) : (
                          `Vybrat ${plan.name}`
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Contact & Special Offers Section */}
      <div className="space-y-6">
        {/* Student & Non-profit Discount */}
        <div className={`${themeColors.variants.highlights.green} rounded-lg p-6 border text-center`}>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-green-900 dark:text-green-100">🎓 Speciální sleva 20%</h3>
            <p className="text-green-700 dark:text-green-300">
              Pro studenty a neziskové organizace nabízíme 20% slevu na všechny placené plány
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
              <Button variant="outline" className="border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20">
                <Mail className="mr-2 h-4 w-4" />
                agent@mai.cz
              </Button>
              <Button variant="outline" className="border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20">
                <Phone className="mr-2 h-4 w-4" />
                +420 771 110 568
              </Button>
            </div>
          </div>
        </div>

        {/* Enterprise Contact Section */}
        <div id="enterprise-contact" className={`${themeColors.variants.highlights.blue} rounded-lg p-8 border`}>
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">Firemní řešení</h3>
              <p className="text-blue-700 dark:text-blue-300">
                Potřebujete custom řešení pro vaši firmu? Kontaktujte nás pro individuální nabídku.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <Mail className="mr-2 h-4 w-4" />
                agent@mai.cz
              </Button>
              <Button variant="outline" className="border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <Phone className="mr-2 h-4 w-4" />
                +420 771 110 568
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t pt-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Často kladené otázky</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Mohu kdykoliv změnit plán?</h3>
            <p className="text-gray-600">
              Ano, můžete upgradovat nebo downgrade kdykoliv. Změny se projeví okamžitě.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Jsou data v bezpečí?</h3>
            <p className="text-gray-600">
              Všechna data jsou šifrována a uložena v souladu s GDPR.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Mohu zrušit předplatné?</h3>
            <p className="text-gray-600">
              Samozřejmě. Můžete zrušit kdykoliv bez výpovědní lhůty.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Nabízíte slevy?</h3>
            <p className="text-gray-600">
              Ano, nabízíme 20% slevu pro studenty a neziskové organizace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 