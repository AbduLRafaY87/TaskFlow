import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import healthRoutes from './routes/healthRoutes.js'
import taskRoutes from './routes/taskRoutes.js'

const app = express()

// CORS only tells browsers which websites may read responses. It is not authentication.
app.use(cors({ origin: env.allowedOrigins }))
app.use(express.json())

app.use('/api/health', healthRoutes)
app.use('/api/tasks', taskRoutes)

// These must be registered after all routes.
app.use(notFoundHandler)
app.use(errorHandler)

export default app
