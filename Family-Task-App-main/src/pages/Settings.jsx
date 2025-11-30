import { useTheme } from '../theme/ThemeProvider'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'

export default function Settings() {
  const { theme, toggle } = useTheme()
  const { user } = useAuth()
  const { state, leaveRoom } = useRoom()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="text-neutral-600 dark:text-neutral-300">Manage your preferences</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold">Appearance</h3>
          <button className="btn-ghost" onClick={toggle}>Toggle Theme (current: {theme})</button>
        </div>

        <div className="card p-6 space-y-2">
          <h3 className="font-semibold">Account</h3>
          <div className="text-sm text-neutral-600 dark:text-neutral-300">Name: {user?.name}</div>
          <div className="text-sm text-neutral-600 dark:text-neutral-300">Email: {user?.email}</div>
          <div className="text-sm text-neutral-600 dark:text-neutral-300">Role: {user?.role}</div>
        </div>
      </div>

      <div className="card p-6 space-y-2">
        <h3 className="font-semibold">Room</h3>
        <div className="text-sm text-neutral-600 dark:text-neutral-300">Room Code: {state.roomCode || '—'}</div>
        <div className="text-sm text-neutral-600 dark:text-neutral-300">Status: {state.isAdmin ? 'Admin' : state.inRoom ? 'Member' : state.pending ? 'Pending' : 'Not in room'}</div>
        <button className="btn-ghost" onClick={leaveRoom}>Leave Room</button>
      </div>
    </div>
  )
}
