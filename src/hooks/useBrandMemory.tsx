import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './use-auth';
import { useCredits } from './use-credits';
import { supabase } from '@/lib/supabase';
import type { 
  UserBrandContext, 
  BrandContextFormData, 
  BrandProfileGenerationResponse,
  FileUploadRequest,
  FileUploadResponse 
} from '@/types/brand-memory';

export function useBrandMemory() {
  const { user } = useAuth();
  const { hasCredits, deductCredits } = useCredits();
  const [brandContext, setBrandContext] = useState<UserBrandContext | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Načti brand context pro aktuálního uživatele
  const loadBrandContext = async () => {
    if (!user?.id) return;

    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('user_brand_contexts')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        throw fetchError;
      }

      setBrandContext(data || null);
    } catch (err: any) {
      console.error('Chyba při načítání brand contextu:', err);
      setError(err.message || 'Nepodařilo se načíst brand context');
    } finally {
      setLoading(false);
    }
  };

  // Ulož nebo aktualizuj brand context
  const saveBrandContext = async (data: Partial<UserBrandContext>) => {
    if (!user?.id) throw new Error('Uživatel není přihlášen');

    setLoading(true);
    setError(null);

    try {
      const contextData = {
        user_id: user.id,
        ...data,
        updated_at: new Date().toISOString()
      };

      const { data: savedData, error: saveError } = await supabase
        .from('user_brand_contexts')
        .upsert(contextData, { onConflict: 'user_id' })
        .select()
        .single();

      if (saveError) throw saveError;

      setBrandContext(savedData);
      return savedData;
    } catch (err: any) {
      console.error('Chyba při ukládání brand contextu:', err);
      setError(err.message || 'Nepodařilo se uložit brand context');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Nahraj soubor do Supabase Storage
  const uploadFile = async (request: FileUploadRequest): Promise<FileUploadResponse> => {
    if (!user?.id) throw new Error('Uživatel není přihlášen');

    try {
      const fileName = `${user.id}/${Date.now()}_${request.file.name}`;
      const bucketName = request.type === 'document' ? 'brand-documents' : 'brand-images';

      console.log(`[uploadFile] Nahrávám do bucket: ${bucketName}, cesta: ${fileName}`);
      console.log(`[uploadFile] User ID: ${user.id}, soubor: ${request.file.name}, velikost: ${request.file.size}`);

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(fileName, request.file);

      if (uploadError) {
        console.error('[uploadFile] Chyba uploadu:', uploadError);
        throw uploadError;
      }

      console.log('[uploadFile] Upload úspěšný:', uploadData);

      return {
        success: true,
        file_path: uploadData.path,
        file_id: `${bucketName}/${uploadData.path}`
      };
    } catch (err: any) {
      console.error('Chyba při nahrávání souboru:', err);
      return {
        success: false,
        error: err.message || 'Nepodařilo se nahrát soubor'
      };
    }
  };

  // Vygeneruj brand profil pomocí Edge Function
  const generateBrandProfile = async (forceReanalysis = false): Promise<BrandProfileGenerationResponse> => {
    if (!user?.id) throw new Error('Uživatel není přihlášen');

    // Zkontroluj kredity (brand profil stojí 10 kreditů)
    const creditCost = 10;
    if (!hasCredits(creditCost)) {
      throw new Error(`Nedostatek kreditů. Pro vytvoření brand profilu potřebujete ${creditCost} kreditů.`);
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('generate-brand-profile', {
        body: {
          user_id: user.id,
          force_reanalysis: forceReanalysis
        }
      });

      if (functionError) throw functionError;
      
      if (!data.success) {
        throw new Error(data.error || 'Generování brand profilu selhalo');
      }

      // Odeči kredity po úspěšném generování
      const deductResult = await deductCredits(creditCost, 'brand-profile', 'Generování brand profilu');
      if (!deductResult.success) {
        console.warn('Nepodařilo se odečíst kredity po generování brand profilu:', deductResult.error);
      }

      // Znovu načti aktualizovaný brand context
      await loadBrandContext();

      return data;
    } catch (err: any) {
      console.error('Chyba při generování brand profilu:', err);
      setError(err.message || 'Nepodařilo se vygenerovat brand profil');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Smaž brand context
  const deleteBrandContext = async () => {
    if (!user?.id || !brandContext?.id) return;

    setLoading(true);
    setError(null);

    try {
      const { error: deleteError } = await supabase
        .from('user_brand_contexts')
        .delete()
        .eq('user_id', user.id);

      if (deleteError) throw deleteError;

      setBrandContext(null);
    } catch (err: any) {
      console.error('Chyba při mazání brand contextu:', err);
      setError(err.message || 'Nepodařilo se smazat brand context');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Nová funkce pro analýzu konkrétního obrázku
  const analyzeImage = useCallback(async (imageId: string, forceReanalysis: boolean = false) => {
    if (!user?.id) throw new Error('Uživatel není přihlášen');

    // Zkontroluj kredity (analýza obrázku stojí 5 kreditů)
    const creditCost = 5;
    if (!hasCredits(creditCost)) {
      throw new Error(`Nedostatek kreditů. Pro analýzu obrázku potřebujete ${creditCost} kreditů.`);
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-brand-image', {
        body: {
          user_id: user.id,
          image_id: imageId,
          force_reanalysis: forceReanalysis
        }
      });

      if (error) throw error;
      if (!data.success) throw new Error(data.error || 'Neznámá chyba při analýze obrázku');

      // Odeči kredity po úspěšné analýze
      const deductResult = await deductCredits(creditCost, 'image-analysis', 'Analýza obrázku pro brand');
      if (!deductResult.success) {
        console.warn('Nepodařilo se odečíst kredity po analýze obrázku:', deductResult.error);
      }

      // Aktualizuj lokální stav
      await loadBrandContext();
      
      return data.analysis_text;
    } catch (err: any) {
      const errorMessage = err.message || 'Nepodařilo se analyzovat obrázek';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [user?.id, hasCredits, deductCredits, loadBrandContext]);

  // Načti brand context při změně uživatele
  useEffect(() => {
    if (user?.id) {
      loadBrandContext();
    } else {
      setBrandContext(null);
      setError(null);
    }
  }, [user?.id]);

  // Získej full context pro test chat
  const getFullContext = useCallback(async () => {
    if (!user?.id) return null;

    try {
      // Načti všechna data
      const [filesRes, urlsRes, textsRes, personalizationRes] = await Promise.all([
        supabase.from('user_files').select('*').eq('user_id', user.id),
        supabase.from('user_urls').select('*').eq('user_id', user.id),
        supabase.from('user_texts').select('*').eq('user_id', user.id),
        supabase.from('user_onboarding')
          .select('business_type, communication_style, target_customers')
          .eq('user_id', user.id)
          .maybeSingle()
      ]);

      return {
        files: filesRes.data || [],
        urls: urlsRes.data || [],
        texts: textsRes.data || [],
        brandContext: brandContext,
        personalization: personalizationRes.data
      };
    } catch (err) {
      console.error('Error getting full context:', err);
      return null;
    }
  }, [user?.id, brandContext]);

  return {
    brandContext,
    loading,
    error,
    loadBrandContext,
    saveBrandContext,
    uploadFile,
    generateBrandProfile,
    deleteBrandContext,
    analyzeImage,
    getFullContext,
    // Helper hodnoty
    hasBrandContext: !!brandContext,
    hasAnalyzedProfile: !!(brandContext?.tone_summary && brandContext?.keywords?.length > 0),
  };
} 