
import { createClient } from '@supabase/supabase-js'

// For Lovable's Supabase integration, we need to provide placeholder values
// These will be automatically replaced with the actual values by Lovable
const supabaseUrl = 'https://placeholder-url.supabase.co'
const supabaseAnonKey = 'placeholder-key'

// Check if we have valid Supabase credentials
if (!supabaseUrl || supabaseUrl === 'https://placeholder-url.supabase.co' || !supabaseAnonKey || supabaseAnonKey === 'placeholder-key') {
  console.warn('⚠️ Using placeholder Supabase credentials. Please connect your Supabase project in the Lovable interface.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Add a helper to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return supabaseUrl !== 'https://placeholder-url.supabase.co' && 
         supabaseAnonKey !== 'placeholder-key' &&
         supabaseUrl !== '' && 
         supabaseAnonKey !== ''
}
