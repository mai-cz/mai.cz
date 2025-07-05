import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Sparkles, 
  Brain, 
  Target, 
  Zap, 
  Info, 
  Shield, 
  CheckCircle,
  Building2,
  Users,
  Globe,
  TrendingUp,
  Eye,
  Settings,
  Upload,
  RefreshCw,
  Plus,
  Compass,
  Lightbulb,
  Activity,
  BarChart3,
  Award,
  FileText,
  Image
} from 'lucide-react';
import { BrandContextUploader } from './BrandContextUploader';
import { BrandProfileDisplay } from './BrandProfileDisplay';
import { useBrandMemory } from '@/hooks/useBrandMemory';
import { useToast } from '@/hooks/use-toast';

function BrandMemoryPage() {
  const { toast } = useToast();
  const { brandContext, hasAnalyzedProfile, loading } = useBrandMemory();
  const [activeView, setActiveView] = useState<'overview' | 'setup' | 'profile'>('overview');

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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Načítám Moji Značku
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Připravuji vaše brand data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Determine what view to show based on brand context state
  const currentView = hasAnalyzedProfile ? 'profile' : (brandContext ? 'setup' : 'overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                  Moje Značka
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  {hasAnalyzedProfile ? 'Kompletní brand profil' : 'Vytvořte svůj brand profil'}
                </p>
              </div>
            </div>
            
            {hasAnalyzedProfile && (
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Aktivní
                </Badge>
                <Button variant="outline" size="sm" className="hover:shadow-md transition-all duration-200">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Aktualizovat</span>
                </Button>
              </div>
            )}
          </div>

          {/* Progress indicator */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Kompletnost profilu
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {hasAnalyzedProfile ? '100%' : (brandContext ? '60%' : '0%')}
              </span>
            </div>
            <Progress 
              value={hasAnalyzedProfile ? 100 : (brandContext ? 60 : 0)} 
              className="h-2"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
          {currentView === 'overview' && <OverviewView />}
          {currentView === 'setup' && (
            <SetupView 
              onSuccess={handleSuccess} 
              onError={handleError}
              brandContext={brandContext}
            />
          )}
          {currentView === 'profile' && (
            <ProfileView 
              brandContext={brandContext}
              onSuccess={handleSuccess}
              onError={handleError}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Overview View - Initial state with benefits and setup
function OverviewView() {
  const [startSetup, setStartSetup] = useState(false);
  
  if (startSetup) {
    return <SetupView onSuccess={() => {}} onError={() => {}} brandContext={null} />;
  }
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 rounded-2xl" />
        <div className="relative max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">
            Vytvořte AI-powered brand profil
          </h2>
          <p className="text-blue-100 mb-6 text-lg">
            Nahrajte vaše brand materiály a získejte komplexní analýzu, která zajistí konzistentní komunikaci napříč všemi AI nástroji.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => setStartSetup(true)}
          >
            <Plus className="h-5 w-5 mr-2" />
            Začít nastavení
          </Button>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-lg" />
      </div>

      {/* Benefits Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <BenefitTile
          icon={<Target className="h-6 w-6" />}
          title="Konzistentní komunikace"
          description="AI pozná váš tón a styl psaní napříč všemi nástroji"
          color="bg-blue-500"
        />
        <BenefitTile
          icon={<Brain className="h-6 w-6" />}
          title="Automatická analýza"
          description="Extrakce klíčových slov, hodnot a brand charakteristik"
          color="bg-purple-500"
        />
        <BenefitTile
          icon={<Zap className="h-6 w-6" />}
          title="Rychlejší tvorba"
          description="Generování obsahu podle vašeho brand identity"
          color="bg-emerald-500"
        />
        <BenefitTile
          icon={<Users className="h-6 w-6" />}
          title="Cílová skupina"
          description="Přesné targeting na základě brand analýzy"
          color="bg-orange-500"
        />
        <BenefitTile
          icon={<BarChart3 className="h-6 w-6" />}
          title="Konkurenční analýza"
          description="Pozicionování vůči konkurenci a tržní příležitosti"
          color="bg-red-500"
        />
        <BenefitTile
          icon={<Award className="h-6 w-6" />}
          title="Premium kvalita"
          description="Profesionální výstupy na úrovni brand agentur"
          color="bg-indigo-500"
        />
      </div>

      {/* What to upload */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6">
          Co můžete nahrát?
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <UploadOption
            icon={<FileText className="h-5 w-5" />}
            title="Dokumenty"
            items={["Prezentace", "Propozice", "Brand manuály", "Nabídky"]}
          />
          <UploadOption
            icon={<Image className="h-5 w-5" />}
            title="Vizuály"
            items={["Loga", "Vizuální identita", "Firemní fotky", "Infografiky"]}
          />
          <UploadOption
            icon={<Globe className="h-5 w-5" />}
            title="Webové zdroje"
            items={["Hlavní stránka", "O nás", "RSS feed", "Blog"]}
          />
          <UploadOption
            icon={<Settings className="h-5 w-5" />}
            title="Nastavení"
            items={["Tón komunikace", "Cílová skupina", "Hodnoty", "Konkurence"]}
          />
        </div>
      </div>

      {/* Process Steps */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 text-center">
          Jak to funguje?
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <ProcessStep
            number="1"
            title="Nahrajte materiály"
            description="Dokumenty, obrázky, webové stránky a další brand materiály"
            icon={<Upload className="h-5 w-5" />}
          />
          <ProcessStep
            number="2"
            title="AI analýza"
            description="Automatická extrakce brand charakteristik, tónu a klíčových slov"
            icon={<Brain className="h-5 w-5" />}
          />
          <ProcessStep
            number="3"
            title="Použití v nástrojích"
            description="Konzistentní generování obsahu napříč všemi AI funkcemi"
            icon={<Sparkles className="h-5 w-5" />}
          />
        </div>
      </div>

      {/* Security info */}
      <SecuritySection />
    </div>
  );
}

// Setup View - Brand context uploader
function SetupView({ onSuccess, onError, brandContext }: any) {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Nastavení brand profilu
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Vyplňte informace o vaší značce a nahrajte relevantní materiály
          </p>
        </div>
        
        <div className="p-6">
          <BrandContextUploader
            onSuccess={onSuccess}
            onError={onError}
            initialData={brandContext}
          />
        </div>
      </div>
    </div>
  );
}

// Profile View - Complete brand profile display
function ProfileView({ brandContext, onSuccess, onError }: any) {
  const [showUploader, setShowUploader] = useState(false);

  return (
    <div className="space-y-8">
      {/* Action buttons */}
      <div className="flex items-center gap-4">
        <Button 
          onClick={() => setShowUploader(!showUploader)}
          variant={showUploader ? "secondary" : "default"}
        >
          <Settings className="h-4 w-4 mr-2" />
          {showUploader ? "Skrýt nastavení" : "Upravit nastavení"}
        </Button>
        <Button variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Znovu analyzovat
        </Button>
      </div>

      {showUploader ? (
        // When uploader is shown: Form + Brand Profile
        <>
          {/* Uploader Form */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in slide-in-from-top-2 duration-300">
            <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                  <Settings className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Upravit brand profil
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Aktualizujte informace o vaší značce
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <BrandContextUploader
                onSuccess={onSuccess}
                onError={onError}
                initialData={brandContext}
              />
            </div>
          </div>

          {/* Strategic Brand Profile Display */}
          <BrandProfileDisplay 
            profileData={brandContext}
            onRegenerate={() => {
              // Handle regeneration
            }}
          />
        </>
      ) : (
        // When uploader is hidden: Only Brand Profile
        <BrandProfileDisplay 
          profileData={brandContext}
          onRegenerate={() => {
            // Handle regeneration
          }}
        />
      )}
    </div>
  );
}

// Benefit Tile Component
function BenefitTile({ icon, title, description, color }: any) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300 group cursor-pointer hover:-translate-y-1">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
        {icon}
      </div>
      <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// Upload Option Component
function UploadOption({ icon, title, items }: any) {
  return (
    <div className="text-center group cursor-pointer hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center mx-auto mb-3 text-slate-600 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300">
        {icon}
      </div>
      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
        {title}
      </h4>
      <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        {items.map((item: string, index: number) => (
          <li key={index} className="group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-200">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Security Section Component
function SecuritySection() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Bezpečnost a ochrana dat
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Vaše data jsou plně chráněna a používána pouze pro personalizaci
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Shield className="h-4 w-4 text-green-500" />
            Technická bezpečnost
          </h4>
          <ul className="space-y-3">
            {[
              "AES-256 šifrování všech souborů",
              "Zabezpečené Supabase Storage",
              "Přístup pouze pro váš účet",
              "Automatické zálohování"
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Právní garance
          </h4>
          <ul className="space-y-3">
            {[
              "100% GDPR compliance",
              "Žádné sdílení s třetími stranami",
              "Vaše plné vlastnictví dat",
              "Právo na smazání kdykoliv"
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Process Step Component
function ProcessStep({ number, title, description, icon }: any) {
  return (
    <div className="text-center group">
      <div className="relative mb-4">
        <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto shadow-lg border border-slate-200 dark:border-slate-700 group-hover:shadow-xl transition-all duration-300">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
            {icon}
          </div>
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          {number}
        </div>
      </div>
      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
        {title}
      </h4>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default BrandMemoryPage; 