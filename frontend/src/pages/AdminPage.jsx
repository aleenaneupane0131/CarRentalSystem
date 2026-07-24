import { useState } from 'react'
import { Link } from 'react-router-dom'
import Dashboard from '../components/Dashboard'
import AddCarModal from '../components/AddCarModal'
import EditCarModal from '../components/EditCarModal'
import ConfirmModal from '../components/ConfirmModal'

const API_BASE = '/api'

async function safeJson(res) {
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return null }
}

function AdminPage({ cars, bookings, onCancelBooking, onCarAdded, onCarUpdated, onCarDeleted }) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [editCar, setEditCar] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleteLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/cars/${deleteTarget._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) {
        const data = await safeJson(res)
        throw new Error(data?.error || 'Delete failed')
      }
      onCarDeleted(deleteTarget._id)
    } catch (err) {
      alert(err.message)
    } finally {
      setDeleteLoading(false)
      setDeleteTarget(null)
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
            Administration
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-primary mt-2 leading-tight">
            Admin Panel
          </h1>
          <p className="text-muted-foreground mt-2 text-base">
            Manage your fleet and bookings
          </p>
        </div>
        <Link
          to="/"
          className="px-4 py-2 text-sm font-medium border border-border rounded-lg text-muted-foreground hover:bg-muted hover:text-primary transition-all duration-200"
        >
          &larr; Back to Home
        </Link>
      </div>

      <Dashboard cars={cars} bookings={bookings} />

      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-0.5 h-5 bg-accent rounded-full" />
            <h2 className="text-xl font-heading font-semibold text-primary">
              Fleet Overview
            </h2>
            <span className="text-xs text-muted-foreground">({cars.length} cars)</span>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 text-sm font-medium bg-accent text-primary-on rounded-lg hover:bg-accent-hover transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
          >
            + Add Car
          </button>
        </div>
        <div className="rounded-xl border border-border bg-card backdrop-blur-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">#</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Name</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Type</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Price</th>
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Status</th>
                  <th className="text-right px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {cars.map((car) => (
                  <tr key={car._id} className="hover:bg-muted transition-colors duration-150">
                    <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">{String(car._id).slice(-6)}</td>
                    <td className="px-5 py-3.5 font-medium text-primary">{car.name}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{car.type}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">${car.price}/day</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium tracking-wider uppercase ${
                          car.status === 'maintenance'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : car.available
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {car.status === 'maintenance' ? 'Maintenance' : car.available ? 'Available' : 'Booked'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditCar(car)}
                          className="px-3 py-1.5 text-xs font-medium text-accent border border-accent/20 bg-accent/10 rounded-lg hover:bg-accent/20 transition-all duration-200 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(car)}
                          className="px-3 py-1.5 text-xs font-medium text-rose-400 border border-rose-500/20 bg-rose-500/10 rounded-lg hover:bg-rose-500/20 hover:text-rose-300 transition-all duration-200 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-0.5 h-5 bg-accent rounded-full" />
          <h2 className="text-xl font-heading font-semibold text-primary">
            All Bookings
          </h2>
          <span className="text-xs text-muted-foreground">({bookings.length} total)</span>
        </div>
        {bookings.length === 0 ? (
          <div className="rounded-xl border border-border bg-card backdrop-blur-xl p-8 text-center">
            <p className="text-muted-foreground">No bookings yet.</p>
          </div>
        ) : (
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
                  <th className="text-left px-5 py-3.5 font-medium text-muted-foreground text-xs tracking-widest uppercase">Status</th>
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
                    <td className="px-5 py-3.5">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium tracking-wider uppercase ${
                        b.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : b.status === 'cancelled'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {b.status || 'active'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {(!b.status || b.status === 'active') && (
                        <button
                          onClick={() => onCancelBooking(b._id)}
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
        )}
      </div>

      {showAddModal && (
        <AddCarModal
          onClose={() => setShowAddModal(false)}
          onAdded={onCarAdded}
        />
      )}

      {editCar && (
        <EditCarModal
          car={editCar}
          onClose={() => setEditCar(null)}
          onUpdated={onCarUpdated}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Car"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`}
          confirmText={deleteLoading ? 'Deleting...' : 'Delete'}
          danger
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </main>
  )
}

export default AdminPage
