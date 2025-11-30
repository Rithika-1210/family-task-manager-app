export default function Toggle({ checked, onChange, label, description, id }) {
  return (
    <div className="flex items-start gap-4">
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-neutral-300'}`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`}
        />
      </button>
      <div>
        <label htmlFor={id} className="font-medium">{label}</label>
        {description && <p className="text-sm text-neutral-500">{description}</p>}
      </div>
    </div>
  )
}
