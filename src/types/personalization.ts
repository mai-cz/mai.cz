// Jednoduché typy pro personalizaci uživatelských dat
export interface UserPersonalization {
  // Základní informace (jen to podstatné)
  business_type?: string; // "realitní makléř", "autoservis", "e-shop"
  communication_style?: string; // "profesionální", "přátelský", "neformální"
  target_customers?: string; // "mladé rodiny", "senioři", "podnikatelé"
  
  // Vizuální identita
  brand_colors?: string[]; // ["#FF5733", "#C70039"]
  
  // Automaticky extrahované
  detected_style?: {
    tone?: string;
    formality?: string;
    keywords?: string[];
  };
  key_phrases?: string[];
  visual_analysis?: {
    dominant_colors?: string[];
    style_category?: string;
    suggested_fonts?: string[];
  };
}

// Přednastavené možnosti pro jednoduchost
export const BUSINESS_TYPES = [
  "Realitní makléř",
  "Autoservis",
  "E-shop",
  "Restaurace",
  "Autoškola",
  "Fitness centrum",
  "Kosmetický salon",
  "Právní kancelář",
  "Účetní služby",
  "IT služby",
  "Jiné"
] as const;

export const COMMUNICATION_STYLES = [
  "Profesionální",
  "Přátelský",
  "Neformální",
  "Důvěrný",
  "Direktní"
] as const;

export const TARGET_CUSTOMERS = [
  "Mladé rodiny",
  "Senioři",
  "Podnikatelé",
  "Studenti",
  "Rodiny s dětmi",
  "Profesionálové",
  "Místní komunita",
  "Online zákazníci"
] as const;

// Helper pro analýzu dat
export interface PersonalizationAnalysis {
  user_files: Array<{
    type: string;
    content: string;
    detected_style?: any;
  }>;
  user_urls: Array<{
    url: string;
    content?: string;
    analysis?: any;
  }>;
  suggestions: {
    business_type?: string;
    communication_style?: string;
    key_themes?: string[];
    dominant_colors?: string[];
  };
} 