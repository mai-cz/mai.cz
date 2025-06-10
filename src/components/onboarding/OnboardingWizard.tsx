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
  Check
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
    phoneNumber: ""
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
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Save onboarding data to Supabase
      const { error } = await supabase
        .from('user_onboarding')
        .upsert({
          user_id: user.id,
          use_cases: data.useCases,
          problems_expectations: data.problemsExpectations,
          company_info: data.companyInfo,
          phone_number: data.phoneNumber,
          completed_at: new Date().toISOString()
        });

      if (error) {
        console.error('Error saving onboarding data:', error);
        // Continue anyway, don't block the user
      }

      setMockVerifying(false);
      
      // Show completion animation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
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
  const canProceedStep2 = data.problemsExpectations.trim().length > 10;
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
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Ověřujeme kontakt a získáváme data</h3>
                <p className="text-gray-600 mb-6">Připravujeme platformu na míru...</p>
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
                <p className="text-gray-600 mb-6">Vaše AI platforma je připravena na míru</p>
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
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <CardHeader className="text-center border-b">
          <div className="flex items-center justify-center mb-4">
            <Logo size="md" showBeta={false} />
          </div>
          <CardTitle className="text-2xl">Vítejte v AI platformě!</CardTitle>
          <p className="text-gray-600">Pojďme si nastavit platformu přesně na míru vašim potřebám</p>
          
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>Krok {currentStep} z {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Step 1: Use Cases */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <Brain className="h-12 w-12 mx-auto text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Co chcete s AI řešit?</h3>
                <p className="text-gray-600">Vyberte hlavní oblasti, kde vám AI může pomoci</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {useCaseOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleUseCaseToggle(option.id)}
                    className={cn(
                      "flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
                      data.useCases.includes(option.id)
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      data.useCases.includes(option.id)
                        ? "bg-purple-100"
                        : "bg-gray-100"
                    )}>
                      {option.icon}
                    </div>
                    <span className="font-medium text-left">{option.label}</span>
                    {data.useCases.includes(option.id) && (
                      <Check className="h-5 w-5 ml-auto text-purple-600" />
                    )}
                  </button>
                ))}
              </div>

              {data.useCases.length > 0 && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-800 font-medium">
                    Skvělé! Vybrali jste: {data.useCases.length} oblasti
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Problems & Expectations */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <Target className="h-12 w-12 mx-auto text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Jaké jsou vaše výzvy?</h3>
                <p className="text-gray-600">Popište konkrétní problémy nebo cíle, se kterými vám AI má pomoct</p>
              </div>

              <div className="space-y-4">
                <Label htmlFor="problems">Popište vaše potřeby a očekávání *</Label>
                <Textarea
                  id="problems"
                  placeholder="Např. Chceme automatizovat odpovědi zákazníkům, ušetřit čas při tvorbě obsahu, nebo lepší analýzu našich dat..."
                  value={data.problemsExpectations}
                  onChange={(e) => setData(prev => ({ ...prev, problemsExpectations: e.target.value }))}
                  className="min-h-[120px]"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Minimum 10 znaků</span>
                  <span>{data.problemsExpectations.length}/500</span>
                </div>
              </div>

              {data.problemsExpectations.length > 10 && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium">
                    Perfektní! Pomůžeme vám najít nejlepší řešení.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Company Info & Phone */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <Building2 className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Řekněte nám o sobě</h3>
                <p className="text-gray-600">Pomůže nám to lépe přizpůsobit platformu</p>
              </div>

              <div className="grid gap-4">
                <div>
                  <Label htmlFor="companyType">Typ organizace *</Label>
                  <select
                    id="companyType"
                    value={data.companyInfo.type}
                    onChange={(e) => setData(prev => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, type: e.target.value }
                    }))}
                    className="w-full mt-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Vyberte typ</option>
                    {companyTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="industry">Odvětví (volitelné)</Label>
                  <Input
                    id="industry"
                    placeholder="Např. e-commerce, IT, zdravotnictví..."
                    value={data.companyInfo.industry}
                    onChange={(e) => setData(prev => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, industry: e.target.value }
                    }))}
                  />
                </div>

                <div>
                  <Label htmlFor="website">Web / E-shop (volitelné)</Label>
                  <Input
                    id="website"
                    placeholder="Např. www.vase-firma.cz"
                    value={data.companyInfo.website}
                    onChange={(e) => setData(prev => ({
                      ...prev,
                      companyInfo: { ...prev.companyInfo, website: e.target.value }
                    }))}
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Telefonní číslo *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+420 123 456 789"
                      value={data.phoneNumber}
                      onChange={(e) => setData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                      className="pl-10"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Pro případné konzultace a personalizované tipy
                  </p>
                </div>
              </div>

              {canProceedStep3 && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-800 font-medium">
                    Skvělé! Máme vše potřebné pro personalizaci.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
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
              >
                Pokračovat
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={!canProceedStep3}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              >
                Dokončit nastavení
                <Sparkles className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 