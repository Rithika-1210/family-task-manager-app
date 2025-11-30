import { BellIcon, MoonIcon, SunIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, UserGroupIcon, XMarkIcon, LinkIcon } from '@heroicons/react/24/outline'
import { currentUser } from '../data/mock'
import { useTheme } from '../theme/ThemeProvider'
import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRoom } from '../context/RoomContext'
import { useNavigate } from 'react-router-dom'
import * as QRCode from 'qrcode'

export default function Topbar() {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const { leaveRoom, state = {} } = useRoom()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [qr, setQr] = useState('')
  const roomCode = state?.roomCode || 'DEMO123' // Default to DEMO123 if not available

  useEffect(() => {
    const onDoc = (e) => { if (open && menuRef.current && !menuRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])
  useEffect(() => {
    if (!inviteOpen) return
    const code = roomCode
    if (!code) return
    const link = `${window.location.origin}/join?code=${encodeURIComponent(code)}`
    QRCode.toDataURL(link, { margin: 1, width: 160 }).then(setQr).catch(()=>setQr(''))
  }, [inviteOpen, roomCode])
  return (
    <div className="w-full flex items-center gap-4 px-3 py-2 rounded-2xl bg-white/60 border border-white/40 backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:bg-white/10 dark:border-white/10 dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3">
        <img src="/src/assets/logo.svg" alt="logo" className="w-8 h-8"/>
        <h1 className="text-lg font-extrabold bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">Family Task Assistant</h1>
      </div>
      <div className="flex-1"/>
      <button onClick={toggle} className="btn-ghost p-2 rounded-xl" aria-label="Toggle theme">
        {theme === 'dark' ? <SunIcon className="w-6 h-6"/> : <MoonIcon className="w-6 h-6"/>}
      </button>
      <button className="relative btn-ghost p-2 rounded-xl" aria-label="Notifications">
        <span aria-hidden className="absolute inset-0 rounded-xl bg-fuchsia-400/30 blur-md opacity-0 hover:opacity-70 transition" />
        <BellIcon className="w-6 h-6" />
      </button>
      {state.roomCode && (
        <button className="btn-ghost hidden sm:inline-flex items-center gap-2" onClick={()=>setInviteOpen(true)}>
          <UserGroupIcon className="w-5 h-5" /> Invite
        </button>
      )}
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setInviteOpen(false)} />
          <div className="relative card w-full max-w-sm p-5 z-10">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold">Invite to Room</div>
              <button className="btn-ghost p-1" onClick={()=>setInviteOpen(false)} aria-label="Close"><XMarkIcon className="w-5 h-5"/></button>
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300">Room Code</div>
            <div className="text-2xl font-extrabold tracking-widest">{state.roomCode}</div>
            <div className="mt-3 flex items-center gap-2">
              <button className="btn-ghost flex items-center gap-2" onClick={()=>navigator.clipboard.writeText(state.roomCode)}><LinkIcon className="w-4 h-4"/> Copy Code</button>
              <button className="btn-ghost" onClick={()=>navigator.clipboard.writeText(`${window.location.origin}/join?code=${encodeURIComponent(state.roomCode)}`)}>Copy Invite Link</button>
            </div>
            {qr && (
              <div className="mt-3 flex items-center justify-center">
                <img src={qr} alt="Invite QR" className="w-40 h-40" />
              </div>
            )}
          </div>
        </div>
      )}
      <div className="relative" ref={menuRef}>
        <button onClick={()=>setOpen(o=>!o)} className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <div className="font-semibold">{user?.name || currentUser.name}</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">{user?.role || currentUser.role}</div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-400 to-sky-400 blur-[6px] opacity-60" />
            <div className="relative w-9 h-9 rounded-full bg-white text-brand-700 flex items-center justify-center font-semibold border border-white/60 dark:bg-white/20 dark:text-white dark:border-white/20">
              {(user?.name || currentUser.name).split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()}
            </div>
          </div>
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-48 card p-2 z-50">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10" onClick={()=>{ setOpen(false); navigate('/app/settings') }}>
              <Cog6ToothIcon className="w-5 h-5" />
              <span>Settings</span>
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/70 dark:hover:bg-white/10 text-rose-600 dark:text-rose-300" onClick={()=>{ setOpen(false); leaveRoom(); logout(); navigate('/login', { replace:true }) }}>
              <ArrowRightOnRectangleIcon className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
