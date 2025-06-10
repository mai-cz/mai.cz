import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

interface UserOnboardingData {
  use_cases: string[];
  problems_expectations: string;
  company_info: any;
  phone_number: string;
}

interface DashboardInitState {
  user: any;
  userOnboardingData: UserOnboardingData | null;
  isInitialLoading: boolean;
  showOnboarding: boolean;
}

export const useDashboardInit = () => {
  const [state, setState] = useState<DashboardInitState>({
    user: null,
    userOnboardingData: null,
    isInitialLoading: true,
    showOnboarding: false,
  });

  const navigate = useNavigate();

  const loadUserOnboardingData = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select('use_cases, problems_expectations, company_info, phone_number')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading user onboarding data:', error);
        return;
      }

      if (data) {
        setState(prev => ({ ...prev, userOnboardingData: data }));
      }
    } catch (error) {
      console.error('Error loading user onboarding data:', error);
    }
  }, []);

  const checkOnboardingStatus = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select('completed_at')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking onboarding status:', error);
        return;
      }

      // Show onboarding if no completed record found
      setState(prev => ({ 
        ...prev, 
        showOnboarding: !data?.completed_at 
      }));
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      // If there's an error, don't show onboarding to avoid blocking user
      setState(prev => ({ ...prev, showOnboarding: false }));
    }
  }, []);

  const handleOnboardingComplete = useCallback(() => {
    setState(prev => ({ ...prev, showOnboarding: false }));
    // Reload onboarding data after completion
    if (state.user) {
      loadUserOnboardingData(state.user.id);
    }
  }, [state.user, loadUserOnboardingData]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          navigate("/prihlaseni");
          return;
        }
        
        setState(prev => ({ ...prev, user }));
        
        // Run both operations in parallel for faster loading
        await Promise.all([
          checkOnboardingStatus(user.id),
          loadUserOnboardingData(user.id)
        ]);
        
      } finally {
        setState(prev => ({ ...prev, isInitialLoading: false }));
      }
    };
    
    fetchUser();
  }, [navigate, checkOnboardingStatus, loadUserOnboardingData]);

  return {
    ...state,
    handleOnboardingComplete,
  };
}; 