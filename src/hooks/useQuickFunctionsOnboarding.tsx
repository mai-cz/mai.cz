import { useState, useEffect } from "react";

export const useQuickFunctionsOnboarding = (user: any, isOnQuickFunctionsPage: boolean = false) => {
  const [showQuickFunctionsOnboarding, setShowQuickFunctionsOnboarding] = useState(false);

  // Funkce pro manuální spuštění onboardingu (z help tlačítka)
  const triggerQuickFunctionsOnboarding = () => {
    if (user?.id) {
      setShowQuickFunctionsOnboarding(true);
    }
  };

  // Funkce pro kontrolu, zda už byl onboarding dokončen
  const isOnboardingCompleted = () => {
    if (!user?.id) return false;
    const quickFunctionsIntroKey = `quick_functions_intro_shown_${user.id}`;
    const introShown = localStorage.getItem(quickFunctionsIntroKey);
    return introShown === 'completed';
  };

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
    triggerQuickFunctionsOnboarding,
    isOnboardingCompleted
  };
}; 