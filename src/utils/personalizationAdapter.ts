// Adaptér pro integraci personalizace do různých částí aplikace
import { supabase } from '@/integrations/supabase/client';

export interface PersonalizationData {
  business_type?: string;
  communication_style?: string;
  target_customers?: string;
  brand_colors?: string[];
  key_phrases?: string[];
  detected_style?: any;
}

export class PersonalizationAdapter {
  private context: PersonalizationData | null = null;
  private userId: string | null = null;

  constructor(userId?: string) {
    this.userId = userId || null;
  }

  // Načtení personalizačních dat pro daného uživatele
  async loadPersonalization(userId?: string): Promise<PersonalizationData | null> {
    const targetUserId = userId || this.userId;
    if (!targetUserId) return null;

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
        .eq('user_id', targetUserId)
        .maybeSingle();

      if (error || !data) {
        return null;
      }

      this.context = {
        business_type: data.business_type || undefined,
        communication_style: data.communication_style || undefined,
        target_customers: data.target_customers || undefined,
        brand_colors: data.brand_colors || [],
        key_phrases: data.key_phrases || [],
        detected_style: data.detected_style || {},
      };

      return this.context;
    } catch (error) {
      console.error('Error loading personalization:', error);
      return null;
    }
  }

  // Aplikace personalizace na prompt pro AI
  personalizePrompt(basePrompt: string): string {
    if (!this.context) return basePrompt;

    let personalizedPrompt = basePrompt;

    // Přidání kontextových informací
    const contextParts: string[] = [];

    if (this.context.business_type) {
      contextParts.push(`Obor podnikání: ${this.context.business_type}`);
    }

    if (this.context.communication_style) {
      contextParts.push(`Komunikační styl: ${this.context.communication_style}`);
    }

    if (this.context.target_customers) {
      contextParts.push(`Cílová skupina: ${this.context.target_customers}`);
    }

    if (this.context.key_phrases && this.context.key_phrases.length > 0) {
      contextParts.push(`Klíčové termíny: ${this.context.key_phrases.slice(0, 5).join(', ')}`);
    }

    if (contextParts.length > 0) {
      personalizedPrompt += `\n\n--- PERSONALIZAČNÍ KONTEXT ---\n${contextParts.join('\n')}\n\nPřizpůsobte odpověď tomuto kontextu a stylu uživatele.`;
    }

    return personalizedPrompt;
  }

  // Přizpůsobení výstupu podle komunikačního stylu
  adaptOutputStyle(text: string): string {
    if (!this.context?.communication_style) return text;

    let adaptedText = text;

    switch (this.context.communication_style) {
      case 'Neformální':
        adaptedText = adaptedText
          .replace(/Vážený/g, 'Ahoj')
          .replace(/vážený/g, 'ahoj')
          .replace(/S pozdravem/g, 'Čau')
          .replace(/s pozdravem/g, 'čau');
        break;

      case 'Přátelský':
        adaptedText = adaptedText
          .replace(/Vážený/g, 'Dobrý den')
          .replace(/vážený/g, 'dobrý den');
        break;

      case 'Direktní':
        adaptedText = adaptedText
          .replace(/Prosíme o/g, 'Požadujeme')
          .replace(/Mohli bychom/g, 'Budeme')
          .replace(/Prosím/g, '');
        break;
    }

    return adaptedText;
  }

  // Získání metadat pro různé použití
  getMetadata() {
    return {
      hasPersonalization: !!this.context,
      business_type: this.context?.business_type,
      communication_style: this.context?.communication_style,
      target_customers: this.context?.target_customers,
      brand_colors: this.context?.brand_colors || [],
    };
  }

  // Vytvoření personalizovaných šablon
  createTemplate(templateType: 'email' | 'sms' | 'social_post' | 'ad_copy', baseContent: string): string {
    if (!this.context) return baseContent;

    let template = baseContent;

    // Nahrazení placeholder podle typu šablony
    template = template.replace(/\{business_type\}/g, this.context.business_type || '[typ podnikání]');
    template = template.replace(/\{target_customers\}/g, this.context.target_customers || '[cílová skupina]');

    // Specifické úpravy podle typu šablony
    switch (templateType) {
      case 'email':
        template = this.adaptEmailTemplate(template);
        break;
      case 'sms':
        template = this.adaptSmsTemplate(template);
        break;
      case 'social_post':
        template = this.adaptSocialTemplate(template);
        break;
      case 'ad_copy':
        template = this.adaptAdTemplate(template);
        break;
    }

    return template;
  }

  private adaptEmailTemplate(template: string): string {
    if (this.context?.communication_style === 'Neformální') {
      return template.replace(/Vážení/g, 'Ahoj');
    } else if (this.context?.communication_style === 'Profesionální') {
      return template.replace(/Ahoj/g, 'Vážení');
    }
    return template;
  }

  private adaptSmsTemplate(template: string): string {
    // SMS jsou obvykle kratší a neformálnější
    return template.replace(/Vážený/g, 'Ahoj').replace(/S pozdravem/g, '');
  }

  private adaptSocialTemplate(template: string): string {
    // Sociální sítě mají více neformální tón
    if (this.context?.business_type) {
      template += ` #${this.context.business_type.replace(/\s+/g, '')}`;
    }
    return template;
  }

  private adaptAdTemplate(template: string): string {
    // Reklamní texty jsou obvykle direktnější
    return template.replace(/Prosím/g, '').replace(/Možná/g, '');
  }
}

// Export helper funkcí pro snadné použití
export const createPersonalizationAdapter = (userId?: string) => {
  return new PersonalizationAdapter(userId);
};

export const getPersonalizationForUser = async (userId: string): Promise<PersonalizationData | null> => {
  const adapter = new PersonalizationAdapter(userId);
  return await adapter.loadPersonalization();
}; 