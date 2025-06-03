
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { useCredits } from "@/hooks/useCredits";

export default function CreditsBalance() {
  const { credits, transactions, isLoading, formatCredits } = useCredits();

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "purchase":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "usage":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <Wallet className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "purchase":
        return "text-green-600";
      case "usage":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-100 text-green-800">Dokončeno</Badge>;
      case "pending":
        return <Badge variant="secondary">Čekající</Badge>;
      case "failed":
        return <Badge variant="destructive">Neúspěšné</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Aktuální zůstatek
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">
            {formatCredits(credits?.balance || 0)}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Dostupné kredity pro používání AI agentů
          </p>
        </CardContent>
      </Card>

      {transactions.length > 0 && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Historie transakcí</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getTransactionIcon(transaction.type)}
                    <div>
                      <div className="font-medium">{transaction.description}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(transaction.created_at).toLocaleDateString("cs-CZ")}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`font-medium ${getTransactionColor(transaction.type)}`}>
                      {transaction.type === "purchase" ? "+" : "-"}
                      {formatCredits(Math.abs(transaction.amount))}
                    </div>
                    {getStatusBadge(transaction.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
