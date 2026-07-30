import { Router } from 'express'
import { recommendCars } from '../controllers/aiController.js'

const router = Router()

router.post('/recommend', recommendCars)

export default router
