import CarCard from './CarCard'

function CarGrid({ cars, onRentClick }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {cars.map((car, index) => (
        <div
          key={car._id}
          className="animate-[fadeUp_0.5s_ease-out_both]"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <CarCard car={car} onRentClick={onRentClick} />
        </div>
      ))}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default CarGrid
