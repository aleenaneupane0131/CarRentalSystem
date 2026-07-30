import { useState, useMemo, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import BookingModal from './components/BookingModal'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import MyBookingsPage from './pages/MyBookingsPage'
import FindMyCar from './pages/FindMyCar'
import LoadingSpinner from './components/LoadingSpinner'
import fallbackCars from './data/cars'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function safeJson(res) {
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return null }
}

function AppContent() {
  const { token } = useAuth()
  const [cars, setCars] = useState(fallbackCars)
  const [bookings, setBookings] = useState([])
  const [selectedType, setSelectedType] = useState('All')
  const [selectedCar, setSelectedCar] = useState(null)
  const [connected, setConnected] = useState(false)
  const [carsLoading, setCarsLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/cars`)
      .then(async (res) => {
        if (!res.ok) throw new Error('API unavailable')
        const data = await safeJson(res)
        if (!data) throw new Error('Empty response')
        return data
      })
      .then((data) => {
        setCars(data)
        setConnected(true)
      })
      .catch(() => setConnected(false))
      .finally(() => setCarsLoading(false))
  }, [])

  useEffect(() => {
    if (!token) {
      setBookings([])
      return
    }
    const headers = { Authorization: `Bearer ${token}` }
    fetch(`${API_BASE}/bookings/my`, { headers })
      .then(async (res) => {
        if (!res.ok) return []
        const data = await safeJson(res)
        return data || []
      })
      .then((data) => setBookings(data))
      .catch(() => {})
  }, [token])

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
      const headers = { 'Content-Type': 'application/json' }
      if (token) headers.Authorization = `Bearer ${token}`
      const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          carId: booking.carId,
          startDate: booking.startDate,
          endDate: booking.endDate,
          customerName: booking.customerName,
        }),
      })
      if (!res.ok) {
        const data = await safeJson(res)
        throw new Error(data?.error || 'Booking failed')
      }
      const created = await safeJson(res)
      if (!created) throw new Error('Empty response')
      setBookings((prev) => [...prev, created])
      setCars((prev) =>
        prev.map((c) => (c._id === created.carId ? { ...c, available: false } : c))
      )
    } catch (err) {
      alert(err.message || 'Failed to create booking. Make sure the backend is running.')
    }
    setSelectedCar(null)
  }

  const handleCancelBooking = async (bookingId) => {
    try {
      const headers = {}
      if (token) headers.Authorization = `Bearer ${token}`
      const res = await fetch(`${API_BASE}/bookings/${bookingId}/cancel`, { method: 'PUT', headers })
      if (!res.ok) {
        const data = await safeJson(res)
        throw new Error(data?.error || 'Cancel failed')
      }
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: 'cancelled' } : b))
      )
      const booking = bookings.find((b) => b._id === bookingId)
      if (booking) {
        setCars((prev) =>
          prev.map((c) =>
            c._id === booking.carId ? { ...c, available: true } : c
          )
        )
      }
    } catch (err) {
      alert(err.message || 'Failed to cancel booking.')
    }
  }

  const handleCarAdded = (newCar) => {
    setCars((prev) => [...prev, newCar])
  }

  const handleCarUpdated = (updatedCar) => {
    setCars((prev) => prev.map((c) => (c._id === updatedCar._id ? updatedCar : c)))
  }

  const handleCarDeleted = (carId) => {
    setCars((prev) => prev.filter((c) => c._id !== carId))
  }

  const handleCancelModal = () => {
    setSelectedCar(null)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'transparent' }}>
      <Navbar connected={connected} />
      <Routes>
        <Route
          path="/"
          element={
            carsLoading ? (
              <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading fleet..." />
              </div>
            ) : (
              <HomePage
                cars={cars}
                bookings={bookings}
                filteredCars={filteredCars}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                onRentClick={handleRentClick}
                onCancelBooking={handleCancelBooking}
              />
            )
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={['admin', 'staff']}>
              <AdminPage
                cars={cars}
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
                onCarAdded={handleCarAdded}
                onCarUpdated={handleCarUpdated}
                onCarDeleted={handleCarDeleted}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookingsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        <Route path="/find-my-car" element={<FindMyCar />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>

      {selectedCar && (
        <BookingModal
          car={selectedCar}
          onConfirm={handleConfirmBooking}
          onCancel={handleCancelModal}
        />
      )}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
