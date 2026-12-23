import dotenv from 'dotenv'

// Loads backend/.env locally. On Render the variables come from the dashboard.
dotenv.config({ quiet: true })

// FRONTEND_URL may hold several origins separated by commas.
// Browsers send origins without a trailing slash, so any trailing slash is removed.
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean)

export const env = {
  port: process.env.PORT || 5000,
  allowedOrigins,
  supabaseUrl: process.env.SUPABASE_URL?.trim(),
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
}
