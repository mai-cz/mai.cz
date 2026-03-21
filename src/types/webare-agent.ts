export interface WebareAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export type WebType = 
  | 'business_identity'
  | 'design_focused'
  | 'conversion_focused'
  | 'portfolio'
  | 'ecommerce';

export interface WebareRequest {
  text_input: string;
  image_urls?: string[];
  web_type: WebType;
  user_id?: string;
}

export interface LovableOutput {
  id: string;
  optimized_prompt: string;
  lovable_link: string;
  image_urls: string[];
  web_type: WebType;
  created_at: string;
  metadata: {
    input_text_length: number;
    image_count: number;
    generation_time: number;
  };
}

export interface WebareHistoryRecord {
  id: string;
  user_id: string;
  text_input: string;
  optimized_prompt: string;
  lovable_link: string;
  web_type: WebType;
  image_count: number;
  created_at: string;
}
