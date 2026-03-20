export interface WebareAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export interface WebareRequest {
  text_input: string;
  image_urls?: string[];
  user_id?: string;
}

export interface LovableOutput {
  id: string;
  optimized_prompt: string;
  lovable_link: string;
  image_urls: string[];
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
  image_count: number;
  created_at: string;
}
