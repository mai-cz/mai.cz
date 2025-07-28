export type QuickFunctionTier = 'top' | 'high' | 'medium';

export type QuickFunctionCategory = 
  | 'all'
  | 'eshopaři' 
  | 'bazaristi'
  | 'markeťáci'
  | 'realiťáci'
  | 'auto-moto'
  | 'freelanceři'
  | 'studenti'
  | 'podnikatelé'
  | 'ai-tools';

export interface QuickFunction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string; // URL obrázku z Unsplash pro preview
  category: QuickFunctionCategory;
  tier: QuickFunctionTier;
  badge: string;
  useCaseRelevance: string[];
  formFields: FormField[];
  generatePrompt: (data: FormData) => string;
  roiScore?: number; // 1-10, kde 10 = nejvyšší ROI
  creditCost: number; // Cena v kreditech (např. 5 = 0.5 Kč pokud 1 kredit = 0.1 Kč)
}

export interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'switch' | 'file' | 'url' | 'number' | 'checkbox';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  description?: string;
  maxLength?: number;
  rows?: number;
  multiple?: boolean; // Pro file inputs
  accept?: string; // Pro file inputs
  priority?: number; // Pro řazení polí
}

export interface FormData {
  [key: string]: string | boolean | File | FileList | File[] | number | Record<string, boolean>;
}

export interface QuickFunctionConfig {
  functions: QuickFunction[];
  categories: CategoryConfig[];
}

export interface CategoryConfig {
  id: string;
  name: string;
  icon?: React.ReactNode;
  description?: string;
}

export interface QuickFunctionProps {
  openSlidePanel: (type: string, title: string, description: string, icon: React.ReactNode, preFilledData?: any) => void;
  userOnboardingData?: {
    use_cases: string[];
    problems_expectations: string;
    company_info: any;
    phone_number: string;
  } | null;
} 