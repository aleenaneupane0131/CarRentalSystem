import { Router } from 'express'
import { getAllCars, getCarById, addCar, updateCar, deleteCar } from '../controllers/carController.js'
import { validateCarAdd, validateCarUpdate, validateCarDelete } from '../../validators/carValidators.js'
import { protect, authorize } from '../../middleware/auth.js'

const router = Router()

router.get('/', getAllCars)
router.get('/:id', getCarById)
router.post('/', protect, authorize('admin'), validateCarAdd, addCar)
router.put('/:id', protect, authorize('admin'), validateCarUpdate, updateCar)
router.delete('/:id', protect, authorize('admin'), validateCarDelete, deleteCar)

export default router
