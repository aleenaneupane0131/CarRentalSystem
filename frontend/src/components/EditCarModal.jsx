import { useState } from 'react'

const API_BASE = '/api'

async function safeJson(res) {
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return null }
}

function EditCarModal({ car, onClose, onUpdated }) {
  const [name, setName] = useState(car.name)
  const [type, setType] = useState(car.type)
  const [price, setPrice] = useState(String(car.price))
  const [image, setImage] = useState(car.image || '')
  const [available, setAvailable] = useState(car.available)
  const [status, setStatus] = useState(car.status || 'available')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/cars/${car._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          type,
          price: parseFloat(price),
          image: image.trim(),
          available,
          status,
        }),
      })
      const data = await safeJson(res)
      if (!res.ok) throw new Error(data?.error || data?.errors?.[0]?.msg || 'Failed to update car')
      onUpdated(data)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/60 backdrop-blur-sm p-4"
      onClick={onClose}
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
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-semibold text-primary">Edit Car</h3>
            <button onClick={onClose} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" /><path d="M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Car Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20 cursor-pointer"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Coupe">Coupe</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">Price ($/day)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min="1"
                step="0.01"
                className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Image URL</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20 cursor-pointer"
              >
                <option value="available">Available</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">Availability</label>
              <select
                value={String(available)}
                onChange={(e) => setAvailable(e.target.value === 'true')}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20 cursor-pointer"
              >
                <option value="true">Available</option>
                <option value="false">Unavailable</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-accent text-primary-on rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCarModal
