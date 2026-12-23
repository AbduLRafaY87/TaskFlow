import app from './app.js'
import { env } from './config/env.js'

app.listen(env.port, (error) => {
  if (error) {
    console.error('Failed to start the server:', error.message)
    process.exit(1)
  }
  console.log(`TaskFlow API listening on port ${env.port}`)
})
