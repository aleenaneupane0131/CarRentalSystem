import Booking from '../../models/Booking.js'
import Car from '../../models/Car.js'

export async function getAllBookings(req, res) {
  const bookings = await Booking.find()
    .select('-userId')
    .sort({ createdAt: -1 })
  res.json(bookings)
}

export async function getMyBookings(req, res) {
  const bookings = await Booking.find({ userId: req.user._id })
    .select('-userId')
    .sort({ createdAt: -1 })
  res.json(bookings)
}

export async function createBooking(req, res) {
  const { carId, startDate, endDate, customerName } = req.body

  if (!carId) {
    return res.status(400).json({ error: 'carId is required' })
  }

  if (!startDate || !endDate) {
    return res.status(400).json({ error: 'startDate and endDate are required' })
  }

  const name = customerName || req.user.name

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'customerName is required and must be a non-empty string' })
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
    return res.status(400).json({ error: 'startDate and endDate must be in YYYY-MM-DD format' })
  }

  const car = await Car.findById(carId)
  if (!car) {
    return res.status(400).json({ error: 'Invalid carId: car not found' })
  }

  if (!car.available || car.status === 'maintenance') {
    return res.status(400).json({ error: 'Car is not available for booking' })
  }

  const start = new Date(startDate)
  const end = new Date(endDate)

  if (end <= start) {
    return res.status(400).json({ error: 'endDate must be after startDate' })
  }

  const msPerDay = 1000 * 60 * 60 * 24
  const days = Math.round((end - start) / msPerDay)

  if (days < 1) {
    return res.status(400).json({ error: 'Booking must be at least 1 day' })
  }

  const booking = await Booking.create({
    userId: req.user._id,
    carId: car._id,
    carName: car.name,
    customerName: name.trim(),
    startDate,
    endDate,
    days,
    totalCost: car.price * days,
    status: 'active',
  })

  await Car.findByIdAndUpdate(car._id, { available: false })

  res.status(201).json(booking)
}

export async function cancelBooking(req, res) {
  const booking = await Booking.findById(req.params.id)
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' })
  }

  if (!booking.userId.equals(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Not authorized to cancel this booking' })
  }

  if (booking.status === 'cancelled') {
    return res.status(400).json({ error: 'Booking is already cancelled' })
  }

  if (booking.status === 'completed') {
    return res.status(400).json({ error: 'Cannot cancel a completed booking' })
  }

  const car = await Car.findById(booking.carId)
  if (car && car.status !== 'maintenance') {
    await Car.findByIdAndUpdate(car._id, { available: true })
  }

  booking.status = 'cancelled'
  await booking.save()

  res.json({ message: 'Booking cancelled successfully', booking })
}
