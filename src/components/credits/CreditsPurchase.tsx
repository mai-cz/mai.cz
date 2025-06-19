
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Zap } from "lucide-react";
import { useCredits } from "@/hooks/useCredits";

const CREDIT_PACKAGES = [
  {
    amount: 20000, // 200 Kč v haléřích
    display: "200 Kč",
    popular: false,
  },
  {
    amount: 50000, // 500 Kč v haléřích
    display: "500 Kč",
    popular: true,
  },
  {
    amount: 100000, // 1000 Kč v haléřích
    display: "1000 Kč",
    popular: false,
  },
];

export default function CreditsPurchase() {
  const { purchaseCredits, isLoading } = useCredits();

  const handlePurchase = (amount: number) => {
    console.log("Purchasing credits with amount:", amount);
    purchaseCredits(amount);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Nabít kredity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 mb-6">
          Vyberte si balíček kreditů pro používání AI agentů. Platba probíhá bezpečně přes Stripe.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CREDIT_PACKAGES.map((pkg) => (
            <div
              key={pkg.amount}
              className={`relative border rounded-lg p-4 ${
                pkg.popular 
                  ? "border-blue-500 bg-blue-50" 
                  : "border-gray-200"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    Populární
                  </span>
                </div>
              )}
              
              <div className="text-center space-y-3">
                <div className="text-2xl font-bold text-gray-900">
                  {pkg.display}
                </div>
                
                <Button
                  onClick={() => handlePurchase(pkg.amount)}
                  disabled={isLoading}
                  className={`w-full ${
                    pkg.popular 
                      ? "bg-blue-600 hover:bg-blue-700" 
                      : "bg-gray-900 hover:bg-gray-800"
                  }`}
                >
                  {isLoading ? "Zpracovávám..." : "Koupit"}
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-xs text-gray-500 mt-4">
          Po kliknutí na "Koupit" budete přesměrováni na bezpečnou platební bránu Stripe.
          Kredity budou připsány okamžitě po úspěšné platbě.
        </div>
      </CardContent>
    </Card>
  );
}
