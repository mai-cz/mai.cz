import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle,
  DialogFooter 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Coins, 
  CreditCard, 
  Zap, 
  Star, 
  ArrowRight, 
  AlertTriangle 
} from 'lucide-react';
import { useCredits } from '@/hooks/use-credits';
import { useSubscription } from '@/hooks/useSubscription';

interface InsufficientCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  requiredCredits: number;
  functionName: string;
}

export const InsufficientCreditsModal: React.FC<InsufficientCreditsModalProps> = ({
  isOpen,
  onClose,
  requiredCredits,
  functionName
}) => {
  const { credits, formatCreditsAsCurrency } = useCredits();
  const { subscriptionPlans, createSubscriptionCheckout } = useSubscription();

  const currentBalance = credits?.balance || 0;
  const missingCredits = requiredCredits - currentBalance;

  const handleUpgrade = async (planId: string) => {
    try {
      const checkoutUrl = await createSubscriptionCheckout(planId, false);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error('Error during upgrade:', error);
    }
  };

  const creditPlans = [
    {
      id: 'credits-50',
      name: 'Malý balíček',
      credits: 50,
      price: '50 kreditů',
      value: '50 kreditů',
      popular: false
    },
    {
      id: 'credits-100',
      name: 'Střední balíček',
      credits: 100,
      price: '100 kreditů',
      value: '100 kreditů',
      popular: true,
      savings: '10%'
    },
    {
      id: 'credits-250',
      name: 'Velký balíček',
      credits: 250,
      price: '250 kreditů',
      value: '250 kreditů',
      popular: false,
      savings: '20%'
    }
  ];

  const subscriptionOptions = subscriptionPlans
    ?.filter(plan => plan.id !== 'free')
    ?.slice(0, 2) || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
            <AlertTriangle className="h-6 w-6 text-yellow-600" />
          </div>
          <DialogTitle className="text-xl">Nedostatek kreditů</DialogTitle>
          <DialogDescription className="text-base">
            Pro použití funkce <strong>{functionName}</strong> potřebujete{' '}
            <strong>{requiredCredits} kreditů</strong>, ale máte pouze{' '}
            <strong>{currentBalance} kreditů</strong>.
            <br />
            Chybí vám <strong>{missingCredits} kreditů</strong>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Credit Packages */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Coins className="h-5 w-5" />
              Kreditové balíčky
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {creditPlans.map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary">
                      Doporučeno
                    </Badge>
                  )}
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-center">{plan.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-center space-y-3">
                    <div>
                      <div className="text-2xl font-bold">{plan.price}</div>
                      <div className="text-sm text-muted-foreground">
                        {plan.credits} kreditů ({plan.value})
                      </div>
                      {plan.savings && (
                        <Badge variant="secondary" className="text-xs mt-1">
                          Ušetříte {plan.savings}
                        </Badge>
                      )}
                    </div>
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleUpgrade(plan.id)}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Koupit
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Subscription Options */}
          {subscriptionOptions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Star className="h-5 w-5" />
                Nebo přejděte na předplatné
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {subscriptionOptions.map((plan) => (
                  <Card key={plan.id} className="relative">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center justify-between">
                        {plan.name}
                        <Badge variant="outline">
                          {plan.monthly_credits || (plan.id === 'starter' ? 500 : plan.id === 'pro' ? 2000 : plan.id === 'business' ? 10000 : 50)} kreditů/měs
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-3">
                      <div className="text-sm text-muted-foreground">
                        {plan.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                      <Button 
                        className="w-full" 
                        variant="outline"
                        size="sm"
                        onClick={() => handleUpgrade(plan.id)}
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        Upgrade na {plan.name}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-3 p-3 bg-muted rounded-lg text-sm text-center">
                <p className="text-muted-foreground">
                  💡 S předplatným získáte neomezený přístup k funkcím + exkluzivní funkce
                </p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex justify-between">
          <Button variant="ghost" onClick={onClose}>
            Zrušit
          </Button>
          <div className="text-sm text-muted-foreground">
            Všechny platby jsou zabezpečené přes Stripe
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}; 