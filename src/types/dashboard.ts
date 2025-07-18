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
}

export interface UserOnboardingData {
  use_cases: string[];
  problems_expectations: string;
  company_info: any;
  phone_number: string;
  ai_preference: string;
  ai_savviness: string;
  user_industry: string;
}

export interface SlidePanelState {
  isOpen: boolean;
  type: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  preFilledData?: any;
} 