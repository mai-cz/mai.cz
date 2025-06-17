import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { MarketplaceAnalysis, MarketplaceAgentConfig } from '@/types/marketplace-prodejce';
import { useToast } from '@/hooks/use-toast';

export interface MarketplaceHistoryItem {
  id: string;
  user_id: string;
  product_name: string;
  product_analysis: any;
  generated_ads: any[];
  agent_config: MarketplaceAgentConfig;
  generated_platforms: string[];
  estimated_results: any;
  recommendations: any;
  uploaded_images: string[];
  analysis_type: 'image' | 'url';
  source_data?: any;
  created_at: string;
  updated_at: string;
}

export interface AnalysisHistoryItem {
  id: string;
  timestamp: Date;
  productName: string;
  analysis: MarketplaceAnalysis;
  generatedPlatforms: string[];
  analysisType: 'image' | 'url';
  uploadedImages: string[];
  sourceData?: any;
}

export const useMarketplaceHistory = () => {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  /**
   * Transform database record to component format
   */
  const transformHistoryItem = (item: MarketplaceHistoryItem): AnalysisHistoryItem => ({
    id: item.id,
    timestamp: new Date(item.created_at),
    productName: item.product_name,
    analysis: {
      productAnalysis: item.product_analysis,
      generatedAds: item.generated_ads,
      recommendations: item.recommendations,
      estimatedResults: item.estimated_results
    },
    generatedPlatforms: item.generated_platforms,
    analysisType: item.analysis_type,
    uploadedImages: item.uploaded_images || [],
    sourceData: item.source_data
  });

  /**
   * Load history from database
   */
  const loadHistory = useCallback(async () => {
    if (!user) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: dbError } = await supabase
        .from('marketplace_analysis_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (dbError) {
        throw new Error(dbError.message);
      }

      const transformedHistory = data?.map(transformHistoryItem) || [];
      setHistory(transformedHistory);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Chyba při načítání historie';
      setError(errorMessage);
      console.error('Error loading history:', err);
      
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst historii analýz",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  }, [user, toast]);

  /**
   * Save analysis to history
   */
  const saveToHistory = useCallback(async (
    analysis: MarketplaceAnalysis,
    config: MarketplaceAgentConfig,
    platforms: string[],
    analysisType: 'image' | 'url' = 'image',
    uploadedImages: string[] = [],
    sourceData?: any
  ): Promise<string | null> => {
    if (!user) {
      toast({
        title: "Chyba",
        description: "Pro ukládání historie se musíte přihlásit",
        variant: "destructive"
      });
      return null;
    }

    try {
      const historyRecord = {
        user_id: user.id,
        product_name: analysis.productAnalysis.title,
        product_analysis: analysis.productAnalysis,
        generated_ads: analysis.generatedAds,
        agent_config: config,
        generated_platforms: platforms,
        estimated_results: analysis.estimatedResults,
        recommendations: analysis.recommendations,
        uploaded_images: uploadedImages,
        analysis_type: analysisType,
        source_data: sourceData
      };

      const { data, error: dbError } = await supabase
        .from('marketplace_analysis_history')
        .insert([historyRecord])
        .select('id')
        .single();

      if (dbError) {
        throw new Error(dbError.message);
      }

      // Add to local state for immediate UI update
      const newItem: AnalysisHistoryItem = {
        id: data.id,
        timestamp: new Date(),
        productName: analysis.productAnalysis.title,
        analysis,
        generatedPlatforms: platforms,
        analysisType,
        uploadedImages,
        sourceData
      };

      setHistory(prev => [newItem, ...prev.slice(0, 19)]); // Keep max 20 items
      
      toast({
        title: "Úspěch",
        description: "Analýza byla uložena do historie"
      });

      return data.id;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Chyba při ukládání do historie';
      setError(errorMessage);
      console.error('Error saving to history:', err);
      
      toast({
        title: "Varování",
        description: "Nepodařilo se uložit analýzu do historie",
        variant: "destructive"
      });
      
      return null;
    }
  }, [user, toast]);

  /**
   * Delete item from history
   */
  const deleteFromHistory = useCallback(async (id: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error: dbError } = await supabase
        .from('marketplace_analysis_history')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id); // Security: ensure user can only delete their own records

      if (dbError) {
        throw new Error(dbError.message);
      }

      // Remove from local state
      setHistory(prev => prev.filter(item => item.id !== id));
      
      toast({
        title: "Úspěch",
        description: "Položka byla odstraněna z historie"
      });

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Chyba při mazání z historie';
      setError(errorMessage);
      console.error('Error deleting from history:', err);
      
      toast({
        title: "Chyba",
        description: "Nepodařilo se odstranit položku z historie",
        variant: "destructive"
      });
      
      return false;
    }
  }, [user, toast]);

  /**
   * Clear all history
   */
  const clearHistory = useCallback(async (): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error: dbError } = await supabase
        .from('marketplace_analysis_history')
        .delete()
        .eq('user_id', user.id);

      if (dbError) {
        throw new Error(dbError.message);
      }

      setHistory([]);
      
      toast({
        title: "Úspěch",
        description: "Historie byla vymazána"
      });

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Chyba při mazání historie';
      setError(errorMessage);
      console.error('Error clearing history:', err);
      
      toast({
        title: "Chyba", 
        description: "Nepodařilo se vymazat historii",
        variant: "destructive"
      });
      
      return false;
    }
  }, [user, toast]);

  /**
   * Get history statistics
   */
  const getHistoryStats = useCallback(() => {
    const totalAnalyses = history.length;
    const imageAnalyses = history.filter(item => item.analysisType === 'image').length;
    const urlAnalyses = history.filter(item => item.analysisType === 'url').length;
    
    const platformStats: Record<string, number> = {};
    history.forEach(item => {
      item.generatedPlatforms.forEach(platform => {
        platformStats[platform] = (platformStats[platform] || 0) + 1;
      });
    });

    const mostUsedPlatform = Object.entries(platformStats)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || null;

    return {
      totalAnalyses,
      imageAnalyses,
      urlAnalyses,
      platformStats,
      mostUsedPlatform
    };
  }, [history]);

  // Load history on mount and when user changes
  useEffect(() => {
    if (user) {
      loadHistory();
    } else {
      setHistory([]);
    }
  }, [user, loadHistory]);

  return {
    history,
    isLoading,
    error,
    loadHistory,
    saveToHistory,
    deleteFromHistory,
    clearHistory,
    getHistoryStats
  };
}; 