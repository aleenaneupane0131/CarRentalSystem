import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import ConfirmModal from '../components/ConfirmModal'
import LoadingSpinner from '../components/LoadingSpinner'

const API_BASE = '/api'

async function safeJson(res) {
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return null }
}

function MyBookingsPage() {
  const { token } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancelTarget, setCancelTarget] = useState(null)

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_BASE}/bookings/my`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error('Failed to fetch bookings')
      const data = await safeJson(res)
      setBookings(data || [])
    } catch {
      setError('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const handleCancel = async () => {
    if (!cancelTarget) return
    try {
      const res = await fetch(`${API_BASE}/bookings/${cancelTarget}/cancel`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error('Cancel failed')
      setBookings((prev) =>
        prev.map((b) => (b._id === cancelTarget ? { ...b, status: 'cancelled' } : b))
      )
    } catch {
      setError('Failed to cancel booking')
    } finally {
      setCancelTarget(null)
    }
  }

  const statusBadge = {
    active: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    completed: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    cancelled: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
  }

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <LoadingSpinner size="lg" text="Loading your bookings..." />
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
          Reservations
        </span>
        <h1 className="text-4xl font-heading font-bold text-primary mt-2">
          My Bookings
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          View and manage your rental history
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
          {error}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl p-12 text-center">
          <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <h3 className="text-lg font-heading font-semibold text-primary mb-2">No bookings yet</h3>
          <p className="text-sm text-muted-foreground">Browse our fleet and make your first reservation.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Car</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Start</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">End</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Days</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Total</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Status</th>
                  <th className="text-right px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-muted/50 transition-colors duration-150">
                    <td className="px-5 py-3.5 font-medium text-primary">{b.carName}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.startDate}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.endDate}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{b.days}</td>
                    <td className="px-5 py-3.5 font-semibold text-accent">${b.totalCost}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium tracking-wider uppercase ${statusBadge[b.status] || statusBadge.active}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {b.status === 'active' && (
                        <button
                          onClick={() => setCancelTarget(b._id)}
                          className="px-3 py-1.5 text-xs font-medium text-rose-400 border border-rose-500/20 bg-rose-500/10 rounded-lg hover:bg-rose-500/20 hover:text-rose-300 transition-all duration-200 cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {cancelTarget && (
        <ConfirmModal
          title="Cancel Booking"
          message="Are you sure you want to cancel this booking? This action cannot be undone."
          confirmText="Cancel Booking"
          danger
          onConfirm={handleCancel}
          onCancel={() => setCancelTarget(null)}
        />
      )}
    </main>
  )
}

export default MyBookingsPage
