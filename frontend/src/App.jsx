import { useState, useMemo, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BookingModal from './components/BookingModal'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'
import fallbackCars from './data/cars'

const API_BASE = '/api'

function App() {
  const [cars, setCars] = useState(fallbackCars)
  const [bookings, setBookings] = useState([])
  const [selectedType, setSelectedType] = useState('All')
  const [selectedCar, setSelectedCar] = useState(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    fetch(`${API_BASE}/cars`)
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable')
        return res.json()
      })
      .then((data) => {
        setCars(data)
        setConnected(true)
      })
      .catch(() => setConnected(false))
  }, [])

  useEffect(() => {
    fetch(`${API_BASE}/bookings`)
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable')
        return res.json()
      })
      .then((data) => setBookings(data))
      .catch(() => {})
  }, [])

  const filteredCars = useMemo(
    () =>
      selectedType === 'All'
        ? cars
        : cars.filter((c) => c.type === selectedType),
    [cars, selectedType]
  )

  const handleRentClick = (car) => {
    setSelectedCar(car)
  }

  const handleConfirmBooking = async (booking) => {
    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: booking.carId,
          startDate: booking.startDate,
          endDate: booking.endDate,
          customerName: booking.customerName,
        }),
      })
      if (!res.ok) throw new Error('Booking failed')
      const created = await res.json()
      setBookings((prev) => [...prev, created])
      setCars((prev) =>
        prev.map((c) => (c._id === created.carId ? { ...c, available: false } : c))
      )
    } catch {
      alert('Failed to create booking. Make sure the backend is running.')
    }
    setSelectedCar(null)
  }

  const handleCancelBooking = async (bookingId) => {
    try {
      const res = await fetch(`${API_BASE}/bookings/${bookingId}/cancel`, { method: 'PUT' })
      if (!res.ok) throw new Error('Cancel failed')
      const booking = bookings.find((b) => b._id === bookingId)
      if (booking) {
        setCars((prev) =>
          prev.map((c) =>
            c._id === booking.carId ? { ...c, available: true } : c
          )
        )
      }
      setBookings((prev) => prev.filter((b) => b._id !== bookingId))
    } catch {
      alert('Failed to cancel booking. Make sure the backend is running.')
    }
  }

  const handleCancelModal = () => {
    setSelectedCar(null)
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ backgroundColor: 'transparent' }}>
        <Navbar connected={connected} />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                cars={cars}
                bookings={bookings}
                filteredCars={filteredCars}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                onRentClick={handleRentClick}
                onCancelBooking={handleCancelBooking}
              />
            }
          />
          <Route
            path="/admin"
            element={
              <AdminPage
                cars={cars}
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
              />
            }
          />
        </Routes>

        {selectedCar && (
          <BookingModal
            car={selectedCar}
            onConfirm={handleConfirmBooking}
            onCancel={handleCancelModal}
          />
        )}
      </div>
    </BrowserRouter>
  )
}

export default App
