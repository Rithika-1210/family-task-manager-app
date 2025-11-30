import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'

export default function JoinRoom() {
  const { user } = useAuth()
  const { joinRoom } = useRoom()
  const navigate = useNavigate()
  const location = useLocation()
  const [code, setCode] = useState('')
  const [isJoining, setIsJoining] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const c = params.get('code')
    if (c) setCode(c.toUpperCase())
  }, [location.search])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!user) return navigate('/login')
    if (!code.trim()) {
      setError('Please enter a room code')
      return
    }
    
    setIsJoining(true)
    setError('')
    
    try {
      await joinRoom(code.trim(), user)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      console.error('Error joining room:', error)
      setError(error.message || 'Failed to join room. Please try again.')
    } finally {
      setIsJoining(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/40 dark:bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-sky-300/40 dark:bg-sky-500/20 blur-3xl" />
      </div>
      <div className="relative min-h-[70vh] flex items-center justify-center p-6">
        <div className="card p-6">
          <div className="text-center mb-5">
            <img src="/src/assets/logo.svg" alt="logo" className="w-12 h-12 mx-auto" />
            <h1 className="text-2xl font-extrabold mt-2 bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">Join a Family Room</h1>
            <p className="text-neutral-600 dark:text-neutral-300">Enter the code shared by your room head</p>
          </div>
          <form className="space-y-3" onSubmit={onSubmit}>
            <div>
              <label className="label">Room Code</label>
              <input 
                className="input w-full" 
                value={code} 
                onChange={e => setCode(e.target.value.toUpperCase())} 
                placeholder="e.g., FAM-001 or ADMIN" 
                required 
              />
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <button 
              className="btn-primary w-full" 
              disabled={isJoining}
              type="submit"
            >
              {isJoining ? 'Joining...' : 'Request to Join'}
            </button>
          </form>
          <p className="mt-4 text-xs text-neutral-600 dark:text-neutral-400">Tip: Use ADMIN to create an admin demo room instantly. If you have an invite link, it will auto-fill the code here. You can copy the invite link from the room settings page.</p>
        </div>
      </div>
    </div>
  )
}