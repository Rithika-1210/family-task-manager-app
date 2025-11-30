import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { downloadCSV, downloadJSON } from '../utils/export'
import { useRoom } from '../context/RoomContext'
import * as QRCode from 'qrcode'

export default function RoomCreated() {
  const { state, getRooms } = useRoom()
  const nav = useNavigate()
  const loc = useLocation()
  const code = loc.state?.code || state.roomCode
  const room = loc.state?.room

  const inviteLink = useMemo(() => `${window.location.origin}/join?code=${encodeURIComponent(code)}`, [code])
  const [qr, setQr] = useState('')

  useEffect(() => {
    if (!code) return
    QRCode.toDataURL(inviteLink, { margin: 1, width: 240 })
      .then(setQr)
      .catch(() => setQr(''))
  }, [inviteLink, code])

  const copy = async () => {
    try { await navigator.clipboard.writeText(code) } catch {}
  }

  const share = async () => {
    const text = `Join our Family Task room with code: ${code}. Link: ${inviteLink}`
    try {
      if (navigator.share) await navigator.share({ title: 'Family Task Room', text, url: inviteLink })
      else await navigator.clipboard.writeText(text)
    } catch {}
  }

  const exportRoomsJSON = () => {
    downloadJSON('rooms.json', getRooms())
  }
  const exportRoomsCSV = () => {
    const rooms = getRooms()
    downloadCSV('rooms.csv', rooms.map(r => ({ code: r.code, ownerId: r.ownerId, createdAt: r.createdAt, members: r.members.length })))
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div className="relative min-h-[70vh] flex items-center justify-center p-6">
        <div className="card w-full max-w-xl p-6 text-center space-y-4">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-brand-600 to-sky-600 bg-clip-text text-transparent">Room Created</h1>
          <p className="text-neutral-700 dark:text-neutral-300">Your family room has been created successfully.</p>
          <div className="card p-4">
            <div className="text-sm text-neutral-600 dark:text-neutral-300">Room Code</div>
            <div className="text-3xl font-extrabold tracking-widest mt-1">{code}</div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button className="btn-ghost" onClick={copy}>Copy Code</button>
            <button className="btn-ghost" onClick={()=>navigator.clipboard.writeText(inviteLink)}>Copy Invite Link</button>
            <button className="btn-ghost" onClick={share}>Share</button>
            <button className="btn-ghost" onClick={exportRoomsJSON}>Download JSON</button>
            <button className="btn-ghost" onClick={exportRoomsCSV}>Download CSV</button>
          </div>
          {qr && (
            <div className="flex items-center justify-center">
              <div className="card p-3 inline-flex items-center">
                <img src={qr} alt="Room QR" className="w-40 h-40"/>
              </div>
            </div>
          )}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button className="btn-primary" onClick={() => nav('/admin')}>Open Admin</button>
            <button className="btn-ghost" onClick={() => nav('/')}>Go to App</button>
          </div>
        </div>
      </div>
    </div>
  )
}
