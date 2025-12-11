import SubscriptionPlans from "@/components/subscription/SubscriptionPlans";
import { useCredits } from "@/hooks/use-credits";
import { useSubscription } from "@/hooks/useSubscription";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const SubscriptionPage = () => {
  const { syncCreditsWithPlan } = useCredits();
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();
  const { getCurrentPlan } = useSubscription();

  const handleSyncCredits = async () => {
    setIsSyncing(true);
    
    try {
      const success = await syncCreditsWithPlan();
      if (success) {
        toast({
          title: "Kredity načteny!",
          description: "Kredity podle vašeho plánu byly úspěšně přidány."
        });
              } else {
        toast({
          title: "Chyba při načítání",
          description: "Nepodařilo se načíst kredity. Zkuste to prosím znovu.",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst kredity.",
        variant: "destructive"
      });
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Subscription Plans */}
        <div>
          <SubscriptionPlans />
        </div>

        {/* Sync Credits Button */}
        <div className="flex justify-center">
          <Button 
            onClick={handleSyncCredits}
            disabled={isSyncing}
            variant="outline"
            className="bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-full h-11 px-6"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Načítám...' : 'Reset měsíčních kreditů'}
          </Button>
        </div>

        {/* How Credits Work - Spotify Section */}
        <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 mb-3">
              <div className="w-2 h-2 bg-slate-700 dark:bg-slate-400 rounded-full"></div>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Jak to funguje</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Kredity jsou jednoduché
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Každý měsíc dostanete nové kredity • Nevyužité kredity se přenášejí
            </p>
          </div>
                
          {/* Credit amounts grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">50</div>
              <div className="text-xs text-gray-700 dark:text-gray-300 font-medium mb-0.5">Zdarma</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">50 kreditů</div>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">500</div>
              <div className="text-xs text-gray-700 dark:text-gray-300 font-medium mb-0.5">Starter</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">500 kreditů</div>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">2000</div>
              <div className="text-xs text-gray-700 dark:text-gray-300 font-medium mb-0.5">Pro</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">2000 kreditů</div>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">10000</div>
              <div className="text-xs text-gray-700 dark:text-gray-300 font-medium mb-0.5">Business</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">10000 kreditů</div>
            </div>
          </div>
                
          {/* Explanation icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-11 h-11 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 bg-slate-700 dark:bg-slate-400 rounded-full"></div>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Měsíční reset</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Nové kredity každý měsíc</div>
            </div>
            
            <div className="text-center">
              <div className="w-11 h-11 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                <div className="w-4 h-4 bg-slate-700 dark:bg-slate-400 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-slate-700 dark:bg-slate-400 rounded-full ml-1"></div>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Přenos kreditů</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Nevyužité se přenášejí</div>
            </div>
            
            <div className="text-center">
              <div className="w-11 h-11 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                <div className="w-1.5 h-1.5 bg-slate-700 dark:bg-slate-400 rounded-full mr-1"></div>
                <div className="w-1.5 h-1.5 bg-slate-700 dark:bg-slate-400 rounded-full mr-1"></div>
                <div className="w-1.5 h-1.5 bg-slate-700 dark:bg-slate-400 rounded-full"></div>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Jednoduché funkce</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">3-4 kredity za email či post</div>
            </div>
            
            <div className="text-center">
              <div className="w-11 h-11 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                <div className="w-2.5 h-2.5 bg-slate-700 dark:bg-slate-400 rounded-full"></div>
                <div className="w-3.5 h-3.5 bg-slate-700 dark:bg-slate-400 rounded-full ml-1"></div>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Pokročilé funkce</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">8-12 kreditů za AI analýzy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage; 