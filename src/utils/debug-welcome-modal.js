// Debug script pro testování welcome modal
// Spusťte v browser console

// Spusťte tuto funkci v browser console pro debug welcome modal
window.debugWelcomeModalState = function() {
  // Získej aktuálního uživatele z auth stavu
  const authStateString = localStorage.getItem('sb-kgpqhilboyjtgqhayvcr-auth-token');
  if (!authStateString) {
    console.log('❌ Žádný autentifikovaný uživatel nenalezen');
    return;
  }
  
  try {
    const authState = JSON.parse(authStateString);
    const userId = authState?.user?.id;
    
    if (!userId) {
      console.log('❌ User ID nenalezeno v auth stavu');
      return;
    }
    
    console.log('🔍 Debug Welcome Modal State');
    console.log('=====================================');
    console.log('👤 User ID:', userId);
    
    // Zkontroluj localStorage klíče
    const welcomeModalKey = `welcome_modal_shown_${userId}`;
    const onboardingKey = `onboarding_shown_${userId}`;
    
    console.log('🔑 LocalStorage Keys:');
    console.log('  - Welcome Modal:', welcomeModalKey, '=', localStorage.getItem(welcomeModalKey));
    console.log('  - Onboarding:', onboardingKey, '=', localStorage.getItem(onboardingKey));
    
    // Zkontroluj všechny klíče pro tohoto uživatele
    const userKeys = Object.keys(localStorage).filter(key => key.includes(userId));
    console.log('📋 Všechny localStorage klíče pro uživatele:', userKeys);
    
    // Reset funkce
    console.log('🔄 Pro reset welcome modal spusťte:');
    console.log(`resetWelcomeModal('${userId}')`);
    
    return userId;
    
  } catch (error) {
    console.error('❌ Chyba při parsování auth stavu:', error);
  }
};

// Reset funkce
window.resetWelcomeModal = function(userId) {
  if (!userId) {
    console.log('❌ Zadejte User ID');
    return;
  }
  
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  localStorage.removeItem(welcomeModalKey);
  console.log('✅ Welcome modal resetován pro uživatele:', userId);
  console.log('🔄 Obnovte stránku pro testování');
};

// Mark as shown funkce
window.markWelcomeModalShown = function(userId) {
  if (!userId) {
    console.log('❌ Zadejte User ID');
    return;
  }
  
  const welcomeModalKey = `welcome_modal_shown_${userId}`;
  localStorage.setItem(welcomeModalKey, 'completed');
  console.log('✅ Welcome modal označen jako zobrazený pro uživatele:', userId);
};

console.log('🛠️ Welcome Modal Debug Utils loaded!');
console.log('📝 Dostupné funkce:');
console.log('  - debugWelcomeModalState() - zobrazí aktuální stav');
console.log('  - resetWelcomeModal(userId) - resetuje welcome modal');
console.log('  - markWelcomeModalShown(userId) - označí jako zobrazený');