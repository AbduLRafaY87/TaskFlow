import { createClient } from '@supabase/supabase-js'
import { env } from './env.js'

// Error messages name the variable but never include its value.
if (!env.supabaseUrl) {
  throw new Error('Missing required environment variable: SUPABASE_URL')
}
if (!env.supabaseServiceRoleKey) {
  throw new Error('Missing required environment variable: SUPABASE_SERVICE_ROLE_KEY')
}
if (env.supabaseServiceRoleKey.startsWith('sb_publishable_')) {
  throw new Error(
    'SUPABASE_SERVICE_ROLE_KEY contains a publishable key. Use the secret key (sb_secret_...) instead.',
  )
}

// This key bypasses Row Level Security, so it must only ever be used on the server.
// The auth options are off because the server has no user login session to store.
export const supabase = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
})
