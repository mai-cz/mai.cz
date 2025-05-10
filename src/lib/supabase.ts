
import { createClient } from '@supabase/supabase-js'

// For Lovable's Supabase integration, we need to provide placeholder values
// These will be automatically replaced with the actual values by Lovable
const supabaseUrl = 'https://placeholder-url.supabase.co'
const supabaseAnonKey = 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
