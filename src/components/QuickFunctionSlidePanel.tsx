import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Loader2, Copy, Check, Eye, Sparkles, Zap,
  X, Database, File, LinkIcon, Type, Plus, FileText, Image, FileSpreadsheet,
  Upload, ArrowLeft, ArrowRight, Lightbulb, Calendar, Target, Trash2,
  Play, RotateCcw, RefreshCw, Coins
} from 'lucide-react';
import { toast } from './ui/use-toast';
import { supabase } from '../lib/supabase';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { commonThemeClasses, themeColors, modalClasses, getStatusIconClass } from '@/lib/theme-colors';
import { renderFormFieldsByType, validateFormFieldsByType } from './quick-functions/form-fields';
import { getFunctionById } from './quick-functions/registry';
import VehiclePlatformPreview from './VehiclePlatformPreview';
import { 
  createVehicleListing, 
  updateVehicleListingContent, 
  uploadVehicleImages,
  extractVehicleInfo,
  filesToBase64,
  VehicleListing
} from '../utils/vehicleListings';
import {
  filesToBase64Compressed,
  validateImageLimits
} from '../utils/imageUtils';
import { useCredits } from '@/hooks/use-credits';
import { InsufficientCreditsModal } from './credits/InsufficientCreditsModal';

// Import refactored components and utilities
import { AILoadingAnimation } from './quick-functions/components/AILoadingAnimation';
import { formatVehicleListingResponse } from './quick-functions/utils/vehicle-formatting';
import { useQuickFunctionData } from './quick-functions/hooks/useQuickFunctionData';
import { QuickFunctionSlidePanelProps } from './quick-functions/types/panel-types';
import { FormSectionHeader } from './quick-functions/components/form/FormSectionHeader';
import { SelectedDataBadges } from './quick-functions/components/form/SelectedDataBadges';
import { DataIntegrationHeader } from './quick-functions/components/form/DataIntegrationHeader';
import { GenerateButtonFooter } from './quick-functions/components/form/GenerateButtonFooter';
import { DataSelector } from './quick-functions/components/form/DataSelector';
import { OutputSection } from './quick-functions/components/output/OutputSection';
import { LegacyFormFields } from './quick-functions/components/form/LegacyFormFields';
import { UnimplementedFunctionUI } from './quick-functions/components/UnimplementedFunctionUI';
import { generateContent as generateContentService, getRequiredCredits } from './quick-functions/services/contentGenerationService';
import { QuickFunctionProvider } from './quick-functions/context/QuickFunctionContext';
import { useQuickFunctionContextAdapter } from './quick-functions/hooks/useQuickFunctionContextAdapter';
import { isUnimplementedFunction } from './quick-functions/constants/unimplementedFunctions';





// Internal component that uses Context
const QuickFunctionSlidePanelInternal: React.FC<QuickFunctionSlidePanelProps> = ({
  type,
  title,
  description,
  icon,
  isOpen,
  onClose,
  onContentGenerated,
  preFilledData
}) => {
  // Use the Context adapter for state management
  const {
    userFiles,
    userUrls,
    userTexts,
    formData,
    selectedData,
    showDataSelector,
    generatedContent,
    hasGenerated,
    isGenerating,
    isRegenerating,
    loadingStep,
    showPreviewModal,
    selectedPreviewListing,
    previewVehicleInfo,
    currentListingId,
    setFormData,
    setSelectedData,
    setShowDataSelector,
    setGeneratedContent,
    setHasGenerated,
    setIsGenerating,
    setIsRegenerating,
    setLoadingStep,
    setShowPreviewModal,
    setSelectedPreviewListing,
    setPreviewVehicleInfo,
    setCurrentListingId,
    handleInputChange,
    saveToHistory,
    simulateLoadingSteps,
    getImageUrls
  } = useQuickFunctionContextAdapter(isOpen, preFilledData);
  
  // Credits system
  const { hasCredits, deductCredits, formatCreditsAsCurrency } = useCredits();
  const [showInsufficientCreditsModal, setShowInsufficientCreditsModal] = useState(false);
  const [savedListing, setSavedListing] = useState<VehicleListing | null>(null);
  
  const navigate = useNavigate();
  const errorHandler = useErrorHandler();



  // Cleanup URLs when component unmounts or modal closes
  useEffect(() => {
    return () => {
      if (selectedPreviewListing?.vehicleImages) {
        selectedPreviewListing.vehicleImages.forEach((url: string) => {
          URL.revokeObjectURL(url);
        });
      }
    };
  }, [selectedPreviewListing]);

  // Handle preview modal opening for vehicle listings
  useEffect(() => {
    if (type !== 'vehicle-listing') return;
    
    const handlePreviewClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const previewButton = target.closest('.preview-button') as HTMLElement;
      
      if (previewButton) {
        event.preventDefault();
        event.stopPropagation();
        
        try {
          const listingData = previewButton.getAttribute('data-listing');
          const platform = previewButton.getAttribute('data-platform');
          
                     if (listingData && platform) {
             const listing = JSON.parse(listingData.replace(/&apos;/g, "'"));
             
             // Extract vehicle info from form data
             const vehicleBasics = formData.vehicleBasics as string || '';
             const price = formData.price as string || '';
             const condition = formData.vehicleCondition as string || '';
             
             // Simple parsing
             const parts = vehicleBasics.split(/[\s,]+/);
             const brand = parts[0] || 'Vozidlo';
             const model = parts[1] || '';
             const year = parts.find(part => /^\d{4}$/.test(part)) || '';
             
             const vehicleInfo = {
               brand,
               model,
               year,
               price,
               condition,
               vehicleType: 'osobní automobil'
             };
             
             // Get vehicle images from form data
             const vehicleImages = getImageUrls(formData.vehicleImages as unknown as FileList | null);
             
             setSelectedPreviewListing({...listing, vehicleImages});
             setPreviewVehicleInfo(vehicleInfo);
             setShowPreviewModal(true);
          }
        } catch (error) {
          console.error('Error opening preview:', error);
          toast({
            title: "Chyba",
            description: "Nepodařilo se otevřít náhled",
            variant: "destructive",
          });
        }
      }
    };

    // Add event listener to the document
    document.addEventListener('click', handlePreviewClick);
    
    return () => {
      document.removeEventListener('click', handlePreviewClick);
    };
     }, [type, formData, toast, getImageUrls]);





  const generateContent = async (isRegenerate = false) => {
    // Získej informace o funkci pro kredity
    const requiredCredits = getRequiredCredits(type);
    
    // Zkontroluj dostatek kreditů před spuštěním
    if (!hasCredits(requiredCredits)) {
      setShowInsufficientCreditsModal(true);
      return;
    }

    setIsGenerating(true);
    if (isRegenerate) {
      setIsRegenerating(true);
    }
    setLoadingStep(0);

    simulateLoadingSteps();

    // Use the content generation service
    const result = await generateContentService(
      {
        type,
        title,
        formData,
        selectedData,
        currentListingId,
        isRegenerate
      },
      {
        onLoadingStart: () => {
          // Already handled above
        },
        onLoadingStep: (step) => {
          setLoadingStep(step);
        },
        onContentGenerated: (content) => {
          setGeneratedContent(content);
          setHasGenerated(true);
          saveToHistory(content, type, title);
          
          if (onContentGenerated) {
            onContentGenerated();
          }
        },
        onListingIdUpdate: (id) => {
          setCurrentListingId(id);
        },
        onSavedListingUpdate: (listing) => {
          setSavedListing(listing);
        },
        onSuccess: (message) => {
          // Po úspěšném vygenerování odeči kredity
          deductCredits(
            requiredCredits,
            type,
            `Použití funkce: ${title}`
          ).then((creditResult) => {
            if (!creditResult.success) {
              console.warn('Nepodařilo se odečíst kredity:', creditResult.error);
            }
          });

          toast({
            title: "Úspěch! 🎉",
            description: message,
          });
        },
        onError: (error) => {
          errorHandler.handleError(error, { 
            context: 'generate_content',
            customTitle: 'Chyba při generování obsahu'
          });
        },
        onLoadingEnd: () => {
          setIsGenerating(false);
          setIsRegenerating(false);
        }
      }
    );
  };





  const renderFormFields = () => {
    // Nejprve zkusíme nový modularizovaný systém
    const modularFormFields = renderFormFieldsByType(type, formData, handleInputChange);
    if (modularFormFields) {
      return modularFormFields;
    }
    
    // Try legacy form fields for older function types
    const legacyFormFields = <LegacyFormFields type={type} formData={formData} handleInputChange={handleInputChange} />;
    if (legacyFormFields) {
      return legacyFormFields;
    }

    // Default fallback
    return (
      <div className="space-y-6">
        <div>
          <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
            Téma <span className="text-red-500">*</span>
          </Label>
          <Input
            id="topic"
            placeholder="Zadejte téma..."
            value={formData.topic as string || ''}
            onChange={(e) => handleInputChange('topic', e.target.value)}
            className="mt-2"
          />
        </div>
      </div>
    );
  };

  const hasRequiredFields = () => {
    // Nejprve zkusíme nový modularizovaný validační systém
    const modularValidation = validateFormFieldsByType(type, formData);
    if (modularValidation !== false) {
      return modularValidation;
    }
    
    // Fallback na původní validace pro funkce, které ještě nejsou refactorovány
    switch (type) {
      case 'facebook':
      case 'instagram':
      case 'newsletter':
      case 'blog':
        return formData.topic;
      case 'product':
        return formData.product_name;
      case 'ads':
        return formData.campaign_goal;
      case 'youtube':
        return formData.video_topic;
      case 'tiktok':
        return formData.video_concept;
      case 'content-ideas':
        return formData.industry;
      case 'ad-image-generator':
        return formData.product_name;
      case 'video-transcription':
        return formData.video_url;
      case 'vehicle-listing':
        return formData.vehicleBasics && formData.price && formData.vehicleCondition;

      default:
        return formData.topic;
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${isOpen ? '' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      
      {/* Main Modal */}
      <div className={`relative w-full max-w-5xl max-h-[90vh] ${modalClasses.panel} transition-all duration-500 ease-in-out ${
        isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Header */}
        <div className={`${modalClasses.header} rounded-t-2xl border-b`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl overflow-hidden bg-muted/50 border-border shadow-sm border flex items-center justify-center shrink-0">
                {(() => {
                  const functionData = getFunctionById(type);
                  const functionImage = functionData?.image;
                  return functionImage ? (
                    <img 
                      src={functionImage} 
                      alt={title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        const fallback = target.nextElementSibling as HTMLElement;
                        target.style.display = 'none';
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                  ) : null;
                })()}
                <div className={`text-muted-foreground ${(() => {
                  const functionData = getFunctionById(type);
                  return functionData?.image ? 'hidden' : 'flex';
                })()} items-center justify-center h-full w-full`}>
                  {icon}
                </div>
              </div>
              <div>
                <h2 className={modalClasses.headerTitle}>{title}</h2>
                <p className={modalClasses.headerSubtitle}>{description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/50 rounded-md">
                    <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    <span className={`text-xs text-blue-700 dark:text-blue-300 font-medium`}>AI Powered</span>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/50 rounded-md">
                    <Zap className="h-3 w-3 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-700 dark:text-green-300 font-medium">Rychlé</span>
                  </div>
                  {(() => {
                    const currentFunction = getFunctionById(type);
                    const creditCost = currentFunction?.creditCost || 5;
                    return (
                      <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900/50 rounded-md">
                        <Coins className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                        <span className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                          {creditCost} kreditů
                        </span>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className={`${modalClasses.headerClose} h-9 w-9`}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content - Check for unimplemented functions first */}
        {(() => {
          if (isUnimplementedFunction(type)) {
            return <UnimplementedFunctionUI />;
          }

          // Return normal form for implemented functions
          return (
            <div className="flex h-full max-h-[calc(90vh-8rem)]">
              {/* Left Side - Form (50%) */}
              <div className="flex-1 flex flex-col border-r border-border bg-muted/20 dark:bg-muted/10 relative">
            {/* Form Content - Scrollable */}
            <div className={`${modalClasses.content} overflow-y-auto flex-1`}>
              <div className="p-6 space-y-8">
                {/* Form Fields */}
                <FormSectionHeader 
                  stepNumber={1}
                  title="Nastavení obsahu"
                  description="Vyplňte požadované údaje"
                >
                  {renderFormFields()}
                </FormSectionHeader>

                {/* Data Integration Section */}
                <div className={modalClasses.section}>
                  <DataIntegrationHeader 
                    selectedDataCount={selectedData.length}
                    showDataSelector={showDataSelector}
                    onToggleDataSelector={() => setShowDataSelector(!showDataSelector)}
                  />
                  
                  <SelectedDataBadges 
                    selectedData={selectedData}
                    onRemoveData={(index) => setSelectedData(selectedData.filter((_, i) => i !== index))}
                  />

                  {showDataSelector && (
                    <DataSelector 
                      userFiles={userFiles}
                      userUrls={userUrls}
                      userTexts={userTexts}
                      selectedData={selectedData}
                      setSelectedData={(fn) => setSelectedData(fn(selectedData))}
                    />
                  )}
                </div>
              </div>
            </div>

            <GenerateButtonFooter 
              isGenerating={isGenerating}
              hasRequiredFields={!!hasRequiredFields()}
              onClose={onClose}
              onGenerate={() => generateContent(false)}
            />
          </div>

          {/* Right Side - Output (50%) */}
          <OutputSection 
            type={type}
            title={title}
            hasGenerated={hasGenerated}
            isGenerating={isGenerating}
            isRegenerating={isRegenerating}
            loadingStep={loadingStep}
            generatedContent={generatedContent}
            hasRequiredFields={!!hasRequiredFields()}
            currentListingId={currentListingId}
            formData={formData}
            onRegenerate={() => generateContent(true)}
            onClose={onClose}
          />
        </div>
          );
        })()}
      </div>

      {/* Vehicle Platform Preview Modal */}
      {showPreviewModal && selectedPreviewListing && previewVehicleInfo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50"
            onClick={() => setShowPreviewModal(false)}
          />
          
          {/* Modal */}
          <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-sm">
                  {selectedPreviewListing.platform.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Náhled na {selectedPreviewListing.platform}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreviewModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                             <div className="flex justify-center">
                 <VehiclePlatformPreview 
                   listing={selectedPreviewListing}
                   vehicleInfo={previewVehicleInfo}
                   vehicleImages={selectedPreviewListing?.vehicleImages || []}
                   onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                 />
               </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Insufficient Credits Modal */}
      <InsufficientCreditsModal
        isOpen={showInsufficientCreditsModal}
        onClose={() => setShowInsufficientCreditsModal(false)}
        requiredCredits={getFunctionById(type)?.creditCost || 5}
        functionName={title}
      />
    </div>
  );
};

// Main exported component with Context Provider
export const QuickFunctionSlidePanel: React.FC<QuickFunctionSlidePanelProps> = (props) => {
  return (
    <QuickFunctionProvider>
      <QuickFunctionSlidePanelInternal {...props} />
    </QuickFunctionProvider>
  );
}; 