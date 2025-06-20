import { MarketplaceAnalysis, GeneratedAd, ProductAnalysis } from '@/types/marketplace-prodejce';

export interface DisplayOptions {
  showPricing: boolean;
  showRecommendations: boolean;
  showEstimates: boolean;
  showSEOTags: boolean;
  compact: boolean;
}

export interface FormattedResult {
  title: string;
  content: string;
  metadata?: Record<string, any>;
}

export class MarketplaceResultsDisplayManager {
  /**
   * Format analysis results for display
   */
  static formatAnalysisResults(
    analysis: MarketplaceAnalysis, 
    options: Partial<DisplayOptions> = {}
  ): FormattedResult[] {
    const displayOptions: DisplayOptions = {
      showPricing: true,
      showRecommendations: true,
      showEstimates: true,
      showSEOTags: true,
      compact: false,
      ...options
    };

    const results: FormattedResult[] = [];

    // Product Overview
    results.push(this.formatProductOverview(analysis.productAnalysis, displayOptions));

    // Generated Ads
    if (analysis.generatedAds.length > 0) {
      results.push(...this.formatGeneratedAds(analysis.generatedAds, displayOptions));
    }

    // Pricing Information
    if (displayOptions.showPricing && analysis.recommendations.pricing) {
      results.push(this.formatPricingInfo(analysis.recommendations.pricing));
    }

    // Recommendations
    if (displayOptions.showRecommendations) {
      results.push(this.formatRecommendations(analysis.recommendations, displayOptions));
    }

    // Estimates
    if (displayOptions.showEstimates) {
      results.push(this.formatEstimates(analysis.estimatedResults));
    }

    return results;
  }

  /**
   * Format product overview
   */
  private static formatProductOverview(product: ProductAnalysis, options: DisplayOptions): FormattedResult {
    const features = product.features.length > 0 
      ? `\n\n**Klíčové vlastnosti:**\n${product.features.map(f => `• ${f}`).join('\n')}`
      : '';

    const specifications = Object.keys(product.specifications).length > 0
      ? `\n\n**Specifikace:**\n${Object.entries(product.specifications)
          .map(([key, value]) => `• ${key}: ${value}`).join('\n')}`
      : '';

    const marketValue = product.marketValue
      ? `\n\n**Odhadovaná hodnota:** ${this.formatPrice(product.marketValue.min)} - ${this.formatPrice(product.marketValue.max)} Kč`
      : '';

    const content = options.compact
      ? `${product.description.substring(0, 150)}...`
      : `${product.description}${features}${specifications}${marketValue}`;

    return {
      title: product.title,
      content,
      metadata: {
        category: product.category,
        condition: product.condition,
        brand: product.brand,
        imageCount: product.images.length
      }
    };
  }

  /**
   * Format generated ads
   */
  private static formatGeneratedAds(ads: GeneratedAd[], options: DisplayOptions): FormattedResult[] {
    return ads.map(ad => ({
      title: `${this.getPlatformDisplayName(ad.platform)} - ${ad.title}`,
      content: options.compact 
        ? `${ad.description.substring(0, 100)}...`
        : this.formatSingleAd(ad, options),
      metadata: {
        platform: ad.platform,
        price: ad.price,
        category: ad.category,
        seoOptimized: ad.seoOptimized
      }
    }));
  }

  /**
   * Format single ad with full details
   */
  private static formatSingleAd(ad: GeneratedAd, options: DisplayOptions): string {
    let content = ad.description;

    if (ad.price > 0) {
      content += `\n\n**Cena:** ${this.formatPrice(ad.price)} Kč`;
    }

    if (ad.hashtags && ad.hashtags.length > 0 && options.showSEOTags) {
      content += `\n\n**Hashtags:** ${ad.hashtags.map(tag => `#${tag}`).join(' ')}`;
    }

    if (ad.engagement.hooks.length > 0) {
      content += `\n\n**Engaging hooks:**\n${ad.engagement.hooks.map(hook => `• ${hook}`).join('\n')}`;
    }

    if (ad.engagement.benefits.length > 0) {
      content += `\n\n**Hlavní benefity:**\n${ad.engagement.benefits.map(benefit => `• ${benefit}`).join('\n')}`;
    }

    content += `\n\n**Call to Action:** ${ad.callToAction}`;

    return content;
  }

  /**
   * Format pricing information
   */
  private static formatPricingInfo(pricing: any): FormattedResult {
    const content = `
**Doporučená cena:** ${this.formatPrice(pricing.recommendedPrice)} Kč

**Konkurenční rozsah:** ${this.formatPrice(pricing.competitorRange.min)} - ${this.formatPrice(pricing.competitorRange.max)} Kč

**Cenová strategie:** ${this.getPricingStrategyName(pricing.strategy)}
    `.trim();

    return {
      title: 'Cenová analýza',
      content,
      metadata: {
        recommendedPrice: pricing.recommendedPrice,
        strategy: pricing.strategy
      }
    };
  }

  /**
   * Format recommendations
   */
  private static formatRecommendations(recommendations: any, options: DisplayOptions): FormattedResult {
    let content = '';

    if (recommendations.bestPlatforms.length > 0) {
      content += `**Doporučené platformy:**\n${recommendations.bestPlatforms
        .map(platform => `• ${this.getPlatformDisplayName(platform)}`).join('\n')}\n\n`;
    }

    if (recommendations.timing) {
      content += `**Optimální načasování:**\n`;
      content += `• Dny: ${recommendations.timing.bestDays.join(', ')}\n`;
      content += `• Hodiny: ${recommendations.timing.bestHours.join(', ')}\n\n`;
    }

    if (recommendations.improvements && recommendations.improvements.length > 0 && !options.compact) {
      content += `**Doporučení pro zlepšení:**\n${recommendations.improvements
        .map(improvement => `• ${improvement}`).join('\n')}`;
    }

    return {
      title: 'Doporučení',
      content: content.trim(),
      metadata: {
        platformCount: recommendations.bestPlatforms.length,
        improvementCount: recommendations.improvements?.length || 0
      }
    };
  }

  /**
   * Format estimates
   */
  private static formatEstimates(estimates: any): FormattedResult {
    const content = `
**Odhadované výsledky:**

📊 **Zhlédnutí za týden:** ${estimates.viewsPerWeek.toLocaleString()}
💬 **Dotazy za týden:** ${estimates.inquiriesPerWeek}
⏱️ **Prodáno do:** ${estimates.soldInDays} dnů

*Odhady jsou založeny na historických datech a aktuálních trendech trhu.
    `.trim();

    return {
      title: 'Odhad výsledků',
      content,
      metadata: estimates
    };
  }

  /**
   * Generate copy-ready ad text
   */
  static generateCopyReadyAd(ad: GeneratedAd): string {
    let text = `${ad.title}\n\n${ad.description}`;

    if (ad.price > 0) {
      text += `\n\nCena: ${this.formatPrice(ad.price)} Kč`;
    }

    if (ad.hashtags && ad.hashtags.length > 0) {
      text += `\n\n${ad.hashtags.map(tag => `#${tag}`).join(' ')}`;
    }

    text += `\n\n${ad.callToAction}`;

    return text;
  }

  /**
   * Generate summary statistics
   */
  static generateSummaryStats(analysis: MarketplaceAnalysis): Record<string, any> {
    return {
      productTitle: analysis.productAnalysis.title,
      totalAds: analysis.generatedAds.length,
      platforms: analysis.generatedAds.map(ad => ad.platform),
      averagePrice: analysis.generatedAds.length > 0 
        ? Math.round(analysis.generatedAds.reduce((sum, ad) => sum + ad.price, 0) / analysis.generatedAds.length)
        : 0,
      seoOptimizedAds: analysis.generatedAds.filter(ad => ad.seoOptimized).length,
      estimatedViews: analysis.estimatedResults.viewsPerWeek,
      estimatedInquiries: analysis.estimatedResults.inquiriesPerWeek,
      estimatedSoldDays: analysis.estimatedResults.soldInDays
    };
  }

  /**
   * Export results as structured data
   */
  static exportResults(analysis: MarketplaceAnalysis, format: 'json' | 'csv' | 'txt' = 'json'): string {
    switch (format) {
      case 'csv':
        return this.exportAsCSV(analysis);
      case 'txt':
        return this.exportAsText(analysis);
      case 'json':
      default:
        return JSON.stringify(analysis, null, 2);
    }
  }

  /**
   * Export as CSV format
   */
  private static exportAsCSV(analysis: MarketplaceAnalysis): string {
    const headers = ['Platform', 'Title', 'Description', 'Price', 'Category', 'SEO_Optimized'].join(',');
    const rows = analysis.generatedAds.map(ad => [
      ad.platform,
      `"${ad.title.replace(/"/g, '""')}"`,
      `"${ad.description.replace(/"/g, '""').substring(0, 100)}..."`,
      ad.price,
      ad.category,
      ad.seoOptimized
    ].join(','));

    return [headers, ...rows].join('\n');
  }

  /**
   * Export as plain text
   */
  private static exportAsText(analysis: MarketplaceAnalysis): string {
    const results = this.formatAnalysisResults(analysis);
    return results.map(result => `${result.title}\n${'='.repeat(result.title.length)}\n${result.content}\n`).join('\n');
  }

  /**
   * Utility: Format price with proper separators
   */
  private static formatPrice(price: number): string {
    return price.toLocaleString('cs-CZ');
  }

  /**
   * Utility: Get display name for platform
   */
  private static getPlatformDisplayName(platform: string): string {
    const platformNames: Record<string, string> = {
      bazos: 'Bazos.cz',
      sbazar: 'Sbazar.cz',
      facebook: 'Facebook Marketplace',
      instagram: 'Instagram',
      pinterest: 'Pinterest',
      tiktok: 'TikTok',
      linkedin: 'LinkedIn',
      google: 'Google Ads'
    };

    return platformNames[platform] || platform;
  }

  /**
   * Utility: Get pricing strategy display name
   */
  private static getPricingStrategyName(strategy: string): string {
    const strategies: Record<string, string> = {
      'market-competitive': 'Konkurenceschopná',
      'premium': 'Prémiová',
      'budget': 'Rozpočtová',
      'dynamic': 'Dynamická'
    };

    return strategies[strategy] || strategy;
  }
} 