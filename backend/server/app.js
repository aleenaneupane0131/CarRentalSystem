import express from 'express'
import cors from 'cors'
import carRoutes from './routes/carRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import authRoutes from './routes/authRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import { generalLimiter } from '../middleware/rateLimiter.js'

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '10mb' }))
app.use(generalLimiter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/health', (req, res) => res.status(200).json({ok:true}))
app.use('/api/auth', authRoutes)
app.use('/api/cars', carRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/ai', aiRoutes)

app.use((err, req, res, next) => {
  console.error(err.stack)
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(err.errors).map(e => e.message).join(', ') })
  }
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate field value entered' })
  }
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  })
})

export default app
