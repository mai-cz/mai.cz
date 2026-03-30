export interface LeadsAgentProps {
  agentSlug: string;
  onBack: () => void;
}

export interface Lead {
  id: string;
  company_name: string;
  phone: string | null;
  website: string | null;
  industry: string;
  notes: string | null;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
  user_id: string | null;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'disqualified' | 'proposal' | 'negotiation' | 'won' | 'lost';

export interface LeadFilters {
  search: string;
  industry: string;
  status: LeadStatus | 'all';
}

export interface LeadStats {
  total: number;
  qualified: number;
  proposal: number;
  negotiation: number;
  won: number;
}
