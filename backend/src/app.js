import express from 'express'
import cors from 'cors'
import weatherRoutes from './routes/weather.routes.js'
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js'

const app = express()

const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
app.use(
  cors({
    origin: frontendOrigin,
  }),
)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/weather', weatherRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
