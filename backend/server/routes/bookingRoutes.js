import { Router } from 'express'
import { getAllBookings, getMyBookings, createBooking, cancelBooking } from '../controllers/bookingController.js'
import { protect, authorize } from '../../middleware/auth.js'

const router = Router()

router.get('/my', protect, getMyBookings)
router.get('/', protect, authorize('admin', 'staff'), getAllBookings)
router.post('/', protect, createBooking)
router.put('/:id/cancel', protect, cancelBooking)

export default router
