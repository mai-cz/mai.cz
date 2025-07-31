import { supabase } from '@/integrations/supabase/client';

export async function createInitialCreditsForUser(userId: string): Promise<{ success: boolean; error?: string }> {
  try {
    // Check if user already has credits
    const { data: existingCredits } = await supabase
      .from('user_credits')
      .select('id')
      .eq('user_id', userId)
      .single();

    // If user already has credits, don't create new ones
    if (existingCredits) {
      return { success: true };
    }

    // Create initial credits for new user
    const { error } = await supabase
      .from('user_credits')
      .insert({
        user_id: userId,
        balance: 50,
        monthly_limit: 50,
        monthly_used: 0,
        last_reset_date: new Date().toISOString().split('T')[0]
      });

    if (error) {
      console.error('Error creating initial credits:', error);
      return { success: false, error: error.message };
    }

    console.log('Successfully created initial credits for user:', userId);
    return { success: true };
  } catch (error: any) {
    console.error('Unexpected error creating initial credits:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Ensures that any authenticated user has credits.
 * This is useful for existing users who registered before the credit system was implemented.
 */
export async function ensureUserHasCredits(userId: string): Promise<{ success: boolean; error?: string }> {
  return createInitialCreditsForUser(userId);
} 