import express from 'express'
import cors from 'cors'
import carRoutes from './routes/carRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/cars', carRoutes)
app.use('/api/bookings', bookingRoutes)

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  })
})

export default app
