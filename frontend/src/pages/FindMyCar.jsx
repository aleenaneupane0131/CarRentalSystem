import { useState } from 'react'
import LoadingSpinner from '../components/LoadingSpinner'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const carTypes = ['Sedan', 'SUV', 'Coupe']

function FindMyCar() {
  const [budget, setBudget] = useState(150)
  const [type, setType] = useState('')
  const [passengers, setPassengers] = useState(2)
  const [purpose, setPurpose] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setRecommendations([])
    setSearched(true)

    try {
      const res = await fetch(`${API_BASE}/ai/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          budget: budget || undefined,
          type: type || undefined,
          passengers: passengers || undefined,
          purpose: purpose || undefined,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Failed to get recommendations')
      setRecommendations(data.recommendations || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
          AI Assistant
        </span>
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-primary mt-2 leading-tight">
          Find My Car
        </h1>
        <p className="text-muted-foreground mt-2 text-base">
          Tell us your preferences and let AI find the perfect car for you
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card backdrop-blur-xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Max Budget ($/day)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={30}
                max={300}
                step={10}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="flex-1 accent-accent"
              />
              <span className="text-sm font-semibold text-accent min-w-[3rem] text-right">${budget}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Car Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Any Type</option>
              {carTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Passengers
            </label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary focus:outline-none focus:border-accent transition-colors"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Purpose
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Any Purpose</option>
              <option value="city commute">City Commute</option>
              <option value="road trip">Road Trip</option>
              <option value="family trip">Family Trip</option>
              <option value="luxury">Luxury Experience</option>
              <option value="offroad">Off-road Adventure</option>
              <option value="business">Business Travel</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-3 text-sm font-medium text-primary-on bg-accent rounded-lg hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/20 cursor-pointer"
        >
          {loading ? 'Analyzing...' : 'Find My Car'}
        </button>
      </form>

      <div className="mt-8">
        {loading && (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" text="AI is finding your perfect car..." />
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-400">
            {error}
          </div>
        )}

        {!loading && searched && recommendations.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-base">
              No matching cars found. Try adjusting your preferences.
            </p>
          </div>
        )}

        {recommendations.length > 0 && (
          <div>
            <h2 className="text-xl font-heading font-semibold text-primary mb-5 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-accent rounded-full" />
              AI Recommendations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recommendations.map((rec) => (
                <div
                  key={rec.car._id}
                  className="group relative rounded-xl border border-border bg-card backdrop-blur-xl overflow-hidden transition-all duration-400 hover:border-accent/30 hover:shadow-[0_0_30px_-5px_rgba(212,175,55,0.15)]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={rec.car.image}
                      alt={rec.car.name}
                      className="w-full h-44 object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-accent/20 text-accent border border-accent/30">
                        {rec.matchScore}% Match
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-lg font-heading font-semibold text-white drop-shadow-sm">
                        {rec.car.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider bg-muted px-2.5 py-1 rounded-md">
                        {rec.car.type}
                      </span>
                      <span className="text-lg font-bold text-accent">${rec.car.price}<span className="text-xs text-muted-foreground font-normal">/day</span></span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                      {rec.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default FindMyCar
