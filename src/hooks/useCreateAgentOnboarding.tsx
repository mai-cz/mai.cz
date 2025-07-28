import { useState, useEffect } from "react";

export const useCreateAgentOnboarding = (user: any, isOnCreateAgentPage: boolean = false) => {
  const [showCreateAgentOnboarding, setShowCreateAgentOnboarding] = useState(false);

  useEffect(() => {
    if (!user?.id || !isOnCreateAgentPage) {
      setShowCreateAgentOnboarding(false);
      return;
    }

    // Check for force reset URL parameter (for testing)
    const urlParams = new URLSearchParams(window.location.search);
    const forceReset = urlParams.get('resetCreateAgentOnboarding') === 'true';
    
    const createAgentIntroKey = `create_agent_intro_shown_${user.id}`;
    const sessionKey = `create_agent_session_${user.id}`;
    
    if (forceReset) {
      localStorage.removeItem(createAgentIntroKey);
      localStorage.removeItem(sessionKey);
      // Clean URL
      urlParams.delete('resetCreateAgentOnboarding');
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
      window.history.replaceState({}, '', newUrl);
    }

    const currentSession = Date.now().toString();
    const lastSession = localStorage.getItem(sessionKey);
    
    // If this is a continuation of the same session and onboarding was already shown, don't show again
    if (!forceReset && lastSession && (Date.now() - parseInt(lastSession)) < 30 * 60 * 1000) { // 30 minutes
      const introShown = localStorage.getItem(createAgentIntroKey);
      if (introShown === 'true' || introShown === 'completed') {
        setShowCreateAgentOnboarding(false);
        return;
      }
    }
    
    // Also check if onboarding was completed previously (even in different sessions)
    const introShown = localStorage.getItem(createAgentIntroKey);
    if (!forceReset && introShown === 'completed') {
      setShowCreateAgentOnboarding(false);
      return;
    }
    
    // Update session timestamp
    localStorage.setItem(sessionKey, currentSession);
    
    // Show onboarding for first-time users or forced reset
    if (forceReset || !introShown) {
      // Small delay to ensure smooth UI transition
      const timer = setTimeout(() => {
        setShowCreateAgentOnboarding(true);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [user?.id, isOnCreateAgentPage]);

  const handleCreateAgentOnboardingComplete = () => {
    setShowCreateAgentOnboarding(false);
    
    if (user?.id) {
      const createAgentIntroKey = `create_agent_intro_shown_${user.id}`;
      localStorage.setItem(createAgentIntroKey, 'completed');
    }
  };

  return {
    showCreateAgentOnboarding,
    handleCreateAgentOnboardingComplete
  };
}; 