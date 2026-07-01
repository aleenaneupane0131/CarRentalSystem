function CarCard({ car }) {
  const getBadge = () => {
    if (car.status === 'maintenance') {
      return { label: 'Maintenance', className: 'bg-yellow-100 text-yellow-800' }
    }
    if (car.available) {
      return { label: 'Available', className: 'bg-green-100 text-green-800' }
    }
    return { label: 'Booked', className: 'bg-red-100 text-red-800' }
  }

  const badge = getBadge()

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover"
        />
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-semibold ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">{car.name}</h3>
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {car.type}
          </span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">${car.price}</span>
            <span className="text-gray-500 text-sm"> /day</span>
          </div>
          <button
            disabled={!car.available || car.status === 'maintenance'}
            className={`px-4 py-2 rounded-lg font-medium text-sm ${
              car.available && car.status !== 'maintenance'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Rent Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default CarCard
