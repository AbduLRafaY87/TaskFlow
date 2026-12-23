import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import healthRoutes from './routes/healthRoutes.js'

const app = express()

app.use(cors({ origin: env.frontendUrl }))
app.use(express.json())

app.use('/api/health', healthRoutes)

// These must be registered after all routes.
app.use(notFoundHandler)
app.use(errorHandler)

export default app
