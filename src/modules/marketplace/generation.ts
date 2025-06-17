import { GenerationModule, GenerationStep } from './types';
import { MarketplaceAgentService } from '@/services/marketplaceAgent';
import { MarketplaceAgentConfig, ProductAnalysis, ImageAnalysis } from '@/types/marketplace-prodejce';
import { prepareProductData } from '@/utils/marketplaceAgent';

export class MarketplaceGenerationModule implements GenerationModule {
  name = 'MarketplaceGenerationModule';
  version = '1.0.0';
  description = 'Module for generating marketplace advertisements';

  async generateAds(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig): Promise<any[]> {
    try {
      console.log('Starting ad generation with config:', config);
      
      // Prepare product data for API
      const productData = prepareProductData(analysis, config);
      
      // Call the marketplace service to generate ads
      const result = await MarketplaceAgentService.generateAds(productData, config);
      
      if (!result.success || !result.data) {
        throw new Error(result.error || 'Generování inzerátů selhalo');
      }

      console.log('Generated ads:', result.data);
      return result.data.ads || [];
    } catch (error) {
      console.error('Error in ad generation:', error);
      throw new Error(`Chyba při generování inzerátů: ${error instanceof Error ? error.message : 'Neznámá chyba'}`);
    }
  }

  async generateRecommendations(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig): Promise<any> {
    try {
      console.log('Starting recommendations generation');
      
      const productData = prepareProductData(analysis, config);
      
      // Generate smart recommendations based on analysis
      const recommendations = {
        pricing: this.generatePricingRecommendations(analysis),
        platforms: this.generatePlatformRecommendations(analysis, config),
        optimization: this.generateOptimizationTips(analysis),
        timing: this.generateTimingRecommendations(analysis),
        photography: this.generatePhotographyTips(analysis)
      };

      console.log('Generated recommendations:', recommendations);
      return recommendations;
    } catch (error) {
      console.error('Error in recommendations generation:', error);
      throw new Error(`Chyba při generování doporučení: ${error instanceof Error ? error.message : 'Neznámá chyba'}`);
    }
  }

  async generateEstimates(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig): Promise<any> {
    try {
      console.log('Starting estimates generation');
      
      const estimates = {
        views: this.estimateViews(analysis, config),
        inquiries: this.estimateInquiries(analysis, config),
        salesProbability: this.estimateSalesProbability(analysis, config),
        timeToSell: this.estimateTimeToSell(analysis, config),
        competitionLevel: this.estimateCompetition(analysis)
      };

      console.log('Generated estimates:', estimates);
      return estimates;
    } catch (error) {
      console.error('Error in estimates generation:', error);
      throw new Error(`Chyba při generování odhadů: ${error instanceof Error ? error.message : 'Neznámá chyba'}`);
    }
  }

  /**
   * Create generation steps for progress tracking
   */
  createGenerationSteps(platforms: string[]): GenerationStep[] {
    return [
      {
        id: 'prepare_data',
        title: 'Příprava dat',
        description: 'Zpracování analýzy produktu',
        status: 'pending'
      },
      {
        id: 'generate_content',
        title: 'Generování obsahu',
        description: `Vytváření inzerátů pro ${platforms.length} platforem`,
        status: 'pending'
      },
      {
        id: 'optimize_seo',
        title: 'SEO optimalizace',
        description: 'Optimalizace pro vyhledávače',
        status: 'pending'
      },
      {
        id: 'generate_recommendations',
        title: 'Doporučení',
        description: 'Vytváření strategických doporučení',
        status: 'pending'
      },
      {
        id: 'finalize',
        title: 'Finalizace',
        description: 'Dokončování a validace výsledků',
        status: 'pending'
      }
    ];
  }

  /**
   * Generate pricing recommendations
   */
  private generatePricingRecommendations(analysis: ProductAnalysis | ImageAnalysis) {
    const basePrice = 'price' in analysis ? analysis.price : 
                     ('estimatedValue' in analysis ? analysis.estimatedValue.max : 1000);
    
    return {
      suggested: basePrice,
      range: {
        min: Math.floor(basePrice * 0.85),
        max: Math.floor(basePrice * 1.15)
      },
      strategy: basePrice > 10000 ? 'premium' : basePrice > 2000 ? 'mid-range' : 'budget',
      tips: [
        'Zkuste začít s vyšší cenou a postupně snižovat',
        'Sledujte konkurenci ve stejné kategorii',
        'Zvažte bundle nabídky s příslušenstvím'
      ]
    };
  }

  /**
   * Generate platform-specific recommendations
   */
  private generatePlatformRecommendations(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) {
    const category = analysis.category.toLowerCase();
    
    const platformSuitability = {
      'bazoš': category.includes('elektronika') || category.includes('auto') ? 'excellent' : 'good',
      'facebook': category.includes('oblečení') || category.includes('nábytek') ? 'excellent' : 'good',
      'instagram': category.includes('móda') || category.includes('design') ? 'excellent' : 'fair',
      'tiktok': category.includes('trendy') || category.includes('young') ? 'excellent' : 'fair',
      'linkedin': category.includes('business') || category.includes('professional') ? 'excellent' : 'poor',
      'sbazar': true // universal
    };

    return {
      recommended: Object.entries(platformSuitability)
        .filter(([_, rating]) => rating === 'excellent')
        .map(([platform]) => platform),
      suitability: platformSuitability,
      tips: {
        'bazoš': 'Detailní technické specifikace jsou klíčové',
        'facebook': 'Použijte kvalitní fotografie a lokální skupiny',
        'instagram': 'Soustřeďte se na vizuální stránku a hashtags',
        'tiktok': 'Vytvořte krátké video prezentující produkt',
        'linkedin': 'Zdůrazněte profesionální využití',
        'sbazar': 'Rychlé prodeje, konkurenční ceny'
      }
    };
  }

  /**
   * Generate optimization tips
   */
  private generateOptimizationTips(analysis: ProductAnalysis | ImageAnalysis) {
    return [
      'Použijte klíčová slova v titulku',
      'Přidejte detailní popis stavu',
      'Uveďte všechny důležité specifikace',
      'Přiložte kvalitní fotografie ze všech úhlů',
      'Odpovídejte rychle na dotazy zájemců',
      'Aktualizujte inzerát pravidelně'
    ];
  }

  /**
   * Generate timing recommendations
   */
  private generateTimingRecommendations(analysis: ProductAnalysis | ImageAnalysis) {
    const category = analysis.category.toLowerCase();
    
    let bestDays = ['úterý', 'středa', 'čtvrtek'];
    let bestTime = '18:00-21:00';
    
    if (category.includes('elektronika')) {
      bestTime = '19:00-22:00'; // Tech enthusiasts browse evening
    } else if (category.includes('oblečení')) {
      bestDays = ['čtvrtek', 'pátek', 'sobota'];
      bestTime = '16:00-20:00'; // Fashion shopping
    }

    return {
      bestDays,
      bestTime,
      avoid: ['pondělí ráno', 'pátek večer', 'neděle'],
      seasonality: this.getSeasonalityTips(category)
    };
  }

  /**
   * Generate photography tips
   */
  private generatePhotographyTips(analysis: ProductAnalysis | ImageAnalysis) {
    return [
      'Fotografujte při denním světle',
      'Ukažte produkt ze všech stran',
      'Přidejte detailní snímky důležitých částí',
      'Použijte neutrální pozadí',
      'Ukažte měřítko (např. s mincí)',
      'Pokud je poškození, fotografujte ho'
    ];
  }

  /**
   * Estimate views based on category and platform
   */
  private estimateViews(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) {
    const baseViews = 50;
    const categoryMultiplier = this.getCategoryMultiplier(analysis.category);
    const platformMultiplier = config.platforms.length;
    
    return {
      daily: Math.floor(baseViews * categoryMultiplier),
      weekly: Math.floor(baseViews * categoryMultiplier * 7 * platformMultiplier),
      monthly: Math.floor(baseViews * categoryMultiplier * 30 * platformMultiplier)
    };
  }

  /**
   * Estimate inquiries
   */
  private estimateInquiries(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) {
    const views = this.estimateViews(analysis, config);
    const inquiryRate = 0.05; // 5% inquiry rate
    
    return {
      daily: Math.floor(views.daily * inquiryRate),
      weekly: Math.floor(views.weekly * inquiryRate),
      monthly: Math.floor(views.monthly * inquiryRate)
    };
  }

  /**
   * Estimate sales probability
   */
  private estimateSalesProbability(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) {
    let baseProbability = 0.7;
    
    // Adjust based on condition
    if (analysis.condition === 'new') baseProbability += 0.1;
    if (analysis.condition === 'refurbished') baseProbability -= 0.1;
    
    // Adjust based on price
    const price = 'price' in analysis ? analysis.price : 
                 ('estimatedValue' in analysis ? analysis.estimatedValue.max : 1000);
    
    if (price > 20000) baseProbability -= 0.2;
    if (price < 1000) baseProbability += 0.1;
    
    return Math.min(0.9, Math.max(0.1, baseProbability));
  }

  /**
   * Estimate time to sell
   */
  private estimateTimeToSell(analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) {
    const category = analysis.category.toLowerCase();
    let baseDays = 14;
    
    if (category.includes('elektronika')) baseDays = 7;
    if (category.includes('auto')) baseDays = 30;
    if (category.includes('nábytek')) baseDays = 21;
    
    return {
      estimated: baseDays,
      range: {
        min: Math.floor(baseDays * 0.5),
        max: Math.floor(baseDays * 2)
      }
    };
  }

  /**
   * Estimate competition level
   */
  private estimateCompetition(analysis: ProductAnalysis | ImageAnalysis) {
    const category = analysis.category.toLowerCase();
    
    if (category.includes('elektronika') || category.includes('telefon')) {
      return 'high';
    }
    if (category.includes('oblečení') || category.includes('knihy')) {
      return 'medium';
    }
    
    return 'low';
  }

  /**
   * Get category multiplier for views
   */
  private getCategoryMultiplier(category: string): number {
    const cat = category.toLowerCase();
    
    if (cat.includes('elektronika')) return 1.5;
    if (cat.includes('auto')) return 1.3;
    if (cat.includes('oblečení')) return 1.2;
    if (cat.includes('nábytek')) return 0.8;
    
    return 1.0;
  }

  /**
   * Get seasonality tips
   */
  private getSeasonalityTips(category: string): string[] {
    const cat = category.toLowerCase();
    
    if (cat.includes('oblečení')) {
      return ['Zimní oblečení prodávejte na podzim', 'Letní módu nabízejte na jaře'];
    }
    if (cat.includes('elektronika')) {
      return ['Před Vánocemi je vyšší poptávka', 'Po Novém roce lidé často prodávají'];
    }
    
    return ['Obecně je vyšší aktivita na začátku roku a před svátky'];
  }
} 