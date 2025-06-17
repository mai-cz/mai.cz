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
      price: "490 Kč",
      period: "měsíc",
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
      price: "1490 Kč",
      period: "měsíc",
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
      
      await createStripeCheckout(planId);
      
    } catch (error) {
      toast.error("Došlo k chybě. Zkuste to prosím znovu.");
    } finally {
      setIsLoading(null);
    }
  };

  if (subscriptionLoading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Jednoduché ceny</h1>
        <p className="text-xl text-gray-600">
          Začněte zdarma, upgradujte když potřebujete více
        </p>
        <Badge variant="outline" className="text-sm px-3 py-1">
          Aktuální plán: {currentPlan.name}
        </Badge>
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
                  ? "border-2 border-gray-900 shadow-lg" 
                  : "border border-gray-200 hover:border-gray-300"
              } ${isCurrentPlan ? "bg-gray-50" : "hover:shadow-md"}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gray-900 text-white px-3 py-1">
                    Nejpopulárnější
                  </Badge>
                </div>
              )}

              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  {/* Plan Header */}
                  <div className="space-y-2">
                    <IconComponent className={`h-8 w-8 mx-auto ${
                      plan.id === 'free' ? 'text-gray-600' :
                      plan.id === 'pro' ? 'text-gray-900' : 'text-blue-600'
                    }`} />
                    <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-gray-500">{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="space-y-1">
                    <div className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </div>
                    {plan.period && (
                      <div className="text-gray-500">/ {plan.period}</div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 text-left">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                          feature.included ? "bg-green-100" : "bg-gray-100"
                        }`}>
                          <Check className={`w-2.5 h-2.5 ${
                            feature.included ? "text-green-600" : "text-gray-400"
                          }`} />
                        </div>
                        <span className={`text-sm ${
                          feature.included ? "text-gray-900" : "text-gray-400"
                        }`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full h-12 font-medium ${
                      plan.popular && !isCurrentPlan
                        ? "bg-gray-900 hover:bg-gray-800 text-white"
                        : plan.id === "enterprise" && !isCurrentPlan
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : ""
                    }`}
                    variant={isCurrentPlan ? "outline" : plan.popular ? "default" : "outline"}
                    onClick={() => handlePlanSelect(plan.id)}
                    disabled={isLoading === plan.id || isCurrentPlan}
                  >
                    {isLoading === plan.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Načítání...
                      </>
                    ) : isCurrentPlan ? (
                      "Aktuální plán"
                    ) : plan.id === "enterprise" ? (
                      "Kontaktovat"
                    ) : (
                      <>
                        Vybrat {plan.name}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Enterprise Contact */}
      <div id="enterprise-contact" className="text-center space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Potřebujete firemní řešení?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Vytvoříme pro vás customizované AI agenty přesně na míru vašim potřebám.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Button 
            variant="outline"
            className="border-gray-300 hover:bg-gray-50"
            onClick={() => window.open('tel:+420771110568')}
          >
            <Phone className="w-4 h-4 mr-2" />
            +420 771 110 568
          </Button>
          <Button 
            variant="outline"
            className="border-gray-300 hover:bg-gray-50"
            onClick={() => window.open('mailto:ai@mai.cz')}
          >
            <Mail className="w-4 h-4 mr-2" />
            ai@mai.cz
          </Button>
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
              Ano, nabízíme 50% slevu pro studenty a neziskové organizace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 