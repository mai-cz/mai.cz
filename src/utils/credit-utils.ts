import { supabase } from '@/integrations/supabase/client';

/**
 * Ensures the authenticated user has a credits row.
 * Writes go through SECURITY DEFINER RPC — clients cannot self-insert balances.
 */
export async function createInitialCreditsForUser(_userId?: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await (supabase as any).rpc('ensure_user_credits_row');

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
 * Useful for existing users who registered before the credit system.
 */
export async function ensureUserHasCredits(userId?: string): Promise<{ success: boolean; error?: string }> {
  return createInitialCreditsForUser(userId);
}
