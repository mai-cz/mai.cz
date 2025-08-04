import React, { useCallback } from 'react';
import { Button } from '../../../ui/button';
import { Eye, RefreshCw, Copy, Loader2, ArrowRight } from 'lucide-react';
import { toast } from '../../../ui/use-toast';
import { useNavigate } from 'react-router-dom';
import { modalClasses } from '@/lib/theme-colors';
import { AILoadingAnimation } from '../AILoadingAnimation';

interface OutputSectionProps {
  type: string;
  title: string;
  hasGenerated: boolean;
  isGenerating: boolean;
  isRegenerating: boolean;
  loadingStep: number;
  generatedContent: string;
  hasRequiredFields: boolean;
  currentListingId: string | null;
  formData: any;
  onRegenerate: () => void;
  onClose: () => void;
}

/**
 * Output Section component
 * Displays the generated content, loading states, and action buttons
 * Extracted from QuickFunctionSlidePanel.tsx for better modularity
 */
export const OutputSection: React.FC<OutputSectionProps> = ({
  type,
  title,
  hasGenerated,
  isGenerating,
  isRegenerating,
  loadingStep,
  generatedContent,
  hasRequiredFields,
  currentListingId,
  formData,
  onRegenerate,
  onClose
}) => {
  const navigate = useNavigate();

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(generatedContent);
    toast({
      title: "Zkopírováno!",
      description: "Obsah byl zkopírován do schránky",
    });
  }, [generatedContent]);

  const openInNewPage = useCallback(() => {
    const resultId = currentListingId || Date.now().toString();
    
    // Prepare input data for result page - exclude File objects but include metadata
    let sanitizedInputData: any = { ...formData };
    
    // For vehicle listings, replace File objects with count and add listing info
    if (type === 'vehicle-listing' && formData.vehicleImages) {
      const imageFiles = formData.vehicleImages as unknown as FileList | null;
      sanitizedInputData = {
        ...formData,
        vehicleImages: undefined, // Remove File objects
        vehicleImagesCount: imageFiles ? imageFiles.length : 0,
        listingId: currentListingId, // Add database listing ID
        hasPersistentData: !!currentListingId
      };
    }
    
    const params = new URLSearchParams({
      content: generatedContent,
      title: title,
      type: type,
      id: resultId,
      inputData: encodeURIComponent(JSON.stringify(sanitizedInputData))
    });
    
    navigate(`/quick-function-result/${resultId}?${params.toString()}`);
    onClose();
  }, [generatedContent, title, type, navigate, onClose, formData, currentListingId]);

  return (
    <div className="flex-1 flex flex-col">
      {/* Output Header */}
      <div className="bg-background/95 backdrop-blur-sm border-b border-border px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white text-sm font-semibold">
              2
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground/90">
                {hasGenerated ? 'Vygenerovaný obsah' : 'Náhled výsledku'}
              </h3>
              <p className="text-xs text-muted-foreground">
                {hasGenerated ? 'Hotový výstup k použití' : 'Výsledek se zobrazí zde'}
              </p>
            </div>
          </div>
          {hasGenerated && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onRegenerate}
                disabled={isGenerating || !hasRequiredFields}
                className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
              >
                {isRegenerating ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <RefreshCw className="h-3 w-3" />
                )}
                Aktualizovat
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className={`${modalClasses.buttonSecondary} flex items-center gap-2 h-8 px-3`}
              >
                <Copy className="h-3 w-3" />
                Kopírovat
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Output Content */}
      <div className="flex-1 overflow-y-auto">
        {isGenerating ? (
          <div className="h-full">
            <AILoadingAnimation type={type} currentStep={loadingStep} />
          </div>
        ) : hasGenerated ? (
          <div className="p-6">
            <div className={`${modalClasses.section} h-full`}>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <div 
                  className="break-words"
                  dangerouslySetInnerHTML={{ __html: generatedContent }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full p-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Eye className={`h-6 w-6 ${modalClasses.contentMuted}`} />
              </div>
              <div>
                <h4 className={`text-lg font-semibold ${modalClasses.contentText} mb-2`}>
                  Vyplňte formulář a vygenerujte obsah
                </h4>
                <p className={`text-sm ${modalClasses.contentMuted} max-w-sm mx-auto leading-relaxed`}>
                  Výsledek se zobrazí zde hned po kliknutí na "Vygenerovat obsah". 
                  Můžete pak formulář upravit a obsah aktualizovat.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 pt-2">
                <div className="w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-primary/50 rounded-full animate-pulse delay-100"></div>
                <div className="w-2 h-2 bg-primary/70 rounded-full animate-pulse delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Output Footer */}
      {hasGenerated && (
        <div className={`${modalClasses.footer} border-t`}>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={openInNewPage}
              className="flex-1 h-12 flex items-center gap-2 border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 transition-all duration-200 font-medium"
            >
              <ArrowRight className="h-4 w-4" />
              Přejít do detailu
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};