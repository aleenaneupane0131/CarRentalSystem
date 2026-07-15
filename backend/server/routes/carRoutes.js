import { Router } from 'express'
import { getAllCars, getCarById, addCar, updateCar, deleteCar } from '../controllers/carController.js'
import { validateCarAdd, validateCarUpdate, validateCarDelete } from '../../validators/carValidators.js'

const router = Router()

router.get('/', getAllCars)
router.get('/:id', getCarById)
router.post('/', validateCarAdd, addCar)
router.put('/:id', validateCarUpdate, updateCar)
router.delete('/:id', validateCarDelete, deleteCar)

export default router
