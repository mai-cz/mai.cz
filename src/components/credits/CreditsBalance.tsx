import React from 'react';
import { Coins, AlertCircle, Loader2 } from 'lucide-react';
import { useCredits } from '@/hooks/use-credits';
import { useSubscription } from '@/hooks/useSubscription';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CreditsBalanceProps {
  className?: string;
  showCurrency?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'minimal' | 'detailed';
}

export const CreditsBalance: React.FC<CreditsBalanceProps> = ({
  className,
  showCurrency = false,
  onClick,
  variant = 'default'
}) => {
  const { credits, loading, error, formatCreditsAsCurrency } = useCredits();
  const { hasActiveSubscription } = useSubscription();

  if (loading) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Loader2 className="h-4 w-4 animate-spin" />
        {variant !== 'minimal' && <span className="text-sm text-muted-foreground">Načítání...</span>}
      </div>
    );
  }

  if (error || !credits) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <AlertCircle className="h-4 w-4 text-destructive" />
        {variant !== 'minimal' && <span className="text-sm text-destructive">Chyba při načítání kreditů</span>}
      </div>
    );
  }

  const currentBalance = credits.balance || 0;
  // Pro free plán s 50 kredity nezobrazuj varování, pro ostatní < 50
  const isLowBalance = currentBalance < 30; // Méně než 30 kreditů
  const isCriticalBalance = currentBalance < 10; // Méně než 10 kreditů

  const balanceColor = isCriticalBalance 
    ? 'text-destructive' 
    : isLowBalance 
    ? 'text-yellow-600' 
    : 'text-primary';

  const badgeVariant = isCriticalBalance 
    ? 'destructive' 
    : isLowBalance 
    ? 'secondary' 
    : 'default';

  if (variant === 'minimal') {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={onClick}
        className={cn("flex items-center gap-2 h-10 px-4 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800", className)}
      >
        <Coins className="h-4 w-4 text-slate-700 dark:text-slate-300" />
        <span className={cn("font-medium text-gray-900 dark:text-white")}>
          {currentBalance}
        </span>
      </Button>
    );
  }

  if (variant === 'detailed') {
    return (
      <div className={cn("flex flex-col gap-2 p-3 bg-card rounded-lg border", className)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Zůstatek kreditů</span>
          </div>
          <Badge variant={badgeVariant}>
            {currentBalance} kreditů
          </Badge>
        </div>
        
        {(isLowBalance || isCriticalBalance) && (
          <div className="flex items-start gap-2 p-2 bg-muted rounded text-sm">
            <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-700">
                {isCriticalBalance ? 'Kriticky nízký zůstatek!' : 'Nízký zůstatek kreditů'}
              </p>
              <p className="text-muted-foreground">
                Doporučujeme doplnit kredity pro pokračování v používání funkcí.
              </p>
            </div>
          </div>
        )}

        {onClick && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClick}
            className="w-full"
          >
            Spravovat kredity
          </Button>
        )}
      </div>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className={cn("flex items-center gap-2 h-9 px-3", className)}
    >
      <div className="flex items-center gap-2">
        <Coins className={cn("h-4 w-4", balanceColor)} />
        <div className="flex flex-col items-start">
          <span className="text-xs text-muted-foreground">Kredity</span>
          <span className={cn("text-sm font-medium leading-none", balanceColor)}>
            {currentBalance} kreditů
          </span>
        </div>
      </div>
      
      {(isLowBalance || isCriticalBalance) && (
        <AlertCircle className="h-3 w-3 text-yellow-600" />
      )}
    </Button>
  );
};

export default CreditsBalance;
