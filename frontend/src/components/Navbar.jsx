import { Link, useLocation } from 'react-router-dom'

function Navbar({ connected }) {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'

  return (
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
          <div className="flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                !isAdmin
                  ? 'text-primary bg-muted'
                  : 'text-muted-foreground hover:bg-muted hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/admin"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                isAdmin
                  ? 'text-primary bg-muted'
                  : 'text-muted-foreground hover:bg-muted hover:text-primary'
              }`}
            >
              Admin
            </Link>
            <div className="ml-2 pl-2 border-l border-border">
              <button className="px-5 py-2 text-sm font-medium text-primary-on bg-accent rounded-lg hover:bg-accent-hover transition-all duration-200 cursor-pointer shadow-lg shadow-accent/20">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
