export default function StatCard({ title, value, icon, footer }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-fuchsia-400 to-sky-400 blur-md opacity-40" />
          <div className="relative w-10 h-10 rounded-xl bg-white text-brand-700 flex items-center justify-center border border-white/60">
            {icon}
          </div>
        </div>
        <div>
          <div className="text-sm text-neutral-600">{title}</div>
          <div className="text-2xl font-semibold">{value}</div>
        </div>
      </div>
      {footer && <div className="mt-3 pt-3 border-t border-white/50 text-sm text-neutral-600">{footer}</div>}
    </div>
  )
}
