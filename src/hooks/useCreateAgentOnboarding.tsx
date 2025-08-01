import { useState, useEffect } from "react";

export const useCreateAgentOnboarding = (user: any, isOnCreateAgentPage: boolean = false) => {
  const [showCreateAgentOnboarding, setShowCreateAgentOnboarding] = useState(false);

  // Funkce pro manuální spuštění onboardingu (z help tlačítka)
  const triggerCreateAgentOnboarding = () => {
    if (user?.id) {
      setShowCreateAgentOnboarding(true);
    }
  };

  // Funkce pro kontrolu, zda už byl onboarding dokončen
  const isOnboardingCompleted = () => {
    if (!user?.id) return false;
    const createAgentIntroKey = `create_agent_intro_shown_${user.id}`;
    const introShown = localStorage.getItem(createAgentIntroKey);
    return introShown === 'completed';
  };

  const handleCreateAgentOnboardingComplete = () => {
    setShowCreateAgentOnboarding(false);
    
    if (user?.id) {
      const createAgentIntroKey = `create_agent_intro_shown_${user.id}`;
      localStorage.setItem(createAgentIntroKey, 'completed');
    }
  };

  return {
    showCreateAgentOnboarding,
    handleCreateAgentOnboardingComplete,
    triggerCreateAgentOnboarding,
    isOnboardingCompleted
  };
}; 