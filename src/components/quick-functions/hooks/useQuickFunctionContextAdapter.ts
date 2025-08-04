import { useEffect } from 'react';
import { useQuickFunctionContext } from '../context/QuickFunctionContext';
import { useQuickFunctionData } from './useQuickFunctionData';

/**
 * Adapter hook that bridges the existing useQuickFunctionData hook with the new Context API
 * This provides backward compatibility while gradually migrating to Context-based state management
 * 
 * This hook:
 * 1. Uses the existing useQuickFunctionData hook for data loading and initialization
 * 2. Syncs the loaded data with the Context state
 * 3. Returns Context-based state and actions for components to use
 * 
 * This allows for gradual migration without breaking existing functionality
 */
export function useQuickFunctionContextAdapter(isOpen: boolean, preFilledData?: any) {
  const context = useQuickFunctionContext();
  const hookData = useQuickFunctionData(isOpen, preFilledData);

  // Initialize context state only once with hook data, but use context state for UI
  useEffect(() => {
    if (isOpen && hookData.userFiles.length > 0) {
      context.setUserFiles(hookData.userFiles);
    }
    if (isOpen && hookData.userUrls.length > 0) {
      context.setUserUrls(hookData.userUrls);
    }
    if (isOpen && hookData.userTexts.length > 0) {
      context.setUserTexts(hookData.userTexts);
    }
  }, [isOpen]); // Only depend on isOpen to avoid loops

  // Return hook data directly (not context state) to avoid sync issues
  return {
    // Use hook data directly instead of context state
    userFiles: hookData.userFiles,
    userUrls: hookData.userUrls,
    userTexts: hookData.userTexts,
    formData: hookData.formData,
    selectedData: hookData.selectedData,
    showDataSelector: hookData.showDataSelector,
    generatedContent: hookData.generatedContent,
    hasGenerated: hookData.hasGenerated,
    isGenerating: hookData.isGenerating,
    isRegenerating: hookData.isRegenerating,
    loadingStep: hookData.loadingStep,
    showPreviewModal: hookData.showPreviewModal,
    selectedPreviewListing: hookData.selectedPreviewListing,
    previewVehicleInfo: hookData.previewVehicleInfo,
    currentListingId: hookData.currentListingId,
    
    // Use hook setters directly
    setFormData: hookData.setFormData,
    setSelectedData: hookData.setSelectedData,
    setShowDataSelector: hookData.setShowDataSelector,
    setGeneratedContent: hookData.setGeneratedContent,
    setHasGenerated: hookData.setHasGenerated,
    setIsGenerating: hookData.setIsGenerating,
    setIsRegenerating: hookData.setIsRegenerating,
    setLoadingStep: hookData.setLoadingStep,
    setShowPreviewModal: hookData.setShowPreviewModal,
    setSelectedPreviewListing: hookData.setSelectedPreviewListing,
    setPreviewVehicleInfo: hookData.setPreviewVehicleInfo,
    setCurrentListingId: hookData.setCurrentListingId,
    
    // Hook functions for backward compatibility
    handleInputChange: hookData.handleInputChange,
    saveToHistory: hookData.saveToHistory,
    simulateLoadingSteps: hookData.simulateLoadingSteps,
    getImageUrls: hookData.getImageUrls,
  };
}