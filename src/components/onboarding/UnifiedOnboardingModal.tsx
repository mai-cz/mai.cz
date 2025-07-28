import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  CheckCircle,
  Sparkles,
  Play,
  X,
  Bot
} from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { commonThemeClasses } from "@/lib/theme-colors";

interface UnifiedOnboardingModalProps {
  user: any;
  onComplete: () => void;
  type: "quick-functions" | "create-agent";
}



const contentConfig = {
  'quick-functions': {
    title: 'Rychlé funkce',
    subtitle: 'AI nástroje, které vám ušetří hodiny práce každý den',
    icon: <Zap className="inline h-6 w-6 mr-2 text-blue-500" />,
    step1: {
      videoDescription: '2 minuty'
    },
    completionText: 'Rychlé funkce jsou připravené ušetřit vám čas',
    buttonText: 'Rozumím, vyberu si funkci'
  },
  'create-agent': {
    title: 'AI Agenti',
    subtitle: 'Specializovaní AI asistenti navržení přímo pro váš obor',
    icon: <Bot className="inline h-6 w-6 mr-2 text-blue-500" />,
    step1: {
      videoDescription: '3 minuty'
    },
    completionText: 'AI agenti jsou připraveni k nastavení a použití',
    buttonText: 'Rozumím, začnu s agenty'
  }
};

export const UnifiedOnboardingModal = ({ user, onComplete, type }: UnifiedOnboardingModalProps) => {
  const [isCompleting, setIsCompleting] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const config = contentConfig[type];

  const handleComplete = async () => {
    setIsCompleting(true);
    
    try {
      // Simulate completion process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mark intro as completed based on type
      const introKey = type === 'quick-functions' 
        ? `quick_functions_intro_shown_${user.id}`
        : `create_agent_intro_shown_${user.id}`;
      localStorage.setItem(introKey, 'completed');
      
      onComplete();
    } catch (error) {
      console.error('Onboarding error:', error);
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
            <p className={cn("mb-6", commonThemeClasses.textMuted)}>{config.completionText}</p>
            <div className="flex justify-center">
              <div className="animate-bounce">
                {config.icon}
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
            {config.icon}
            {config.title}
          </CardTitle>
          <p className={cn("text-sm", commonThemeClasses.textMuted)}>
            {config.subtitle}
          </p>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-primary-foreground">1</span>
                  </div>
                  <h3 className="font-bold text-foreground">
                    {type === "quick-functions" ? "Vyberte funkci" : "Vyberte agenta"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {type === "quick-functions" 
                      ? "Klikněte na rychlou funkci podle vašich potřeb - email, obsah, analýzy a další"
                      : "Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém"
                    }
                  </p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-primary-foreground">2</span>
                  </div>
                  <h3 className="font-bold text-foreground">
                    {type === "quick-functions" ? "Vyplňte formulář" : "Nakonfigurujte"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {type === "quick-functions" 
                      ? "Zadejte základní informace - téma, cílovou skupinu nebo požadavky"
                      : "Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry"
                    }
                  </p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                    <span className="text-lg font-bold text-primary-foreground">3</span>
                  </div>
                  <h3 className="font-bold text-foreground">
                    {type === "quick-functions" ? "Získejte výsledek" : "Aktivujte"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {type === "quick-functions" 
                      ? "AI vygeneruje perfektní obsah připravený k okamžitému použití"
                      : "Otestujte agenta a poté ho nasaďte do vašich business procesů"
                    }
                  </p>
                </div>
              </div>

              <div className="bg-transparent dark:bg-slate-800/20 rounded-2xl p-6 border border-border/30">
                <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Podívejte se, jak to funguje:
                </h4>
                
                <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/70 to-primary/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div 
                        className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm" 
                        onClick={() => setShowVideo(true)}
                      >
                        <Play className="w-7 h-7 ml-1" />
                      </div>
                      <p className="text-sm font-medium mb-1">
                        Klikněte pro přehrání
                      </p>
                      <p className="text-xs opacity-75">{config.step1.videoDescription}</p>
                    </div>
                  </div>
                </div>
              </div>

                             <div className="text-center">
                 <Button 
                   onClick={handleComplete}
                   className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                   size="lg"
                 >
                   {config.buttonText}
                   <Sparkles className="h-4 w-4" />
                 </Button>
               </div>
          </div>
        </CardContent>

        <div className={cn("flex-shrink-0 border-t", commonThemeClasses.border, "bg-muted/30 dark:bg-muted/10")}>
          <div className="flex justify-between items-center p-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onComplete}
                size="sm"
              >
                Přeskočit
              </Button>

              <Button
                onClick={handleComplete}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                size="sm"
              >
                {config.buttonText}
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}; 