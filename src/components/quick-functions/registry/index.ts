import { QuickFunction } from "../types";
import { categories } from "../config/categories";

// Import komunikačních funkcí
import { emailFunction, smsFunction } from "../functions/communication";

// Import sociálních funkcí
import { linkedinFunction } from "../functions/social/linkedin";

// Import business funkcí
import { productDescriptionFunction } from "../functions/business/product-description";

// Import AI nástrojů
import { videoTranscriptionFunction } from "../functions/ai-tools/video-transcription";

// Registr všech funkcí
export const quickFunctionRegistry: QuickFunction[] = [
  // TOP funkce
  emailFunction,
  linkedinFunction,
  productDescriptionFunction,
  videoTranscriptionFunction,
  smsFunction,

  // Placeholder pro další funkce (budou implementovány postupně)
  // audioTranscriptionFunction,
  // instagramFunction,
  // newsletterFunction,
  // languageTranslationFunction,
  // presentationMakerFunction,
  // logoGeneratorFunction,
  // facebookFunction,
  // twitterFunction,
  // youtubeFunction,
  // blogFunction,
  // adsFunction,
  // contentIdeasFunction,
];

// Export kategorií
export { categories };

// Utility funkce pro práci s registry
export const getFunctionById = (id: string): QuickFunction | undefined => {
  return quickFunctionRegistry.find(func => func.id === id);
};

export const getFunctionsByCategory = (categoryId: string): QuickFunction[] => {
  if (categoryId === 'all') {
    return quickFunctionRegistry;
  }
  return quickFunctionRegistry.filter(func => func.category === categoryId);
};

export const getFunctionsByTier = (tier: 'top' | 'high' | 'medium'): QuickFunction[] => {
  return quickFunctionRegistry.filter(func => func.tier === tier);
};

export const getTopFunctions = (): QuickFunction[] => {
  return getFunctionsByTier('top');
};

export const getPersonalizedFunctions = (userUseCases: string[] = []): QuickFunction[] => {
  if (userUseCases.length === 0) {
    return getTopFunctions();
  }

  // Skóre pro každou funkci na základě relevance k use casům
  const functionsWithScore = quickFunctionRegistry.map(func => {
    const relevanceScore = func.useCaseRelevance.filter(relevance => 
      userUseCases.includes(relevance)
    ).length;
    
    return {
      function: func,
      score: relevanceScore
    };
  });

  // Seřadit podle skóre a tier
  functionsWithScore.sort((a, b) => {
    if (a.score !== b.score) {
      return b.score - a.score; // Vyšší skóre první
    }
    
    // Při stejném skóre preferovat vyšší tier
    const tierOrder = { 'top': 3, 'high': 2, 'medium': 1 };
    return tierOrder[b.function.tier] - tierOrder[a.function.tier];
  });

  return functionsWithScore.map(item => item.function);
}; 