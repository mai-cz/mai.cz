
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { 
  MarketplaceAnalysis, 
  MarketplaceAgentConfig, 
  ProductAnalysis,
  GeneratedAd
} from '@/types/marketplace-prodejce';

export interface AnalysisHistoryItem {
  id: string;
  productName: string;
  timestamp: Date;
  analysisType: 'image' | 'url';
  generatedPlatforms: string[];
  analysis: MarketplaceAnalysis;
  uploadedImages?: string[];
  sourceData?: any;
}

interface MarketplaceHistoryItem {
  id: string;
  user_id: string;
  product_name: string;
  analysis_type: string;
  product_analysis: any;
  generated_ads: any[];
  recommendations: any;
  estimated_results: any;
  agent_config: any;
  generated_platforms: string[];
  uploaded_images: string[];
  source_data?: any;
  created_at: string;
  updated_at: string;
}

export const useMarketplaceHistory = () => {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        console.error('User not authenticated');
        return;
      }

      const { data, error } = await supabase
        .from('marketplace_analysis_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error loading marketplace history:', error);
        throw error;
      }

      const formattedHistory: AnalysisHistoryItem[] = (data || []).map((item: MarketplaceHistoryItem) => ({
        id: item.id,
        productName: item.product_name,
        timestamp: new Date(item.created_at),
        analysisType: item.analysis_type as 'image' | 'url',
        generatedPlatforms: Array.isArray(item.generated_platforms) ? item.generated_platforms : [],
        analysis: {
          productAnalysis: item.product_analysis as ProductAnalysis,
          generatedAds: Array.isArray(item.generated_ads) ? item.generated_ads as GeneratedAd[] : [],
          recommendations: item.recommendations || {},
          estimatedResults: item.estimated_results || {}
        },
        uploadedImages: Array.isArray(item.uploaded_images) ? item.uploaded_images : [],
        sourceData: item.source_data
      }));

      setHistory(formattedHistory);
    } catch (error) {
      console.error('Error loading history:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst historii analýz",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const saveToHistory = async (
    analysis: MarketplaceAnalysis,
    agentConfig: MarketplaceAgentConfig,
    platforms: string[],
    analysisType: 'image' | 'url' = 'image',
    uploadedImages: string[] = [],
    sourceData?: any
  ): Promise<string | null> => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      const historyData = {
        user_id: user.id,
        product_name: analysis.productAnalysis.title,
        product_analysis: analysis.productAnalysis,
        generated_ads: analysis.generatedAds,
        recommendations: analysis.recommendations,
        estimated_results: analysis.estimatedResults,
        agent_config: agentConfig,
        generated_platforms: platforms,
        analysis_type: analysisType,
        uploaded_images: uploadedImages,
        source_data: sourceData
      };

      const { data, error } = await supabase
        .from('marketplace_analysis_history')
        .insert([historyData])
        .select()
        .single();

      if (error) {
        console.error('Error saving to history:', error);
        throw error;
      }

      // Reload history after save
      await loadHistory();

      return data.id;
    } catch (error) {
      console.error('Error saving to history:', error);
      toast({
        title: "Upozornění",
        description: "Analýza byla dokončena, ale nepodařilo se ji uložit do historie",
        variant: "default"
      });
      return null;
    }
  };

  const deleteFromHistory = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('marketplace_analysis_history')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      // Remove from local state
      setHistory(prev => prev.filter(item => item.id !== id));
      
      toast({
        title: "Úspěch",
        description: "Analýza byla smazána z historie"
      });
      
      return true;
    } catch (error) {
      console.error('Error deleting from history:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat analýzu z historie",
        variant: "destructive"
      });
      return false;
    }
  };

  const clearHistory = async (): Promise<boolean> => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      const { error } = await supabase
        .from('marketplace_analysis_history')
        .delete()
        .eq('user_id', user.id);

      if (error) {
        throw error;
      }

      setHistory([]);
      
      toast({
        title: "Úspěch",
        description: "Historie analýz byla vymazána"
      });
      
      return true;
    } catch (error) {
      console.error('Error clearing history:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se vymazat historii",
        variant: "destructive"
      });
      return false;
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return {
    history,
    isLoading,
    saveToHistory,
    deleteFromHistory,
    clearHistory,
    loadHistory
  };
};
