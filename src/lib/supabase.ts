
import { createClient } from '@supabase/supabase-js'

// Supabase client is automatically created by Lovable's Supabase integration
// You don't need to specify the URL and anon key as they're injected by Lovable
export const supabase = createClient()
