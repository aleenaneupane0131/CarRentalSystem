import dns from 'dns'
import dotenv from 'dotenv'
import app from './app.js'
import connectDB from '../config/db.js'
import seed from '../seed.js'

dns.setServers(['8.8.8.8', '8.8.4.4'])

dotenv.config()

const PORT = process.env.PORT || 3000

const start = async () => {
  await connectDB()
  await seed()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()
