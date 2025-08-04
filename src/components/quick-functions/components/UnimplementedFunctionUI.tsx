import React from 'react';
import { Sparkles, Lightbulb } from 'lucide-react';

/**
 * UI component for unimplemented functions
 * Shows a "Preparing for you" message with professional styling
 * Extracted from QuickFunctionSlidePanel for better modularity
 */

interface UnimplementedFunctionUIProps {
  className?: string;
}

export const UnimplementedFunctionUI: React.FC<UnimplementedFunctionUIProps> = ({ 
  className = "p-8 flex items-center justify-center min-h-[60vh]" 
}) => {
  return (
    <div className={className}>
      <div className="text-center max-w-lg mx-auto">
        <div className="bg-gradient-to-br from-primary/10 to-primary/20 dark:from-primary/20 dark:to-primary/30 rounded-2xl p-8 border border-border/30">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Připravujeme pro vás
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Tato funkce je aktuálně ve vývoji. Brzy bude k dispozici s nejmodernějšími AI technologiemi pro nejlepší výsledky.
          </p>
          <div className="bg-white/50 dark:bg-white/5 rounded-xl p-4 border border-border/30">
            <div className="flex items-center justify-center gap-2 text-primary">
              <Lightbulb className="w-4 h-4" />
              <span className="font-medium text-sm">
                Mezitím můžete využít naše ostatní rychlé funkce
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};