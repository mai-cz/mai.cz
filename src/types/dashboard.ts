export interface UploadedFile {
  name: string;
  path: string;
  size: number;
  type: string;
  created_at: string;
  id: string;
}

export interface UserUrl {
  id: string;
  url: string;
  title?: string;
  description?: string;
  content?: string;
  status: string;
  created_at: string;
}

export interface UserText {
  id: string;
  title?: string;
  content: string;
  status: string;
  created_at: string;
}

export interface UserActivity {
  id: string;
  activity_type: string;
  title: string;
  description?: string;
  metadata?: any;
  created_at: string;
}

export interface QuickFunctionHistory {
  id: string;
  function_type: string;
  function_title: string;
  input_data: any;
  generated_content: string;
  created_at: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  label: string;
  icon: any;
  description: string;
  path: string;
  color?: string;
}

export interface UserOnboardingData {
  use_cases: string[];
  problems_expectations: string;
  company_info: any;
  phone_number: string;
  ai_preference: string;
  ai_savviness: string;
  user_industry: string;
  completed_at?: string;
}

export interface SlidePanelState {
  isOpen: boolean;
  type: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  preFilledData?: any;
}

export interface UserData {
  id: string;
  email: string;
  name: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  phone?: string;
  website?: string;
  company?: string;
  created_at: string;
  last_sign_in_at?: string;
  email_confirmed_at?: string;
  email_verified: boolean;
  phone_verified: boolean;
  role: string;
  subscription_type: string;
  subscription_status: string;
  subscription_expires_at?: string;
  company_name?: string;
  industry?: string;
  company_size?: string;
  goals: string[];
  experience_level?: string;
  ai_preference?: string;
  work_style?: string;
  ai_savviness?: string;
  problems_expectations?: string;
  user_industry?: string;
  credits_balance?: number;
  credits_monthly_used?: number;
  credits_monthly_limit?: number;
  onboarding_completed: boolean;
  onboarding_phone?: string;
  onboarding_use_cases: string[];
  onboarding_company_info?: any;
  is_active: boolean;
  is_blocked: boolean;
} 