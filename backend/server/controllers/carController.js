import Car from '../../models/Car.js'

export async function getAllCars(req, res) {
  const cars = await Car.find().sort({ createdAt: 1 })
  res.json(cars)
}

export async function getCarById(req, res) {
  const car = await Car.findById(req.params.id)
  if (!car) {
    return res.status(404).json({ error: 'Car not found' })
  }
  res.json(car)
}

export async function addCar(req, res) {
  const { name, type, price, image, available, status } = req.body

  const car = await Car.create({
    name: name.trim(),
    type,
    price: Number(price),
    image: image || '/images/default-car.jpg',
    available: available !== undefined ? available : true,
    status: status || 'available',
  })

  res.status(201).json(car)
}

export async function updateCar(req, res) {
  const updates = {}
  if (req.body.name !== undefined) updates.name = req.body.name.trim()
  if (req.body.type !== undefined) updates.type = req.body.type
  if (req.body.price !== undefined) updates.price = Number(req.body.price)
  if (req.body.image !== undefined) updates.image = req.body.image
  if (req.body.available !== undefined) updates.available = req.body.available
  if (req.body.status !== undefined) updates.status = req.body.status

  const car = await Car.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  })

  if (!car) {
    return res.status(404).json({ error: 'Car not found' })
  }

  res.json(car)
}

export async function deleteCar(req, res) {
  const car = await Car.findByIdAndDelete(req.params.id)
  if (!car) {
    return res.status(404).json({ error: 'Car not found' })
  }
  res.json({ message: 'Car deleted successfully' })
}
