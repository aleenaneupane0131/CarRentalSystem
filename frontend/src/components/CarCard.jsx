function CarCard({ car, onRentClick }) {
  const getBadge = () => {
    if (car.status === 'maintenance') {
      return { label: 'Maintenance', className: 'bg-amber-500/10 text-amber-400 border border-amber-500/20' }
    }
    if (car.available) {
      return { label: 'Available', className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' }
    }
    return { label: 'Booked', className: 'bg-rose-500/10 text-rose-400 border border-rose-500/20' }
  }

  const badge = getBadge()

  return (
    <div className="group relative rounded-xl border border-border bg-card backdrop-blur-xl overflow-hidden transition-all duration-400 hover:border-accent/30 hover:shadow-[0_0_30px_-5px_rgba(212,175,55,0.15)] hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent" />
        <span
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-medium tracking-wider uppercase ${badge.className}`}
        >
          {badge.label}
        </span>
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-lg font-heading font-semibold text-white drop-shadow-sm">
            {car.name}
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider bg-muted px-2.5 py-1 rounded-md">
            {car.type}
          </span>
          <div className="text-right">
            <span className="text-xl font-bold text-accent">${car.price}</span>
            <span className="text-xs text-muted-foreground"> /day</span>
          </div>
        </div>
        <button
          disabled={!car.available || car.status === 'maintenance'}
          onClick={() => onRentClick(car)}
          className={`w-full py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
            car.available && car.status !== 'maintenance'
              ? 'bg-accent text-primary-on hover:bg-accent-hover shadow-lg shadow-accent/20 active:scale-[0.97]'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {car.available && car.status !== 'maintenance' ? 'Rent Now' : 'Unavailable'}
        </button>
      </div>
    </div>
  )
}

export default CarCard
