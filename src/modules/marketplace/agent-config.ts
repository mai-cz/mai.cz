import { MarketplaceAgentConfig, PlatformSettings } from '@/types/marketplace-prodejce';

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

export class MarketplaceAgentConfigManager {
  /**
   * Create default agent configuration
   */
  static createDefaultConfig(userId: string, name: string = "Marketplace Agent"): MarketplaceAgentConfig {
    return {
      name,
      userId,
      platforms: ['bazos', 'facebook', 'instagram'],
      language: 'cs',
      tone: 'professional',
      autoSeoOptimization: true,
      priceAnalysisEnabled: true,
      marketResearchEnabled: false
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
   * Generate configuration summary for display
   */
  static generateConfigSummary(config: MarketplaceAgentConfig): string {
    const platformCount = config.platforms.length;
    const featuresEnabled = [
      config.autoSeoOptimization && 'SEO optimalizace',
      config.priceAnalysisEnabled && 'Cenová analýza',
      config.marketResearchEnabled && 'Výzkum trhu'
    ].filter(Boolean);

    return `${config.name} - ${platformCount} platforem, ${featuresEnabled.length} funkcí aktivních`;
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
          name: 'Professional Marketplace Agent',
          platforms: ['linkedin', 'facebook', 'google'],
          tone: 'professional',
          autoSeoOptimization: true,
          priceAnalysisEnabled: true,
          marketResearchEnabled: true
        };

      case 'casual':
        return {
          ...baseConfig,
          name: 'Casual Marketplace Agent',
          platforms: ['facebook', 'instagram', 'bazos'],
          tone: 'casual',
          autoSeoOptimization: true,
          priceAnalysisEnabled: false,
          marketResearchEnabled: false
        };

      case 'premium':
        return {
          ...baseConfig,
          name: 'Premium Marketplace Agent',
          platforms: ['bazos', 'facebook', 'instagram', 'pinterest', 'linkedin'],
          tone: 'professional',
          autoSeoOptimization: true,
          priceAnalysisEnabled: true,
          marketResearchEnabled: true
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