import { useState, useMemo } from 'react'
import { useAuth } from '../context/AuthContext'

function BookingModal({ car, onConfirm, onCancel }) {
  const { user } = useAuth()
  const [customerName, setCustomerName] = useState(user?.name || '')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [touched, setTouched] = useState({})

  const today = new Date().toISOString().split('T')[0]

  const minEndDate = useMemo(() => {
    if (!startDate) return today
    const next = new Date(startDate)
    next.setDate(next.getDate() + 1)
    return next.toISOString().split('T')[0]
  }, [startDate, today])

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0
    const sd = new Date(startDate)
    const ed = new Date(endDate)
    const diff = Math.round((ed - sd) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }, [startDate, endDate])

  const totalCost = car.price * days

  const handleConfirm = () => {
    if (!customerName || !startDate || !endDate || days < 1) return
    onConfirm({
      carId: car._id,
      startDate,
      endDate,
      customerName,
    })
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const nameError = touched.customerName && !customerName.trim()
  const dateError = touched.startDate && !startDate
  const endDateError = touched.endDate && !endDate
  const endBeforeStart = touched.endDate && startDate && endDate && new Date(endDate) <= new Date(startDate)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/60 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl shadow-2xl max-w-md w-full overflow-hidden animate-[modalIn_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes modalIn {
            from { opacity: 0; transform: scale(0.95) translateY(10px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
        `}</style>
        <div className="relative">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-44 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent" />
          <button
            onClick={onCancel}
            className="absolute top-3 right-3 bg-[#12131A]/80 backdrop-blur-sm hover:bg-[#12131A] rounded-full w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200 cursor-pointer border border-border"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <h2 className="text-xl font-heading font-semibold text-white">
              {car.name}
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-white/60">{car.type}</span>
              <span className="text-white/20">|</span>
              <span className="text-sm text-accent font-medium">${car.price}/day</span>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">
              Customer Name
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              onBlur={() => handleBlur('customerName')}
              placeholder="Enter your name"
              readOnly={!!user}
              className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                nameError
                  ? 'border-destructive ring-1 ring-destructive/50'
                  : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
              } ${user ? 'opacity-70 cursor-not-allowed' : ''}`}
            />
            {nameError && (
              <p className="text-xs text-rose-400 mt-1">Please enter your name</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => {
                setStartDate(e.target.value)
                if (endDate && new Date(e.target.value) >= new Date(endDate)) {
                  setEndDate('')
                }
              }}
              onBlur={() => handleBlur('startDate')}
              className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                dateError
                  ? 'border-destructive ring-1 ring-destructive/50'
                  : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
              }`}
            />
            {dateError && (
              <p className="text-xs text-rose-400 mt-1">Please select a start date</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              min={minEndDate}
              onChange={(e) => setEndDate(e.target.value)}
              onBlur={() => handleBlur('endDate')}
              className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                endDateError || endBeforeStart
                  ? 'border-destructive ring-1 ring-destructive/50'
                  : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
              }`}
            />
            {endDateError && (
              <p className="text-xs text-rose-400 mt-1">Please select an end date</p>
            )}
            {endBeforeStart && (
              <p className="text-xs text-rose-400 mt-1">End date must be after start date</p>
            )}
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {days > 0
                  ? `$${car.price} × ${days} day${days > 1 ? 's' : ''}`
                  : 'Select dates to see cost'}
              </span>
              <span className="text-xl font-bold text-accent font-heading">
                {days > 0 ? `$${totalCost}` : '—'}
              </span>
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!customerName.trim() || !startDate || !endDate || days < 1}
              className="flex-1 px-4 py-2.5 bg-accent text-primary-on rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
