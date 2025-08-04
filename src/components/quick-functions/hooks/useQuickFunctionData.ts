import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { UserFile, UserUrl, UserText, FormData } from '../types/panel-types';

/**
 * Custom hook for managing quick function data
 * Extracted from QuickFunctionSlidePanel.tsx for better organization
 */
export const useQuickFunctionData = (isOpen: boolean, preFilledData?: FormData) => {
  // State for data collections
  const [userFiles, setUserFiles] = useState<UserFile[]>([]);
  const [userUrls, setUserUrls] = useState<UserUrl[]>([]);
  const [userTexts, setUserTexts] = useState<UserText[]>([]);
  
  // State for form and generation
  const [formData, setFormData] = useState<FormData>({});
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [showDataSelector, setShowDataSelector] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [hasGenerated, setHasGenerated] = useState(false);
  
  // State for loading indicators
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  
  // Vehicle-specific state
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPreviewListing, setSelectedPreviewListing] = useState<any>(null);
  const [previewVehicleInfo, setPreviewVehicleInfo] = useState<any>(null);
  const [currentListingId, setCurrentListingId] = useState<string | null>(null);

  // Load user data when panel opens
  useEffect(() => {
    if (isOpen) {
      loadUserData();
      // Pre-fill form data if provided, otherwise clear form
      setFormData(preFilledData || {});
      setSelectedData([]);
      setLoadingStep(0);
      setGeneratedContent('');
      setHasGenerated(false);
    }
  }, [isOpen, preFilledData]);

  const loadUserData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Load files
      const { data: files } = await supabase.storage
        .from('user-files')
        .list(user.id, { limit: 100 });
      
      if (files) {
        const formattedFiles: UserFile[] = files.map(file => ({
          id: file.id || '',
          name: file.name.split('_').slice(1).join('_') || file.name,
          path: `${user.id}/${file.name}`,
          size: file.metadata?.size || 0,
          type: file.metadata?.mimetype || '',
          created_at: file.created_at || '',
        }));
        setUserFiles(formattedFiles);
      }

      // Load URLs
      const { data: urls } = await supabase
        .from('user_urls')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (urls) setUserUrls(urls);

      // Load texts
      const { data: texts } = await supabase
        .from('user_texts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (texts) setUserTexts(texts);

    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleInputChange = useCallback((field: string, value: string | boolean | File) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const saveToHistory = async (content: string, type: string, title: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from('quick_function_history')
        .insert({
          user_id: session.user.id,
          function_type: type,
          function_title: title,
          input_data: { ...formData, selectedData },
          generated_content: content
        });

      if (error) {
        console.error('Error saving to history:', error);
      } else {
        // Log activity for quick function usage
        await logQuickFunctionActivity(content, type, title);
      }
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  const logQuickFunctionActivity = async (content: string, type: string, title: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const contentPreview = content.substring(0, 100) + (content.length > 100 ? '...' : '');
      
      const { error } = await supabase
        .from('user_activities')
        .insert({
          user_id: session.user.id,
          activity_type: 'quick_function',
          title: `Vygenerován obsah: ${title}`,
          description: `Využita rychlá funkce pro ${type}. Náhled: ${contentPreview}`,
          metadata: {
            function_type: type,
            function_title: title,
            input_data: formData,
            content_length: content.length
          }
        });

      if (error) {
        console.error('Error logging quick function activity:', error);
      }
    } catch (error) {
      console.error('Error logging quick function activity:', error);
    }
  };

  const simulateLoadingSteps = () => {
    const steps = [0, 1, 2, 3, 4];
    const stepDuration = 800;
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLoadingStep(step);
      }, index * stepDuration);
    });
  };

  // Helper function to convert File objects to URLs
  const getImageUrls = useCallback((files: FileList | File[] | null): string[] => {
    if (!files) return [];
    const fileArray = Array.isArray(files) ? files : Array.from(files);
    return fileArray.map(file => URL.createObjectURL(file));
  }, []);

  return {
    // Data state
    userFiles,
    userUrls,
    userTexts,
    formData,
    selectedData,
    showDataSelector,
    generatedContent,
    hasGenerated,
    
    // Loading state
    isGenerating,
    isRegenerating,
    loadingStep,
    
    // Vehicle state
    showPreviewModal,
    selectedPreviewListing,
    previewVehicleInfo,
    currentListingId,
    
    // Actions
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
    getImageUrls,
    loadUserData
  };
};