import { useState, useEffect } from "react";

export const useWelcomeModal = (user: any, userOnboardingData: any) => {
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  useEffect(() => {
    if (!user?.id || !userOnboardingData) {
      console.log('Welcome modal: Missing user or onboarding data', { 
        hasUser: !!user?.id, 
        hasOnboardingData: !!userOnboardingData 
      });
      return;
    }

    // Zkontrolujeme, zda byl onboarding dokončen a welcome modal ještě nebyl zobrazen
    const welcomeModalKey = `welcome_modal_shown_${user.id}`;
    const welcomeModalShown = localStorage.getItem(welcomeModalKey);
    
    // Zobrazíme welcome modal pouze pokud:
    // 1. Onboarding byl dokončen (completed_at existuje)
    // 2. Welcome modal ještě nebyl zobrazen (není v localStorage)
    const onboardingCompleted = userOnboardingData.completed_at;
    const shouldShowWelcomeModal = onboardingCompleted && !welcomeModalShown;

    console.log('Welcome modal check:', {
      userId: user.id,
      onboardingCompleted: !!onboardingCompleted,
      completedAt: userOnboardingData.completed_at,
      welcomeModalShown,
      shouldShowWelcomeModal,
      userOnboardingData
    });

    if (shouldShowWelcomeModal) {
      console.log('Showing welcome modal');
      setShowWelcomeModal(true);
    }
  }, [user?.id, userOnboardingData]);

  const handleWelcomeModalClose = () => {
    setShowWelcomeModal(false);
    
    if (user?.id) {
      const welcomeModalKey = `welcome_modal_shown_${user.id}`;
      localStorage.setItem(welcomeModalKey, 'completed');
    }
  };

  return {
    showWelcomeModal,
    handleWelcomeModalClose
  };
};