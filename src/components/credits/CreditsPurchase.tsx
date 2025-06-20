import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Zap } from "lucide-react";
import { toast } from "@/components/ui/sonner";

const creditPackages = [
  {
    amount: 20000, // 200 Kč
    display: "200 Kč",
    bonus: null,
    description: "Začátečnický balíček"
  },
  {
    amount: 50000, // 500 Kč  
    display: "500 Kč",
    bonus: "10% bonus",
    description: "Oblíbený balíček"
  },
  {
    amount: 100000, // 1000 Kč
    display: "1000 Kč", 
    bonus: "20% bonus",
    description: "Nejlepší hodnota"
  }
];

const CreditsPurchase = () => {
  const [isLoading, setIsLoading] = useState<number | null>(null);

  const handlePurchase = async (packageIndex: number) => {
    setIsLoading(packageIndex);
    
    // Mock purchase process
    setTimeout(() => {
      toast.success("Platební funkcionalita je momentálně nedostupná", {
        description: "Pracujeme na nové implementaci plateb."
      });
      setIsLoading(null);
    }, 1000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Nákup kreditů
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Vyberte si balíček kreditů pro používání AI agentů a rychlých funkcí.
        </p>
        
        <div className="grid grid-cols-1 gap-3">
          {creditPackages.map((pkg, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Zap className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">{pkg.display}</div>
                  <div className="text-sm text-muted-foreground">{pkg.description}</div>
                </div>
                {pkg.bonus && (
                  <Badge variant="secondary" className="ml-2">
                    {pkg.bonus}
                  </Badge>
                )}
              </div>
              
              <Button
                onClick={() => handlePurchase(index)}
                disabled={isLoading !== null}
                variant="outline"
                size="sm"
                className="min-w-[80px]"
              >
                {isLoading === index ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                ) : (
                  "Koupit"
                )}
              </Button>
            </div>
          ))}
        </div>

        <div className="text-xs text-muted-foreground p-3 bg-muted/50 rounded-lg">
          <p>• Kredity nevyprší</p>
          <p>• Platební funkcionalita v přípravě</p>  
          <p>• Okamžité připsání na účet</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CreditsPurchase;
