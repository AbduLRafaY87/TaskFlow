import dotenv from 'dotenv'

// Loads backend/.env locally. On Render the variables come from the dashboard.
dotenv.config({ quiet: true })

export const env = {
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  supabaseUrl: process.env.SUPABASE_URL?.trim(),
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
}
