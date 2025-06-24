import { useState, useEffect } from "react";

export const useQuickFunctionsOnboarding = (user: any, isOnQuickFunctionsPage: boolean = false) => {
  const [showQuickFunctionsOnboarding, setShowQuickFunctionsOnboarding] = useState(false);

  useEffect(() => {
    if (!user?.id || !isOnQuickFunctionsPage) {
      setShowQuickFunctionsOnboarding(false);
      return;
    }

    // Check for force reset URL parameter (for testing)
    const urlParams = new URLSearchParams(window.location.search);
    const forceReset = urlParams.get('resetQuickFunctionsOnboarding') === 'true';
    
    const quickFunctionsIntroKey = `quick_functions_intro_shown_${user.id}`;
    const sessionKey = `quick_functions_session_${user.id}`;
    
    if (forceReset) {
      localStorage.removeItem(quickFunctionsIntroKey);
      localStorage.removeItem(sessionKey);
      // Clean URL
      urlParams.delete('resetQuickFunctionsOnboarding');
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
      window.history.replaceState({}, '', newUrl);
    }

    const currentSession = Date.now().toString();
    const lastSession = localStorage.getItem(sessionKey);
    
    // If this is a continuation of the same session and onboarding was already shown, don't show again
    if (!forceReset && lastSession && (Date.now() - parseInt(lastSession)) < 30 * 60 * 1000) { // 30 minutes
      const introShown = localStorage.getItem(quickFunctionsIntroKey);
      if (introShown === 'true' || introShown === 'completed') {
        setShowQuickFunctionsOnboarding(false);
        return;
      }
    }
    
    // Also check if onboarding was completed previously (even in different sessions)
    const introShown = localStorage.getItem(quickFunctionsIntroKey);
    if (!forceReset && introShown === 'completed') {
      setShowQuickFunctionsOnboarding(false);
      return;
    }
    
    // Update session timestamp
    localStorage.setItem(sessionKey, currentSession);

    // Show onboarding only if it hasn't been shown/completed before or if force reset
    if (forceReset || (introShown !== 'completed' && introShown !== 'true')) {
      setShowQuickFunctionsOnboarding(true);
      // Mark as shown to prevent showing again in the same session
      localStorage.setItem(quickFunctionsIntroKey, 'true');
    } else {
      setShowQuickFunctionsOnboarding(false);
    }
  }, [user?.id, isOnQuickFunctionsPage]);

  const handleQuickFunctionsOnboardingComplete = () => {
    setShowQuickFunctionsOnboarding(false);
    if (user?.id) {
      const quickFunctionsIntroKey = `quick_functions_intro_shown_${user.id}`;
      localStorage.setItem(quickFunctionsIntroKey, 'completed');
    }
  };

  return {
    showQuickFunctionsOnboarding,
    handleQuickFunctionsOnboardingComplete,
  };
}; 