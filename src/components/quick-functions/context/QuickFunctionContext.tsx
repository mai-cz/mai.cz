import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { UserFile, UserUrl, UserText } from '../types/panel-types';
import { VehicleListing } from '@/utils/vehicleListings';

/**
 * QuickFunction Context for centralized state management
 * Provides global state for quick function components
 * Part of the refactoring to improve modularity and state management
 */

export interface QuickFunctionState {
  // Content generation state
  isGenerating: boolean;
  isRegenerating: boolean;
  loadingStep: number;
  hasGenerated: boolean;
  generatedContent: string;
  
  // Form and data state
  formData: Record<string, any>;
  selectedData: string[];
  showDataSelector: boolean;
  
  // User data
  userFiles: UserFile[];
  userUrls: UserUrl[];
  userTexts: UserText[];
  
  // Vehicle listing specific state
  currentListingId: string | null;
  savedListing: VehicleListing | null;
  showPreviewModal: boolean;
  selectedPreviewListing: any;
  previewVehicleInfo: any;
  
  // UI state
  showInsufficientCreditsModal: boolean;
}

export type QuickFunctionAction =
  | { type: 'SET_GENERATING'; payload: boolean }
  | { type: 'SET_REGENERATING'; payload: boolean }
  | { type: 'SET_LOADING_STEP'; payload: number }
  | { type: 'SET_HAS_GENERATED'; payload: boolean }
  | { type: 'SET_GENERATED_CONTENT'; payload: string }
  | { type: 'SET_FORM_DATA'; payload: Record<string, any> }
  | { type: 'UPDATE_FORM_FIELD'; payload: { field: string; value: any } }
  | { type: 'SET_SELECTED_DATA'; payload: string[] }
  | { type: 'SET_SHOW_DATA_SELECTOR'; payload: boolean }
  | { type: 'SET_USER_FILES'; payload: UserFile[] }
  | { type: 'SET_USER_URLS'; payload: UserUrl[] }
  | { type: 'SET_USER_TEXTS'; payload: UserText[] }
  | { type: 'SET_CURRENT_LISTING_ID'; payload: string | null }
  | { type: 'SET_SAVED_LISTING'; payload: VehicleListing | null }
  | { type: 'SET_SHOW_PREVIEW_MODAL'; payload: boolean }
  | { type: 'SET_SELECTED_PREVIEW_LISTING'; payload: any }
  | { type: 'SET_PREVIEW_VEHICLE_INFO'; payload: any }
  | { type: 'SET_SHOW_INSUFFICIENT_CREDITS_MODAL'; payload: boolean }
  | { type: 'RESET_STATE' };

const initialState: QuickFunctionState = {
  isGenerating: false,
  isRegenerating: false,
  loadingStep: 0,
  hasGenerated: false,
  generatedContent: '',
  formData: {},
  selectedData: [],
  showDataSelector: false,
  userFiles: [],
  userUrls: [],
  userTexts: [],
  currentListingId: null,
  savedListing: null,
  showPreviewModal: false,
  selectedPreviewListing: null,
  previewVehicleInfo: null,
  showInsufficientCreditsModal: false,
};

function quickFunctionReducer(state: QuickFunctionState, action: QuickFunctionAction): QuickFunctionState {
  switch (action.type) {
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    case 'SET_REGENERATING':
      return { ...state, isRegenerating: action.payload };
    case 'SET_LOADING_STEP':
      return { ...state, loadingStep: action.payload };
    case 'SET_HAS_GENERATED':
      return { ...state, hasGenerated: action.payload };
    case 'SET_GENERATED_CONTENT':
      return { ...state, generatedContent: action.payload };
    case 'SET_FORM_DATA':
      return { ...state, formData: action.payload };
    case 'UPDATE_FORM_FIELD':
      return { 
        ...state, 
        formData: { 
          ...state.formData, 
          [action.payload.field]: action.payload.value 
        } 
      };
    case 'SET_SELECTED_DATA':
      return { ...state, selectedData: action.payload };
    case 'SET_SHOW_DATA_SELECTOR':
      return { ...state, showDataSelector: action.payload };
    case 'SET_USER_FILES':
      return { ...state, userFiles: action.payload };
    case 'SET_USER_URLS':
      return { ...state, userUrls: action.payload };
    case 'SET_USER_TEXTS':
      return { ...state, userTexts: action.payload };
    case 'SET_CURRENT_LISTING_ID':
      return { ...state, currentListingId: action.payload };
    case 'SET_SAVED_LISTING':
      return { ...state, savedListing: action.payload };
    case 'SET_SHOW_PREVIEW_MODAL':
      return { ...state, showPreviewModal: action.payload };
    case 'SET_SELECTED_PREVIEW_LISTING':
      return { ...state, selectedPreviewListing: action.payload };
    case 'SET_PREVIEW_VEHICLE_INFO':
      return { ...state, previewVehicleInfo: action.payload };
    case 'SET_SHOW_INSUFFICIENT_CREDITS_MODAL':
      return { ...state, showInsufficientCreditsModal: action.payload };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
}

interface QuickFunctionContextType {
  state: QuickFunctionState;
  dispatch: React.Dispatch<QuickFunctionAction>;
  
  // Convenience actions
  setGenerating: (value: boolean) => void;
  setRegenerating: (value: boolean) => void;
  setLoadingStep: (step: number) => void;
  setHasGenerated: (value: boolean) => void;
  setGeneratedContent: (content: string) => void;
  setFormData: (data: Record<string, any>) => void;
  updateFormField: (field: string, value: any) => void;
  setSelectedData: (data: string[]) => void;
  setShowDataSelector: (show: boolean) => void;
  toggleDataSelector: () => void;
  setUserFiles: (files: UserFile[]) => void;
  setUserUrls: (urls: UserUrl[]) => void;
  setUserTexts: (texts: UserText[]) => void;
  setCurrentListingId: (id: string | null) => void;
  setSavedListing: (listing: VehicleListing | null) => void;
  setShowPreviewModal: (show: boolean) => void;
  setSelectedPreviewListing: (listing: any) => void;
  setPreviewVehicleInfo: (info: any) => void;
  setShowInsufficientCreditsModal: (show: boolean) => void;
  resetState: () => void;
}

const QuickFunctionContext = createContext<QuickFunctionContextType | undefined>(undefined);

export function QuickFunctionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quickFunctionReducer, initialState);

  // Convenience action creators
  const setGenerating = (value: boolean) => dispatch({ type: 'SET_GENERATING', payload: value });
  const setRegenerating = (value: boolean) => dispatch({ type: 'SET_REGENERATING', payload: value });
  const setLoadingStep = (step: number) => dispatch({ type: 'SET_LOADING_STEP', payload: step });
  const setHasGenerated = (value: boolean) => dispatch({ type: 'SET_HAS_GENERATED', payload: value });
  const setGeneratedContent = (content: string) => dispatch({ type: 'SET_GENERATED_CONTENT', payload: content });
  const setFormData = (data: Record<string, any>) => dispatch({ type: 'SET_FORM_DATA', payload: data });
  const updateFormField = (field: string, value: any) => dispatch({ type: 'UPDATE_FORM_FIELD', payload: { field, value } });
  const setSelectedData = (data: string[]) => dispatch({ type: 'SET_SELECTED_DATA', payload: data });
  const setShowDataSelector = (show: boolean) => dispatch({ type: 'SET_SHOW_DATA_SELECTOR', payload: show });
  const toggleDataSelector = () => dispatch({ type: 'SET_SHOW_DATA_SELECTOR', payload: !state.showDataSelector });
  const setUserFiles = (files: UserFile[]) => dispatch({ type: 'SET_USER_FILES', payload: files });
  const setUserUrls = (urls: UserUrl[]) => dispatch({ type: 'SET_USER_URLS', payload: urls });
  const setUserTexts = (texts: UserText[]) => dispatch({ type: 'SET_USER_TEXTS', payload: texts });
  const setCurrentListingId = (id: string | null) => dispatch({ type: 'SET_CURRENT_LISTING_ID', payload: id });
  const setSavedListing = (listing: VehicleListing | null) => dispatch({ type: 'SET_SAVED_LISTING', payload: listing });
  const setShowPreviewModal = (show: boolean) => dispatch({ type: 'SET_SHOW_PREVIEW_MODAL', payload: show });
  const setSelectedPreviewListing = (listing: any) => dispatch({ type: 'SET_SELECTED_PREVIEW_LISTING', payload: listing });
  const setPreviewVehicleInfo = (info: any) => dispatch({ type: 'SET_PREVIEW_VEHICLE_INFO', payload: info });
  const setShowInsufficientCreditsModal = (show: boolean) => dispatch({ type: 'SET_SHOW_INSUFFICIENT_CREDITS_MODAL', payload: show });
  const resetState = () => dispatch({ type: 'RESET_STATE' });

  const contextValue: QuickFunctionContextType = {
    state,
    dispatch,
    setGenerating,
    setRegenerating,
    setLoadingStep,
    setHasGenerated,
    setGeneratedContent,
    setFormData,
    updateFormField,
    setSelectedData,
    setShowDataSelector,
    toggleDataSelector,
    setUserFiles,
    setUserUrls,
    setUserTexts,
    setCurrentListingId,
    setSavedListing,
    setShowPreviewModal,
    setSelectedPreviewListing,
    setPreviewVehicleInfo,
    setShowInsufficientCreditsModal,
    resetState,
  };

  return (
    <QuickFunctionContext.Provider value={contextValue}>
      {children}
    </QuickFunctionContext.Provider>
  );
}

export function useQuickFunctionContext() {
  const context = useContext(QuickFunctionContext);
  if (context === undefined) {
    throw new Error('useQuickFunctionContext must be used within a QuickFunctionProvider');
  }
  return context;
}

export default QuickFunctionContext;