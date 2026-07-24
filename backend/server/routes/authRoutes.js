import { Router } from 'express'
import { register, login, getMe, updateProfile, changePassword } from '../controllers/authController.js'
import { protect } from '../../middleware/auth.js'
import { validateRegister, validateLogin, validateChangePassword, validateUpdateProfile } from '../../validators/authValidators.js'
import { loginLimiter, registerLimiter } from '../../middleware/rateLimiter.js'

const router = Router()

router.post('/register', registerLimiter, validateRegister, register)
router.post('/login', loginLimiter, validateLogin, login)
router.get('/me', protect, getMe)
router.put('/profile', protect, validateUpdateProfile, updateProfile)
router.put('/password', protect, validateChangePassword, changePassword)

export default router
