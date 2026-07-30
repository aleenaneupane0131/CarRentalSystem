import FilterBar from '../components/FilterBar'
import CarGrid from '../components/CarGrid'
import Dashboard from '../components/Dashboard'

function HomePage({ cars, bookings, filteredCars, selectedType, setSelectedType, onRentClick, onCancelBooking }) {
  return (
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

      <CarGrid cars={filteredCars} onRentClick={onRentClick} />

      {bookings.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-0.5 h-5 bg-accent rounded-full" />
            <h2 className="text-xl font-heading font-semibold text-primary">
              Booking History
            </h2>
          </div>
          <div className="rounded-xl border border-border bg-card backdrop-blur-xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Car</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Customer</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Start</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">End</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Days</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Total</th>
                  <th className="text-right px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-muted transition-colors duration-150">
                    <td className="px-5 py-3.5 font-medium text-primary">{b.carName}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.customerName}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.startDate}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.endDate}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.days}</td>
                    <td className="px-5 py-3.5 font-semibold text-accent">${b.totalCost}</td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => onCancelBooking(b._id)}
                        className="px-3 py-1.5 text-xs font-medium text-rose-400 border border-rose-500/20 bg-rose-500/10 rounded-lg hover:bg-rose-500/20 hover:text-rose-300 transition-all duration-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  )
}

export default HomePage
