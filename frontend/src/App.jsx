import Navbar from './components/Navbar'
import CarGrid from './components/CarGrid'
import cars from './data/cars'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Our Fleet</h1>
          <p className="text-gray-600 mt-2">
            Choose from our selection of premium vehicles
          </p>
        </div>
        <CarGrid cars={cars} />
      </main>
    </div>
  )
}

export default App
