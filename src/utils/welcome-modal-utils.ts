/**
 * Utility functions for managing welcome modal state in development/testing
 */

export const resetWelcomeModalForUser = (userId: string) => {
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  localStorage.removeItem(welcomeModalKey);
  console.log(`Welcome modal state reset for user ${userId}`);
};

export const hasWelcomeModalBeenShown = (userId: string): boolean => {
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  return localStorage.getItem(welcomeModalKey) === 'completed';
};

export const markWelcomeModalAsShown = (userId: string) => {
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  localStorage.setItem(welcomeModalKey, 'completed');
  console.log(`Welcome modal marked as shown for user ${userId}`);
};

export const debugWelcomeModal = (userId: string) => {
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  const onboardingKey = `onboarding_shown_${userId}`;
  
  console.log('Welcome Modal Debug:', {
    userId,
    welcomeModalKey,
    welcomeModalStatus: localStorage.getItem(welcomeModalKey),
    onboardingKey,
    onboardingStatus: localStorage.getItem(onboardingKey),
    allLocalStorageKeys: Object.keys(localStorage).filter(key => key.includes(userId))
  });
};

// Dev helper functions - můžete použít v browser console pro testování
if (typeof window !== 'undefined') {
  (window as any).welcomeModalUtils = {
    reset: resetWelcomeModalForUser,
    hasBeenShown: hasWelcomeModalBeenShown,
    markAsShown: markWelcomeModalAsShown,
    debug: debugWelcomeModal
  };
}