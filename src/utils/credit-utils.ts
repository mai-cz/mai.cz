import { supabase } from '@/integrations/supabase/client';

export async function createInitialCreditsForUser(userId: string): Promise<{ success: boolean; error?: string }> {
  try {
    // Use upsert with ON CONFLICT DO NOTHING for better performance
    // This avoids the need for a separate SELECT query
    const { error } = await supabase
      .from('user_credits')
      .upsert({
        user_id: userId,
        balance: 50,
        monthly_limit: 50,
        monthly_used: 0,
        last_reset_date: new Date().toISOString().split('T')[0]
      }, {
        onConflict: 'user_id',
        ignoreDuplicates: true // This makes it a no-op if record exists
      });

    if (error) {
      console.error('Error creating initial credits:', error);
      return { success: false, error: error.message };
    }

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