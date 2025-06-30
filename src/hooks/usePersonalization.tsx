import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './use-auth';
import { UserPersonalization, PersonalizationAnalysis } from '@/types/personalization';
import { toast } from '@/hooks/use-toast';
import { logErrorToDatabase } from '@/utils/errorLogging';

export const usePersonalization = () => {
  const { user } = useAuth();
  const [personalization, setPersonalization] = useState<UserPersonalization | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  // Načtení personalizačních dat uživatele
  const loadPersonalization = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select(`
          business_type,
          communication_style,
          target_customers,
          brand_colors,
          detected_style,
          key_phrases,
          visual_analysis
        `)
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading personalization:', error);
        await logErrorToDatabase({
          level: 'error',
          category: 'api_error',
          message: 'Failed to load user personalization data',
          context: 'usePersonalization.loadPersonalization',
          error_details: error,
          user_id: user.id
        });
        return;
      }

      if (data) {
        setPersonalization({
          business_type: data.business_type || undefined,
          communication_style: data.communication_style || undefined,
          target_customers: data.target_customers || undefined,
          brand_colors: data.brand_colors || undefined,
          detected_style: data.detected_style || undefined,
          key_phrases: data.key_phrases || undefined,
          visual_analysis: data.visual_analysis || undefined,
        });
      }
    } catch (error) {
      console.error('Error loading personalization:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'system_error',
        message: 'Unexpected error in loadPersonalization',
        context: 'usePersonalization.loadPersonalization.catch',
        error_details: error,
        user_id: user.id
      });
    } finally {
      setLoading(false);
    }
  };

  // Uložení personalizačních dat
  const savePersonalization = async (data: Partial<UserPersonalization>) => {
    if (!user) return;

    try {
      // Nejdříve zkusíme update
      const { error: updateError } = await supabase
        .from('user_onboarding')
        .update({
          business_type: data.business_type,
          communication_style: data.communication_style,
          target_customers: data.target_customers,
          brand_colors: data.brand_colors,
          detected_style: data.detected_style,
          key_phrases: data.key_phrases,
          visual_analysis: data.visual_analysis,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id);

      if (updateError) {
        // Pokud update selže, pokusíme se o insert
        const { error: insertError } = await supabase
          .from('user_onboarding')
          .insert({
            user_id: user.id,
            business_type: data.business_type,
            communication_style: data.communication_style,
            target_customers: data.target_customers,
            brand_colors: data.brand_colors,
            detected_style: data.detected_style,
            key_phrases: data.key_phrases,
            visual_analysis: data.visual_analysis,
          });

        if (insertError) {
          throw insertError;
        }
      }

      setPersonalization(prev => ({ ...prev, ...data }));
      toast({
        title: "Uloženo",
        description: "Vaše personalizační nastavení bylo úspěšně uloženo.",
      });
    } catch (error) {
      console.error('Error saving personalization:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'api_error',
        message: 'Failed to save user personalization data',
        context: 'usePersonalization.savePersonalization',
        error_details: error,
        user_id: user.id
      });
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit nastavení.",
        variant: "destructive",
      });
    }
  };

  // Automatická analýza nahraných dat
  const analyzeUserData = async (): Promise<PersonalizationAnalysis | null> => {
    if (!user) return null;

    setAnalyzing(true);
    try {
      // Načtení uživatelských souborů a URL
      const [filesResponse, urlsResponse, textsResponse] = await Promise.all([
        supabase.from('user_files').select('*').eq('user_id', user.id),
        supabase.from('user_urls').select('*').eq('user_id', user.id),
        supabase.from('user_texts').select('*').eq('user_id', user.id),
      ]);

      const files = filesResponse.data || [];
      const urls = urlsResponse.data || [];
      const texts = textsResponse.data || [];

      // Jednoduchá analýza klíčových slov a témat
      const allContent = [
        ...files.map(f => f.file_name),
        ...urls.map(u => u.title || u.description || ''),
        ...texts.map(t => t.content),
      ].join(' ').toLowerCase();

      // Základní detekce business typu
      let suggested_business_type = '';
      if (allContent.includes('realit') || allContent.includes('nemovitost')) {
        suggested_business_type = 'Realitní makléř';
      } else if (allContent.includes('auto') || allContent.includes('servis')) {
        suggested_business_type = 'Autoservis';
      } else if (allContent.includes('obchod') || allContent.includes('prodej')) {
        suggested_business_type = 'E-shop';
      }

      // Základní detekce stylu komunikace
      let suggested_style = '';
      if (allContent.includes('vážen') || allContent.includes('s pozdravem')) {
        suggested_style = 'Profesionální';
      } else if (allContent.includes('ahoj') || allContent.includes('čau')) {
        suggested_style = 'Neformální';
      } else {
        suggested_style = 'Přátelský';
      }

      const analysis: PersonalizationAnalysis = {
        user_files: files.map(f => ({
          type: f.file_type,
          content: f.file_name,
        })),
        user_urls: urls.map(u => ({
          url: u.url,
          content: u.content,
        })),
        suggestions: {
          business_type: suggested_business_type,
          communication_style: suggested_style,
          key_themes: extractKeywords(allContent),
          dominant_colors: [], // TODO: implementovat analýzu barev z obrázků
        },
      };

      return analysis;
    } catch (error) {
      console.error('Error analyzing user data:', error);
      await logErrorToDatabase({
        level: 'error',
        category: 'system_error',
        message: 'Failed to analyze user data for personalization',
        context: 'usePersonalization.analyzeUserData',
        error_details: error,
        user_id: user.id
      });
      return null;
    } finally {
      setAnalyzing(false);
    }
  };

  // Extrakce klíčových slov z textu
  const extractKeywords = (text: string): string[] => {
    const commonWords = ['a', 'je', 'v', 'na', 'se', 'že', 'z', 'do', 'o', 'pro', 'jako', 'jeho', 'by', 'jsou'];
    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3 && !commonWords.includes(word));
    
    const wordCount = words.reduce((acc, word) => {
      acc[word] = (acc[word] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(wordCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([word]) => word);
  };

  // Aplikace personalizace na text
  const personalizeText = (template: string, context?: any): string => {
    if (!personalization) return template;

    let result = template;

    // Nahrazení placeholderů
    if (personalization.business_type) {
      result = result.replace(/\{business_type\}/g, personalization.business_type);
    }
    
    if (personalization.target_customers) {
      result = result.replace(/\{target_customers\}/g, personalization.target_customers);
    }

    // Přizpůsobení tónu podle komunikačního stylu
    if (personalization.communication_style === 'Neformální') {
      result = result.replace(/Vážený/g, 'Ahoj');
      result = result.replace(/s pozdravem/g, 'čau');
    } else if (personalization.communication_style === 'Přátelský') {
      result = result.replace(/Vážený/g, 'Dobrý den');
    }

    return result;
  };

  useEffect(() => {
    loadPersonalization();
  }, [user]);

  return {
    personalization,
    loading,
    analyzing,
    savePersonalization,
    analyzeUserData,
    personalizeText,
    refreshData: loadPersonalization,
  };
}; 