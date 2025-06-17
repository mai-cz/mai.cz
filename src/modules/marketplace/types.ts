import { MarketplaceAnalysis, MarketplaceAgentConfig, ProductAnalysis, ImageAnalysis } from '@/types/marketplace-prodejce';

export interface GenerationStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  progress?: number;
  error?: string;
}

export interface GenerationProgress {
  currentStep: number;
  totalSteps: number;
  steps: GenerationStep[];
  overallProgress: number;
  isCompleted: boolean;
  hasError: boolean;
}

export interface MarketplaceGenerationResult {
  success: boolean;
  analysis?: MarketplaceAnalysis;
  error?: string;
  debugInfo?: any;
}

export interface MarketplaceModule {
  name: string;
  version: string;
  description: string;
}

export interface AnalysisModule extends MarketplaceModule {
  analyzeImages: (images: File[], config: MarketplaceAgentConfig) => Promise<ImageAnalysis>;
  analyzeProduct: (product: any, config: MarketplaceAgentConfig) => Promise<ProductAnalysis>;
}

export interface GenerationModule extends MarketplaceModule {
  generateAds: (analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) => Promise<any[]>;
  generateRecommendations: (analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) => Promise<any>;
  generateEstimates: (analysis: ProductAnalysis | ImageAnalysis, config: MarketplaceAgentConfig) => Promise<any>;
}

export interface HistoryModule extends MarketplaceModule {
  saveAnalysis: (analysis: MarketplaceAnalysis, config: MarketplaceAgentConfig, platforms: string[]) => Promise<string | null>;
  loadHistory: () => Promise<any[]>;
  deleteFromHistory: (id: string) => Promise<boolean>;
  clearHistory: () => Promise<boolean>;
}

export interface ValidationModule extends MarketplaceModule {
  validateImages: (images: File[]) => Promise<{ valid: boolean; errors: string[] }>;
  validateConfig: (config: MarketplaceAgentConfig) => Promise<{ valid: boolean; errors: string[] }>;
  validatePlatforms: (platforms: string[]) => Promise<{ valid: boolean; errors: string[] }>;
} 