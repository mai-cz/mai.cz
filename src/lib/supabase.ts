import { createClient } from '@supabase/supabase-js'

// Mai.cz Supabase project configuration
const supabaseUrl = 'https://rfqtmyzhzfibmtxuzgpl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmcXRteXpoemZpYm10eHV6Z3BsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY4NDc5ODIsImV4cCI6MjA2MjQyMzk4Mn0.4Tb0vI1TxEI6QakmaXVozgEpni8f9cMGOn5J9FNOQP8'

// Check if we have valid Supabase credentials
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Add a helper to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return true // Always configured since we have actual values
}
