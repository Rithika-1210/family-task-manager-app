import { NavLink, useLocation } from 'react-router-dom'
import { HomeIcon, UserPlusIcon, BellAlertIcon, CurrencyDollarIcon, Squares2X2Icon } from '@heroicons/react/24/outline'
import { useRoom } from '../context/RoomContext'

export default function Sidebar({ onNavigate }) {
  const { state = {} } = useRoom()
  const location = useLocation()
  const members = state?.members || []
  return (
    <div className="card p-5">
      {/* Family Members */}
      <div className="mb-6">
        <h2 className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-[0.2em] mb-3">Family Members</h2>
        <ul className="space-y-2">
          {members.length === 0 ? (
            <li className="text-xs text-neutral-500 dark:text-neutral-400 p-2">No members yet. Join a room to see members.</li>
          ) : (
            members.map((member) => (
              <li 
                key={member.id} 
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/80 dark:bg-slate-800 flex items-center justify-center text-2xl">
                    {member.avatar || member.name.charAt(0)}
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{member.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{member.role || 'Member'}</p>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>

      <nav className="pt-4 border-t border-white/50">
        <ul className="space-y-1">
          <li>
            <NavLink
              to="/app"
              end
              onClick={() => onNavigate?.()}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
            >
              <HomeIcon className="w-5 h-5" />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/tasks/assign"
              onClick={() => onNavigate?.()}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
            >
              <UserPlusIcon className="w-5 h-5" />
              <span>Assign Task</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/reminders"
              onClick={() => onNavigate?.()}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
            >
              <BellAlertIcon className="w-5 h-5" />
              <span>Reminders</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/finance"
              onClick={() => onNavigate?.()}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
            >
              <CurrencyDollarIcon className="w-5 h-5" />
              <span>Income & Expense</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/meals"
              onClick={() => onNavigate?.()}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
            >
              <Squares2X2Icon className="w-5 h-5" />
              <span>Meal Planner</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}

function SidebarLink({ to, icon, label, onNavigate }) {
  return (
    <li>
      <NavLink
        to={to}
        onClick={() => onNavigate?.()}
        className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${isActive ? 'bg-gradient-to-r from-fuchsia-200/60 via-sky-200/60 to-emerald-200/60 text-neutral-900 shadow-sm' : 'hover:bg-white/70 hover:shadow-sm'}`}
      >
        {icon}
        <span>{label}</span>
      </NavLink>
    </li>
  )
}
