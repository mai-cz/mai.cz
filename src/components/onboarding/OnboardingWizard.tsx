import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Building2, 
  Phone, 
  Users, 
  Zap, 
  Target, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle,
  Sparkles,
  Check,
  Clock,
  Palette,
  Code,
  GraduationCap,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";

interface OnboardingWizardProps {
  user: any;
  onComplete: () => void;
}

interface OnboardingData {
  useCases: string[];
  problemsExpectations: string;
  companyInfo: {
    type: string;
    size: string;
    industry: string;
    website: string;
  };
  phoneNumber: string;
  aiPreference: string;
  aiSavviness: string;
}

const useCaseOptions = [
  { id: "content", label: "Tvorba obsahu", icon: <Brain className="h-4 w-4" /> },
  { id: "customer-service", label: "Zákaznická podpora", icon: <Users className="h-4 w-4" /> },
  { id: "marketing", label: "Marketing & reklama", icon: <Target className="h-4 w-4" /> },
  { id: "automation", label: "Automatizace procesů", icon: <Zap className="h-4 w-4" /> },
  { id: "data-analysis", label: "Analýza dat", icon: <Building2 className="h-4 w-4" /> },
  { id: "other", label: "Jiné", icon: <Sparkles className="h-4 w-4" /> }
];

const companyTypes = [
  "Startup",
  "Malá firma (1-10 zaměstnanců)",
  "Střední firma (11-50 zaměstnanců)", 
  "Velká firma (50+ zaměstnanců)",
  "Freelancer/OSVČ",
  "Nezisková organizace"
];

export const OnboardingWizard = ({ user, onComplete }: OnboardingWizardProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleting, setIsCompleting] = useState(false);
  const [mockVerifying, setMockVerifying] = useState(false);
  const [data, setData] = useState<OnboardingData>({
    useCases: [],
    problemsExpectations: "",
    companyInfo: {
      type: "",
      size: "",
      industry: "",
      website: ""
    },
    phoneNumber: "",
    aiPreference: "",
    aiSavviness: ""
  });
  const { toast } = useToast();

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const handleUseCaseToggle = (caseId: string) => {
    setData(prev => ({
      ...prev,
      useCases: prev.useCases.includes(caseId)
        ? prev.useCases.filter(id => id !== caseId)
        : [...prev.useCases, caseId]
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    setMockVerifying(true);
    
    try {
      // Mock verification process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save onboarding data to Supabase
      const { error } = await supabase
        .from('user_onboarding')
        .upsert({
          user_id: user.id,
          use_cases: data.useCases,
          problems_expectations: data.problemsExpectations,
          company_info: data.companyInfo,
          phone_number: data.phoneNumber,
          ai_preference: data.aiPreference,
          work_style: '',
          ai_savviness: data.aiSavviness,
          completed_at: new Date().toISOString()
        });

      if (error) {
        console.error('Error saving onboarding data:', error);
        // Continue anyway, don't block the user
      }

      setMockVerifying(false);
      
      // Show completion animation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Vítejte na palubě!",
        description: "Vaše platforma je připravena na míru.",
      });
      
      onComplete();
    } catch (error) {
      console.error('Onboarding error:', error);
      setIsCompleting(false);
      setMockVerifying(false);
      toast({
        title: "Dokončuji nastavení...",
        description: "Budeme pokračovat s výchozím nastavením.",
      });
      onComplete();
    }
  };

  const canProceedStep1 = data.useCases.length > 0;
  const canProceedStep2 = data.aiPreference !== "" && data.aiSavviness !== "";
  const canProceedStep3 = data.companyInfo.type && data.phoneNumber.trim().length > 8;

  if (isCompleting) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-50 via-blue-50 to-purple-50 animate-pulse" />
          <CardContent className="relative p-8 text-center">
            {mockVerifying ? (
              <>
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Připravujeme platformu</h3>
                <p className="text-gray-600 mb-6">Nastavujeme vše na míru...</p>
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                </div>
              </>
            ) : (
              <>
                <div className="w-16 h-16 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Vše je připraveno!</h3>
                <p className="text-gray-600 mb-6">Vaša AI platforma je připravena</p>
                <div className="flex justify-center">
                  <div className="animate-bounce">
                    <Sparkles className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl h-[85vh] flex flex-col">
        <CardHeader className="text-center border-b flex-shrink-0 pb-4">
          <div className="flex items-center justify-center mb-2">
            <Logo size="sm" showBeta={false} />
          </div>
          <CardTitle className="text-xl">Vítejte v AI platformě!</CardTitle>
          <p className="text-gray-600 text-sm">Pojďme si nastavit platformu na míru</p>
          
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>Krok {currentStep} z {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <Brain className="h-10 w-10 mx-auto text-purple-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Co chcete s AI řešit?</h3>
                <p className="text-gray-600 text-sm">Vyberte hlavní oblasti pro vaši práci</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {useCaseOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleUseCaseToggle(option.id)}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm",
                      data.useCases.includes(option.id)
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.useCases.includes(option.id)
                        ? "bg-purple-100"
                        : "bg-gray-100"
                    )}>
                      {option.icon}
                    </div>
                    <span className="font-medium text-left flex-1">{option.label}</span>
                    {data.useCases.includes(option.id) && (
                      <Check className="h-4 w-4 text-purple-600 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              {data.useCases.length > 0 && (
                <>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-medium text-sm">
                      Skvělé! Vybrali jste: {data.useCases.length} oblasti
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="problems" className="text-sm">Stručně popište vaše potřeby (volitelné)</Label>
                    <Textarea
                      id="problems"
                      placeholder="Např. potřebujeme automatizovat zákaznickou podporu nebo zrychlit tvorbu obsahu..."
                      value={data.problemsExpectations}
                      onChange={(e) => setData(prev => ({ ...prev, problemsExpectations: e.target.value }))}
                      className="min-h-[80px] text-sm"
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <Target className="h-10 w-10 mx-auto text-blue-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Váš pracovní styl</h3>
                <p className="text-gray-600 text-sm">Pomůže nám přizpůsobit nástroje</p>
              </div>

              <div className="space-y-4 bg-blue-50/30 p-4 rounded-lg border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">1</div>
                  <Label className="text-sm font-medium text-blue-900">Chceš spíš AI, která ti šetří čas, nebo která ti pomáhá tvořit?</Label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setData(prev => ({ ...prev, aiPreference: 'time-saving' }))}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm",
                      data.aiPreference === 'time-saving'
                        ? "border-orange-500 bg-orange-50 text-orange-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.aiPreference === 'time-saving'
                        ? "bg-orange-100"
                        : "bg-gray-100"
                    )}>
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="text-left flex-1">
                      <span className="font-medium block">AI, která šetří čas</span>
                      <p className="text-gray-600 text-xs">Automatizace procesů</p>
                    </div>
                    {data.aiPreference === 'time-saving' && (
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0" />
                    )}
                  </button>

                  <button
                    onClick={() => setData(prev => ({ ...prev, aiPreference: 'creative' }))}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm",
                      data.aiPreference === 'creative'
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.aiPreference === 'creative'
                        ? "bg-purple-100"
                        : "bg-gray-100"
                    )}>
                      <Palette className="h-4 w-4" />
                    </div>
                    <div className="text-left flex-1">
                      <span className="font-medium block">AI, která pomáhá tvořit</span>
                      <p className="text-gray-600 text-xs">Brainstorming a tvorba</p>
                    </div>
                    {data.aiPreference === 'creative' && (
                      <Check className="h-4 w-4 text-purple-600 flex-shrink-0" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-4 bg-purple-50/30 p-4 rounded-lg border border-purple-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-purple-600 text-white text-xs font-bold rounded-full flex items-center justify-center">2</div>
                  <Label className="text-sm font-medium text-purple-900">Vaše zkušenosti s AI nástroji</Label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setData(prev => ({ ...prev, aiSavviness: 'beginner' }))}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm",
                      data.aiSavviness === 'beginner'
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.aiSavviness === 'beginner'
                        ? "bg-green-100"
                        : "bg-gray-100"
                    )}>
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div className="text-left flex-1">
                      <span className="font-medium block">Začátečník</span>
                      <p className="text-gray-600 text-xs">AI je pro mě nové</p>
                    </div>
                    {data.aiSavviness === 'beginner' && (
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                    )}
                  </button>

                  <button
                    onClick={() => setData(prev => ({ ...prev, aiSavviness: 'advanced' }))}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm",
                      data.aiSavviness === 'advanced'
                        ? "border-orange-500 bg-orange-50 text-orange-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.aiSavviness === 'advanced'
                        ? "bg-orange-100"
                        : "bg-gray-100"
                    )}>
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div className="text-left flex-1">
                      <span className="font-medium block">Pokročilý</span>
                      <p className="text-gray-600 text-xs">Používám AI nástroje</p>
                    </div>
                    {data.aiSavviness === 'advanced' && (
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0" />
                    )}
                  </button>

                  <button
                    onClick={() => setData(prev => ({ ...prev, aiSavviness: 'developer' }))}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm col-span-2",
                      data.aiSavviness === 'developer'
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      data.aiSavviness === 'developer'
                        ? "bg-purple-100"
                        : "bg-gray-100"
                    )}>
                      <Code className="h-4 w-4" />
                    </div>
                    <div className="text-left flex-1">
                      <span className="font-medium block">Developer</span>
                      <p className="text-gray-600 text-xs">Vyvíjím s AI, chci API a maximální kontrolu</p>
                    </div>
                    {data.aiSavviness === 'developer' && (
                      <Check className="h-4 w-4 text-purple-600 flex-shrink-0" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="text-center">
                <Building2 className="h-10 w-10 mx-auto text-gray-600 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Kontakt</h3>
                <p className="text-gray-600 text-sm">Pro případné konzultace</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="companyType" className="text-sm">Typ organizace *</Label>
                  <select
                    id="companyType"
                    value={data.companyInfo.type}
                    onChange={(e) => setData(prev => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, type: e.target.value }
                    }))}
                    className="w-full mt-1 p-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Vyberte typ</option>
                    {companyTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-sm">Telefonní číslo *</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+420 123 456 789"
                      value={data.phoneNumber}
                      onChange={(e) => setData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                      className="pl-10 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="website" className="text-sm">Web (volitelné)</Label>
                  <Input
                    id="website"
                    placeholder="www.vase-firma.cz"
                    value={data.companyInfo.website}
                    onChange={(e) => setData(prev => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, website: e.target.value }
                    }))}
                    className="mt-1 text-sm"
                  />
                </div>
              </div>

              {canProceedStep3 && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-green-800 font-medium text-sm">
                    Skvělé! Vše je připraveno pro spuštění.
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>

        <div className="flex-shrink-0 border-t bg-gray-50">
          <div className="flex justify-between items-center p-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Zpět
            </Button>

            <div className="flex gap-2">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full",
                    i + 1 <= currentStep ? "bg-purple-500" : "bg-gray-200"
                  )}
                />
              ))}
            </div>

            {currentStep < totalSteps ? (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !canProceedStep1) ||
                  (currentStep === 2 && !canProceedStep2)
                }
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                size="sm"
              >
                Pokračovat
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={!canProceedStep3}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                size="sm"
              >
                Dokončit
                <Sparkles className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}; 