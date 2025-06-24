import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Brain, Target, Zap, Info, Shield, CheckCircle } from 'lucide-react';
import { BrandContextUploader } from './BrandContextUploader';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { commonThemeClasses } from '@/lib/theme-colors';
import { useToast } from '@/hooks/use-toast';

function BrandMemoryPage() {
  const { toast } = useToast();
  const { brandContext, hasAnalyzedProfile, loading } = useBrandMemory();

  const handleSuccess = () => {
    toast({
      title: "Úspěch!",
      description: "Moje Značka byla úspěšně aktualizována",
      duration: 3000
    });
  };

  const handleError = (error: string) => {
    toast({
      title: "Chyba",
      description: error,
      variant: "destructive",
      duration: 5000
    });
  };

  if (loading) {
    return (
      <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className={`${commonThemeClasses.textMuted}`}>Načítám Moji Značku...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>
        
        <div>
          <h1 className={`text-2xl md:text-3xl font-bold ${commonThemeClasses.headingPrimary} mb-2`}>
            Moje Značka
          </h1>
          <p className={`${commonThemeClasses.textMuted} max-w-2xl mx-auto`}>
            Vytvořte personalizovaný profil vaší značky, který AI agenti použijí pro generování konzistentního obsahu
          </p>
        </div>

        {/* Status badge */}
        {hasAnalyzedProfile && (
          <div className="flex justify-center">
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
              <CheckCircle className="h-3 w-3 mr-1" />
              Brand profil je aktivní
            </Badge>
          </div>
        )}
      </div>

      {/* Hodnoty a benefity */}
      <div className="grid md:grid-cols-3 gap-6 w-3/4 mx-auto">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-10 h-10 mx-auto rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-3">
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold mb-2">Konzistentní styl</h3>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              AI pozná váš tón komunikace a styl psaní
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-10 h-10 mx-auto rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-3">
              <Brain className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold mb-2">Automatická analýza</h3>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Extrakce klíčových slov a brand charakteristik
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-10 h-10 mx-auto rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-3">
              <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold mb-2">Rychlejší tvorba</h3>
            <p className={`text-sm ${commonThemeClasses.textMuted}`}>
              Generování obsahu podle vašeho brand stylu
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main content */}
      <div className="w-3/4 mx-auto">
        <BrandContextUploader
          onSuccess={handleSuccess}
          onError={handleError}
        />
      </div>

      {/* Informace o bezpečnosti */}
      <Card className="w-3/4 mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="h-5 w-5 text-blue-600" />
            Bezpečnost a ochrana dat
          </CardTitle>
          <CardDescription>
            Vaše brand data jsou plně chráněna a používána pouze pro personalizaci AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Shield className="h-4 w-4 text-blue-600" />
                Technická bezpečnost
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  AES-256 šifrování všech nahraných souborů
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Zabezpečené Supabase Storage
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Přístup pouze pro váš účet
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Automatické zálohování
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Právní garance
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  100% GDPR compliance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Žádné sdílení s třetími stranami
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Vaše plné vlastnictví dat
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  Právo na smazání kdykoliv
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nápověda */}
      <Card className="w-3/4 mx-auto bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900 dark:text-blue-100">
                Doporučení pro nejlepší výsledky
              </h4>
              <div className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <p><strong>Dokumenty:</strong> Firemní prezentace, propozice, nabídky, branding manuály</p>
                <p><strong>Website:</strong> URL hlavní stránky nebo stránky "O nás"</p>
                <p><strong>Obrázky:</strong> Loga, vizuální identita, firemní obrázky, vizuály</p>
                <p><strong>Tip:</strong> Čím více relevantních dat nahrajete, tím přesnější bude analýza</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default BrandMemoryPage; 