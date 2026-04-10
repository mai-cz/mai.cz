export interface SalesAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export interface SalesEmailRequest {
  customer_email: string;
  website_url: string;
  user_id?: string;
}

export interface PreparedEmail {
  id: string;
  sender: string;
  recipient: string;
  subject: string;
  message: string;
  website_url: string;
  created_at: string;
  is_follow_up?: boolean;
  original_email_id?: string;
  customer_phone?: string;
  sms_message?: string;
  metadata: {
    generation_time: number;
    email_length: number;
    subject_length: number;
    sent?: boolean;
    sent_at?: string;
    resend_id?: string;
    sms_sent?: boolean;
    sms_sent_at?: string;
    sms_id?: string;
  };
}

export type LeadStatus = 'draft' | 'sent' | 'opened' | 'replied' | 'paid';
export type SalesFilterStatus = 'all' | 'draft' | 'sent' | 'followup1' | 'followup2' | 'negotiation' | 'paid';

export interface SalesHistoryRecord {
  id: string;
  user_id: string;
  customer_email: string;
  website_url: string;
  subject: string;
  message: string;
  sent: boolean;
  sent_at?: string;
  created_at: string;
  status?: LeadStatus;
  customer_name?: string;
  is_follow_up?: boolean;
  original_email_id?: string;
  customer_phone?: string;
  sms_sent?: boolean;
  sms_sent_at?: string;
  sms_message?: string;
  sms_id?: string;
  notes?: string;
}
