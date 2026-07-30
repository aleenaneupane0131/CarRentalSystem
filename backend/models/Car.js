import mongoose from 'mongoose'

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Car name is required'],
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Car type is required'],
      enum: {
        values: ['Sedan', 'SUV', 'Coupe'],
        message: 'type must be one of: Sedan, SUV, Coupe',
      },
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      type: String,
      default: '/images/default-car.jpg',
    },
    available: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: {
        values: ['available', 'maintenance'],
        message: 'Status must be either "available" or "maintenance"',
      },
      default: 'available',
    },
  },
  { timestamps: true }
)

const Car = mongoose.model('Car', carSchema)

export default Car
