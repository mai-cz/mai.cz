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

export interface WebareGenerationOutput {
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
    original_input?: string;
  };
}

// Alias pro zpětnou kompatibilitu
export type LovableOutput = WebareGenerationOutput;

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

export interface DNSRecord {
  ID?: string;
  name: string;
  ttl: number;
  rdtype: string;
  rdata: string;
  author_comment?: string;
  changed_date?: string;
}

export interface DNSAddRequest {
  domain: string;
  subdomain: string;
  ttl: number;
  type: string;
  rdata: string;
  auth_comment?: string;
}

export interface DNSListResponse {
  success: boolean;
  records?: DNSRecord[];
  error?: string;
}

export interface DNSAddResponse {
  success: boolean;
  error?: string;
}
