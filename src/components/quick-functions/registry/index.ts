import { QuickFunction } from "../types";
import { categories } from "../config/categories";

// Import komunikačních funkcí
import { emailFunction, smsFunction } from "../functions/communication";

// Import sociálních funkcí
import { linkedinFunction } from "../functions/social/linkedin";

// Import business funkcí
import { productDescriptionFunction } from "../functions/business/product-description";

// Import AI nástrojů
import { 
  videoTranscriptionFunction, 
  facebookFunction,
  instagramFunction,
  newsletterFunction,
  blogFunction,
  adsFunction,
  logoGeneratorFunction,
  languageTranslationFunction,
  audioTranscriptionFunction,
  presentationMakerFunction,
  productPhotoFunction
} from "../functions/ai-tools";

// Import funkcí pro eshopaře
import { 
  auditEshopFunction,
  analyzaProduktuFunction,
  aiChatbotFunction,
  eshopNewsletterFunction,
  faqGeneratorFunction,
  productReviewsResponseFunction,
  returnExchangeEmailFunction,
  crossSellRecommendationsFunction,
  eshopAutomaticResponsesFunction
} from "../functions/eshopaři";

// Import funkcí pro bazaristy
import {
  bazosAbarAdsFunction,
  facebookMarketplaceFunction,
  pricingNegotiationFunction,
  photoDescriptionGuideFunction,
  buyerInquiryResponsesFunction
} from "../functions/bazaristi";

// Import funkcí pro markeťáky
import {
  facebookInstagramAdsFunction,
  googleAdsCopyFunction,
  emailMarketingCampaignFunction,
  influencerOutreachFunction,
  brandMessagingFunction,
  marketerAutomaticResponsesFunction
} from "../functions/markeťáci";

// Import funkcí pro realiťáky
import {
  propertyListingFunction,
  propertyPresentationFunction,
  clientCommunicationFunction,
  marketAnalysisFunction,
  emailFollowUpFunction,
  automaticResponsesFunction
} from "../functions/realiťáci";

// Import funkcí pro auto-moto
import {
  vehicleListingFunction,
  technicalDescriptionFunction,
  pricingEstimationFunction,
  buyerInquiryFunction,
  serviceCommunicationFunction,
  insuranceClaimsFunction,
  serviceReportsFunction,
  warrantyDocsFunction,
  financeOffersFunction,
  safetyInspectionsFunction,
  seasonalCampaignsFunction,
  legalContractsFunction,
  followUpCommunicationFunction
} from "../functions/auto-moto";

// Import funkcí pro freelancery
import {
  projectProposalFunction,
  freelancerCommunicationFunction,
  timeEstimationFunction,
  invoicingFunction,
  portfolioPresentationFunction,
  freelancerAutomaticResponsesFunction
} from "../functions/freelanceři";

// Import funkcí pro podnikatele
import {
  businessPlanyFunction,
  investorPitcheFunction,
  financniAnalyzyFunction,
  marketingStrategieFunction,
  teamKomunikaceFunction
} from "../functions/podnikatelé";

// Import funkcí pro studenty
import {
  textSummaryFunction,
  essayPaperFunction,
  presentationFunction,
  studyPlanFunction
} from "../functions/studenti";

// Přidání ROI scores k funkcím
const addROIScores = (functions: QuickFunction[]): QuickFunction[] => {
  return functions.map(func => {
    // Definice ROI scores pro jednotlivé funkce (1-10, kde 10 = nejvyšší ROI)
    const roiScores: { [key: string]: number } = {
      // AI & Kreativní nástroje  
      'email': 9,
      'linkedin-post': 8,
      'facebook': 8,
      'instagram': 7,
      'sms-message': 7,
      'newsletter': 7,
      'product': 8,
      'ads': 8,
      'blog': 6,
      'youtube': 7,
      'tiktok': 6,
      'content-ideas': 6,
      'ad-image-generator': 7,
      'audio-transcription': 6,
      'language-translation': 5,
      'presentation-maker': 6,
      'logo-generator': 6,
      'video-transcription': 8,
      'product-photo': 9,
      
      // Eshopaři (vysoký ROI pro e-commerce)
      'audit-eshop': 10,
      'analyza-produktu': 9,
      'ai-chatbot': 8,
      'eshop-newsletter': 7,
      'faq-generator': 8,
      'eshop-automatic-responses': 9,
      'product-reviews-response': 9,
      'cross-sell-recommendations': 9,
      'return-exchange-email': 6,
      
      // Bazaristi (rychlý prodej = vysoký ROI)
      'bazos-sbazar-ads': 9,
      'facebook-marketplace': 8,
      'pricing-negotiation': 8,
      'buyer-inquiry-responses': 7,
      'photo-description-guide': 6,
      
      // Markeťáci (reklamní kampaně = vysoký ROI)
      'facebook-instagram-ads': 10,
      'google-ads-copy': 9,
      'email-marketing-campaign': 8,
      'marketer-automatic-responses': 8,
      'brand-messaging': 7,
      'influencer-outreach': 6,
      
      // Realiťáci (vysoká hodnota transakcí)
      'property-listing': 10,
      'email-follow-up': 9,
      'realitaci-automatic-responses': 8,
      'property-presentation': 8,
      'client-communication': 7,
      'market-analysis': 6,
      
      // Auto/Moto (vysoká hodnota vozidel)
      'vehicle-listing': 9,
      'pricing-estimation': 8,
      'buyer-inquiry': 7,
      'technical-description': 6,
      'service-communication': 5,
      
      // Freelanceři (přímý dopad na příjmy)
      'project-proposal': 10,
      'invoicing': 9,
      'freelancer-automatic-responses': 8,
      'time-estimation': 8,
      'freelancer-communication': 7,
      'portfolio-presentation': 6,
      
      // Podnikatelé (strategický dopad)
      'business-plany': 10,
      'marketing-strategie': 9,
      'investor-pitche': 8,
      'financni-analyzy': 7,
      'team-komunikace': 6,
      
      // Studenti (vzdělávací hodnota)
      'essay-paper': 7,
      'text-summary': 6,
      'presentation': 6,
      'study-plan': 5
    };
    
    return {
      ...func,
      roiScore: roiScores[func.id] || 5 // default ROI score
    };
  });
};

// Funkce pro seřazení funkcí podle ROI v rámci kategorií
const sortFunctionsByROI = (functions: QuickFunction[]): QuickFunction[] => {
  const categorizedFunctions = functions.reduce((acc, func) => {
    if (!acc[func.category]) {
      acc[func.category] = [];
    }
    acc[func.category].push(func);
    return acc;
  }, {} as { [key: string]: QuickFunction[] });

  // Seřadit funkce v každé kategorii podle ROI (nejvyšší ROI první)
  Object.keys(categorizedFunctions).forEach(category => {
    categorizedFunctions[category].sort((a, b) => (b.roiScore || 0) - (a.roiScore || 0));
  });

  // Sloučit zpět do jednoho pole v pořadí kategorií
  const orderedCategories = ['', 'ai-tools', 'eshopaři', 'bazaristi', 'markeťáci', 'realiťáci', 'auto-moto', 'freelanceři', 'podnikatelé', 'studenti'];
  
  return orderedCategories.reduce((result, category) => {
    if (categorizedFunctions[category]) {
      result.push(...categorizedFunctions[category]);
    }
    return result;
  }, [] as QuickFunction[]);
};

// Základní seznam funkcí
const baseFunctions: QuickFunction[] = [
  // AI nástroje - nejvíce používané
  emailFunction,
  linkedinFunction,
  productDescriptionFunction,
  smsFunction,
  videoTranscriptionFunction,
  facebookFunction,
  instagramFunction,
  newsletterFunction,
  blogFunction,
  adsFunction,
  logoGeneratorFunction,
  languageTranslationFunction,
  audioTranscriptionFunction,
  presentationMakerFunction,
  productPhotoFunction,

  // Funkce pro eshopaře (seřazeno podle požadovaného pořadí)
  auditEshopFunction,           // 1. Audit E-shopu - první místo
  analyzaProduktuFunction,      // 2. Analýza produktu - druhé místo
  faqGeneratorFunction,         // 3. FAQ generátor - třetí místo
  eshopNewsletterFunction,      // 4. E-shop newsletter - čtvrté místo  
  eshopAutomaticResponsesFunction, // Automatické odpovědi zákazníkům
  aiChatbotFunction,           // AI Chatbot
  productReviewsResponseFunction,
  returnExchangeEmailFunction,
  crossSellRecommendationsFunction,

  // Funkce pro bazaristy
  bazosAbarAdsFunction,
  facebookMarketplaceFunction,
  pricingNegotiationFunction,
  photoDescriptionGuideFunction,
  buyerInquiryResponsesFunction,

  // Funkce pro markeťáky
  facebookInstagramAdsFunction,
  googleAdsCopyFunction,
  emailMarketingCampaignFunction,
  marketerAutomaticResponsesFunction, // Automatické odpovědi klientům
  influencerOutreachFunction,
  brandMessagingFunction,

  // Funkce pro realiťáky
  propertyListingFunction,
  propertyPresentationFunction,
  automaticResponsesFunction,    // Automatické odpovědi klientům
  clientCommunicationFunction,
  marketAnalysisFunction,
  emailFollowUpFunction,

  // Funkce pro auto-moto (seřazeno podle pain-killing síly - cenové odhady nyní s AI)
  pricingEstimationFunction,
  insuranceClaimsFunction,
  financeOffersFunction,
  serviceReportsFunction,
  legalContractsFunction,
  warrantyDocsFunction,
  safetyInspectionsFunction,
  followUpCommunicationFunction,
  seasonalCampaignsFunction,
  vehicleListingFunction,
  buyerInquiryFunction,
  technicalDescriptionFunction,
  serviceCommunicationFunction,

  // Funkce pro freelancery
  projectProposalFunction,
  freelancerAutomaticResponsesFunction, // Automatické odpovědi klientům
  freelancerCommunicationFunction,
  timeEstimationFunction,
  invoicingFunction,
  portfolioPresentationFunction,

  // Funkce pro podnikatele
  businessPlanyFunction,
  investorPitcheFunction,
  financniAnalyzyFunction,
  marketingStrategieFunction,
  teamKomunikaceFunction,

  // Funkce pro studenty
  textSummaryFunction,
  essayPaperFunction,
  presentationFunction,
  studyPlanFunction,
];

// Exportovaný registr s ROI scores a seřazením
export const quickFunctionRegistry: QuickFunction[] = sortFunctionsByROI(addROIScores(baseFunctions));

// Export kategorií
export { categories };

// Utility funkce pro práci s registry
export const getFunctionById = (id: string): QuickFunction | undefined => {
  const func = quickFunctionRegistry.find(func => func.id === id);
  if (!func) return undefined;
  
  // Zajisti, že každá funkce má creditCost (defaultně 5 kreditů)
  return {
    ...func,
    creditCost: func.creditCost || 5
  };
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