import { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Bars3Icon } from '@heroicons/react/24/outline'

export default function ResponsiveShell() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black relative">
      {/* Ambient gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-40 -right-24 h-72 w-72 rounded-full bg-sky-300/30 dark:bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-violet-300/20 dark:bg-violet-500/10 blur-3xl" />
      </div>
      {/* Mobile Topbar */}
      <div className="lg:hidden sticky top-0 z-40 bg-white/60 backdrop-blur-xl border-b border-white/40 dark:bg-white/10 dark:border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3">
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="btn-ghost p-2 rounded-lg">
            <Bars3Icon className="w-6 h-6" />
          </button>
          <div className="flex-1" />
          <button onClick={() => navigate('/login')} className="btn btn-primary">Login</button>
        </div>
      </div>

      {/* Layout */}
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[300px_1fr] gap-6 py-6">
          {/* Sidebar - desktop */}
          <aside className="hidden lg:block sticky top-6 self-start">
            <Sidebar />
          </aside>

          {/* Content */}
          <main className="min-w-0">
            {/* Secondary topbar for desktop */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <Topbar />
            </div>
            <Outlet />
          </main>
        </div>
      </div>

      {/* Off-canvas sidebar for mobile */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] p-4 overflow-y-auto">
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
