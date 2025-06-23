import { useState } from 'react';
import { useAuth } from './use-auth';
import { supabase } from '@/integrations/supabase/client';

interface PersonalizationContext {
  business_type?: string;
  communication_style?: string;
  target_customers?: string;
  brand_colors?: string[];
  key_phrases?: string[];
  detected_style?: any;
}

export const usePersonalizedGeneration = () => {
  const { user } = useAuth();
  const [context, setContext] = useState<PersonalizationContext | null>(null);
  const [loading, setLoading] = useState(false);

  // Načtení personalizačního kontextu
  const loadPersonalizationContext = async () => {
    if (!user) return null;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select(`
          business_type,
          communication_style,
          target_customers,
          brand_colors,
          key_phrases,
          detected_style
        `)
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error loading personalization context:', error);
        return null;
      }

      if (data) {
        const personalizedContext: PersonalizationContext = {
          business_type: data.business_type || undefined,
          communication_style: data.communication_style || undefined,
          target_customers: data.target_customers || undefined,
          brand_colors: data.brand_colors || [],
          key_phrases: data.key_phrases || [],
          detected_style: data.detected_style || {},
        };
        
        setContext(personalizedContext);
        return personalizedContext;
      }
    } catch (error) {
      console.error('Error loading personalization context:', error);
    } finally {
      setLoading(false);
    }

    return null;
  };

  // Personalizace textu na základě kontextu
  const personalizeText = (template: string, options?: {
    includeBusinessType?: boolean;
    includeTargetCustomers?: boolean;
    adaptTone?: boolean;
  }): string => {
    if (!context) return template;

    let result = template;
    const opts = { includeBusinessType: true, includeTargetCustomers: true, adaptTone: true, ...options };

    // Nahrazení placeholderů
    if (opts.includeBusinessType && context.business_type) {
      result = result.replace(/\{business_type\}/g, context.business_type);
      result = result.replace(/\{typ_podnikání\}/g, context.business_type);
    }
    
    if (opts.includeTargetCustomers && context.target_customers) {
      result = result.replace(/\{target_customers\}/g, context.target_customers);
      result = result.replace(/\{cílová_skupina\}/g, context.target_customers);
    }

    // Přizpůsobení tónu podle komunikačního stylu
    if (opts.adaptTone && context.communication_style) {
      switch (context.communication_style) {
        case 'Neformální':
          result = result.replace(/Vážený/g, 'Ahoj');
          result = result.replace(/vážený/g, 'ahoj');
          result = result.replace(/s pozdravem/g, 'čau');
          result = result.replace(/S pozdravem/g, 'Čau');
          break;
        case 'Přátelský':
          result = result.replace(/Vážený/g, 'Dobrý den');
          result = result.replace(/vážený/g, 'dobrý den');
          break;
        case 'Profesionální':
          // Profesionální styl zůstává beze změny
          break;
        case 'Direktní':
          result = result.replace(/Mohli bychom/g, 'Budeme');
          result = result.replace(/mohli bychom/g, 'budeme');
          result = result.replace(/Prosím/g, '');
          break;
      }
    }

    return result;
  };

  // Vytvoření personalizovaného promptu pro AI
  const createPersonalizedPrompt = (basePrompt: string): string => {
    if (!context) return basePrompt;

    let personalizedPrompt = basePrompt;

    // Přidání kontextu o business typu
    if (context.business_type) {
      personalizedPrompt += `\n\nKontext: Uživatel podniká v oblasti "${context.business_type}".`;
    }

    // Přidání komunikačního stylu
    if (context.communication_style) {
      personalizedPrompt += ` Komunikuj ${context.communication_style.toLowerCase()}ě.`;
    }

    // Přidání cílové skupiny
    if (context.target_customers) {
      personalizedPrompt += ` Cílová skupina jsou "${context.target_customers}".`;
    }

    // Přidání klíčových frází
    if (context.key_phrases && context.key_phrases.length > 0) {
      personalizedPrompt += ` Klíčové termíny: ${context.key_phrases.slice(0, 5).join(', ')}.`;
    }

    // Přidání stylu z analýzy
    if (context.detected_style?.tone) {
      personalizedPrompt += ` Tón: ${context.detected_style.tone}.`;
    }

    return personalizedPrompt;
  };

  // Získání personalizačních metadat pro quick functions
  const getPersonalizationMetadata = () => {
    if (!context) return {};

    return {
      business_type: context.business_type,
      communication_style: context.communication_style,
      target_customers: context.target_customers,
      brand_colors: context.brand_colors,
      hasPersonalization: !!(context.business_type || context.communication_style),
    };
  };

  return {
    context,
    loading,
    loadPersonalizationContext,
    personalizeText,
    createPersonalizedPrompt,
    getPersonalizationMetadata,
  };
}; 