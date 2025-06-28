import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Target, Lightbulb, Clock, CheckCircle } from "lucide-react";

const GuidesPage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Návody a Tutoriály</h2>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            V přípravě
          </Badge>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Připravujeme pro vás kompletní průvodce využitím AI v podnikání i práci
        </p>
      </div>

      {/* Main Coming Soon Card */}
      <Card className="border-2 border-dashed border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <CardTitle className="text-2xl text-gray-900 dark:text-gray-100">
            Praktické návody pro každého
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Vytváříme detailní návody jak použít AI pro konkrétní praktické účely, které vám pomohou 
            v podnikání i každodenní práci. Obsah bude zaměřen na praktické ukázky pro všechny uživatele 
            – od úplných začátečníků až po pokročilejší.
          </p>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Konkrétní případy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Reálné příklady použití AI v různých odvětvích
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Pro všechny úrovně</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Od začátečníků po pokročilé uživatele
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                <Lightbulb className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Praktické tipy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Ověřené postupy a best practices
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Krok za krokem</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Detailní postupy s obrázky a videi
              </p>
            </div>
          </div>

          {/* Coming Soon Timeline */}
          <div className="mt-8 p-6 bg-white dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-semibold text-gray-900 dark:text-gray-100">Plánované obsah</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
              <div className="space-y-2">
                <p className="font-medium text-gray-900 dark:text-gray-100">📝 Copywriting a marketing</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">🏢 Automatizace procesů</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">📊 Analýza dat a reporty</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-gray-900 dark:text-gray-100">💼 Obchodní prezentace</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">🎯 Personalizace obsahu</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">⚡ Rychlé řešení problémů</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuidesPage; 