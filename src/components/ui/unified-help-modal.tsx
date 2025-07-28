import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sparkles, Play } from "lucide-react";

interface UnifiedHelpModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  type: "quick-functions" | "create-agent";
  onVideoPlay?: () => void;
  isVideoPlaying?: boolean;
}

const quickFunctionsContent = {
  title: "Jak fungují rychlé funkce?",
  steps: [
    {
      number: "1",
      title: "Vyberte funkci",
      description: "Klikněte na rychlou funkci podle vašich potřeb - email, obsah, analýzy a další"
    },
    {
      number: "2", 
      title: "Vyplňte formulář",
      description: "Zadejte základní informace - téma, cílovou skupinu nebo požadavky"
    },
    {
      number: "3",
      title: "Získejte výsledek", 
      description: "AI vygeneruje perfektní obsah připravený k okamžitému použití"
    }
  ],
  videoTitle: "Podívejte se, jak to funguje:",
  videoDescription: "Ukázka rychlých funkcí (2:30)",
  buttonText: "Rozumím, vyberu si funkci"
};

const createAgentContent = {
  title: "Jak začít s AI agenty?",
  steps: [
    {
      number: "1",
      title: "Vyberte agenta",
      description: "Prohlédněte si dostupné agenty a vyberte ten, který nejlépe vyřeší váš problém"
    },
    {
      number: "2",
      title: "Nakonfigurujte",
      description: "Přizpůsobte agenta vašim potřebám - nastavte prompt, chování a parametry"
    },
    {
      number: "3", 
      title: "Aktivujte",
      description: "Otestujte agenta a poté ho nasaďte do vašich business procesů"
    }
  ],
  videoTitle: "Podívejte se, jak to funguje:",
  videoDescription: "Ukázka práce s AI agenty (3:45)",
  buttonText: "Rozumím, začnu s agenty"
};

export const UnifiedHelpModal: React.FC<UnifiedHelpModalProps> = ({ 
  isOpen, 
  onOpenChange, 
  type,
  onVideoPlay,
  isVideoPlaying = false
}) => {
  const content = type === "quick-functions" ? quickFunctionsContent : createAgentContent;

  const handleVideoClick = () => {
    if (onVideoPlay) {
      onVideoPlay();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <Sparkles className="w-6 h-6 text-primary" />
            {content.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div key={step.number} className="text-center space-y-3">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-lg font-bold text-primary-foreground">{step.number}</span>
                </div>
                <h3 className="font-bold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-transparent dark:bg-slate-800/20 rounded-2xl p-6 border border-border/30">
            <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Play className="w-5 h-5" />
              {content.videoTitle}
            </h4>
            
            <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video mb-4">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/70 to-primary/50 flex items-center justify-center">
                <div className="text-center text-white">
                  <div 
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm" 
                    onClick={handleVideoClick}
                  >
                    <Play className="w-7 h-7 ml-1" />
                  </div>
                  <p className="text-sm font-medium mb-1">
                    {isVideoPlaying ? "Video se přehrává..." : "Klikněte pro přehrání"}
                  </p>
                  <p className="text-xs opacity-75">{content.videoDescription}</p>
                </div>
              </div>
              
              {isVideoPlaying && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div className="h-full bg-white/80 w-1/3 transition-all duration-300"></div>
                </div>
              )}
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => onOpenChange(false)} 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {content.buttonText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}; 