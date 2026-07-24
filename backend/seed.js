import User from './models/User.js'
import Car from './models/Car.js'

const users = [
  { name: 'Admin User', email: 'admin@rentacar.com', password: 'admin123', role: 'admin' },
  { name: 'Jane Staff', email: 'jane@rentacar.com', password: 'jane123', role: 'staff' },
  { name: 'John Customer', email: 'john@rentacar.com', password: 'john123', role: 'customer' },
]

const cars = [
  { name: 'Toyota Camry', type: 'Sedan', price: 50, image: '/images/toyota-camry.jpg' },
  { name: 'Honda CR-V', type: 'SUV', price: 75, image: '/images/honda-crv.jpg' },
  { name: 'Ford Mustang', type: 'Coupe', price: 100, image: '/images/ford-mustang.jpg' },
  { name: 'Tesla Model 3', type: 'Sedan', price: 90, image: '/images/tesla-model3.jpg' },
  { name: 'Jeep Wrangler', type: 'SUV', price: 85, image: '/images/jeep-wrangler.jpg' },
]

export default async function seed() {
  const existingUsers = await User.countDocuments()
  const existingCars = await Car.countDocuments()

  if (existingUsers === 0) {
    await User.insertMany(users)
    console.log(`Seeded ${users.length} users`)
  } else {
    console.log(`Users already exist (${existingUsers}), skipping seed`)
  }

  if (existingCars === 0) {
    await Car.insertMany(cars)
    console.log(`Seeded ${cars.length} cars`)
  } else {
    console.log(`Cars already exist (${existingCars}), skipping seed`)
  }
}
