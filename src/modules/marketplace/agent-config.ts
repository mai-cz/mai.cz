import { MarketplaceAgentConfig, PlatformSettings, OutputFormat, OutputFormatConfig } from '@/types/marketplace-prodejce';

export interface ConfigValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface ConfigUpdateResult {
  success: boolean;
  config?: MarketplaceAgentConfig;
  error?: string;
}

// Default platform settings
const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  bazos: {
    category: 'Ostatní',
    region: 'Praha',
    phoneVisible: true
  },
  sbazar: {
    category: 'Ostatní',
    location: 'Praha'
  },
  facebook: {
    category: 'Ostatní',
    location: 'Praha',
    delivery: false
  },
  instagram: {
    hashtags: ['bazaar', 'prodej'],
    stories: false
  },
  pinterest: {
    hashtags: ['prodej', 'bazar'],
    boards: ['Prodej']
  },
  tiktok: {
    hashtags: ['bazaar', 'prodej']
  },
  linkedin: {
    professional: true,
    industry: 'Ostatní'
  },
  google: {
    keywords: ['prodej', 'bazar'],
    targetLocation: 'Praha'
  }
};

// Available output formats with configurations
export const OUTPUT_FORMATS: OutputFormatConfig[] = [
  // Social Media
  {
    id: 'facebook-post',
    name: 'Facebook Post',
    description: 'Post pro Facebook s optimalizací pro engagement',
    category: 'social',
    icon: '📘',
    defaultEnabled: false
  },
  {
    id: 'instagram-post',
    name: 'Instagram Post', 
    description: 'Post pro Instagram s hashtags a stories optimalizací',
    category: 'social',
    icon: '📷',
    defaultEnabled: false
  },
  {
    id: 'linkedin-post',
    name: 'LinkedIn Post',
    description: 'Profesionální post pro LinkedIn',
    category: 'social', 
    icon: '💼',
    defaultEnabled: false
  },
  {
    id: 'tiktok-video',
    name: 'TikTok Video Popis',
    description: 'Popis a hashtags pro TikTok video',
    category: 'social',
    icon: '🎵',
    defaultEnabled: false
  },
  {
    id: 'pinterest-pin',
    name: 'Pinterest Pin',
    description: 'Pin popis pro Pinterest s SEO optimalizací',
    category: 'social',
    icon: '📌',
    defaultEnabled: false
  },
  {
    id: 'twitter-post',
    name: 'Twitter/X Post',
    description: 'Krátký post pro Twitter/X s hashtags',
    category: 'social',
    icon: '🐦',
    defaultEnabled: false
  },
  {
    id: 'youtube-description',
    name: 'YouTube Popis',
    description: 'Popis pro YouTube video s SEO optimalizací',
    category: 'social',
    icon: '📺',
    defaultEnabled: false
  },
  
  // Marketplace
  {
    id: 'bazos-listing',
    name: 'Bazoš Inzerát',
    description: 'Kompletní inzerát pro Bazoš.cz',
    category: 'marketplace',
    icon: '🛒',
    defaultEnabled: false
  },
  {
    id: 'sbazar-listing',
    name: 'Sbazar Inzerát',
    description: 'Inzerát optimalizovaný pro Sbazar.cz',
    category: 'marketplace',
    icon: '🏪',
    defaultEnabled: false
  },
  {
    id: 'sauto-listing',
    name: 'Sauto.cz Inzerát',
    description: 'Profesionální inzerát pro největší český autobazar Sauto.cz',
    category: 'automotive',
    icon: '🚗',
    defaultEnabled: false
  },
  {
    id: 'tipcars-listing',
    name: 'TipCars.cz Inzerát',
    description: 'Prémiový inzerát pro TipCars.cz - prémiové vozy',
    category: 'automotive',
    icon: '🏆',
    defaultEnabled: false
  },
  {
    id: 'auto-cz-listing',
    name: 'Auto.cz Inzerát',
    description: 'Inzerát optimalizovaný pro Auto.cz portál',
    category: 'automotive',
    icon: '🚙',
    defaultEnabled: false
  },
  {
    id: 'aaa-auto-listing',
    name: 'AAA Auto Inzerát',
    description: 'Inzerát pro AAA Auto - ověřené vozy',
    category: 'automotive',
    icon: '✅',
    defaultEnabled: false
  },
  {
    id: 'mobile-de-listing',
    name: 'Mobile.de Inzerát',
    description: 'Inzerát pro Mobile.de - německý auto trh',
    category: 'automotive',
    icon: '🇩🇪',
    defaultEnabled: false
  },
  {
    id: 'motobazar-listing',
    name: 'Motobazar Inzerát',
    description: 'Specializovaný inzerát pro motocykly na Motobazar.cz',
    category: 'automotive',
    icon: '🏍️',
    defaultEnabled: false
  },
  {
    id: 'facebook-marketplace-auto',
    name: 'Facebook Marketplace - Auto',
    description: 'Auto inzerát optimalizovaný pro Facebook Marketplace',
    category: 'automotive',
    icon: '📱',
    defaultEnabled: false
  },
  
  // Advertising
  {
    id: 'google-ads',
    name: 'Google Ads',
    description: 'Textová reklama pro Google Ads s klíčovými slovy',
    category: 'advertising',
    icon: '🎯',
    defaultEnabled: false
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads (Facebook/Instagram)',
    description: 'Reklama pro Meta Ads platformu',
    category: 'advertising',
    icon: '📢',
    defaultEnabled: false
  },
  
  // Content
  {
    id: 'blog-post',
    name: 'Blog Post',
    description: 'Článek pro blog s SEO optimalizací',
    category: 'content',
    icon: '📝',
    defaultEnabled: false
  },
  {
    id: 'newsletter',
    name: 'Newsletter',
    description: 'Obsah pro newsletter / email marketing',
    category: 'content',
    icon: '📧',
    defaultEnabled: false
  },
  {
    id: 'product-description',
    name: 'Produktový Popis',
    description: 'Detailní popis produktu pro e-shop',
    category: 'content',
    icon: '📋',
    defaultEnabled: false
  },
  {
    id: 'video-script',
    name: 'Video Script',
    description: 'Scénář pro propagační video',
    category: 'content',
    icon: '🎬',
    defaultEnabled: false
  },
  {
    id: 'press-release',
    name: 'Tiskova Zpráva',
    description: 'Profesionální tisková zpráva',
    category: 'content',
    icon: '📰',
    defaultEnabled: false
  },
  
  // Communication
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    description: 'Propagační email s call-to-action',
    category: 'communication',
    icon: '✉️',
    defaultEnabled: false
  },
  {
    id: 'sms-message',
    name: 'SMS Zpráva',
    description: 'Krátká SMS zpráva pro marketing',
    category: 'communication',
    icon: '💬',
    defaultEnabled: false
  }
];

export class MarketplaceAgentConfigManager {
  /**
   * Create default agent configuration
   */
  static createDefaultConfig(userId: string, name: string = "Monstera Agent"): MarketplaceAgentConfig {
    return {
      name,
      userId,
      platforms: ['bazos', 'facebook', 'instagram'],
      outputFormats: [],
      language: 'cs',
      tone: 'professional',
      autoSeoOptimization: true,
      priceAnalysisEnabled: true,
      marketResearchEnabled: false,
      customPrompt: ''
    };
  }

  /**
   * Validate agent configuration
   */
  static validateConfig(config: MarketplaceAgentConfig): ConfigValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Required fields validation
    if (!config.name?.trim()) {
      errors.push('Název agenta je povinný');
    }

    if (!config.userId?.trim()) {
      errors.push('ID uživatele je povinné');
    }

    if (!config.platforms || config.platforms.length === 0) {
      errors.push('Vyberte alespoň jednu platformu');
    }

    // Output formats validation
    if (!config.outputFormats || config.outputFormats.length === 0) {
      errors.push('Vyberte alespoň jeden výstupní formát');
    } else {
      const formatValidation = this.validateOutputFormats(config.outputFormats);
      if (!formatValidation.valid) {
        errors.push(...formatValidation.errors);
      }
    }

    // Platform validation
    if (config.platforms.length > 5) {
      warnings.push('Příliš mnoho platforem může snížit efektivitu. Doporučujeme max 5 platforem.');
    }

    // Language validation
    const supportedLanguages = ['cs', 'sk', 'en'];
    if (!supportedLanguages.includes(config.language)) {
      errors.push(`Nepodporovaný jazyk: ${config.language}. Podporované: ${supportedLanguages.join(', ')}`);
    }

    // Tone validation
    const supportedTones = ['professional', 'casual', 'enthusiastic', 'persuasive', 'custom'];
    if (!supportedTones.includes(config.tone)) {
      errors.push(`Nepodporovaný tón: ${config.tone}. Podporované: ${supportedTones.join(', ')}`);
    }

    // Custom tone validation
    if (config.tone === 'custom' && !config.customTone?.trim()) {
      errors.push('Vlastní tón je povinný když je vybraná možnost "custom"');
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Update agent configuration with validation
   */
  static updateConfig(
    currentConfig: MarketplaceAgentConfig, 
    updates: Partial<MarketplaceAgentConfig>
  ): ConfigUpdateResult {
    try {
      // Merge configurations
      const newConfig: MarketplaceAgentConfig = {
        ...currentConfig,
        ...updates,
        // Ensure arrays are properly handled
        platforms: updates.platforms || currentConfig.platforms
      };

      // Validate the new configuration
      const validation = this.validateConfig(newConfig);
      
      if (!validation.valid) {
        return {
          success: false,
          error: validation.errors.join(', ')
        };
      }

      return {
        success: true,
        config: newConfig
      };

    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Chyba při aktualizaci konfigurace'
      };
    }
  }

  /**
   * Get platform-specific settings
   */
  static getPlatformSettings(platform: keyof PlatformSettings): any {
    return DEFAULT_PLATFORM_SETTINGS[platform] || {};
  }

  /**
   * Get all default platform settings
   */
  static getAllPlatformSettings(): PlatformSettings {
    return DEFAULT_PLATFORM_SETTINGS;
  }

  /**
   * Get available output formats
   */
  static getAvailableOutputFormats(): OutputFormatConfig[] {
    return OUTPUT_FORMATS;
  }

  /**
   * Get output formats by category
   */
  static getOutputFormatsByCategory(category: OutputFormatConfig['category']): OutputFormatConfig[] {
    return OUTPUT_FORMATS.filter(format => format.category === category);
  }

  /**
   * Get default enabled output formats
   */
  static getDefaultOutputFormats(): OutputFormat[] {
    return OUTPUT_FORMATS
      .filter(format => format.defaultEnabled)
      .map(format => format.id);
  }

  /**
   * Validate output formats
   */
  static validateOutputFormats(formats: OutputFormat[]): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const availableFormatIds = OUTPUT_FORMATS.map(f => f.id);
    
    const invalidFormats = formats.filter(format => !availableFormatIds.includes(format));
    if (invalidFormats.length > 0) {
      errors.push(`Neplatné výstupní formáty: ${invalidFormats.join(', ')}`);
    }

    if (formats.length === 0) {
      errors.push('Vyberte alespoň jeden výstupní formát');
    }

    if (formats.length > 10) {
      errors.push('Příliš mnoho výstupních formátů. Doporučujeme max 10 formátů.');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Generate configuration summary for display
   */
  static generateConfigSummary(config: MarketplaceAgentConfig): string {
    return `AI asistent pro automatické generování inzerátů a marketingového obsahu z fotek produktů`;
  }

  /**
   * Export configuration for backup
   */
  static exportConfig(config: MarketplaceAgentConfig): string {
    try {
      return JSON.stringify(config, null, 2);
    } catch (error) {
      throw new Error('Chyba při exportu konfigurace');
    }
  }

  /**
   * Import configuration from backup
   */
  static importConfig(configJson: string): ConfigUpdateResult {
    try {
      const config = JSON.parse(configJson) as MarketplaceAgentConfig;
      
      const validation = this.validateConfig(config);
      
      if (!validation.valid) {
        return {
          success: false,
          error: `Neplatná konfigurace: ${validation.errors.join(', ')}`
        };
      }

      return {
        success: true,
        config
      };

    } catch (error) {
      return {
        success: false,
        error: 'Neplatný JSON formát konfigurace'
      };
    }
  }

  /**
   * Generate configuration based on target audience
   */
  static generateConfigForAudience(
    userId: string,
    audience: 'general' | 'professional' | 'casual' | 'premium'
  ): MarketplaceAgentConfig {
    const baseConfig = this.createDefaultConfig(userId);

    switch (audience) {
      case 'professional':
        return {
          ...baseConfig,
          name: 'Professional Monstera Agent',
          platforms: ['linkedin', 'facebook', 'google'],
          tone: 'professional',
          autoSeoOptimization: true,
          priceAnalysisEnabled: true,
          marketResearchEnabled: true,
          customPrompt: ''
        };

      case 'casual':
        return {
          ...baseConfig,
          name: 'Casual Monstera Agent',
          platforms: ['facebook', 'instagram', 'bazos'],
          tone: 'casual',
          autoSeoOptimization: true,
          priceAnalysisEnabled: false,
          marketResearchEnabled: false,
          customPrompt: ''
        };

      case 'premium':
        return {
          ...baseConfig,
          name: 'Premium Monstera Agent',
          platforms: ['bazos', 'facebook', 'instagram', 'pinterest', 'linkedin'],
          tone: 'professional',
          autoSeoOptimization: true,
          priceAnalysisEnabled: true,
          marketResearchEnabled: true,
          customPrompt: ''
        };

      default: // 'general'
        return baseConfig;
    }
  }

  /**
   * Get recommended platforms based on product category
   */
  static getRecommendedPlatforms(category: string): (keyof PlatformSettings)[] {
    const categoryPlatformMap: Record<string, (keyof PlatformSettings)[]> = {
      'Elektronika': ['bazos', 'facebook', 'sbazar'],
      'Oblečení': ['facebook', 'instagram', 'pinterest'],
      'Nábytek': ['bazos', 'facebook', 'sbazar'],
      'Auto-moto': ['bazos', 'sbazar', 'facebook'],
      'Sport': ['facebook', 'instagram', 'bazos'],
      'Knihy': ['bazos', 'facebook', 'sbazar'],
      'Hračky': ['facebook', 'bazos', 'instagram'],
      'Domácnost': ['facebook', 'bazos', 'pinterest'],
      'Služby': ['linkedin', 'facebook', 'google'],
      'Nemovitosti': ['facebook', 'google', 'linkedin']
    };

    return categoryPlatformMap[category] || ['bazos', 'facebook', 'instagram'];
  }
} 