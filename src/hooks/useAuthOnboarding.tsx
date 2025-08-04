import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { UserOnboardingData } from "@/types/dashboard";

export const useAuthOnboarding = () => {
  const [user, setUser] = useState<any>(null);
  const [userOnboardingData, setUserOnboardingData] = useState<UserOnboardingData | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [hasOnboardingBeenChecked, setHasOnboardingBeenChecked] = useState(false);
  
  const navigate = useNavigate();

  const loadUserOnboardingData = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .select('use_cases, problems_expectations, company_info, phone_number, ai_preference, ai_savviness, user_industry, completed_at')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading user onboarding data:', error);
        return;
      }

      if (data) {
        setUserOnboardingData(data);
      }
    } catch (error) {
      console.error('Error loading user onboarding data:', error);
    }
  };

  const checkOnboardingStatus = async (userId: string) => {
    try {
      // Check localStorage first to see if onboarding was already shown in this session
      const onboardingShownKey = `onboarding_shown_${userId}`;
      const sessionKey = `user_session_${userId}`;
      const currentSession = Date.now().toString();
      const lastSession = localStorage.getItem(sessionKey);
      
      // If this is a continuation of the same session and onboarding was already shown, don't show again
      if (lastSession && (Date.now() - parseInt(lastSession)) < 30 * 60 * 1000) { // 30 minutes
        const onboardingShown = localStorage.getItem(onboardingShownKey);
        if (onboardingShown === 'true' || onboardingShown === 'completed') {
          setShowOnboarding(false);
          return;
        }
      }
      
      // Also check if onboarding was completed previously (even in different sessions)
      const onboardingShown = localStorage.getItem(onboardingShownKey);
      if (onboardingShown === 'completed') {
        setShowOnboarding(false);
        return;
      }
      
      // Update session timestamp
      localStorage.setItem(sessionKey, currentSession);

      const { data, error } = await supabase
        .from('user_onboarding')
        .select('completed_at')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error('Error checking onboarding status:', error);
        return;
      }

      // Show onboarding if no completed record found AND hasn't been shown in this session
      const shouldShowOnboarding = !data?.completed_at;
      
      if (shouldShowOnboarding) {
        setShowOnboarding(true);
        // Mark as shown in localStorage to prevent showing again in the same session
        localStorage.setItem(onboardingShownKey, 'true');
      } else {
        setShowOnboarding(false);
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      // If there's an error, don't show onboarding to avoid blocking user
      setShowOnboarding(false);
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    // Mark onboarding as permanently completed for this user
    if (user) {
      const onboardingShownKey = `onboarding_shown_${user.id}`;
      localStorage.setItem(onboardingShownKey, 'completed');
      loadUserOnboardingData(user.id);
    }
  };

  const fetchUser = async (onUserActivitiesLoad?: (userId: string) => void) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/prihlaseni");
        return;
      }
      
      setUser(user);
      
      setIsInitialLoading(false);
      
      Promise.all([
        !hasOnboardingBeenChecked ? (async () => {
          await checkOnboardingStatus(user.id);
          setHasOnboardingBeenChecked(true);
        })() : Promise.resolve(),
        
        loadUserOnboardingData(user.id),
        
        onUserActivitiesLoad ? onUserActivitiesLoad(user.id) : Promise.resolve()
      ]).catch(error => {
        console.error('Background loading error:', error);
      });
      
    } catch (error) {
      console.error('Auth error:', error);
      navigate("/prihlaseni");
    }
  };

  return {
    // State
    user,
    userOnboardingData,
    isInitialLoading,
    showOnboarding,
    hasOnboardingBeenChecked,
    
    // Actions
    fetchUser,
    loadUserOnboardingData,
    checkOnboardingStatus,
    handleOnboardingComplete,
  };
}; 