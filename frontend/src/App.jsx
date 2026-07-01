import { useState, useMemo } from 'react'
import Navbar from './components/Navbar'
import FilterBar from './components/FilterBar'
import CarGrid from './components/CarGrid'
import BookingModal from './components/BookingModal'
import Dashboard from './components/Dashboard'
import initialCars from './data/cars'

function App() {
  const [cars, setCars] = useState(initialCars)
  const [bookings, setBookings] = useState([])
  const [selectedType, setSelectedType] = useState('All')
  const [selectedCar, setSelectedCar] = useState(null)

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

  const handleConfirmBooking = (booking) => {
    setBookings((prev) => [...prev, { ...booking, id: Date.now() }])
    setCars((prev) =>
      prev.map((c) => (c.id === booking.carId ? { ...c, available: false } : c))
    )
    setSelectedCar(null)
  }

  const handleCancelBooking = () => {
    setSelectedCar(null)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'transparent' }}>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
            Premium Fleet
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-primary mt-2 leading-tight">
            Choose Your Drive
          </h1>
          <p className="text-muted-foreground mt-2 text-base">
            Handpicked vehicles for every journey
          </p>
        </div>

        <Dashboard cars={cars} bookings={bookings} />

        <FilterBar selectedType={selectedType} onSelectType={setSelectedType} />

        <CarGrid cars={filteredCars} onRentClick={handleRentClick} />

        {bookings.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-0.5 h-5 bg-accent rounded-full" />
              <h2 className="text-xl font-heading font-semibold text-primary">
                Booking History
              </h2>
            </div>
            <div className="rounded-xl border border-border bg-card backdrop-blur-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">
                      Car
                    </th>
                    <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">
                      Start
                    </th>
                    <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">
                      Days
                    </th>
                    <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-muted transition-colors duration-150">
                      <td className="px-5 py-3.5 font-medium text-primary">{b.carName}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{b.startDate}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{b.days}</td>
                      <td className="px-5 py-3.5 font-semibold text-accent">${b.totalCost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {selectedCar && (
        <BookingModal
          car={selectedCar}
          onConfirm={handleConfirmBooking}
          onCancel={handleCancelBooking}
        />
      )}
    </div>
  )
}

export default App
