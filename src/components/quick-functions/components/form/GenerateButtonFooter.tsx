import React from 'react';
import { Button } from '../../../ui/button';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { modalClasses } from '@/lib/theme-colors';

interface GenerateButtonFooterProps {
  isGenerating: boolean;
  hasRequiredFields: boolean;
  onClose: () => void;
  onGenerate: () => void;
}

/**
 * Generate Button Footer component
 * Contains cancel and generate buttons with loading states
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const GenerateButtonFooter: React.FC<GenerateButtonFooterProps> = ({
  isGenerating,
  hasRequiredFields,
  onClose,
  onGenerate
}) => {
  return (
    <>
      {/* Form Footer */}
      <div className={`${modalClasses.footer} border-t`}>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className={`${modalClasses.buttonSecondary} flex-1 h-12`}
          >
            Zrušit
          </Button>
          <Button 
            onClick={onGenerate}
            disabled={isGenerating || !hasRequiredFields}
            className={`${modalClasses.buttonPrimary} flex-1 h-12 shadow-lg hover:shadow-xl transition-all duration-200`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generuji...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Vygenerovat obsah
              </>
            )}
          </Button>
        </div>
      </div>
      
      {/* Animated Arrow - pouze na desktop */}
      <div className="hidden lg:flex absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
        <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full shadow-lg">
          <ArrowRight className="w-4 h-4 text-white animate-pulse" />
        </div>
      </div>
    </>
  );
};