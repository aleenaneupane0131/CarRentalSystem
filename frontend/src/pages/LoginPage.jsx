import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({})
  const { login } = useAuth()
  const navigate = useNavigate()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const emailError = touched.email && (!email.trim() || !emailRegex.test(email))
  const passwordError = touched.password && !password

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email.trim(), password)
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
            Welcome Back
          </span>
          <h1 className="text-4xl font-heading font-bold text-primary mt-2">
            Sign In
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Access your RentACar account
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
                placeholder="Enter your password"
                className={`w-full bg-muted border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 ${
                  passwordError
                    ? 'border-rose-500/50 focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/20'
                    : 'border-border focus:border-accent/50 focus:ring-1 focus:ring-accent/20'
                }`}
              />
              {passwordError && (
                <p className="text-xs text-rose-400 mt-1">Password is required</p>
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
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link to="/register" className="text-accent hover:text-accent-hover transition-colors duration-200 font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
