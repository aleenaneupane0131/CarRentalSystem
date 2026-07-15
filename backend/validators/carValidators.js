import { body, param, validationResult } from 'express-validator'

const carAddRule = [
  body('name').notEmpty().withMessage('Car name is required'),
  body('type').isIn(['Sedan', 'SUV', 'Coupe']).withMessage('type must be one of: Sedan, SUV, Coupe'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('image').optional().isString().withMessage('Image must be a string'),
  body('available').optional().isBoolean().withMessage('Available must be a boolean value'),
  body('status').optional().isIn(['available', 'maintenance']).withMessage('Status must be either "available" or "maintenance"'),
]

const carUpdateRule = [
  param('id').isMongoId().withMessage('Invalid car ID'),
  body('name').optional().notEmpty().withMessage('Car name cannot be empty'),
  body('type').optional().isIn(['Sedan', 'SUV', 'Coupe']).withMessage('type must be one of: Sedan, SUV, Coupe'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('image').optional().isString().withMessage('Image must be a string'),
  body('available').optional().isBoolean().withMessage('Available must be a boolean value'),
  body('status').optional().isIn(['available', 'maintenance']).withMessage('Status must be either "available" or "maintenance"'),
]

const carDeleteRule = [
  param('id').isMongoId().withMessage('Invalid car ID'),
]

const handleValidation = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }
  next()
}

const validateCarAdd = [carAddRule, handleValidation]
const validateCarUpdate = [carUpdateRule, handleValidation]
const validateCarDelete = [carDeleteRule, handleValidation]

export { carAddRule, carUpdateRule, carDeleteRule, validateCarAdd, validateCarUpdate, validateCarDelete }
