// Debug script pro opravu kreditů podle subscription plánu
// Spustit v console browseru na stránce /dashboard/predplatne

async function debugAndFixCredits() {
  console.log('=== DEBUG CREDITS ===');
  
  // Zkus najít useCredits hook v komponentě
  const creditElements = document.querySelectorAll('[class*="credit"]');
  console.log('Credit elements found:', creditElements.length);
  
  // Zkus najít subscription info
  const planElements = document.querySelectorAll('[class*="plan"]');
  console.log('Plan elements found:', planElements.length);
  
  // Manuální opravu přes Supabase klienta (pokud je dostupný globálně)
  if (window.supabase) {
    try {
      console.log('Supabase client found, checking user...');
      
      const { data: { user } } = await window.supabase.auth.getUser();
      if (!user) {
        console.error('No user found');
        return;
      }
      
      console.log('User ID:', user.id);
      
      // Zkontroluj subscription
      const { data: subscription } = await window.supabase
        .from('user_subscriptions')
        .select('*, subscription_plans(*)')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .single();
      
      console.log('Current subscription:', subscription);
      
      // Zkontroluj současné kredity
      const { data: credits } = await window.supabase
        .from('user_credits')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      console.log('Current credits:', credits);
      
      // Určuj správný monthly_limit podle plánu
      let monthlyLimit = 50; // Free default
      
      if (subscription?.subscription_plans) {
        const planId = subscription.subscription_plans.id;
        console.log('Plan ID:', planId);
        
        switch (planId) {
          case 'starter':
            monthlyLimit = 500;
            break;
          case 'pro':
            monthlyLimit = 2000;
            break;
          case 'business':
            monthlyLimit = 10000;
            break;
          default:
            monthlyLimit = 50;
        }
      }
      
      console.log('Should have monthly limit:', monthlyLimit);
      
      // Oprav kredity
      const { data: updatedCredits, error } = await window.supabase
        .from('user_credits')
        .upsert({
          user_id: user.id,
          monthly_limit: monthlyLimit,
          balance: monthlyLimit, // Reset na plný limit
          monthly_used: 0,
          last_reset_date: new Date().toISOString().split('T')[0],
          updated_at: new Date().toISOString()
        })
        .select('*')
        .single();
      
      if (error) {
        console.error('Error updating credits:', error);
      } else {
        console.log('Credits updated successfully:', updatedCredits);
        console.log('🎉 Please refresh the page to see updated credits!');
      }
      
    } catch (error) {
      console.error('Error in debug script:', error);
    }
  } else {
    console.error('Supabase client not found globally');
  }
}

console.log('Run: debugAndFixCredits()'); 