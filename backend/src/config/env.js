import dotenv from 'dotenv'

// Loads backend/.env locally. On Render the variables come from the dashboard.
dotenv.config({ quiet: true })

export const env = {
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
}
