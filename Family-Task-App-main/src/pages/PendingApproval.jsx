import { useNavigate } from 'react-router-dom'
import { useRoom } from '../context/RoomContext'
import { useAuth } from '../context/AuthContext'

export default function PendingApproval() {
  const { state, markJoined } = useRoom()
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleJoined = () => {
    markJoined(user)
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div className="relative min-h-[70vh] flex items-center justify-center p-6">
        <div className="card w-full max-w-md p-6 text-center">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">Waiting for Approval</h1>
          <p className="mt-2 text-neutral-700 dark:text-neutral-300">Your request to join room <span className="font-semibold">{state.roomCode}</span> is pending approval by the room head.</p>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Once approved, click the button below.</p>
          <button className="btn-primary mt-4" onClick={handleJoined}>I've been approved</button>
        </div>
      </div>
    </div>
  )
}
