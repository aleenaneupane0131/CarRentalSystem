import { Router } from 'express'
import { getAllBookings, createBooking, cancelBooking } from '../controllers/bookingController.js'

const router = Router()

router.get('/', getAllBookings)
router.post('/', createBooking)
router.put('/:id/cancel', cancelBooking)

export default router
