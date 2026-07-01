import { useState } from 'react'

function BookingModal({ car, onConfirm, onCancel }) {
  const [startDate, setStartDate] = useState('')
  const [days, setDays] = useState(1)
  const [touched, setTouched] = useState({})

  const today = new Date().toISOString().split('T')[0]
  const totalCost = car.price * days

  const handleConfirm = () => {
    if (!startDate || days < 1) return
    onConfirm({
      carId: car.id,
      carName: car.name,
      startDate,
      days,
      totalCost,
    })
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const dateError = touched.startDate && !startDate
  const daysError = touched.days && days < 1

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
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => setStartDate(e.target.value)}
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
              Number of Days
            </label>
            <input
              type="number"
              min="1"
              value={days}
              onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
              onBlur={() => handleBlur('days')}
              className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                daysError
                  ? 'border-destructive ring-1 ring-destructive/50'
                  : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
              }`}
            />
            {daysError && (
              <p className="text-xs text-rose-400 mt-1">Minimum 1 day required</p>
            )}
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">${car.price} × {days} day{days > 1 ? 's' : ''}</span>
              <span className="text-xl font-bold text-accent font-heading">
                ${totalCost}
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
              disabled={!startDate || days < 1}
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
