/**
 * List of function IDs that are not yet implemented
 * Used across the application to show "Preparing for you" UI
 * Centralized to avoid duplication
 */

export const UNIMPLEMENTED_FUNCTIONS = new Set([
  // AI nástroje bez implementace
  'logo-generator', 
  'language-translation', 
  'audio-transcription',
  'presentation-maker', 
  'video-transcription',

  // E-shopař funkce bez implementace
  'audit-eshop', 
  'analyza-produktu', 
  'ai-chatbot', 
  'eshop-automatic-responses',
  'eshop-newsletter', 
  'faq-generator', 
  'product-reviews-response',
  'return-exchange-email', 
  'cross-sell-recommendations',

  // Bazaristi funkce bez implementace
  'bazos-sbazar-ad', 
  'facebook-marketplace', 
  'pricing-negotiation',
  'photo-description-guide', 
  'buyer-inquiry-responses',

  // Markeťáci funkce bez implementace
  'facebook-instagram-ads', 
  'google-ads-copy', 
  'email-marketing-campaign',
  'marketer-automatic-responses', 
  'influencer-outreach', 
  'brand-messaging',

  // Realiťáci funkce bez implementace
  'property-listing', 
  'property-presentation', 
  'automatic-responses',
  'client-communication', 
  'market-analysis', 
  'email-follow-up',

  // Auto-moto funkce bez implementace
  'insurance-claims', 
  'finance-offers', 
  'service-reports', 
  'legal-contracts',
  'warranty-docs', 
  'safety-inspections', 
  'follow-up-communication',
  'seasonal-campaigns', 
  'buyer-inquiry', 
  'technical-description',
  'service-communication',

  // Freelanceři funkce bez implementace
  'project-proposal', 
  'freelancer-automatic-responses', 
  'freelancer-communication',
  'time-estimation', 
  'invoicing', 
  'portfolio-presentation',

  // Podnikatelé funkce bez implementace
  'business-plany', 
  'investor-pitche', 
  'financni-analyzy',
  'marketing-strategie', 
  'team-komunikace',

  // Studenti funkce bez implementace
  'text-summary', 
  'essay-paper', 
  'presentation', 
  'study-plan'
]);

/**
 * Check if a function type is unimplemented
 */
export const isUnimplementedFunction = (functionType: string): boolean => {
  return UNIMPLEMENTED_FUNCTIONS.has(functionType);
};