// TypeScript types pro BrandMemory systém
export interface UserBrandContext {
  id: string;
  user_id: string;
  // Základní informace o společnosti
  company_name?: string;
  industry?: string;
  description?: string;
  target_audience?: string;
  values?: string;
  competitors?: string;
  additional_info?: string;
  analysis_depth?: 'basic' | 'standard' | 'comprehensive';
  // Webové zdroje
  xml_feed_url?: string;
  website_url?: string;
  // Analyzované charakteristiky
  tone_summary?: string;
  keywords?: string[];
  cta_style?: string;
  // Nahrané soubory
  uploaded_documents?: UploadedDocument[];
  uploaded_images?: UploadedImage[];
  images_analysis_results?: string;
  // Nová pole pro hloubkovou analýzu
  brand_essence?: string;
  brand_psychology?: string;
  brand_personality?: string;
  brand_archetype?: string;
  visual_identity_analysis?: string;
  emotional_triggers?: string[];
  communication_patterns?: string;
  competitive_positioning?: string;
  // Výsledek analýzy
  analysis_result?: any;
  created_at: string;
  updated_at: string;
}

export interface UploadedDocument {
  id: string;
  name: string;
  file_path: string;
  file_size: number;
  file_type: string;
  uploaded_at: string;
  analyzed: boolean;
  analysis_summary?: string;
  extracted_text?: string;
}

export interface UploadedImage {
  id: string;
  name: string;
  file_path: string;
  file_size: number;
  file_type: string;
  uploaded_at: string;
  analyzed: boolean;
  analysis_summary?: string;
  analysis_text?: string;
  detected_style?: string;
  dominant_colors?: string[];
  brand_elements?: string[];
}

// Typy pro analýzu obsahu
export interface BrandAnalysisResult {
  tone_summary: string;
  keywords: string[];
  cta_style: string;
  confidence_score: number;
  analysis_source: 'xml_feed' | 'website' | 'documents' | 'images' | 'combined';
}

export interface BrandProfileGenerationRequest {
  user_id: string;
  force_reanalysis?: boolean;
}

export interface BrandProfileGenerationResponse {
  success: boolean;
  analysis_result?: BrandAnalysisResult;
  error?: string;
  processing_time_ms: number;
}

// Typy pro upload a správu souborů
export interface FileUploadRequest {
  file: File;
  user_id: string;
  type: 'document' | 'image';
}

export interface FileUploadResponse {
  success: boolean;
  file_path?: string;
  file_id?: string;
  error?: string;
}

// Typy pro UI komponenty
export interface BrandContextFormData {
  // Základní informace o společnosti
  company_name?: string;
  industry?: string;
  description?: string;
  target_audience?: string;
  values?: string;
  competitors?: string;
  additional_info?: string;
  analysis_depth?: 'basic' | 'standard' | 'comprehensive';
  // Webové zdroje
  xml_feed_url?: string;
  website_url?: string;
  // Soubory
  documents: File[];
  images: File[];
}

export interface BrandContextUploaderProps {
  onSuccess?: (context: UserBrandContext) => void;
  onError?: (error: string) => void;
  initialData?: Partial<BrandContextFormData>;
}

// Přednastavené možnosti pro tone_summary
export const TONE_OPTIONS = [
  "Profesionální a formální",
  "Přátelský a osobní", 
  "Energický a motivující",
  "Důvěrný a poradní",
  "Technický a odborný",
  "Kreativní a inspirující",
  "Přímočarý a věcný"
] as const;

// Přednastavené možnosti pro cta_style
export const CTA_STYLES = [
  "Urgentní a akční",
  "Pozvání k akci",
  "Informativní odkaz",
  "Soft selling",
  "Důrazné pobídky",
  "Emocionální apely"
] as const;

export type ToneOption = typeof TONE_OPTIONS[number];
export type CTAStyle = typeof CTA_STYLES[number]; 