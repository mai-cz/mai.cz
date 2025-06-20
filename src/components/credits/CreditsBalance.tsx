import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coins } from "lucide-react";

const CreditsBalance = () => {
  // Mock data for UI presentation
  const mockCredits = {
    balance: 250000, // 2500 Kč
    user_id: "mock-user",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  const mockTransactions = [
    {
      id: "1",
      amount: 50000,
      type: "purchase" as const,
      description: "Nabití kreditů - 500 Kč",
      status: "completed" as const,
      created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: "2", 
      amount: -2500,
      type: "usage" as const,
      description: "Použití AI agenta",
      status: "completed" as const,
      created_at: new Date(Date.now() - 3600000).toISOString()
    }
  ];

  const formatCredits = (amount: number) => {
    return `${(amount / 100).toFixed(0)} Kč`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5" />
          Zůstatek kreditů
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">
            {formatCredits(mockCredits.balance)}
          </div>
          <p className="text-sm text-muted-foreground">
            Dostupné kredity
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium">Poslední transakce</h4>
          <div className="space-y-2">
            {mockTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-2 border rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(transaction.created_at).toLocaleDateString('cs-CZ')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{formatCredits(Math.abs(transaction.amount))}
                  </span>
                  <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                    {transaction.status === 'completed' ? 'Dokončeno' : 'Čekající'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CreditsBalance;
