import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API_BASE = '/api'

async function safeJson(res) {
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return null }
}

function ProfilePage() {
  const { user, token, setUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' })
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' })
  const [profileLoading, setProfileLoading] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setProfileMsg({ type: '', text: '' })
    setProfileLoading(true)
    try {
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      })
      const data = await safeJson(res)
      if (!res.ok) throw new Error(data?.error || 'Update failed')
      setUser(data)
      setProfileMsg({ type: 'success', text: 'Profile updated successfully' })
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.message })
    } finally {
      setProfileLoading(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setPasswordMsg({ type: '', text: '' })

    if (newPassword !== confirmNewPassword) {
      setPasswordMsg({ type: 'error', text: 'New passwords do not match' })
      return
    }

    setPasswordLoading(true)
    try {
      const res = await fetch(`${API_BASE}/auth/password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = await safeJson(res)
      if (!res.ok) throw new Error(data?.error || 'Password change failed')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmNewPassword('')
      setPasswordMsg({ type: 'success', text: 'Password updated successfully' })
    } catch (err) {
      setPasswordMsg({ type: 'error', text: err.message })
    } finally {
      setPasswordLoading(false)
    }
  }

  const roleBadge = {
    admin: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
    staff: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    customer: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  }

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <span className="text-xs font-medium text-accent tracking-[0.2em] uppercase">
          Account
        </span>
        <h1 className="text-4xl font-heading font-bold text-primary mt-2">
          Profile
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Manage your account settings
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
            <span className="text-xl font-bold text-accent font-heading">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-primary">{user?.name}</h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-md text-xs font-medium tracking-wider uppercase ${roleBadge[user?.role] || ''}`}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl p-6 mb-6">
        <h3 className="text-lg font-heading font-semibold text-primary mb-4">
          Edit Profile
        </h3>

        {profileMsg.text && (
          <div className={`mb-4 p-3 rounded-lg text-sm ${
            profileMsg.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
          }`}>
            {profileMsg.text}
          </div>
        )}

        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={50}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>
          <button
            type="submit"
            disabled={profileLoading}
            className="px-6 py-2.5 bg-accent text-primary-on rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
          >
            {profileLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-border bg-[#12131A] backdrop-blur-xl p-6">
        <h3 className="text-lg font-heading font-semibold text-primary mb-4">
          Change Password
        </h3>

        {passwordMsg.text && (
          <div className={`mb-4 p-3 rounded-lg text-sm ${
            passwordMsg.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
          }`}>
            {passwordMsg.text}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary/80 mb-1.5">Confirm New Password</label>
            <input
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              required
              minLength={8}
              className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none transition-all duration-200 focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
            />
          </div>
          <button
            type="submit"
            disabled={passwordLoading}
            className="px-6 py-2.5 bg-accent text-primary-on rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-accent/15 active:scale-[0.97] cursor-pointer"
          >
            {passwordLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default ProfilePage
