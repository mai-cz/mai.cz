import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Mail, 
  Video, 
  ArrowRight, 
  CheckCircle,
  Sparkles,
  Play,
  X,
  Clock,
  Target,
  Brain,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { themeColors, commonThemeClasses } from "@/lib/theme-colors";

interface QuickFunctionsOnboardingModalProps {
  user: any;
  onComplete: () => void;
}

interface OnboardingFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
  color: string;
}

const quickFunctionsFeatures: OnboardingFeature[] = [
  {
    id: 'email',
    title: 'Email odpověď',
    description: 'Nechte AI napsat profesionální odpovědi za vás',
    icon: <Mail className="h-5 w-5" />,
    badge: '⚡ Nejrychlejší',
    color: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
  },
  {
    id: 'video',
    title: 'Video → Text',
    description: 'Přepište hodiny videa za několik minut',
    icon: <Video className="h-5 w-5" />,
    badge: '🎬 Transkripce',
    color: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300'
  },
  {
    id: 'automation',
    title: 'Automatizace',
    description: 'Ušetřete až 80% času s rutinními úkoly',
    icon: <Target className="h-5 w-5" />,
    badge: '🎯 Efektivita',
    color: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300'
  },
  {
    id: 'ai-power',
    title: 'AI síla',
    description: 'Všechny nástroje na jednom místě',
    icon: <Brain className="h-5 w-5" />,
    badge: '🧠 Chytrý',
    color: 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300'
  }
];

export const QuickFunctionsOnboardingModal = ({ user, onComplete }: QuickFunctionsOnboardingModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleting, setIsCompleting] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const totalSteps = 2;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    
    try {
      // Simulate completion process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mark quick functions intro as completed
      const quickFunctionsIntroKey = `quick_functions_intro_shown_${user.id}`;
      localStorage.setItem(quickFunctionsIntroKey, 'completed');
      
      onComplete();
    } catch (error) {
      console.error('Quick Functions onboarding error:', error);
      onComplete();
    }
  };

  if (isCompleting) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <Card className={cn("w-full max-w-md mx-4 relative overflow-hidden", commonThemeClasses.card)}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 dark:from-blue-950/30 dark:via-purple-950/30 dark:to-blue-950/30 animate-pulse" />
          <CardContent className="relative p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className={cn("text-xl font-semibold mb-2", commonThemeClasses.headingPrimary)}>Vše je připraveno!</h3>
            <p className={cn("mb-6", commonThemeClasses.textMuted)}>Rychlé funkce jsou připravené k použití</p>
            <div className="flex justify-center">
              <div className="animate-bounce">
                <Zap className="h-8 w-8 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className={cn("w-full max-w-4xl h-[85vh] flex flex-col", commonThemeClasses.card)}>
        <CardHeader className={cn("text-center border-b flex-shrink-0 pb-4", commonThemeClasses.border)}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Logo size="sm" showBeta={false} />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onComplete}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardTitle className={cn("text-2xl", commonThemeClasses.headingPrimary)}>
            <Zap className="inline h-6 w-6 mr-2 text-blue-500" />
            Rychlé funkce
          </CardTitle>
          <p className={cn("text-sm", commonThemeClasses.textMuted)}>
            AI nástroje, které vám ušetří hodiny práce každý den
          </p>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6">
          {currentStep === 1 && (
            <div className="space-y-8">
              {/* Video Section */}
              <div className="text-center">
                <div className={cn("relative mx-auto mb-6 rounded-xl overflow-hidden shadow-lg", 
                  showVideo ? "w-full max-w-3xl h-64 md:h-80" : "w-48 h-32 bg-gradient-to-br from-blue-500 to-purple-600 cursor-pointer hover:from-blue-600 hover:to-purple-700 transition-all"
                )}>
                  {!showVideo ? (
                    <div 
                      onClick={() => setShowVideo(true)}
                      className="flex items-center justify-center h-full"
                    >
                      <div className="text-center">
                        <Play className="h-12 w-12 text-white mx-auto mb-2" />
                        <p className="text-white font-medium">Pusťte si video průvodce</p>
                        <p className="text-white/80 text-sm">2 minuty</p>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/VIDEO_ID_HERE?autoplay=1"
                      title="Rychlé funkce - Video průvodce"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
                
                <h3 className={cn("text-xl font-semibold mb-3", commonThemeClasses.headingPrimary)}>
                  Jak rychlé funkce fungují?
                </h3>
                <p className={cn("text-base max-w-2xl mx-auto", commonThemeClasses.textMuted)}>
                  Rychlé funkce jsou jednoduché AI nástroje navržené pro konkrétní úkoly. 
                  Stačí pár kliků a vaše práce je hotová!
                </p>
              </div>

              {/* Benefits */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className={cn("text-center p-4 rounded-lg", themeColors.variants.highlights.blue)}>
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Rychlé</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-200">Výsledek za 30 sekund</p>
                </div>
                <div className={cn("text-center p-4 rounded-lg", themeColors.variants.highlights.green)}>
                  <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-1">Přesné</h4>
                  <p className="text-sm text-green-700 dark:text-green-200">Profesionální kvalita</p>
                </div>
                <div className={cn("text-center p-4 rounded-lg", themeColors.variants.highlights.purple)}>
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">Jednoduché</h4>
                  <p className="text-sm text-purple-700 dark:text-purple-200">Bez nastavování</p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Sparkles className={cn("h-12 w-12 mx-auto mb-4", themeColors.variants.icons.blue)} />
                <h3 className={cn("text-xl font-semibold mb-3", commonThemeClasses.headingPrimary)}>
                  Nejoblíbenější rychlé funkce
                </h3>
                <p className={cn("text-base", commonThemeClasses.textMuted)}>
                  Vyberte si funkci a začněte šetřit čas ještě dnes
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {quickFunctionsFeatures.map((feature) => (
                  <div
                    key={feature.id}
                    className={cn(
                      "p-4 rounded-lg border-2 transition-all hover:shadow-md",
                      "border-border hover:border-blue-200 dark:hover:border-blue-800"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-lg flex-shrink-0", feature.color)}>
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={cn("font-semibold", commonThemeClasses.headingPrimary)}>
                            {feature.title}
                          </h4>
                          <Badge variant="secondary" className="text-xs">
                            {feature.badge}
                          </Badge>
                        </div>
                        <p className={cn("text-sm", commonThemeClasses.textMuted)}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={cn("text-center p-6 rounded-lg", themeColors.variants.highlights.green)}>
                <h4 className={cn("font-semibold mb-2", themeColors.variants.highlightTexts.green)}>
                  ✨ Připraveno k použití!
                </h4>
                <p className={cn("text-sm", themeColors.variants.highlightTexts.green)}>
                  Všechny funkce jsou aktivní a připravené ušetřit vám čas
                </p>
              </div>
            </div>
          )}
        </CardContent>

        <div className={cn("flex-shrink-0 border-t", commonThemeClasses.border, "bg-muted/30 dark:bg-muted/10")}>
          <div className="flex justify-between items-center p-4">
            <div className="flex gap-2">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-3 h-3 rounded-full transition-colors",
                    i + 1 <= currentStep ? "bg-blue-500" : "bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onComplete}
                size="sm"
              >
                Přeskočit
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  size="sm"
                >
                  Pokračovat
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  size="sm"
                >
                  Začít používat
                  <Zap className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}; 