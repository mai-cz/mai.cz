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
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-blue-100/50 dark:bg-gradient-to-br dark:from-[hsl(240,8%,7%)] dark:via-gray-900 dark:to-blue-950/30">
      {/* Background decorative effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]"></div>
        </div>
        
        {/* Floating orbs */}
        <div className="absolute inset-0 opacity-40 dark:opacity-20">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-100/60 to-purple-100/40 dark:from-blue-500/40 dark:to-blue-600/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-100/40 to-blue-100/30 dark:from-blue-600/30 dark:to-blue-500/20 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="relative z-10 pt-6 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Subscription Plans */}
          <div className="mb-20">
            <SubscriptionPlans />
          </div>

          {/* Sync Credits Button */}
          <div className="flex justify-center mb-12">
            <Button 
              onClick={handleSyncCredits}
              disabled={isSyncing}
              variant="outline"
              className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-blue-200/60 dark:border-blue-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/50"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Načítám...' : 'Reset měsíčních kreditů'}
            </Button>
          </div>

          {/* How Credits Work - Beautiful Section */}
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Background card with subtle gradient */}
              <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gray-200/60 dark:border-gray-700/60 shadow-xl shadow-blue-500/5">
                
                {/* Header */}
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 dark:bg-blue-950/50 border border-blue-200/60 dark:border-blue-800/60 mb-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Jak to funguje</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                    Kredity jsou jednoduché
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">
                    Každý měsíc dostanete nové kredity • Nevyužité kredity se přenášejí
                  </p>
                </div>
                
                {/* Credit amounts grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  <div className="group">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 rounded-2xl p-6 border border-green-200/60 dark:border-green-800/60 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">50</div>
                      <div className="text-sm text-green-700 dark:text-green-300 font-medium">Zdarma</div>
                      <div className="text-xs text-green-600/70 dark:text-green-400/70 mt-1">50 kreditů</div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50 rounded-2xl p-6 border border-blue-200/60 dark:border-blue-800/60 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">500</div>
                      <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">Starter</div>
                      <div className="text-xs text-blue-600/70 dark:text-blue-400/70 mt-1">500 kreditů</div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/50 dark:to-indigo-950/50 rounded-2xl p-6 border border-purple-200/60 dark:border-purple-800/60 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">2000</div>
                      <div className="text-sm text-purple-700 dark:text-purple-300 font-medium">Pro</div>
                      <div className="text-xs text-purple-600/70 dark:text-purple-400/70 mt-1">2000 kreditů</div>
                    </div>
                  </div>
                  
                  <div className="group">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/50 dark:to-amber-950/50 rounded-2xl p-6 border border-orange-200/60 dark:border-orange-800/60 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">10000</div>
                      <div className="text-sm text-orange-700 dark:text-orange-300 font-medium">Business</div>
                      <div className="text-xs text-orange-600/70 dark:text-orange-400/70 mt-1">10000 kreditů</div>
                    </div>
                  </div>
                </div>
                
                {/* Explanation with beautiful icons */}
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Měsíční reset</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Nové kredity každý měsíc</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <div className="w-5 h-5 bg-orange-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-orange-500 rounded-full ml-1"></div>
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Přenos kreditů</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Nevyužité se přenášejí</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Jednoduché funkce</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">3-4 kredity za email či post</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div className="w-4 h-4 bg-purple-500 rounded-full ml-1"></div>
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Pokročilé funkce</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">8-12 kreditů za AI analýzy</div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage; 