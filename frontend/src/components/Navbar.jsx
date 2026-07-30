import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ConfirmModal from './ConfirmModal'

function Navbar({ connected }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const isAdmin = location.pathname === '/admin'
  const [showLogout, setShowLogout] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setShowLogout(false)
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-border bg-[#0B0C10]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-3 group">
              <span className="relative flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]' : 'bg-rose-400'}`} title={connected ? 'API Connected' : 'Offline Mode'} />
                <span className="text-[10px] font-mono text-muted-foreground">{connected ? 'LIVE' : 'OFFLINE'}</span>
              </span>
              <svg
                className="w-8 h-8 text-accent transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
              <span className="text-xl font-heading font-semibold text-primary tracking-wide">
                RentACar
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive('/') && !isAdmin
                    ? 'text-primary bg-muted'
                    : 'text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/find-my-car"
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive('/find-my-car')
                    ? 'text-primary bg-muted'
                    : 'text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                Find My Car
              </Link>
              {user && (
                <Link
                  to="/my-bookings"
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive('/my-bookings')
                      ? 'text-primary bg-muted'
                      : 'text-muted-foreground hover:bg-muted hover:text-primary'
                  }`}
                >
                  My Bookings
                </Link>
              )}
              {user && (user.role === 'admin' || user.role === 'staff') && (
                <Link
                  to="/admin"
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isAdmin
                      ? 'text-primary bg-muted'
                      : 'text-muted-foreground hover:bg-muted hover:text-primary'
                  }`}
                >
                  Admin Dashboard
                </Link>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-border">
              {user ? (
                <div className="flex items-center gap-3">
                  <Link to="/profile" className="text-right group">
                    <p className="text-sm font-medium text-primary leading-tight group-hover:text-accent transition-colors">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{user.role}</p>
                  </Link>
                  <button
                    onClick={() => setShowLogout(true)}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted hover:text-primary transition-all duration-200 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 text-sm font-medium text-primary-on bg-accent rounded-lg hover:bg-accent-hover transition-all duration-200 shadow-lg shadow-accent/20"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {mobileOpen ? (
                  <>
                    <path d="M18 6L6 18" /><path d="M6 6l12 12" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-[#0B0C10]/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive('/') ? 'text-primary bg-muted' : 'text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/find-my-car"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive('/find-my-car') ? 'text-primary bg-muted' : 'text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                Find My Car
              </Link>
              {user && (
                <Link
                  to="/my-bookings"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive('/my-bookings') ? 'text-primary bg-muted' : 'text-muted-foreground hover:bg-muted hover:text-primary'
                  }`}
                >
                  My Bookings
                </Link>
              )}
              {user && (user.role === 'admin' || user.role === 'staff') && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isAdmin ? 'text-primary bg-muted' : 'text-muted-foreground hover:bg-muted hover:text-primary'
                  }`}
                >
                  Admin Dashboard
                </Link>
              )}
              {user ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary rounded-lg transition-all duration-200"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => { setMobileOpen(false); setShowLogout(true) }}
                    className="w-full text-left px-3 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all duration-200 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted hover:text-primary transition-all duration-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 text-sm font-medium text-primary-on bg-accent rounded-lg hover:bg-accent-hover transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {showLogout && (
        <ConfirmModal
          title="Sign Out"
          message="Are you sure you want to sign out?"
          confirmText="Sign Out"
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      )}
    </>
  )
}

export default Navbar
