export type StudioModality = "text" | "image" | "video";

export type StudioStatus = "pending" | "processing" | "completed" | "failed";

export interface StudioOutput {
  id: string;
  user_id: string;
  modality: StudioModality;
  prompt: string;
  model?: string | null;
  used_brand: boolean;
  used_memory: boolean;
  input_data?: Record<string, unknown> | null;
  output_text?: string | null;
  output_urls?: string[] | null;
  status: StudioStatus;
  job_id?: string | null;
  credits_spent: number;
  created_at: string;
}

export interface StudioPreset {
  id: string;
  label: string;
  prompt: string;
}

export interface StudioModel {
  id: string;
  label: string;
  description?: string;
  badge?: string;
}

export const STUDIO_CREDITS: Record<StudioModality, number> = {
  text: 2,
  image: 5,
  video: 30,
};
