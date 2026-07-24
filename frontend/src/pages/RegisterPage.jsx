import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({})
  const { register } = useAuth()
  const navigate = useNavigate()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const nameError = touched.name && (!name.trim() || name.trim().length < 2)
  const emailError = touched.email && (!email.trim() || !emailRegex.test(email))
  const passwordError = touched.password && password.length < 8
  const confirmError = touched.confirmPassword && password !== confirmPassword

  const passwordStrength = useMemo(() => {
    if (!password) return null
    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    if (score <= 2) return { label: 'Weak', color: 'text-rose-400', bg: 'bg-rose-500', width: 'w-1/3' }
    if (score <= 3) return { label: 'Medium', color: 'text-amber-400', bg: 'bg-amber-500', width: 'w-2/3' }
    return { label: 'Strong', color: 'text-emerald-400', bg: 'bg-emerald-500', width: 'w-full' }
  }, [password])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      await register(name.trim(), email.trim(), password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
            Get Started
          </span>
          <h1 className="text-4xl font-heading font-bold text-primary mt-2">
            Create Account
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Join RentACar today
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl p-8">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                required
                maxLength={50}
                placeholder="John Doe"
                className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                  nameError
                    ? 'border-rose-500/50 focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/20'
                    : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
                }`}
              />
              {nameError && (
                <p className="text-xs text-rose-400 mt-1">
                  {name.trim() ? 'Name must be at least 2 characters' : 'Name is required'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                required
                placeholder="you@example.com"
                className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                  emailError
                    ? 'border-rose-500/50 focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/20'
                    : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
                }`}
              />
              {emailError && (
                <p className="text-xs text-rose-400 mt-1">
                  {email.trim() ? 'Please enter a valid email' : 'Email is required'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, password: true }))}
                required
                minLength={8}
                placeholder="At least 8 characters"
                className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                  passwordError
                    ? 'border-rose-500/50 focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/20'
                    : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
                }`}
              />
              {passwordStrength && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <div className="h-1.5 flex-1 bg-border rounded-full overflow-hidden">
                      <div className={`h-full ${passwordStrength.bg} rounded-full transition-all duration-300 ${passwordStrength.width}`} />
                    </div>
                    <span className={`text-xs ml-2 ${passwordStrength.color}`}>{passwordStrength.label}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Use 8+ characters with uppercase, numbers, and symbols
                  </p>
                </div>
              )}
              {!passwordStrength && touched.password && (
                <p className="text-xs text-rose-400 mt-1">Password must be at least 8 characters</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-primary/80 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, confirmPassword: true }))}
                required
                minLength={8}
                placeholder="Repeat your password"
                className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                  confirmError
                    ? 'border-rose-500/50 focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/20'
                    : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
                }`}
              />
              {confirmError && (
                <p className="text-xs text-rose-400 mt-1">Passwords do not match</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2.5 bg-accent text-primary-on rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-on/30 border-t-primary-on rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-accent hover:text-accent-hover transition-colors duration-200 font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
